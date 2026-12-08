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
    'POST /me/devices/{id}/commands/{command}', 'GET /me/devices/{id}/commands/{actionId}',
    'POST /me/devices/{id}/rotation/{trialId}/confirm', 'POST /devices/{id}/rotation/{trialId}/ack',
  ].map((operation) => ({
    operation: operation.replace(' /', ' /api/v1/'),
    scenarios: [],
    emptyFields: [],
    unchangedReason: 'Remote credentials, permissions and mutations use real session state.',
  })),
];

export const clockPolicies = [
  {
    operation: 'GET /api/v1/time',
    scenarios: [],
    emptyFields: [],
    unchangedReason: 'The time synchronization probe always returns the real server clock.',
  },
  {
    operation: 'GET /api/v1/me/clock-settings',
    scenarios: ['slow'],
    emptyFields: [],
    unchangedReason: null,
  },
  {
    operation: 'PUT /api/v1/me/clock-settings',
    scenarios: [],
    emptyFields: [],
    unchangedReason: 'Edits are saved to the authenticated account.',
  },
];

export const managedCalendarPolicies = [
  ...['/me/calendars/{id}', '/me/agenda/next'].map((path) => ({
    operation: 'GET /api/v1' + path,
    scenarios: ['slow', 'error-upstream'],
    emptyFields: [],
    unchangedReason: null,
  })),
  ...[
    'POST /me/calendars', 'PATCH /me/calendars/{id}', 'DELETE /me/calendars/{id}',
    'POST /me/calendars/{id}/test', 'GET /me/calendars/oauth/google/callback',
  ].map((operation) => ({
    operation: operation.replace(' /', ' /api/v1/'), scenarios: [], emptyFields: [],
    unchangedReason: 'Calendar connection changes and OAuth state require the authenticated account.',
  })),
];

export const stopPickerPolicies = [
  ...['/geo/search', '/geo/reverse', '/remote/{deviceId}/geo/search', '/transport/stops/{id}', '/transport/stops/viewport', '/me/transport/favourites'].map((path) => ({
    operation: 'GET /api/v1' + path,
    scenarios: ['slow'],
    emptyFields: [],
    unchangedReason: null,
  })),
  ...['GET /map/estonia', 'GET /map/estonia.pmtiles', 'PUT /me/transport/favourites'].map((operation) => ({
    operation: operation.replace(' /', ' /api/v1/'), scenarios: [], emptyFields: [],
    unchangedReason: 'Archive availability and stored settings reflect the selected environment.',
  })),
];
