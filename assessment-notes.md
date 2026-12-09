# Service Status Dashboard Assessment Notes

## Repository and Deployment

Repository URL:
[Add actual repository URL]

GitHub Pages URL:
[Add actual live URL]

## GitHub Actions Runs

Run 1 - Baseline Release v1:
[Add Actions run URL]

Run 2 - Blocked Release v2:
[Add Actions run URL]

Run 3 - Corrected Release v2:
[Add Actions run URL]

## Release Verification

Run 1:
[Record actual result and live v1 observation]

Run 2:
[Record failed check and skipped deployment]
[Record evidence that Release v1 remained live]

Run 3:
[Record actual result and live v2 observation]

## Browser Testing

| Test | Expected Result | Actual Result |
|---|---|---|
| Degraded filter v1 | Payments API only | Pending |
| Degraded filter v2 | Empty-state message | Pending |
| Operational filter v2 | Two services | Pending |
| Outage filter v2 | Notification Service | Pending |
| All statuses v2 | Three services | Pending |
| Empty service selection | Service error | Pending |
| Whitespace summary | Summary error | Pending |
| Summary under 10 characters | Error | Pending |
| Summary over 120 characters | Error | Pending |
| Valid Payments API report | Success message | Pending |
| Keyboard focus | Visible outline | Pending |
| Narrow screen | Responsive layout | Pending |

## Failed Check and Fix

Failed check:
The workflow requires the form ID incident-form.

Root cause:
The form ID was temporarily changed to incident-preview.

Fix:
Restored the required form ID incident-form.

Deployment gate:
The deploy job depends on successful validation,
so the failed release cannot be published.

## Rollback Explanation

If an already-deployed release contains a defect,
I can revert the faulty commit on main and push
the restored version to trigger GitHub Actions.

After deployment succeeds, I will verify that
the previous working version is available at
the live GitHub Pages URL.

## AI-Generated Behavior Verification

Behavior checked:
The status filter must not change the overall
summary counts.

Verification:
[Record actual browser test result]
