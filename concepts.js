// Plain-language prerequisite explanations and primary reading links.
export const concepts = [
  {
    "id": "pages-buffers-caches-and-working-sets",
    "title": "Pages, buffers, caches, and working sets",
    "pattern": "page|buffer|cache|working.set",
    "explanation": "A page is a unit an engine uses to organise stored data. A buffer holds a page in memory while it is being used. A cache retains reusable copies; the working set is what a workload actively needs. Page sizes and cache rules depend on the engine.",
    "example": "Reading a cached page can avoid a disk read, but does not prove a newly changed page has been durably stored.",
    "reading": "https://www.postgresql.org/docs/current/storage-page-layout.html"
  },
  {
    "id": "wal-and-durable-acknowledgement",
    "title": "WAL and durable acknowledgement",
    "pattern": "WAL|write.ahead|durab|acknowledg|LSN",
    "explanation": "WAL means write-ahead logging: recovery records are written before the corresponding data pages need to be persisted. Acknowledgement tells a client the operation reached the promised stage. A log sequence number, or LSN, identifies a position in a database log. Durability depends on actual configured persistence guarantees.",
    "example": "A commit that waits for a durable local log write has a different failure contract from one acknowledged before that write is durable.",
    "reading": "https://www.postgresql.org/docs/current/wal-intro.html"
  },
  {
    "id": "parse-bind-plan-and-execute",
    "title": "Parse, bind, plan, and execute",
    "pattern": "parse|bind|plan|execut|query.lifecycle",
    "explanation": "Parsing reads SQL structure. Binding resolves names and types against database objects. Planning chooses a strategy for obtaining the result. Execution performs that strategy. These stages can fail or consume time for different reasons.",
    "example": "A misspelled table can fail before any scan; a valid query can then spend most of its time waiting for storage during execution.",
    "reading": "https://www.postgresql.org/docs/current/query-path.html"
  },
  {
    "id": "acid-and-transactions",
    "title": "ACID and transactions",
    "pattern": "ACID|transaction|atomic|consisten",
    "explanation": "ACID names four transaction properties: atomicity groups changes all-or-nothing; consistency preserves the rules the system actually enforces; isolation defines how concurrent work interacts; durability defines what survives an acknowledged commit. The acronym does not invent missing business constraints.",
    "example": "A transaction can commit a negative balance if no applicable rule prevents it. Atomicity alone does not prove that balance is a valid business result.",
    "reading": "https://www.postgresql.org/docs/current/tutorial-transactions.html"
  },
  {
    "id": "autocommit-commit-rollback-and-savepoints",
    "title": "Autocommit, commit, rollback, and savepoints",
    "pattern": "autocommit|commit|rollback|savepoint",
    "explanation": "Commit accepts a transaction’s changes; rollback abandons its uncommitted work. Autocommit behaviour depends on the engine and driver: a statement may be its own transaction unless another is active. A savepoint marks a position for partial rollback inside a transaction.",
    "example": "Rolling back to a savepoint can undo an optional step while preserving earlier uncommitted work. It does not undo a change already committed in another transaction.",
    "reading": "https://www.postgresql.org/docs/current/sql-savepoint.html"
  },
  {
    "id": "constraints-and-database-consistency",
    "title": "Constraints and database consistency",
    "pattern": "constraint|CHECK|NULL|rule",
    "explanation": "A constraint is a declared rule such as a required value, a unique key, or an allowed reference. The database can preserve only the rules it enforces. NULL is missing or unknown information, so rules that require a value need an appropriate NOT NULL constraint.",
    "example": "CHECK(quantity > 0) and NOT NULL solve different problems: a positive-value check alone may not reject NULL.",
    "reading": "https://www.postgresql.org/docs/current/ddl-constraints.html"
  },
  {
    "id": "concurrency-isolation-and-mvcc",
    "title": "Concurrency, isolation, and MVCC",
    "pattern": "concurren|isolation|MVCC|snapshot",
    "explanation": "Concurrency means operations overlap in time. Isolation defines which effects they may see from one another. MVCC means multi-version concurrency control: an engine can retain row versions to provide defined views. A snapshot is a view of visibility at an agreed point or boundary, rather than necessarily a copied database.",
    "example": "Two isolation levels with the same name can differ by engine. Test the required read/write anomaly, rather than assuming a label gives every desired guarantee.",
    "reading": "https://www.postgresql.org/docs/current/transaction-iso.html"
  },
  {
    "id": "locks-blocking-and-deadlocks",
    "title": "Locks, blocking, and deadlocks",
    "pattern": "lock|block|deadlock|wait",
    "explanation": "A lock coordinates conflicting access. Blocking is one operation waiting for another to release a needed resource. A deadlock is a wait cycle in which participants cannot all make progress. The engine or application needs a way to break that cycle, often by aborting and retrying a whole transaction.",
    "example": "If transaction A holds row 1 and wants row 2 while B holds row 2 and wants row 1, they can form a deadlock.",
    "reading": "https://www.postgresql.org/docs/current/explicit-locking.html"
  },
  {
    "id": "long-running-and-idle-transactions",
    "title": "Long-running and idle transactions",
    "pattern": "long.transaction|transaction.age|idle",
    "explanation": "A transaction can remain open after its last statement finishes. Long-lived transactions may retain locks, visibility snapshots, or old versions, depending on the engine. Session activity and transaction age are different measurements.",
    "example": "A session showing no current query can still hold an open transaction that blocks maintenance or another writer.",
    "reading": "https://www.postgresql.org/docs/current/monitoring-stats.html"
  },
  {
    "id": "logical-backups-physical-backups-and-restore-tests",
    "title": "Logical backups, physical backups, and restore tests",
    "pattern": "backup|restore|rehears",
    "explanation": "A logical backup records definitions and data in a reconstructable logical form. A physical backup copies the engine’s storage representation using a supported consistency procedure. Restore testing proves a chosen backup and required dependencies can actually produce a usable database.",
    "example": "A backup file existing in storage does not prove it has the right keys, permissions, version compatibility, or complete contents for recovery.",
    "reading": "https://www.postgresql.org/docs/current/backup.html"
  },
  {
    "id": "pitr-base-backups-and-log-chains",
    "title": "PITR, base backups, and log chains",
    "pattern": "PITR|point.in.time|base.backup|log.chain",
    "explanation": "PITR means point-in-time recovery: restore an appropriate base backup, then replay the required continuous recovery log records to a supported target. A missing log segment can break the recoverable chain. Recovery needs the right timeline and other engine-specific dependencies.",
    "example": "A base backup from midnight plus an unbroken log archive may support recovery to just before a mistaken 10:00 change.",
    "reading": "https://www.postgresql.org/docs/current/continuous-archiving.html"
  },
  {
    "id": "rpo-and-rto",
    "title": "RPO and RTO",
    "pattern": "RPO|RTO|loss.tolerance|recovery.time",
    "explanation": "RPO, recovery point objective, is the acceptable loss of data measured backwards in time from a disruption. RTO, recovery time objective, is the target time to restore an acceptable service. They are objectives that a tested design must meet, not numbers automatically guaranteed by buying backups.",
    "example": "An RPO of 15 minutes tolerates losing up to that interval of changes. An RTO of one hour targets restoring service within an hour.",
    "reading": "https://www.postgresql.org/docs/current/different-replication-solutions.html"
  },
  {
    "id": "replication-replicas-and-lag",
    "title": "Replication, replicas, and lag",
    "pattern": "replic|replica|lag",
    "explanation": "Replication sends changes to another database copy, called a replica. Lag is how far that copy is behind according to a stated measure, such as received or replayed log position. A replica can also receive mistaken deletes, so it does not replace independent recoverable history.",
    "example": "A read routed to an asynchronous replica may not yet see the order just committed on the primary.",
    "reading": "https://www.postgresql.org/docs/current/warm-standby.html"
  },
  {
    "id": "synchronous-versus-asynchronous-acknowledgements",
    "title": "Synchronous versus asynchronous acknowledgements",
    "pattern": "synchronous|asynchronous|acks",
    "explanation": "With asynchronous replication, the primary can acknowledge before a replica has reached the required stage. Synchronous settings can wait for specified replica acknowledgements, increasing protection under a defined contract but also adding waiting or availability dependencies. Received, flushed, and replayed are different stages.",
    "example": "Waiting for a replica to receive a change is not necessarily the same as waiting for it to durably store or expose that change to reads.",
    "reading": "https://www.postgresql.org/docs/current/warm-standby.html#SYNCHRONOUS-REPLICATION"
  },
  {
    "id": "failover-fencing-and-disaster-recovery",
    "title": "Failover, fencing, and disaster recovery",
    "pattern": "failover|fenc|disaster|primary",
    "explanation": "Failover moves service to another eligible system. Fencing prevents an old or competing system from continuing incompatible work, especially writes. Disaster recovery prepares for a wider loss such as an entire site or region, including dependencies beyond the database itself.",
    "example": "Promoting a new primary without stopping the old one from accepting writes can produce two conflicting writable primaries.",
    "reading": "https://www.postgresql.org/docs/current/warm-standby-failover.html"
  },
  {
    "id": "baselines-drift-patches-and-upgrades",
    "title": "Baselines, drift, patches, and upgrades",
    "pattern": "baseline|drift|patch|upgrade|install|configur",
    "explanation": "A baseline records the intended supported configuration. Drift is the difference between that and the effective system. A patch or upgrade changes software and may affect compatibility, behaviour, or stored formats. Rehearsal and a supported recovery path are part of maintenance.",
    "example": "A configuration file can say one value while the running server uses another pending a restart. Compare effective settings, not only file text.",
    "reading": "https://www.postgresql.org/docs/current/upgrading.html"
  },
  {
    "id": "schema-migrations-and-expand-contract",
    "title": "Schema migrations and expand-contract",
    "pattern": "migration|expand.contract|schema|ledger",
    "explanation": "A schema migration is an ordered, versioned change to database structure or data. A migration ledger records what has been applied. Expand-contract stages compatibility: add the new form, migrate users and data, verify, then remove the old form when safe.",
    "example": "Deploying code that requires a new non-null column before compatible data and writers are ready can break an otherwise healthy database.",
    "reading": "https://www.postgresql.org/docs/current/ddl-alter.html"
  },
  {
    "id": "statistics-cleanup-and-index-maintenance",
    "title": "Statistics, cleanup, and index maintenance",
    "pattern": "statistic|cleanup|VACUUM|index.maintenance|rebuild|ANALYZE",
    "explanation": "Statistics help the planner estimate data distribution. Cleanup reclaims or makes obsolete storage reusable under an engine’s rules. Index maintenance checks whether an index remains useful and healthy. These are different jobs; blindly rebuilding everything can waste resources and add blocking.",
    "example": "In PostgreSQL, ANALYZE collects planner statistics, while VACUUM serves storage and visibility maintenance purposes.",
    "reading": "https://www.postgresql.org/docs/current/routine-vacuuming.html"
  },
  {
    "id": "capacity-headroom-and-connection-budgets",
    "title": "Capacity, headroom, and connection budgets",
    "pattern": "capacity|headroom|budget|memory|disk|connection|monitor",
    "explanation": "Capacity is the workload and data volume a system can support under its targets. Headroom is spare resource for growth, bursts, maintenance, and recovery. Resource budgets must account for concurrent operations, not just one quiet query. Monitoring measures signals and attaches useful responses to them.",
    "example": "A per-query memory setting can multiply across workers and concurrent requests; disk space must include logs, temporary work, and recovery needs.",
    "reading": "https://www.postgresql.org/docs/current/runtime-config-resource.html"
  }
];
