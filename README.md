# api-secret-rotation-runbook-doctor

A zero-dependency CLI that audits secret-rotation runbooks before teams discover the rollback plan is “hope”.

It checks scope, secret inventory, rotation triggers, production prechecks, dual-secret rollout, step-by-step procedure, verification, rollback, revocation, audit evidence, monitoring, communication, automation examples, access controls, and ownership.

## Quick start

```bash
npx api-secret-rotation-runbook-doctor docs/secret-rotation.md
```

## Checks

- services, environments, systems, owners, production/staging scope
- inventory: secret names, types, Vault/KMS locations, dependent services
- routine, expiration, compromise, leak, incident, offboarding triggers
- prechecks: dependencies, blast radius, backups, permissions, readiness
- dual-secret active/next rollout and grace periods
- generate, store, deploy, verify, disable, remove steps
- smoke tests, health checks, canaries, success criteria
- rollback/revert/fallback to previous secret
- revoke/disable/expire/delete/cleanup old credentials
- approval, ticket, change record, actor, timestamp, logs, evidence
- auth failure metrics, dashboards, anomalies, alerts
- maintenance window, stakeholder/customer communication
- shell/cloud/Vault/Kubernetes automation examples
- least privilege, MFA, RBAC, approvals, break-glass
- security/SRE/platform ownership

## CI

```bash
api-secret-rotation-runbook-doctor docs/secret-rotation.md --min-score 85
```

## License

MIT
