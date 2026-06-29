# Secret Rotation Runbook

## Scope
This runbook covers production and staging API keys, database credentials, service tokens, private keys, certificates, and webhook signing secrets for the billing service. Owner: Security SRE.

## Inventory
| Secret name | Type | Location | Dependent services |
|---|---|---|---|
| `billing/db/password` | database password | Vault/KMS path `secret/prod/billing/db` | billing-api, workers |
| `billing/webhook/signing` | signing secret | Vault path `secret/prod/billing/webhook` | webhook producer |
| `billing/private-key` | private key | KMS key alias | partner API |

## Triggers
Rotate on routine quarterly schedule, expiration, employee offboarding, vendor change, suspected compromise, leaked secret, incident response, or failed audit.

## Prechecks
Before production rotation, confirm access permission, MFA, RBAC approval, dependency list, blast radius, backups, readiness, maintenance window, and break-glass owner.

## Dual-secret Rollout
Use dual secret old/new overlap with `active` and `next` states. Generate the new secret, store it in Vault/KMS, deploy consumers to accept both old secret and new secret, then switch producers. Keep a 24 hour grace period.

## Procedure
Step 1: generate new credential. Step 2: store in Vault. Step 3: deploy services with active/next config. Step 4: canary one pod. Step 5: verify smoke test and health check. Step 6: disable old secret. Step 7: remove old secret after verification.

```bash
vault kv put secret/prod/billing/webhook value="$NEW_SECRET" state=next
kubectl rollout restart deploy/billing-api
curl -f https://api.example.com/health
```

## Verification and Rollback
Verification requires smoke test, test request, canary success, zero auth failure spike, and success criteria in the ticket. Rollback restores previous secret, reverts deployment, and marks old secret active during emergency fallback.

## Revocation, Audit, Monitoring, Communication
After success, revoke, disable, expire, delete, and clean up old credentials. Record audit evidence: approval, ticket, change record, actor, timestamp, logs, and screenshots. Monitor dashboards, auth failure metrics, error rate, anomalies, and alerts. Notify stakeholders, customer support, and status page if customer impact or maintenance window exists.

Review cadence: quarterly with Security, SRE, and Platform approval.
