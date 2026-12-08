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
