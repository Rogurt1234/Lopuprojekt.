import type { auditV7 } from './audit-v7.js';
import fixture from '../src/mocks/data/v35-images.json' with { type: 'json' };
import { imageRecordSchema, imageInfoSchema } from '../src/api/image-types.js';
export async function auditImages({
  call,
  responseFor,
  deviceId,
  headers,
}: {
  call: Parameters<typeof auditV7>[0]['call'];
  responseFor: Parameters<typeof auditV7>[0]['responseFor'];
  deviceId: string;
  headers: Record<string, string>;
}) {
  const invoke = (
    method: string,
    path: string,
    contract = path,
    body?: unknown,
    status = 200,
    extraHeaders?: Record<string, string>,
  ) =>
    call(
      method,
      '/api/v1' + path,
      body,
      status,
      responseFor(method.toLowerCase(), contract),
      'Temporary audit-owner geometric image; removed before completion.',
      extraHeaders,
    );
  const created = imageRecordSchema.parse(
    await invoke(
      'POST',
      '/me/images',
      '/me/images',
      {
        ...fixture.operations['POST /me/images'].request.body,
        label: 'Temporary API audit geometry',
      },
      201,
    ),
  );
  const id = created.image.id;
  try {
    await invoke('GET', '/me/images');
    await invoke('PATCH', `/me/images/${id}`, '/me/images/:id', {
      label: 'Audit shared geometry',
      sharedWithDevices: true,
    });
    const owner = imageInfoSchema.parse(
      await invoke('POST', `/me/images/${id}/url`, '/me/images/:id/url', { w: 64, format: 'webp' }),
    );
    const parsed = new URL(owner.image.url);
    await invoke('GET', '/img' + parsed.search, '/img');
    await invoke('GET', '/img/info' + parsed.search, '/img/info');
    const alternate = imageInfoSchema.parse(
      await invoke('POST', `/me/images/${id}/url`, '/me/images/:id/url', { w: 64, format: 'avif' }),
    );
    await invoke('GET', '/img' + new URL(alternate.image.url).search, '/img');
    await invoke(
      'GET',
      `/devices/${deviceId}/images`,
      '/devices/:id/images',
      undefined,
      200,
      headers,
    );
    await invoke(
      'POST',
      `/devices/${deviceId}/images/${id}/url`,
      '/devices/:id/images/:imageId/url',
      { w: 64, format: 'webp' },
      200,
      headers,
    );
  } finally {
    await invoke('DELETE', `/me/images/${id}`, '/me/images/:id', undefined, 204);
  }
}
