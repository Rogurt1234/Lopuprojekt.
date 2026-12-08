const securityReason = 'Phone binding, expiry and device ownership checks use the security clock.';
export const phoneSetupPolicies = [
  {
    operation: 'GET /api/v1/setup/{token}',
    scenarios: ['offline-device', 'slow'],
    emptyFields: [],
    unchangedReason: null,
  },
  ...[
    '/devices/{id}/setup-session', '/setup/by-code', '/setup/claim',
    '/devices/{id}/setup-credential',
  ].map((path) => ({
    operation: 'POST /api/v1' + path,
    scenarios: [],
    emptyFields: [],
    unchangedReason: securityReason,
  })),
];

export const remoteDisplayPolicies = [
  ...['/remote/{deviceId}', '/me/devices/{id}'].map((path) => ({
    operation: 'GET /api/v1' + path,
    scenarios: ['offline-device', 'night-mode', 'slow'],
    emptyFields: [],
    unchangedReason: null,
  })),
  ...[
    'GET /devices/{id}/remote-qr', 'GET /r/{token}',
    'PATCH /remote/{deviceId}/profile', 'POST /remote/{deviceId}/undo',
    'POST /devices/{id}/now-showing', 'POST /me/devices/{id}/history/{changeId}/restore',
  ].map((operation) => ({
    operation: operation.replace(' /', ' /api/v1/'),
    scenarios: [],
    emptyFields: [],
    unchangedReason: 'Remote credentials, permissions and mutations use real session state.',
  })),
];
