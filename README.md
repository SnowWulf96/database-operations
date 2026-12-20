# Database Internals & Operations

[Open the course](https://snowwulf96.github.io/database-operations/) · [Learning hub](https://snowwulf96.github.io/data-learning-hub/)

How databases execute, coordinate concurrent work, recover, and stay available.

32 lessons across 8 modules. Each lesson includes a core explanation, a worked example, an exercise, hints, a solution, and a quiz. The course also has a searchable reference, downloads, and browser-local progress.

## Learning path

Useful first: [SQL Foundations](https://snowwulf96.github.io/sql-basics/), [Database Design](https://snowwulf96.github.io/database-design/), [Systems & Tooling](https://snowwulf96.github.io/systems-and-tooling/).

| Module | Topic | Lessons | Coverage |
| --- | --- | --- | --- |
| 1 | Inside a database | 4 | Rows live inside pages; Buffers, cache hits, and working sets; Write-ahead logging and durable acknowledgement; Parse, bind, plan, execute |
| 2 | Transactions and ACID | 4 | Treat a business change as one unit; Know your driver’s autocommit behaviour; Undo an optional part with a savepoint; Consistency requires declared rules |
| 3 | Concurrency without surprises | 4 | Isolation is a contract, not a label alone; Blocking is waiting, not necessarily deadlock; A wait cycle needs a resolution policy; Transaction age matters even when a session is idle |
| 4 | Backup, restore, and PITR | 4 | Logical and physical backups solve different problems; A backup is useful only if you can restore it; Point-in-time recovery needs an unbroken chain; RPO is loss tolerance; RTO is recovery time |
| 5 | Replication, failover, and disaster recovery | 4 | An asynchronous replica may be behind; Synchronous replication makes a tradeoff explicit; Failover must prevent two writable primaries; Replicas do not replace recoverable history |
| 6 | Install, configure, and secure deliberately | 4 | Make an installation reproducible and owned; Compare effective configuration with the baseline; Identity is different from permission; Patch and upgrade with a rehearsed path |
| 7 | Migrate and maintain with evidence | 4 | Evolve a schema without assuming an instant cutover; Make schema migration progress explicit; Statistics and cleanup are different maintenance jobs; Review indexes instead of blindly rebuilding everything |
| 8 | Capacity and incident evidence | 4 | More connections are not automatically more throughput; Per-operation memory can multiply with concurrency; Capacity includes logs, temporary work, and recovery; Turn counters and symptoms into an incident response |

## Practice environment

Browser exercises run locally in a pinned Pyodide 0.27.7 Python runtime, with SQLite when needed. They do not connect to a production database or cloud account. SQL practice uses SQLite; database-specific syntax and behaviour are labelled. Each run starts with fresh sample data and temporary files.

2 lessons also include explicitly labelled external-tool labs. Those need the named tool or platform and suitable access; they are not executed by the browser or the local curriculum test suite. Cloud labs may incur costs if you choose to run them.

Progress and drafts are saved in this browser only, without an account or cross-device sync. Clearing browser storage clears progress. Download code you want to retain. Do not paste secrets.

## Develop and verify

Use Node.js 22+ and Python 3 with SQLite. There are no npm dependencies.

```sh
npm run dev
npm test
npm run test:python
npm run build
```

The server prints a localhost URL. Serve over HTTP rather than opening index.html directly. GitHub Actions checks the course and deploys main-branch pushes to GitHub Pages.

Content is in curriculum.js. Branding is in course.js. Static output is built into dist/.

## Verification and limits

The recorded run passed 131 execution checks and 8 engine/metadata tests. See [REVIEW.md](REVIEW.md) and [verification.json](verification.json). These checks catch specified mistakes, not every possible incorrect program.

## Primary references

- [PostgreSQL physical storage](https://www.postgresql.org/docs/current/storage.html)
- [PostgreSQL page layout](https://www.postgresql.org/docs/current/storage-page-layout.html)
- [PostgreSQL memory and resource settings](https://www.postgresql.org/docs/current/runtime-config-resource.html)
- [PostgreSQL activity and statistics](https://www.postgresql.org/docs/current/monitoring-stats.html)
- [PostgreSQL write-ahead logging](https://www.postgresql.org/docs/current/wal-intro.html)
- [SQLite query plans](https://www.sqlite.org/eqp.html)
- [PostgreSQL transaction blocks](https://www.postgresql.org/docs/current/sql-begin.html)
- [SQLite transactions](https://www.sqlite.org/lang_transaction.html)
- [PostgreSQL constraints](https://www.postgresql.org/docs/current/ddl-constraints.html)
- [PostgreSQL isolation levels](https://www.postgresql.org/docs/current/transaction-iso.html)
- [PostgreSQL explicit locks and deadlocks](https://www.postgresql.org/docs/current/explicit-locking.html)
- [SQLite rollback-mode locking](https://www.sqlite.org/lockingv3.html)
- [PostgreSQL routine vacuuming](https://www.postgresql.org/docs/current/routine-vacuuming.html)
- [PostgreSQL backup approaches](https://www.postgresql.org/docs/current/backup.html)
- [SQLite backup API](https://www.sqlite.org/backup.html)
- [PostgreSQL continuous archiving and PITR](https://www.postgresql.org/docs/current/continuous-archiving.html)
- [PostgreSQL availability and replication](https://www.postgresql.org/docs/current/high-availability.html)
- [PostgreSQL standby servers](https://www.postgresql.org/docs/current/warm-standby.html)
- [PostgreSQL server startup](https://www.postgresql.org/docs/current/server-start.html)
- [PostgreSQL server configuration](https://www.postgresql.org/docs/current/config-setting.html)
- [PostgreSQL client authentication](https://www.postgresql.org/docs/current/client-authentication.html)
- [PostgreSQL privileges](https://www.postgresql.org/docs/current/ddl-priv.html)
- [PostgreSQL upgrades](https://www.postgresql.org/docs/current/upgrading.html)
- [PostgreSQL ALTER TABLE](https://www.postgresql.org/docs/current/sql-altertable.html)
