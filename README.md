# Database Internals & Operations

[Open the course](https://snowwulf96.github.io/database-operations/) · [Learning hub](https://snowwulf96.github.io/data-learning-hub/)

How databases execute, coordinate concurrent work, recover, and stay available.

32 focused lessons in 8 modules, with 19 linked concept guides. Each guide uses a course example and links to primary documentation. Lessons keep definitions optional rather than inserting a glossary wall into the exercise. Related commands and methods are grouped around useful tasks.

Practice includes runnable examples, challenges, hints, solutions, and a quick concept question. Progress stays in this browser only; there is no account or cross-device sync.

## Learning path

Useful first: [SQL Foundations](https://snowwulf96.github.io/sql-basics/), [Database Design](https://snowwulf96.github.io/database-design/), [Systems & Tooling](https://snowwulf96.github.io/systems-and-tooling/).

| Module | Topic | Lessons |
| --- | --- | --- |
| 1 | Inside a database | Rows live inside pages; Buffers, cache hits, and working sets; Write-ahead logging and durable acknowledgement; Parse, bind, plan, execute |
| 2 | Transactions and ACID | Treat a business change as one unit; Know your driver’s autocommit behaviour; Undo an optional part with a savepoint; Consistency requires declared rules |
| 3 | Concurrency without surprises | Isolation is a contract, not a label alone; Blocking is waiting, not necessarily deadlock; A wait cycle needs a resolution policy; Transaction age matters even when a session is idle |
| 4 | Backup, restore, and PITR | Logical and physical backups solve different problems; A backup is useful only if you can restore it; Point-in-time recovery needs an unbroken chain; RPO is loss tolerance; RTO is recovery time |
| 5 | Replication, failover, and disaster recovery | An asynchronous replica may be behind; Synchronous replication makes a tradeoff explicit; Failover must prevent two writable primaries; Replicas do not replace recoverable history |
| 6 | Install, configure, and secure deliberately | Make an installation reproducible and owned; Compare effective configuration with the baseline; Identity is different from permission; Patch and upgrade with a rehearsed path |
| 7 | Migrate and maintain with evidence | Evolve a schema without assuming an instant cutover; Make schema migration progress explicit; Statistics and cleanup are different maintenance jobs; Review indexes instead of blindly rebuilding everything |
| 8 | Capacity and incident evidence | More connections are not automatically more throughput; Per-operation memory can multiply with concurrency; Capacity includes logs, temporary work, and recovery; Turn counters and symptoms into an incident response |

## Practice environment

Python and SQLite exercises run in pinned Pyodide 0.27.7 with fresh sample data. Vendor-specific syntax and platform labs are labelled. Browser models do not run DAX/M, Spark, Terraform, Kubernetes, Argo, or cloud administration.

2 lessons have optional external labs with their required tools and permissions stated. AD, Microsoft 365, Power BI, cloud, and other vendor services were not provisioned or changed by this course. Some portable Bash/CMD/Git examples were separately run in isolated practice folders; the central release report records that exact scope.

## Develop and check

Use Node.js 22+ and Python 3 with SQLite. No npm dependencies are required.

```sh
npm run dev
npm test
npm run test:python
npm run build
```

The build writes dist/. GitHub Actions checks and publishes main-branch updates to Pages. Use HTTP localhost, rather than opening index.html as a file. Lessons are in curriculum.js and any imported lesson files; linked guide content is in concepts.js.

## Recorded verification

11 engine/metadata tests and 131 execution checks passed. These establish the specified contracts, not correctness of arbitrary submissions or production configuration. See [REVIEW.md](REVIEW.md), [verification.json](verification.json), and the [central coverage review](https://github.com/SnowWulf96/data-learning-hub/blob/main/COVERAGE.md).
