import { createCipheriv, createDecipheriv, randomBytes, createHash } from 'node:crypto';
import { config } from '../config.js';
import { AppError } from '../lib/errors.js';
const identify = (key: Buffer) => createHash('sha256').update(key).digest('hex').slice(0, 12);
function keyring() {
  if (config.MOCK_MODE) return [Buffer.alloc(32, 66)];
  const values = [
    config.INTEGRATIONS_KEY,
    ...config.INTEGRATIONS_PREVIOUS_KEYS.split(',')
      .map((v) => v.trim())
      .filter(Boolean),
  ];
  if (!values[0])
    throw new AppError(
      503,
      'ENCRYPTION_NOT_CONFIGURED',
      'Configure INTEGRATIONS_KEY before connecting private integrations.',
    );
  const keys = values.map((value) => Buffer.from(value, 'base64'));
  if (keys.length > 4 || keys.some((key) => key.length !== 32))
    throw new AppError(
      503,
      'ENCRYPTION_NOT_CONFIGURED',
      'Integration encryption keys must encode 32 bytes.',
    );
  return keys;
}
export function integrationEncryptionAvailable() {
  try {
    keyring();
    return true;
  } catch {
    return false;
  }
}
export function sealIntegration(value: unknown, scope: string) {
  const key = keyring()[0]!,
    iv = randomBytes(12),
    cipher = createCipheriv('aes-256-gcm', key, iv);
  cipher.setAAD(Buffer.from(scope));
  const encrypted = Buffer.concat([cipher.update(JSON.stringify(value), 'utf8'), cipher.final()]);
  return [
    'v1',
    identify(key),
    iv.toString('base64url'),
    cipher.getAuthTag().toString('base64url'),
    encrypted.toString('base64url'),
  ].join('.');
}
export function openIntegration(value: string, scope: string): unknown {
  try {
    const [version, id, iv, tag, data, ...extra] = value.split('.');
    if (version !== 'v1' || !id || !iv || !tag || !data || extra.length)
      throw new Error('Invalid envelope');
    const key = keyring().find((k) => identify(k) === id);
    if (!key) throw new Error('Unknown key');
    const nonce = Buffer.from(iv, 'base64url'),
      auth = Buffer.from(tag, 'base64url');
    if (nonce.length !== 12 || auth.length !== 16) throw new Error('Invalid envelope');
    const decipher = createDecipheriv('aes-256-gcm', key, nonce);
    decipher.setAAD(Buffer.from(scope));
    decipher.setAuthTag(auth);
    return JSON.parse(
      Buffer.concat([decipher.update(Buffer.from(data, 'base64url')), decipher.final()]).toString(
        'utf8',
      ),
    ) as unknown;
  } catch {
    throw new AppError(
      503,
      'INTEGRATION_SECRET_UNAVAILABLE',
      'The integration credential could not be decrypted.',
    );
  }
}
