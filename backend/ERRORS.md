# HTTP error reference

Generated from the reviewed contract catalogue. OpenAPI exposes the same entries as x-hommik-errors. Canonical error codes are an enum; legacy JSON retains its string schema. Inspect the actual status and code together. A suggested action never authorizes an automatic mutation retry. Include X-Request-ID when reporting a failure; omit credentials and private payloads.

Recovery: correct = fix input; authenticate = establish a valid session/device credential; permissions = check access/feature availability; refresh = reload current state; wait = retry a read later while respecting Retry-After; configure = reconnect/configure the required integration or rights; report = report the request id.

SDK-only transport/handler codes and operational log markers are separate from HTTP errors. GBP, NOK, PLN, SEK and USD are currency symbols. STREAM_INTERRUPTED is a log marker.

| Code                               | HTTP status | Meaning                                                                                                          | Recovery     |
| ---------------------------------- | ----------- | ---------------------------------------------------------------------------------------------------------------- | ------------ |
| `ACCOUNT_DISABLED`                 | 403         | The account is disabled.                                                                                         | permissions  |
| `ACTION_NOT_FOUND`                 | 404         | Action is absent or expired.                                                                                     | refresh      |
| `AGENT_UPDATE_REQUIRED`            | 409         | Agent update required.                                                                                           | refresh      |
| `ALERT_LIMIT`                      | 409         | Maximum 20 alerts.                                                                                               | refresh      |
| `ANALYTICS_BATCH_CONFLICT`         | 409         | The batch id was used for different counts.                                                                      | refresh      |
| `ANALYTICS_CAPACITY_BOUND`         | 503         | The aggregate exceeds the response capacity.                                                                     | wait         |
| `ANALYTICS_SCENE_INVALID`          | 400         | The scene and feature do not match.                                                                              | correct      |
| `ANALYTICS_TIME_INVALID`           | 400         | Analytics observations must be recent.                                                                           | correct      |
| `ARTICLE_NOT_FOUND`                | 404         | Article not found.                                                                                               | refresh      |
| `AUTOMATION_BUSY`                  | 409         | Another rule change is in progress.                                                                              | refresh      |
| `AUTOMATION_DEADLINE_RANGE`        | 400         | Choose a future deadline within seven days.                                                                      | correct      |
| `AUTOMATION_ENTITY_IN_USE`         | 409         | This load already has a rule.                                                                                    | refresh      |
| `AUTOMATION_LIMIT`                 | 409         | An account can control at most five loads.                                                                       | refresh      |
| `AUTOMATION_NOT_FOUND`             | 404         | Rule not found.                                                                                                  | refresh      |
| `AUTOMATION_OVERRIDE_EXPIRY`       | 400         | ON/OFF needs an expiry within the next 24 hours.                                                                 | correct      |
| `AUTOMATION_RUNTIME_LIMIT`         | 400         | ON cannot exceed the maximum continuous runtime.                                                                 | correct      |
| `AUTOMATION_SENSOR_INVALID`        | 400         | Select an available sensor from this integration.                                                                | correct      |
| `AUTOMATION_TARGET_IMMUTABLE`      | 409         | Delete the old rule before choosing another load.                                                                | refresh      |
| `BASEMAP_UNAVAILABLE`              | 503         | The offline basemap archive is temporarily unavailable.                                                          | wait         |
| `BODY_TOO_LARGE`                   | 413         | The request body exceeds the endpoint size limit.                                                                | correct      |
| `BRIEFING_SOURCES_CHANGED`         | 503         | Source articles changed; please retry.                                                                           | wait         |
| `BROADCAST_NOT_FOUND`              | 404         | Broadcast not found.                                                                                             | refresh      |
| `BROADCAST_TARGET_INVALID`         | 400         | Every target must be an existing paired display with an enabled owner.                                           | correct      |
| `CALENDAR_ALL_DAY_INVALID`         | 400         | All-day events require local midnight boundaries.                                                                | correct      |
| `CALENDAR_AUTH_RATE_LIMITED`       | 429         | Finish or wait for the pending calendar connection.                                                              | wait         |
| `CALENDAR_AUTH_REQUIRED`           | 502         | Reconnect this calendar to renew its access.                                                                     | configure    |
| `CALENDAR_BUSY`                    | 409, 503    | Calendar parser is busy; retry shortly.                                                                          | refresh      |
| `CALENDAR_CREATION_DISABLED`       | 503         | Calendar creation is disabled.                                                                                   | wait         |
| `CALENDAR_LIMIT`                   | 409         | An account supports ten calendars.                                                                               | refresh      |
| `CALENDAR_NOT_FOUND`               | 404         | Calendar not found.                                                                                              | refresh      |
| `CALENDAR_OAUTH_STATE_INVALID`     | 409         | The authorization session expired or was already used.                                                           | refresh      |
| `CALENDAR_PROVIDER_INVALID`        | 400         | Unsupported calendar provider.                                                                                   | correct      |
| `CALENDAR_PROVIDER_NOT_CONFIGURED` | 503         | Configure the calendar OAuth application first.                                                                  | configure    |
| `CALENDAR_PROVIDER_UNAVAILABLE`    | 502         | Calendar provider request failed.                                                                                | wait         |
| `CALENDAR_READ_ONLY`               | 403         | Reconnect with write permission to create events.                                                                | permissions  |
| `CALENDAR_SOURCE_INVALID`          | 502         | Calendar provider returned an invalid response.                                                                  | wait         |
| `CALENDAR_TIMEZONE_UNSUPPORTED`    | 502         | The calendar feed uses a timezone that cannot be interpreted safely.                                             | wait         |
| `CALENDAR_TOO_COMPLEX`             | 502         | Calendar parsing exceeded its resource limit.                                                                    | wait         |
| `CALENDAR_TOO_LARGE`               | 502         | Calendar exceeds the input limit.                                                                                | wait         |
| `CITY_NOT_FOUND`                   | 404         | Unknown city.                                                                                                    | refresh      |
| `CLASSIFIER_BUSY`                  | 503         | Classifier update is already running.                                                                            | wait         |
| `CLASSIFIER_STATUS_UNAVAILABLE`    | 503         | Classifier metadata is temporarily unavailable.                                                                  | wait         |
| `CONFLICT`                         | 409         | The requested change conflicts with the current resource state.                                                  | refresh      |
| `CONSENT_ALREADY_ACTIVE`           | 409         | Revoke the current consent before granting another.                                                              | refresh      |
| `CONSUMPTION_REQUIRED`             | 400         | Configure monthly consumption in energy settings.                                                                | correct      |
| `COUNTRY_NOT_FOUND`                | 404         | Unknown country.                                                                                                 | refresh      |
| `COVERAGE_CAPACITY_BOUND`          | 503         | The story exceeds the coverage capacity bound.                                                                   | wait         |
| `COVERAGE_NOT_FOUND`               | 404         | Story coverage not found.                                                                                        | refresh      |
| `COVERAGE_SOURCES_CHANGED`         | 503         | Story sources changed; retry.                                                                                    | wait         |
| `COVERAGE_UNAVAILABLE`             | 503         | Story coverage is temporarily unavailable.                                                                       | wait         |
| `CURSOR_EXPIRED`                   | 400         | The pagination view expired or its ordering, membership, filters or preferences changed; refresh the first page. | refresh      |
| `DATA_QUALITY_REJECTED`            | 503         | The provider returned implausible data.                                                                          | wait         |
| `DATABASE_UNAVAILABLE`             | 503         | A required database operation is temporarily unavailable.                                                        | wait         |
| `DEVICE_ALREADY_PAIRED`            | 409         | Unpair the display before generating another code.                                                               | refresh      |
| `DEVICE_AUTH_REQUIRED`             | 401         | Device authentication required.                                                                                  | authenticate |
| `DEVICE_EXISTS`                    | 409         | Serial is registered; authenticate to reset this display.                                                        | refresh      |
| `DEVICE_HOUSEHOLD_REQUIRED`        | 403         | Attach this device to a shared space first.                                                                      | permissions  |
| `DEVICE_NOT_FOUND`                 | 404         | Display not found.                                                                                               | refresh      |
| `DEVICE_OFFLINE`                   | 409         | Display is offline.                                                                                              | refresh      |
| `DEVICE_SCOPE_FORBIDDEN`           | 403         | This device credential cannot access account APIs.                                                               | permissions  |
| `DEVICE_TOKEN_INVALID`             | 401         | Invalid device credential.                                                                                       | authenticate |
| `DEVICE_UNPAIRED`                  | 403         | Pair this display first.                                                                                         | permissions  |
| `DIAGNOSTIC_CONSENT_EXPIRED`       | 403         | Consent expired or was revoked.                                                                                  | permissions  |
| `DIAGNOSTIC_CONSENT_REQUIRED`      | 403         | The current owner must consent.                                                                                  | permissions  |
| `DIAGNOSTIC_CONSENT_USED`          | 409         | Consent has already been used.                                                                                   | refresh      |
| `DISK_LOW`                         | 503         | Insufficient disk space prevents the operation.                                                                  | wait         |
| `DRAINING`                         | 503         | The process is draining and cannot accept new API work.                                                          | wait         |
| `DUPLICATE_SYMBOL`                 | 400         | Symbols must be distinct.                                                                                        | correct      |
| `EMAIL_BOUNCE_CONFLICT`            | 409         | The bounce id was used for another event.                                                                        | refresh      |
| `EMAIL_BOUNCE_UNAUTHORIZED`        | 401         | Invalid bounce authentication.                                                                                   | authenticate |
| `EMAIL_BOUNCES_NOT_CONFIGURED`     | 503         | Bounce processing is not configured.                                                                             | configure    |
| `EMAIL_IN_USE`                     | 409         | This email is already registered.                                                                                | refresh      |
| `EMAIL_LINK_INVALID`               | 400         | This email link is invalid or expired.                                                                           | correct      |
| `EMAIL_NOT_CONFIGURED`             | 503         | Invitation email is not configured.                                                                              | configure    |
| `EMAIL_VERIFICATION_REQUIRED`      | 403         | Verify your email before sending invitations.                                                                    | permissions  |
| `ENCRYPTION_NOT_CONFIGURED`        | 503         | Configure integration encryption first.                                                                          | configure    |
| `EVENT_ID_CONFLICT`                | 400         | Event ID is already in use.                                                                                      | correct      |
| `EVENT_NOT_FOUND`                  | 404         | Event not found.                                                                                                 | refresh      |
| `EVENT_TIME_INVALID`               | 400         | Engagement must be within the last 24 hours.                                                                     | correct      |
| `EXPERIMENT_CONFLICT`              | 409         | The experiment key is already in use.                                                                            | refresh      |
| `EXPERIMENT_NOT_FOUND`             | 404         | Experiment not found.                                                                                            | refresh      |
| `EXPIRY_OUT_OF_RANGE`              | 400         | Expiry is outside the permitted period.                                                                          | correct      |
| `EXPOSURE_REQUIRED`                | 409         | Display the assigned variant before recording a conversion.                                                      | refresh      |
| `FEATURE_DISABLED`                 | 503         | Map ingestion is disabled.                                                                                       | permissions  |
| `FEATURE_FLAG_CONFLICT`            | 409         | A rule already exists for this scope.                                                                            | refresh      |
| `FEATURE_FLAG_NOT_FOUND`           | 404         | Feature flag not found.                                                                                          | refresh      |
| `FEATURE_FLAGS_UNAVAILABLE`        | 503         | Feature rules are temporarily unavailable.                                                                       | wait         |
| `FEED_CHANGED`                     | 409         | Display features changed; reload it.                                                                             | refresh      |
| `FEED_REFRESH_FAILED`              | 503         | One or more feeds could not be refreshed.                                                                        | wait         |
| `FEEDBACK_CONTEXT_INVALID`         | 400         | Feedback source or country is unknown.                                                                           | correct      |
| `FEEDBACK_IDEMPOTENCY_CONFLICT`    | 409         | The request id was used for a different report.                                                                  | refresh      |
| `FEEDBACK_ITEM_NOT_FOUND`          | 404         | The reported item was not found.                                                                                 | refresh      |
| `FEEDBACK_LABEL_UNSUPPORTED`       | 409         | The correction must refer to an article in the reported item.                                                    | refresh      |
| `FEEDBACK_NOT_FOUND`               | 404         | Report not found.                                                                                                | refresh      |
| `FILTER_LIMIT`                     | 409         | Maximum 100 news filters.                                                                                        | refresh      |
| `FIXED_PRICE_REQUIRED`             | 400         | Fixed contracts require a price.                                                                                 | correct      |
| `FLAG_CONTEXT_FORBIDDEN`           | 403         | Organisation context requires a verified subject.                                                                | permissions  |
| `FLAG_CONTEXT_MISMATCH`            | 400         | The device belongs to another account.                                                                           | correct      |
| `FLAG_TARGET_NOT_FOUND`            | 404         | Flag target not found.                                                                                           | refresh      |
| `FORBIDDEN`                        | 403         | Administrator role required.                                                                                     | permissions  |
| `FORECAST_SERVICE_UNAVAILABLE`     | 503         | Forecast collection is disabled.                                                                                 | wait         |
| `FRAME_NOT_FOUND`                  | 404         | The requested radar frame is no longer in the available frame list.                                              | refresh      |
| `FX_UNAVAILABLE`                   | 422, 503    | Currency reference is unavailable.                                                                               | correct      |
| `HISTORY_UNAVAILABLE`              | 422         | Investment inputs must be positive observations.                                                                 | correct      |
| `HOLDING_NOT_FOUND`                | 404         | Holding not found.                                                                                               | refresh      |
| `HOME_ACTION_EXPIRED`              | 409         | The ON action has expired.                                                                                       | refresh      |
| `HOME_ACTION_NOT_FOUND`            | 404         | Action not found.                                                                                                | refresh      |
| `HOME_ACTION_PENDING`              | 409         | Wait for the pending action to finish.                                                                           | refresh      |
| `HOME_AUTH_REJECTED`               | 503         | Home Assistant request failed.                                                                                   | configure    |
| `HOME_CLAIM_EXPIRED`               | 409         | The command belongs to another execution attempt.                                                                | refresh      |
| `HOME_CONNECT_BUSY`                | 409         | Another integration change is in progress.                                                                       | refresh      |
| `HOME_CONTROL_BUSY`                | 409         | Another command for this entity is being prepared.                                                               | refresh      |
| `HOME_CONTROL_UNSUPPORTED`         | 400         | Shelly supports switch operations.                                                                               | correct      |
| `HOME_DEVICE_REQUIRED`             | 400         | Choose an owned device bridge.                                                                                   | correct      |
| `HOME_ENTITY_INVALID`              | 400         | Unsupported Home Assistant entity.                                                                               | correct      |
| `HOME_FAILSAFE_REQUIRED`           | 409         | Local runtime failsafe is required.                                                                              | refresh      |
| `HOME_HTTPS_REQUIRED`              | 400         | Public Home Assistant connections require HTTPS.                                                                 | correct      |
| `HOME_INTEGRATION_NOT_FOUND`       | 404         | Connect Home Assistant first.                                                                                    | refresh      |
| `HOME_LAN_URL_REQUIRED`            | 400         | The bridge requires a private LAN destination and a supported port.                                              | correct      |
| `HOME_PROVIDER_UNAVAILABLE`        | 503         | Home Assistant request failed.                                                                                   | wait         |
| `HOME_PUBLIC_URL_REQUIRED`         | 400         | Use a public HTTPS origin, or select an owned device bridge for LAN access.                                      | correct      |
| `HOME_RESULT_INVALID`              | 400         | Observation does not match the command.                                                                          | correct      |
| `HOME_STATE_UNAVAILABLE`           | 409         | Refresh the entity before controlling it.                                                                        | refresh      |
| `HOME_STATE_UNCONFIRMED`           | 409, 503    | The service call could not be confirmed by an observed state.                                                    | refresh      |
| `HOME_TEMPERATURE_RANGE`           | 400         | Temperature is outside the thermostat range.                                                                     | correct      |
| `HOME_TEMPERATURE_UNSUPPORTED`     | 400         | The thermostat temperature unit is unavailable.                                                                  | correct      |
| `HOME_TOKEN_REQUIRED`              | 400         | A token is required for a new instance URL.                                                                      | correct      |
| `HOME_TRANSPORT_INVALID`           | 400         | This operation requires the paired device bridge.                                                                | correct      |
| `HOME_URL_INVALID`                 | 400         | Use a base URL without credentials, query strings or fragments.                                                  | correct      |
| `HOUSEHOLD_CONTENT_NOT_FOUND`      | 404         | Shared content not found.                                                                                        | refresh      |
| `HOUSEHOLD_LIMIT`                  | 409         | A shared space supports ten lists.                                                                               | refresh      |
| `HOUSEHOLD_MEMBER_NOT_FOUND`       | 404         | Member not found.                                                                                                | refresh      |
| `HOUSEHOLD_MEMBER_REQUIRED`        | 400         | Choose an existing member with verified email.                                                                   | correct      |
| `HOUSEHOLD_NOT_FOUND`              | 404         | Shared space not found.                                                                                          | refresh      |
| `HOUSEHOLD_OWNER_REQUIRED`         | 403         | Only the shared-space owner can do this.                                                                         | permissions  |
| `HOUSEHOLD_TRANSFER_REQUIRED`      | 409         | Transfer or delete shared spaces with other members before deleting this account.                                | refresh      |
| `IDEMPOTENCY_CONFLICT`             | 409         | This request ID belongs to another event.                                                                        | refresh      |
| `IMAGE_INVALID`                    | 400         | The image format, dimensions, bytes or SVG content are unsafe or unsupported.                                    | correct      |
| `IMAGE_LINK_INVALID`               | 403         | The private image link expired, changed, or lost its current session/display access.                             | refresh      |
| `IMAGE_NOT_SHARED`                 | 403         | The owner has not shared this image with displays.                                                               | permissions  |
| `IMAGE_STORAGE_LIMIT`              | 409         | The normalized image exceeds the owner storage or asset count quota.                                             | correct      |
| `INSTRUMENT_NOT_FOUND`             | 404         | Unknown instrument.                                                                                              | refresh      |
| `INTEGRATION_SECRET_UNAVAILABLE`   | 503         | The integration credential could not be decrypted.                                                               | wait         |
| `INTERNAL_ERROR`                   | 500         | An unexpected internal failure prevented completion.                                                             | report       |
| `INVALID_CALENDAR_URL`             | 400         | Use a public HTTPS calendar URL without userinfo.                                                                | correct      |
| `INVALID_CITY`                     | 400         | Choose a supported city.                                                                                         | correct      |
| `INVALID_CREDENTIALS`              | 401         | Email or password is incorrect.                                                                                  | authenticate |
| `INVALID_CURSOR`                   | 400         | The pagination cursor is malformed, cannot be verified or belongs to another request scope.                      | refresh      |
| `INVALID_DATE`                     | 400         | Investment date must be from 1970 through today.                                                                 | correct      |
| `INVALID_FILTER`                   | 400         | Filter must contain at least two letters or digits.                                                              | correct      |
| `INVALID_INSTRUMENT`               | 400         | Choose an active instrument from /markets/search.                                                                | correct      |
| `INVALID_INTERVAL`                 | 400         | Interval is not supported for the requested range.                                                               | correct      |
| `INVALID_JSON`                     | 400         | The request body is not valid JSON.                                                                              | correct      |
| `INVALID_NETWORK_FUSE`             | 400         | Unsupported network package/fuse combination.                                                                    | correct      |
| `INVALID_NETWORK_PACKAGE`          | 400         | Select an active network package.                                                                                | correct      |
| `INVALID_PERIOD`                   | 400         | validTo must follow validFrom.                                                                                   | correct      |
| `INVALID_PREFERENCES`              | 400         | Invalid key.                                                                                                     | correct      |
| `INVALID_RELEASE`                  | 400         | Use a semantic version and approved HTTPS release host.                                                          | correct      |
| `INVALID_SOURCE`                   | 400         | Unknown source.                                                                                                  | correct      |
| `INVALID_TARIFF`                   | 400         | Invalid tariff dates or timezone.                                                                                | correct      |
| `INVALID_TILE`                     | 400         | Invalid radar tile coordinates.                                                                                  | correct      |
| `INVALID_TIME_RANGE`               | 400         | Use an ISO date or timestamp.                                                                                    | correct      |
| `INVALID_UNIT`                     | 400         | Invalid component unit.                                                                                          | correct      |
| `INVALID_VERSION`                  | 400         | Use a semantic version.                                                                                          | correct      |
| `INVITE_EXPIRED`                   | 409         | Invitation has expired or was already used.                                                                      | refresh      |
| `INVITE_NOT_FOUND`                 | 404         | Invitation not found for this account.                                                                           | refresh      |
| `INVITE_PENDING`                   | 409         | Revoke the existing invitation before sending another.                                                           | refresh      |
| `INVITE_RATE_LIMITED`              | 429         | At most five invitations can be created per hour.                                                                | wait         |
| `JOB_LEASE_LOST`                   | 503         | The job lease was lost.                                                                                          | wait         |
| `JOB_MANUAL_FORBIDDEN`             | 403         | This job cannot be run manually.                                                                                 | permissions  |
| `LAST_ADMIN_REQUIRED`              | 409         | Keep an enabled verified administrator.                                                                          | refresh      |
| `LAYER_NOT_FOUND`                  | 404         | Unknown map layer.                                                                                               | refresh      |
| `LINK_NOT_FOUND`                   | 404         | Article link not found.                                                                                          | refresh      |
| `LOG_REQUEST_EXPIRED`              | 409         | Log request expired.                                                                                             | refresh      |
| `LOG_REQUEST_NOT_FOUND`            | 404         | Log request not found.                                                                                           | refresh      |
| `LOG_RESULT_CONFLICT`              | 409         | A different result was already stored.                                                                           | refresh      |
| `MARKET_DEFERRED`                  | 429         | Market provider cooldown.                                                                                        | wait         |
| `MARKET_DISPLAY_LICENSE_REQUIRED`  | 503         | Commercial market display requires approved rights and a licensed-symbol allowlist.                              | configure    |
| `MARKET_KEY_REQUIRED`              | 503         | The selected market provider requires a valid non-demo API key.                                                  | configure    |
| `MARKET_MAPPING_UNAVAILABLE`       | 503         | No verified provider mapping exists for this instrument.                                                         | wait         |
| `MARKET_PROVIDER_DISABLED`         | 503         | The legacy market adapter is disabled.                                                                           | wait         |
| `MARKET_PROVIDER_UNAVAILABLE`      | 429, 503    | The approved provider could not supply this dataset.                                                             | wait         |
| `MARKET_SYMBOL_NOT_LICENSED`       | 503         | The requested symbol is outside the configured commercial display entitlement.                                   | configure    |
| `MEDIA_NOT_FOUND`                  | 404         | Image not found.                                                                                                 | refresh      |
| `METRICS_FORBIDDEN`                | 403         | Metrics authentication required.                                                                                 | permissions  |
| `NARRATION_NOT_FOUND`              | 404         | Narration sources are unavailable.                                                                               | refresh      |
| `NARRATION_REFRESH_FAILED`         | 503         | Some narration assets could not be refreshed.                                                                    | wait         |
| `NARRATION_UNAVAILABLE`            | 503         | The source briefing exceeds the narration limit.                                                                 | wait         |
| `NOT_CONFIGURED`                   | 503         | A required service has not been configured.                                                                      | configure    |
| `NOT_FOUND`                        | 404         | The requested resource is absent or not visible to this caller.                                                  | refresh      |
| `NOTIFICATION_NOT_FOUND`           | 404         | Notification not found.                                                                                          | refresh      |
| `OFFICIAL_SOURCES_UNAVAILABLE`     | 503         | Official publisher status is temporarily unavailable.                                                            | wait         |
| `ORIGIN_FORBIDDEN`                 | 403         | Request origin is not allowed.                                                                                   | permissions  |
| `ORIGIN_REQUIRED`                  | 403         | Cookie-authenticated mutations require an Origin header.                                                         | permissions  |
| `OWNERSHIP_CHANGED`                | 409         | Display ownership changed.                                                                                       | refresh      |
| `PAIRING_CODE_INVALID`             | 400         | Pairing code is invalid, expired or already used.                                                                | correct      |
| `PARCEL_CARRIER_INVALID`           | 500         | Stored carrier is invalid.                                                                                       | wait         |
| `PARCEL_EXISTS`                    | 409         | This tracking code is already saved.                                                                             | refresh      |
| `PARCEL_LIMIT`                     | 409         | An account supports 100 saved tracking codes.                                                                    | refresh      |
| `PARCEL_NOT_FOUND`                 | 404         | Saved tracking code not found.                                                                                   | refresh      |
| `PASSWORD_INCORRECT`               | 403         | Password is incorrect.                                                                                           | permissions  |
| `PRICE_HISTORY_UNAVAILABLE`        | 503         | No real spot observations are available for this estimate.                                                       | wait         |
| `PUSH_DISABLED`                    | 503         | Web Push is unavailable.                                                                                         | wait         |
| `PUSH_SUBSCRIPTION_LIMIT`          | 409         | At most ten push subscriptions are supported.                                                                    | refresh      |
| `QUALITY_ALERT_NOT_FOUND`          | 404         | Quality alert not found.                                                                                         | refresh      |
| `QUALITY_CAPACITY_BOUND`           | 503         | Quality sample capacity was exceeded.                                                                            | wait         |
| `RADAR_RATE_LIMIT`                 | 503         | Radar budget exhausted; use cached tiles.                                                                        | wait         |
| `RADAR_UNAVAILABLE`                | 503         | The radar source currently has no usable document.                                                               | wait         |
| `RANGE_NOT_SATISFIABLE`            | 416         | The requested byte range cannot be served.                                                                       | correct      |
| `RATE_LIMITED`                     | 429         | The request rate limit was reached; respect Retry-After.                                                         | wait         |
| `READ_ONLY_SETTINGS`               | 400         | revision and updatedAt are server managed.                                                                       | correct      |
| `RELEASE_CONFLICT`                 | 409         | Notes are already published for this version and channel.                                                        | refresh      |
| `RELEASE_MISMATCH`                 | 409         | Release notes belong to a different runtime version or channel.                                                  | refresh      |
| `RELEASE_NOT_FOUND`                | 404         | Release not found.                                                                                               | refresh      |
| `RESPONSE_SCHEMA_ERROR`            | 500         | The server produced output that failed its published response schema.                                            | report       |
| `RULE_LIMIT`                       | 409         | At most 100 alert rules are allowed.                                                                             | refresh      |
| `RULE_NOT_FOUND`                   | 404         | Alert rule not found.                                                                                            | refresh      |
| `SCENE_INVALID`                    | 400         | Unknown scene or article.                                                                                        | correct      |
| `SELF_DISABLE_FORBIDDEN`           | 409         | An administrator cannot disable their own account.                                                               | refresh      |
| `SERIAL_MISMATCH`                  | 400         | Hardware serial does not match.                                                                                  | correct      |
| `SERVICE_STARTING`                 | 503         | The database or migrations are not ready for API work.                                                           | wait         |
| `SESSION_EXPIRED`                  | 401         | Please sign in again.                                                                                            | authenticate |
| `STOP_NOT_FOUND`                   | 404         | Unknown stop.                                                                                                    | refresh      |
| `STORY_NOT_FOUND`                  | 404         | Story not found.                                                                                                 | refresh      |
| `STORY_PROJECTION_BUSY`            | 503         | Story updates are busy; retry shortly.                                                                           | wait         |
| `STREAM_CAPACITY`                  | 503         | Stream connection limit reached.                                                                                 | wait         |
| `STREAM_CURSOR_EXPIRED`            | 409         | Stream history expired; refresh snapshots and reconnect.                                                         | refresh      |
| `SUBSCRIPTION_IN_USE`              | 409         | Subscription already belongs to another account.                                                                 | refresh      |
| `SUMMARY_CAPACITY_BOUND`           | 503         | The story exceeds the summary capacity bound.                                                                    | wait         |
| `SUMMARY_NOT_FOUND`                | 404         | Story summary not found.                                                                                         | refresh      |
| `SUMMARY_SOURCES_CHANGED`          | 503         | Story summary sources changed; retry.                                                                            | wait         |
| `SUMMARY_UNAVAILABLE`              | 503         | Story summary is temporarily unavailable.                                                                        | wait         |
| `TARIFF_OVERLAP`                   | 409         | Tariff validity overlaps an existing row.                                                                        | refresh      |
| `TARIFF_UNAVAILABLE`               | 503         | A verified tariff is unavailable for the selected timestamp.                                                     | wait         |
| `TOKEN_INVALID`                    | 400         | Verification link is invalid or expired.                                                                         | correct      |
| `TRANSIT_UNAVAILABLE`              | 503         | No current nearby stop catalogue is available.                                                                   | wait         |
| `TRANSLATION_ARTICLE_NOT_FOUND`    | 404         | Article not found.                                                                                               | refresh      |
| `UNKNOWN_FEATURE_FLAG`             | 400         | Unknown feature flag.                                                                                            | correct      |
| `UNSUPPORTED_CURRENCY`             | 400         | Unsupported currency.                                                                                            | correct      |
| `UNSUPPORTED_MEDIA_TYPE`           | 415         | The request body media type is not supported by this operation.                                                  | correct      |
| `UPSTREAM_UNAVAILABLE`             | 502, 503    | Data exceeded its response deadline; retry shortly.                                                              | wait         |
| `VALIDATION_ERROR`                 | 400         | The request does not match the endpoint input schema.                                                            | correct      |
| `VERSION_CONFLICT`                 | 409         | This entry changed; reload it before retrying.                                                                   | refresh      |
| `WINDOW_UNAVAILABLE`               | 404         | No consecutive window is available for this duration.                                                            | refresh      |
| `AUTH_REQUIRED`                    | 401         | Sign in with a live session or authenticate a permitted device.                                                  | authenticate |
| `ADMIN_MODE_OFF`                   | 403         | Enable administrator mode in your own settings before using administration.                                      | permissions  |
| `ONBOARDING_CONFLICT`              | 409         | The questionnaire changed. Reload before saving.                                                                 | refresh      |
| `ONBOARDING_FINISHED`              | 409         | Onboarding is complete or skipped; use account settings for changes.                                             | correct      |
| `PREFERENCES_REQUIRED`             | 409         | Create account preferences before changing administrator mode.                                                   | correct      |
| `ENERGY_SETTINGS_INCOMPLETE`       | 503         | Provide the fixed contract energy price before final pricing.                                                    | configure    |
| `ADDRESS_NOT_FOUND`                | 404         | No matching street address in the selected city.                                                                 | correct      |
| `ADDRESS_AMBIGUOUS`                | 409         | Enter a more specific street address.                                                                            | correct      |
