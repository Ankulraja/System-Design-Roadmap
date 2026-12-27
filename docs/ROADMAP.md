# Complete System Design Learning Roadmap — Senior / MAANG Interviews

> Source: https://grizzly-satin-3d9.notion.site/3f73a456da2681f7b8b4e0e3ae6d2bb9
> Purpose: Build the ability to independently design, defend, scale, and troubleshoot production systems in Senior Software Engineer / Senior Backend Engineer interviews at MAANG and other top product companies.
>
> Background to build on: approximately 7 years of Java/backend engineering, with practical exposure to Kafka, PostgreSQL, Redis, performance engineering, Grafana, JMeter, JMX metrics, and distributed background processing.
>
> How to use this roadmap: Follow the dependency order, but revisit earlier topics when a design exposes a gap. Do not mark a topic complete because it was explained. Mastery requires understanding, application, trade-off defense, and troubleshooting.

## Roadmap overview

1. System Design Foundations
2. Database Design and Internals
3. Distributed Systems Fundamentals
4. Messaging and Event-Driven Architecture
5. Core Architecture Components
6. Scalable Architecture Patterns
7. Reliability, Availability, and Disaster Recovery
8. Security, Privacy, and Multi-Tenancy
9. Infrastructure, Deployment, and Production Operations
10. Advanced Distributed Architecture
11. Complete System Design Interview Problem Bank
12. Senior-Level Mock Interviews and Architectural Judgment

Priority guide:

- P0: Core concepts that are repeatedly tested and required by later topics.
- P1: High-impact applied architecture knowledge.
- P2: Advanced or specialized depth to develop after the fundamentals.
- Applied mastery: Prove the concepts through end-to-end designs and mock interviews.

## Phase 1 — System Design Foundations

**Priority:** P0. **Prerequisites:** None.

### 1.1 Requirements and problem definition

- [ ] Functional requirements and core user workflows
- [ ] Non-functional requirements (NFRs)
- [ ] Latency, throughput, availability, durability, consistency, security, and cost targets
- [ ] Scope, exclusions, assumptions, and constraints
- [ ] User personas, actors, and access patterns
- [ ] Read-heavy, write-heavy, compute-heavy, and storage-heavy workloads
- [ ] Traffic distribution, peak patterns, seasonality, and burst behavior
- [ ] Service-level indicators (SLIs), objectives (SLOs), and agreements (SLAs)
- [ ] Hard requirements versus negotiable targets
- [ ] Requirement prioritization under interview time constraints

### 1.2 Performance fundamentals

- [ ] Latency versus throughput
- [ ] Average, median, p90, p95, p99, and tail latency
- [ ] Concurrency versus request rate
- [ ] Little's Law: concurrency, throughput, and latency
- [ ] Synchronous versus asynchronous execution
- [ ] CPU-bound, memory-bound, I/O-bound, and network-bound workloads
- [ ] Queueing delay, saturation, and utilization
- [ ] Head-of-line blocking
- [ ] Warm-up effects, performance variability, and steady state
- [ ] Throughput ceilings, parallelism, and diminishing returns
- [ ] Capacity headroom and overload behavior
- [ ] End-to-end latency budgets across service calls

### 1.3 Scalability and capacity

- [ ] Vertical versus horizontal scaling
- [ ] Stateless versus stateful services
- [ ] Scale-up and scale-out limits
- [ ] Load balancing, health checks, and unhealthy instance removal
- [ ] Round-robin, least-connections, weighted routing, and consistent-hash routing
- [ ] Autoscaling signals, cooldowns, and scaling lag
- [ ] Capacity planning and safety margins
- [ ] Bottleneck identification and end-to-end capacity
- [ ] Amdahl's Law and parallelism limits
- [ ] Graceful overload handling
- [ ] Scaling application, database, cache, and queue tiers independently

### 1.4 Networking and web fundamentals

- [ ] DNS resolution, caching, and propagation
- [ ] TCP, UDP, connection establishment, and retransmission basics
- [ ] TLS and HTTPS
- [ ] HTTP methods, status codes, headers, and semantics
- [ ] HTTP/1.1, HTTP/2, and HTTP/3 at an architectural level
- [ ] Keep-alive and connection reuse
- [ ] Reverse proxies and forward proxies
- [ ] Layer 4 versus Layer 7 load balancing
- [ ] REST, RPC, and gRPC
- [ ] WebSockets, Server-Sent Events (SSE), and long polling
- [ ] Timeouts, connection limits, and network failure modes
- [ ] Request and response size limits
- [ ] Network latency, bandwidth, and egress

### 1.5 Caching and content delivery fundamentals

- [ ] Why caching helps and what cache hit ratio means
- [ ] Local versus distributed caches
- [ ] Browser, application, database, and CDN caching
- [ ] Cache-aside fundamentals
- [ ] TTL, expiration, and invalidation
- [ ] Static versus dynamic content delivery
- [ ] Geographic distribution and CDN edge caching
- [ ] Cache consistency and stale-data risk

### 1.6 Back-of-the-envelope estimation (BOTE)

- [ ] Daily active users and requests per user
- [ ] Average and peak requests per second (RPS)
- [ ] Read/write ratios and operation mix
- [ ] Peak multipliers, bursts, and seasonal load
- [ ] Requests per second versus messages per second
- [ ] Payload size, request/response bandwidth, and protocol overhead
- [ ] Storage per day, month, and year
- [ ] Index, metadata, replication, and operational storage overhead
- [ ] Retention, deletion, archival, and growth projections
- [ ] Memory and cache sizing
- [ ] Server capacity and instance count
- [ ] Database connection and pool sizing
- [ ] Kafka partition and consumer capacity estimates
- [ ] Queue backlog and drain-time estimates
- [ ] Unit conversion and order-of-magnitude checks
- [ ] Explicit assumptions, uncertainty ranges, and safety margins

**Practice exercises**

- Estimate capacity for a URL shortener and a service receiving 50,000 RPS.
- Estimate storage for a system adding 2 TB of data daily.
- Calculate server count from measured per-instance throughput and safe utilization.
- Compare normal, peak, and recovery traffic.

**Typical interview questions**

- What breaks first when traffic increases 10x?
- How do you estimate capacity without production benchmarks?
- Why can average latency look healthy while users experience timeouts?
- How do you size a system when assumptions are uncertain?

**Completion criteria**

You can clarify a new problem, define measurable requirements, estimate traffic and capacity, identify likely bottlenecks, and justify a simple initial architecture.

## Phase 2 — Database Design and Internals

**Priority:** P0. **Prerequisites:** Phase 1 fundamentals.

### 2.1 Data modeling and schema design

- [ ] Entities, relationships, and cardinality
- [ ] Relational modeling and normalization
- [ ] First, second, and third normal forms
- [ ] Denormalization and deliberate data duplication
- [ ] Primary, foreign, natural, and surrogate keys
- [ ] Unique, check, and referential-integrity constraints
- [ ] One-to-one, one-to-many, and many-to-many relationships
- [ ] Join tables and association entities
- [ ] Nullable fields and defaults
- [ ] Timestamps, time zones, and temporal data
- [ ] Soft deletes versus hard deletes
- [ ] Audit history and immutable records
- [ ] Schema evolution and backward compatibility
- [ ] Access-pattern-driven data modeling
- [ ] Multi-tenant data models
- [ ] Data lifecycle, retention, and deletion

### 2.2 SQL and relational database internals

- [ ] SQL query execution lifecycle: parse, plan, optimize, execute
- [ ] Sequential scans, index scans, and index-only scans
- [ ] Nested-loop, hash, and merge joins
- [ ] Sorting, aggregation, and temporary disk spills
- [ ] Cardinality estimation and table statistics
- [ ] Estimated rows versus actual rows
- [ ] Predicate pushdown and projection
- [ ] Join order and selectivity
- [ ] N+1 query problems
- [ ] Offset pagination versus keyset pagination
- [ ] Query plan cost versus actual execution time
- [ ] PostgreSQL EXPLAIN and EXPLAIN ANALYZE
- [ ] BUFFERS, WAL, planning time, execution time, loops, and row estimates
- [ ] When a sequential scan is appropriate versus problematic
- [ ] Statistics freshness and ANALYZE

### 2.3 Indexing in depth

- [ ] B-tree, hash, GIN, GiST, and BRIN index use cases
- [ ] Clustered versus nonclustered indexing concepts
- [ ] Composite indexes and column ordering
- [ ] Leftmost-prefix behavior
- [ ] Equality and range predicates
- [ ] Index selectivity and cardinality
- [ ] Covering indexes and index-only scans
- [ ] Partial and expression indexes
- [ ] Unique indexes and constraints
- [ ] Sorting and index-supported ordering
- [ ] Index intersection and multiple-index plans
- [ ] Index bloat and maintenance
- [ ] Index write amplification
- [ ] Over-indexing and unused indexes
- [ ] When the optimizer chooses a sequential scan despite an index
- [ ] Index design for high-write workloads

### 2.4 Transactions, isolation, and concurrency

- [ ] ACID properties and transaction boundaries
- [ ] Read uncommitted, read committed, repeatable read, and serializable
- [ ] PostgreSQL isolation behavior
- [ ] Dirty reads, non-repeatable reads, and phantom reads
- [ ] Lost updates and write skew
- [ ] Optimistic versus pessimistic locking
- [ ] Row-level and table-level locks
- [ ] Deadlocks and lock ordering
- [ ] MVCC and snapshots
- [ ] Transaction duration and contention
- [ ] Optimistic concurrency control and version columns
- [ ] Unique constraints as concurrency safeguards
- [ ] Atomic updates and conditional writes
- [ ] Idempotent database operations

### 2.5 SQL versus NoSQL

- [ ] Relational databases and structured transactions
- [ ] Key-value databases
- [ ] Document databases
- [ ] Wide-column databases
- [ ] Graph databases
- [ ] Time-series databases
- [ ] Search-oriented indexes
- [ ] Data access patterns and query flexibility
- [ ] Strong consistency versus eventual consistency
- [ ] Relational joins versus application-managed relationships
- [ ] Partitioning models and operational complexity
- [ ] Choose a database based on workload, not trend

### 2.6 Replication, partitioning, and sharding

- [ ] Primary-replica architecture
- [ ] Synchronous and asynchronous replication
- [ ] Replication lag and stale reads
- [ ] Read replicas and read/write routing
- [ ] Failover and promotion
- [ ] Replication slots and WAL fundamentals
- [ ] Range-based, hash-based, and directory-based partitioning
- [ ] Table partitioning versus distributed sharding
- [ ] Shard key selection and cardinality
- [ ] Hot shards and uneven distribution
- [ ] Cross-shard queries and transactions
- [ ] Resharding and data migration
- [ ] Global secondary indexes
- [ ] Rebalancing and shard placement
- [ ] Consistent hashing and virtual nodes

### 2.7 Database operations and performance

- [ ] Connection pooling and pool sizing
- [ ] Connection exhaustion and connection storms
- [ ] Database CPU, memory, disk IOPS, and storage throughput
- [ ] Lock waits and long-running transactions
- [ ] Slow-query logs and workload analysis
- [ ] PostgreSQL vacuuming, autovacuum, and table bloat
- [ ] Bulk inserts and batch updates
- [ ] Prepared statements and query reuse
- [ ] Database migrations and online schema changes
- [ ] Backup, restore, and point-in-time recovery
- [ ] Data retention, archiving, and deletion
- [ ] Read/write workload isolation
- [ ] Database capacity limits and scaling triggers

**Practice exercises**

- Design an orders database and select indexes from query patterns.
- Read a PostgreSQL query plan and explain row estimates, loops, buffers, and actual execution time.
- Prevent concurrent inventory overselling.
- Diagnose connection-pool saturation and lock contention.
- Decide when read replicas, partitioning, or sharding are justified.

**Typical interview questions**

- Why can an index make writes slower?
- How do you safely handle concurrent inventory reservations?
- What happens when a primary fails while replicas are lagging?
- Why can a query with an index still be slow?

**Completion criteria**

You can design schemas from access patterns, diagnose query plans, explain transaction anomalies, and compare database scaling options without prematurely introducing sharding.

## Phase 3 — Distributed Systems Fundamentals

**Priority:** P0. **Prerequisites:** Database transactions and networking fundamentals.

### 3.1 Distributed systems foundations

- [ ] Distributed processes, nodes, and communication
- [ ] Partial failures versus complete failures
- [ ] Network partitions and message loss
- [ ] Independent clocks and clock skew
- [ ] Wall-clock time versus monotonic time
- [ ] Message delay, duplication, loss, and reordering
- [ ] Failure detection and its limitations
- [ ] Safety versus liveness
- [ ] Fault tolerance and redundancy
- [ ] Failure domains and blast radius
- [ ] Synchronous versus asynchronous communication
- [ ] At-most-once and at-least-once RPC execution realities
- [ ] End-to-end correctness across service boundaries

### 3.2 CAP theorem and consistency models

- [ ] Consistency, availability, and partition tolerance
- [ ] CAP theorem and practical limitations
- [ ] Strong consistency and linearizability
- [ ] Sequential consistency
- [ ] Eventual consistency
- [ ] Causal consistency
- [ ] Read-your-writes and monotonic reads
- [ ] Consistency versus durability
- [ ] Quorum reads and writes
- [ ] Read repair and hinted handoff concepts
- [ ] Consistency requirements by business operation
- [ ] Stale reads and reconciliation
- [ ] Client-visible consistency guarantees

### 3.3 Replication and coordination

- [ ] Primary-backup replication
- [ ] Leader-follower and leaderless designs
- [ ] Synchronous versus asynchronous replication
- [ ] Leader election
- [ ] Split-brain scenarios
- [ ] Fencing tokens and stale lock holders
- [ ] Quorum-based decisions
- [ ] Consensus fundamentals
- [ ] Raft and Paxos at a conceptual level
- [ ] Replicated logs and state-machine replication
- [ ] Membership changes and node failure
- [ ] Coordination services and trade-offs

### 3.4 Reliability of network calls

- [ ] Connection, request, and end-to-end timeouts
- [ ] Timeout budgeting across service chains
- [ ] Retry policies and exponential backoff
- [ ] Jitter and retry synchronization
- [ ] Retryable versus non-retryable errors
- [ ] Retry storms and cascading failures
- [ ] Circuit breakers
- [ ] Bulkheads and resource isolation
- [ ] Fallbacks and degraded responses
- [ ] Hedged requests and duplicate work
- [ ] Deadline propagation
- [ ] Cancellation and abandoned work
- [ ] Idempotency keys
- [ ] Deduplication and idempotent consumers
- [ ] Limits of end-to-end exactly-once effects

### 3.5 Distributed transactions and workflows

- [ ] Why local database transactions do not cover multiple services
- [ ] Two-phase commit (2PC)
- [ ] Three-phase commit at a conceptual level
- [ ] Distributed transaction coordinators
- [ ] Sagas and compensating actions
- [ ] Choreography versus orchestration
- [ ] Transactional outbox
- [ ] Change data capture (CDC)
- [ ] Inbox and deduplication patterns
- [ ] Eventual consistency between services
- [ ] Workflow state persistence
- [ ] Compensation failure and manual recovery
- [ ] Long-running business processes
- [ ] Idempotent state transitions

### 3.6 Distributed locking and concurrency

- [ ] Why local locks do not coordinate multiple instances
- [ ] Distributed lock acquisition and release
- [ ] Lease expiry and renewal
- [ ] Client pauses and stale lock holders
- [ ] Fencing tokens
- [ ] Compare-and-set operations
- [ ] Optimistic concurrency control
- [ ] Lock contention and deadlocks
- [ ] When a database constraint is safer than a distributed lock
- [ ] When coordination is unnecessary

### 3.7 Overload and flow control

- [ ] Backpressure
- [ ] Bounded and unbounded queues
- [ ] Queue saturation
- [ ] Load shedding
- [ ] Admission control
- [ ] Rate limiting
- [ ] Concurrency limits
- [ ] Token bucket and leaky bucket
- [ ] Fixed-window and sliding-window limiters
- [ ] Retry budgets
- [ ] Priority queues and workload isolation
- [ ] Cascading failure prevention
- [ ] Recovery after overload

**Practice exercises**

- An order service commits a transaction but crashes before returning the response. Design safe retry behavior.
- A distributed lock expires while its owner is paused. Prevent the old owner from corrupting data.
- A downstream service slows down and upstream services start retrying. Design recovery.
- Two regions accept writes during a network partition. State the consistency trade-offs.

**Completion criteria**

You can distinguish a timeout from a failed operation, design safe retries, explain consistency choices, and recover from partial success across service boundaries.

## Phase 4 — Messaging and Event-Driven Architecture

**Priority:** P0. **Prerequisites:** Phase 3 fundamentals.

### 4.1 Messaging fundamentals

- [ ] Synchronous request-response versus asynchronous messaging
- [ ] Queues versus publish-subscribe
- [ ] Work queues and competing consumers
- [ ] Event notification versus event-carried state transfer
- [ ] Commands versus events
- [ ] Producers, consumers, brokers, and message envelopes
- [ ] Message keys, headers, payloads, and schemas
- [ ] Serialization and deserialization
- [ ] Schema evolution and compatibility
- [ ] Message size limits
- [ ] Ordering requirements and delivery latency
- [ ] Queue persistence and retention

### 4.2 Kafka architecture

- [ ] Brokers, topics, partitions, and replicas
- [ ] Leaders and followers
- [ ] Partition leadership and replication
- [ ] Replication factor and in-sync replicas (ISR)
- [ ] Producer acknowledgments and durability
- [ ] Producer batching, compression, and buffering
- [ ] Partition keys and key distribution
- [ ] Consumer groups and partition assignment
- [ ] Consumer offsets and offset commits
- [ ] Rebalancing and cooperative assignment
- [ ] Consumer lag and backlog growth
- [ ] Retention policies and log compaction
- [ ] Producer idempotence
- [ ] Kafka transactions and their scope
- [ ] Consumer throughput and parallelism limits
- [ ] Kafka capacity planning and partition sizing
- [ ] Broker disk, network, and replication bottlenecks
- [ ] Cluster expansion and partition reassignment
- [ ] Availability and recovery during broker failures

### 4.3 Delivery guarantees and processing correctness

- [ ] At-most-once delivery
- [ ] At-least-once delivery
- [ ] Exactly-once semantics within supported transactional boundaries
- [ ] Effectively-once business outcomes
- [ ] Duplicate detection and deduplication
- [ ] Offset commits before versus after processing
- [ ] Database commits versus offset commits
- [ ] Replay and recovery after consumer bugs
- [ ] Poison messages
- [ ] Dead-letter queues and dead-letter topics
- [ ] Retry topics, delayed retries, and retry scheduling
- [ ] Ordering across retries
- [ ] Per-key ordering
- [ ] Out-of-order events and stale updates
- [ ] Consumer crash and rebalance behavior

### 4.4 Reliable event publication

- [ ] Dual-write problem
- [ ] Transactional outbox pattern
- [ ] Polling outbox publishers
- [ ] CDC-based publication
- [ ] Outbox cleanup and retention
- [ ] Duplicate publication
- [ ] Event versioning and schema registries
- [ ] Inbox pattern and idempotent consumers
- [ ] Eventual consistency between database and consumers
- [ ] Recovery from publication gaps

### 4.5 Queue processing and workload distribution

- [ ] Background jobs versus domain events
- [ ] Queue processor architecture
- [ ] Job schedulers and delayed jobs
- [ ] Scheduled versus immediate execution
- [ ] Job leasing and visibility timeouts
- [ ] Claiming jobs safely under concurrency
- [ ] At-least-once task execution
- [ ] Retry limits and poison jobs
- [ ] Job priority and fairness
- [ ] Backlog sizing and drain-time estimation
- [ ] Worker autoscaling
- [ ] Queue age versus queue depth
- [ ] Workload isolation and tenant fairness
- [ ] Graceful worker shutdown and draining
- [ ] Replay, cancellation, and manual redrive
- [ ] Duplicate execution and business idempotency

### 4.6 Stream processing

- [ ] Event-time versus processing-time semantics
- [ ] Event-time and processing-time windows
- [ ] Tumbling, sliding, and session windows
- [ ] Late-arriving events and watermarks
- [ ] Stateful stream processing
- [ ] Stream joins and aggregations
- [ ] Checkpointing and recovery
- [ ] State stores
- [ ] Event-time ordering and out-of-order data
- [ ] Exactly-once processing boundaries
- [ ] Kafka Streams and comparable processing frameworks
- [ ] Batch processing versus streaming
- [ ] Reprocessing historical events

### 4.7 Fanout and large-scale event distribution

- [ ] Fanout-on-write versus fanout-on-read
- [ ] One-to-one, one-to-many, and one-to-all delivery
- [ ] Large recipient lists and recipient expansion
- [ ] Push versus pull delivery
- [ ] Consumer groups versus independent subscriptions
- [ ] Provider quotas and throttling
- [ ] Delivery receipts and status tracking
- [ ] Retry scheduling and dead-letter handling
- [ ] Batch processing and micro-batching
- [ ] Fanout bottlenecks and hot partitions
- [ ] Backlog recovery after an outage

**Practice exercises**

- Design a Kafka-backed background processing system.
- Estimate partitions and consumer capacity from measured throughput and message size.
- Design notification fanout for 10 million recipients.
- Design reliable database-to-event publication.
- Model backlog growth and drain time; handle replay, poison messages, and duplicate delivery.

**Completion criteria**

You can explain producer-to-broker-to-consumer flow, estimate capacity, prevent unsafe duplicate effects, preserve required ordering, and recover from consumer and broker failures.

## Phase 5 — Core Architecture Components

**Priority:** P1. **Prerequisites:** Phases 1–4.

### 5.1 API and service architecture

- [ ] API design and resource modeling
- [ ] REST versus RPC versus gRPC
- [ ] API versioning and backward compatibility
- [ ] Pagination, filtering, sorting, and bulk APIs
- [ ] Idempotent API design
- [ ] API gateways and reverse proxies
- [ ] Service discovery
- [ ] Client-side versus server-side load balancing
- [ ] Service-to-service communication
- [ ] Synchronous versus asynchronous boundaries
- [ ] Request validation and payload limits
- [ ] API quotas and usage limits
- [ ] Long-running operations and status APIs
- [ ] Webhooks, callback delivery, and signature verification
- [ ] API deprecation and consumer migration
- [ ] GraphQL and its trade-offs where relevant

### 5.2 Caching systems

- [ ] Cache-aside
- [ ] Read-through and write-through
- [ ] Write-behind and write-back
- [ ] Write-around
- [ ] Cache invalidation and consistency
- [ ] TTL selection
- [ ] Cache warming and preloading
- [ ] Cache stampedes and request coalescing
- [ ] Cache penetration and negative caching
- [ ] Hot keys and key distribution
- [ ] LRU, LFU, and TTL-based eviction
- [ ] Cache hit ratio and miss latency
- [ ] Local cache versus Redis
- [ ] Redis data structures and use cases
- [ ] Redis replication and persistence
- [ ] Redis eviction and memory sizing
- [ ] Redis Cluster, hash slots, and resharding
- [ ] Cache failure and database fallback
- [ ] Thundering herds after expiration
- [ ] Cache consistency for critical data

### 5.3 Object storage and file processing

- [ ] Object storage versus block and file storage
- [ ] Blob metadata and object identifiers
- [ ] Multipart and resumable uploads
- [ ] Pre-signed upload and download URLs
- [ ] Direct client-to-object-storage transfer
- [ ] Content validation and malware scanning
- [ ] Asynchronous media processing
- [ ] Thumbnails, transcoding, and derived assets
- [ ] Object versioning and lifecycle policies
- [ ] CDN integration
- [ ] Range requests and large downloads
- [ ] Checksums and integrity verification
- [ ] Metadata database versus object store
- [ ] Orphaned objects and cleanup
- [ ] Large-file transfer reliability

### 5.4 Search systems and indexing

- [ ] Relational queries versus full-text search
- [ ] Inverted indexes
- [ ] Tokenization, stemming, and analyzers
- [ ] Search relevance and ranking
- [ ] Elasticsearch/OpenSearch-style distributed search
- [ ] Index shards and replicas
- [ ] Write indexing versus query serving
- [ ] Asynchronous index updates
- [ ] Eventual consistency between database and search
- [ ] Index rebuilds and backfills
- [ ] Filtering, facets, and aggregations
- [ ] Fuzzy search and typo tolerance
- [ ] Search pagination and deep-pagination costs
- [ ] Index freshness and lag monitoring
- [ ] Search autocomplete and prefix matching

### 5.5 Notification systems

- [ ] Email, SMS, push, and in-app notifications
- [ ] Notification preferences and user opt-outs
- [ ] Template management and localization
- [ ] Recipient expansion and fanout
- [ ] Scheduled notifications
- [ ] Quiet hours and time-zone handling
- [ ] Provider quotas and rate limits
- [ ] Retry policy and delivery guarantees
- [ ] Idempotency and duplicate suppression
- [ ] Delivery, failure, and bounce tracking
- [ ] Notification prioritization
- [ ] Provider failover and fallback
- [ ] Bulk campaigns versus transactional messages
- [ ] Dead-letter handling and delivery reconciliation

### 5.6 Real-time communication

- [ ] Polling, long polling, SSE, and WebSockets
- [ ] Persistent connection management
- [ ] Heartbeats and idle timeouts
- [ ] Connection routing and sticky sessions
- [ ] Connection registries
- [ ] Online/offline presence
- [ ] Message delivery acknowledgments
- [ ] Reconnection and missed-message recovery
- [ ] Per-user and per-room fanout
- [ ] Typing indicators and ephemeral events
- [ ] Horizontal scaling of connection servers
- [ ] Backpressure for slow clients
- [ ] Ordering and delivery guarantees
- [ ] Mobile background connectivity constraints

### 5.7 Authentication and authorization

- [ ] Authentication versus authorization
- [ ] Sessions and cookies
- [ ] JWTs and token validation
- [ ] OAuth 2.0 and OpenID Connect
- [ ] Access and refresh token lifecycle
- [ ] Role-based access control (RBAC)
- [ ] Attribute-based access control (ABAC)
- [ ] Service identities and machine-to-machine authentication
- [ ] API keys and key rotation
- [ ] Tenant-scoped authorization
- [ ] Permission caching and revocation
- [ ] Rate limits by user, tenant, and credential
- [ ] Secrets management
- [ ] Audit logs and access reviews

### 5.8 Observability

- [ ] Logs, metrics, and distributed traces
- [ ] RED: rate, errors, duration
- [ ] USE: utilization, saturation, errors
- [ ] Correlation IDs and trace context propagation
- [ ] Trace sampling
- [ ] High-cardinality metric risks
- [ ] Histograms and latency percentiles
- [ ] Service dashboards and dependency maps
- [ ] Alert thresholds and actionable alerts
- [ ] Error budgets and alert fatigue
- [ ] Queue lag and consumer health
- [ ] Database pool saturation
- [ ] Business metrics versus infrastructure metrics
- [ ] Root-cause analysis and incident timelines
- [ ] SLO-based alerting

**Practice exercises**

- Design a search backend, secure file-upload platform, multi-channel notification service, and real-time chat connection layer.
- Explain which components are needed at small scale and which are introduced only when a measured bottleneck appears.

**Completion criteria**

You can choose components based on workload, consistency, security, and failure requirements rather than technology popularity.

## Phase 6 — Scalable Architecture Patterns

**Priority:** P1. **Prerequisites:** Phases 1–5.

### 6.1 Service decomposition and domain architecture

- [ ] Monolith, modular monolith, and microservices
- [ ] Domain-driven design (DDD) fundamentals
- [ ] Bounded contexts and aggregates
- [ ] Service boundaries and ownership
- [ ] Data ownership and database-per-service trade-offs
- [ ] Shared databases and coupling
- [ ] Synchronous versus event-driven service integration
- [ ] Strangler migration pattern
- [ ] Anti-corruption layers
- [ ] Distributed monolith failure modes
- [ ] Service proliferation and operational overhead

### 6.2 Common architecture patterns

- [ ] Layered architecture
- [ ] Hexagonal architecture and ports/adapters
- [ ] Clean architecture principles
- [ ] Event-driven architecture
- [ ] CQRS: Command Query Responsibility Segregation
- [ ] Event sourcing
- [ ] Saga orchestration and choreography
- [ ] Transactional outbox and inbox
- [ ] Materialized views and read models
- [ ] Backend-for-Frontend (BFF)
- [ ] API composition
- [ ] Bulkheads and circuit breakers
- [ ] Sidecar and ambassador patterns
- [ ] Strangler fig and incremental modernization
- [ ] Command bus and event bus trade-offs

### 6.3 Fanout, aggregation, and workload shaping

- [ ] Fanout-on-write versus fanout-on-read
- [ ] Push versus pull models
- [ ] Request aggregation and batching
- [ ] Scatter-gather queries
- [ ] MapReduce fundamentals
- [ ] Parallel execution and partial results
- [ ] Micro-batching
- [ ] Debouncing and coalescing
- [ ] Priority scheduling and fairness
- [ ] Workload isolation
- [ ] Cache precomputation
- [ ] Materialized aggregates
- [ ] Hot users, hot keys, and celebrity workloads

### 6.4 Scheduling and workflow orchestration

- [ ] Time-based scheduling
- [ ] Cron semantics and time zones
- [ ] Recurring schedules and daylight-saving transitions
- [ ] Delayed job execution
- [ ] Durable workflow state
- [ ] Lease-based job claiming
- [ ] Scheduler leader election
- [ ] Misfires and catch-up execution
- [ ] Duplicate schedule triggers
- [ ] Retries and compensation
- [ ] Workflow versioning
- [ ] Cancellation and pause/resume
- [ ] Long-running workflows
- [ ] Fairness across tenants
- [ ] Scheduler sharding and partitioning

### 6.5 Data pipelines and materialized views

- [ ] OLTP versus OLAP
- [ ] ETL versus ELT
- [ ] Batch versus streaming pipelines
- [ ] Data ingestion and validation
- [ ] CDC pipelines
- [ ] Data lake, warehouse, and lakehouse concepts
- [ ] Materialized views and aggregation tables
- [ ] Backfills and reprocessing
- [ ] Schema evolution across pipelines
- [ ] Data quality and reconciliation
- [ ] Event duplication and late-arriving data
- [ ] Data lineage and pipeline observability

### 6.6 Multi-tenant architecture

- [ ] Shared database and shared schema
- [ ] Shared database and tenant-specific schema
- [ ] Database-per-tenant
- [ ] Tenant routing and tenant metadata
- [ ] Isolation and noisy-neighbor protection
- [ ] Per-tenant quotas and rate limits
- [ ] Tenant-aware cache keys
- [ ] Tenant-specific encryption and secrets
- [ ] Fair resource allocation
- [ ] Tenant onboarding and offboarding
- [ ] Tenant migration and data residency
- [ ] Enterprise-specific customization

**Practice exercises**

- Design a multi-tenant SaaS backend, durable distributed scheduler, and news feed with extremely popular users.
- Compare a modular monolith with microservices for a growing product.
- Design a read model and explain how it stays consistent with the source of truth.

**Completion criteria**

You can explain why a pattern is necessary, the complexity it introduces, and when a simpler design is preferable.

## Phase 7 — Reliability, Availability, and Disaster Recovery

**Priority:** P1. **Prerequisites:** Distributed systems and core architecture.

### 7.1 Reliability engineering

- [ ] Availability, reliability, and durability
- [ ] SLI, SLO, and SLA design
- [ ] Error budgets and release policies
- [ ] Mean time to detect (MTTD)
- [ ] Mean time to recover (MTTR)
- [ ] Failure mode and effects analysis (FMEA)
- [ ] Fault trees and dependency analysis
- [ ] Single points of failure
- [ ] Redundancy and failure-domain isolation
- [ ] Graceful degradation
- [ ] Fail-open versus fail-closed decisions
- [ ] Reliability versus cost trade-offs
- [ ] Reliability of critical dependencies

### 7.2 High availability

- [ ] Active-passive architecture
- [ ] Active-active architecture
- [ ] Health checks and readiness checks
- [ ] Failover detection and promotion
- [ ] Load-balancer failure handling
- [ ] Redundant application and data tiers
- [ ] Quorum and replica availability
- [ ] Split-brain prevention
- [ ] Failover testing and failback
- [ ] Graceful shutdown and connection draining
- [ ] Failure isolation and blast-radius reduction
- [ ] Dependency degradation and fallback behavior

### 7.3 Disaster recovery

- [ ] Backup and restore strategies
- [ ] Full, incremental, and differential backups
- [ ] Point-in-time recovery
- [ ] Recovery time objective (RTO)
- [ ] Recovery point objective (RPO)
- [ ] Cross-zone and cross-region recovery
- [ ] Backup immutability and ransomware protection
- [ ] Restore validation and recovery drills
- [ ] Data corruption and accidental deletion recovery
- [ ] Replication versus backup
- [ ] Disaster recovery runbooks
- [ ] Recovery testing under realistic load

### 7.4 Capacity and resilience testing

- [ ] Load, stress, spike, and soak testing
- [ ] Capacity limits and saturation
- [ ] Fault injection and chaos engineering
- [ ] Dependency latency injection
- [ ] Slow consumers and growing backlogs
- [ ] Database failover testing
- [ ] Partial outage simulations
- [ ] Retry-storm testing
- [ ] Capacity headroom and emergency scaling
- [ ] Performance regression detection
- [ ] Recovery capacity after a prolonged outage
- [ ] Safe production experimentation

**Practice exercises**

- A database fails over with replication lag.
- A region becomes unavailable.
- A downstream dependency remains slow for 30 minutes.
- Define recovery strategies, data-loss implications, and availability trade-offs.

**Completion criteria**

You can quantify reliability targets, identify failure domains, explain recovery trade-offs, and design systems that remain useful during partial outages.

## Phase 8 — Security, Privacy, and Multi-Tenancy

**Priority:** P1. **Prerequisites:** API and architecture fundamentals.

### 8.1 Security fundamentals

- [ ] Security boundaries and trust zones
- [ ] Threat modeling and attack surfaces
- [ ] Least privilege and defense in depth
- [ ] Authentication, authorization, and identity propagation
- [ ] Zero-trust architecture fundamentals
- [ ] Network segmentation
- [ ] TLS in transit and encryption at rest
- [ ] Key management and rotation
- [ ] Secrets management
- [ ] Secure service-to-service communication
- [ ] Dependency and supply-chain security
- [ ] Secure defaults and fail-safe behavior

### 8.2 Application and API security

- [ ] OWASP Top 10 concepts
- [ ] Injection and input validation
- [ ] Broken access control and IDOR
- [ ] Authentication and session attacks
- [ ] CSRF, XSS, and CORS
- [ ] SSRF and unsafe URL fetching
- [ ] Replay attacks and request signing
- [ ] API abuse and credential stuffing
- [ ] Rate limiting and abuse detection
- [ ] Request size limits and resource exhaustion
- [ ] Secure file uploads and content validation
- [ ] Webhook signature validation
- [ ] Audit trails and security event monitoring

### 8.3 Data privacy and governance

- [ ] Data classification and sensitivity
- [ ] PII identification and minimization
- [ ] Data retention and deletion
- [ ] Encryption and key isolation
- [ ] Data residency and regional boundaries
- [ ] Tenant data isolation
- [ ] Access logging and auditability
- [ ] Data masking and redaction
- [ ] Backup retention and deletion obligations
- [ ] Privacy-preserving observability
- [ ] Regulatory requirements relevant to the product

### 8.4 Secure multi-tenant systems

- [ ] Tenant identity propagation
- [ ] Authorization at service and data layers
- [ ] Cross-tenant access prevention
- [ ] Tenant-scoped cache and search keys
- [ ] Resource quotas and noisy-neighbor controls
- [ ] Per-tenant encryption and key rotation
- [ ] Tenant onboarding, migration, and offboarding
- [ ] Isolation testing and security auditing

**Practice exercises**

- Design a multi-tenant SaaS platform.
- Prevent one customer from accessing another customer's data.
- Secure a public file-processing API.
- Explain how security controls affect performance and availability.

**Completion criteria**

You can identify the threat model, enforce authorization across the architecture, protect sensitive data, and explain the impact of security decisions.

## Phase 9 — Infrastructure, Deployment, and Production Operations

**Priority:** P1. **Prerequisites:** Foundational architecture knowledge.

### 9.1 Compute and infrastructure

- [ ] Virtual machines versus containers
- [ ] Container images and registries
- [ ] Kubernetes fundamentals
- [ ] Pods, deployments, services, and ingress
- [ ] Resource requests and limits
- [ ] CPU throttling and memory pressure
- [ ] Readiness, liveness, and startup probes
- [ ] Horizontal Pod Autoscaler (HPA)
- [ ] Cluster autoscaling
- [ ] Scheduling and placement constraints
- [ ] Stateful versus stateless workloads
- [ ] Persistent volumes and storage classes
- [ ] Availability zones and placement strategies
- [ ] Service meshes and their trade-offs
- [ ] Infrastructure as Code fundamentals

### 9.2 Deployment and release engineering

- [ ] Rolling deployments
- [ ] Blue-green deployments
- [ ] Canary releases
- [ ] Feature flags
- [ ] Progressive delivery and automated rollback
- [ ] Database migration compatibility
- [ ] Expand-and-contract schema changes
- [ ] Backward-compatible API and event evolution
- [ ] Zero-downtime deployment strategies
- [ ] Connection draining and graceful shutdown
- [ ] Rollback versus roll-forward recovery
- [ ] Release health checks and deployment gates

### 9.3 Observability and incident management

- [ ] Structured logging
- [ ] Metrics collection and dashboards
- [ ] Distributed tracing
- [ ] Trace and correlation context propagation
- [ ] RED and USE methodologies
- [ ] Service dependency maps
- [ ] SLO-based alerts
- [ ] Alert routing and escalation
- [ ] Incident response and severity
- [ ] Root-cause analysis
- [ ] Postmortems and corrective actions
- [ ] Cardinality and telemetry cost
- [ ] Sampling and data retention
- [ ] Business-level success and failure metrics

### 9.4 Performance engineering

- [ ] CPU and memory profiling
- [ ] Thread dumps and deadlock diagnosis
- [ ] Heap analysis and garbage collection
- [ ] Connection and thread-pool saturation
- [ ] Database query profiling
- [ ] JMeter and load-test design
- [ ] JMX metrics and JVM observability
- [ ] Latency distribution analysis
- [ ] Benchmark methodology and repeatability
- [ ] Warm-up and steady-state behavior
- [ ] Queueing and throughput bottlenecks
- [ ] Performance regression testing
- [ ] Profiling before optimization
- [ ] Coordinated omission and misleading load-test results

### 9.5 Cloud architecture and cost

- [ ] Compute, storage, and network cost models
- [ ] Regional and availability-zone selection
- [ ] Managed versus self-hosted services
- [ ] Egress and inter-region transfer costs
- [ ] Storage tiers and lifecycle policies
- [ ] Capacity reservation and autoscaling costs
- [ ] Cost of replicas and redundancy
- [ ] Observability and log-ingestion cost
- [ ] Cost per request, tenant, or transaction
- [ ] Resource tagging and chargeback
- [ ] FinOps and cost-performance trade-offs

### 9.6 Production operations

- [ ] On-call ownership and escalation
- [ ] Incident severity and communication
- [ ] Rollback and emergency mitigation
- [ ] Safe replay and reprocessing
- [ ] Operational readiness reviews
- [ ] Capacity reviews and growth forecasts
- [ ] Dependency health and vendor outages
- [ ] Runbook automation
- [ ] Data reconciliation after incidents
- [ ] Operational toil reduction

**Practice exercises**

- Diagnose a service with high p99 latency, saturated database connections, and rising Kafka consumer lag.
- Design a safe deployment for a schema change while old and new application versions run concurrently.
- Explain how dashboards, logs, and traces work together during an incident.

**Completion criteria**

You can connect architecture choices to deployment safety, observability, failure diagnosis, and ongoing operational cost.

## Phase 10 — Advanced Distributed Architecture

**Priority:** P2. **Prerequisites:** Core phases and applied designs.

### 10.1 Consensus and distributed coordination

- [ ] Leader election and terms/epochs
- [ ] Raft: leader election, log replication, and commitment
- [ ] Paxos fundamentals
- [ ] Quorums and majority intersection
- [ ] Split brain and fencing
- [ ] State-machine replication
- [ ] Consensus limitations under network partitions
- [ ] Coordination services and membership changes
- [ ] Distributed metadata and configuration
- [ ] Consensus versus ordinary replication

### 10.2 Multi-region systems

- [ ] Single-region multi-zone design
- [ ] Active-passive regional architecture
- [ ] Active-active regional architecture
- [ ] Global load balancing and traffic steering
- [ ] Regional data replication
- [ ] Cross-region latency and bandwidth
- [ ] Data locality and residency
- [ ] Region failover and failback
- [ ] Write routing and ownership
- [ ] Conflict detection and resolution
- [ ] Split-brain writes during isolation
- [ ] Global versus regional consistency
- [ ] Recovery objectives and regional capacity
- [ ] Disaster recovery testing

### 10.3 Conflict resolution and specialized consistency

- [ ] Last-write-wins and its limitations
- [ ] Version vectors and causal metadata
- [ ] Conflict-free replicated data types (CRDTs)
- [ ] Operational transformation versus CRDTs
- [ ] Offline-first synchronization
- [ ] Collaborative editing fundamentals
- [ ] Duplicate and out-of-order updates
- [ ] Deterministic conflict resolution
- [ ] Data reconciliation and merge policies

### 10.4 Advanced partitioning and distributed data

- [ ] Consistent hashing and virtual nodes
- [ ] Hot keys and hot partitions
- [ ] Shard splitting and merging
- [ ] Rebalancing with minimal disruption
- [ ] Distributed joins and aggregation
- [ ] Cross-shard transactions
- [ ] Global indexes
- [ ] Data locality
- [ ] Partition-aware routing
- [ ] Skew detection and mitigation
- [ ] Online resharding and migration

### 10.5 Specialized system architectures

- [ ] Distributed rate limiting
- [ ] Distributed ID generation: UUIDs and Snowflake-style IDs
- [ ] Time-series ingestion and downsampling
- [ ] Metrics collection and aggregation
- [ ] Large-scale log ingestion and indexing
- [ ] Search indexing and distributed retrieval
- [ ] Recommendation and ranking pipelines
- [ ] Fraud detection and streaming decisions
- [ ] Geospatial indexing and proximity queries
- [ ] Real-time location updates
- [ ] High-volume counters and approximate counting
- [ ] Bloom filters and probabilistic data structures
- [ ] HyperLogLog and cardinality estimation
- [ ] Approximate membership and frequency estimation
- [ ] Data compression and storage layout
- [ ] Content delivery and media transcoding

### 10.6 Emerging and optional topics

- [ ] Vector databases and approximate nearest-neighbor search
- [ ] Embedding generation and indexing pipelines
- [ ] Retrieval-augmented generation (RAG) architecture
- [ ] LLM inference latency, throughput, and batching
- [ ] Model serving and GPU capacity constraints
- [ ] AI workflow orchestration and asynchronous execution
- [ ] Tool-call reliability and idempotency
- [ ] AI evaluation, monitoring, and privacy
- [ ] Token budgets and cost optimization

**Practice exercises**

- Design a globally available key-value service.
- Design a globally distributed collaboration tool.
- Design a metrics ingestion platform.
- Design a vector search service and explain how its operational needs differ from relational search.

**Completion criteria**

You can explain when specialized coordination or consistency mechanisms are required, articulate their costs, and recognize when a conventional database or single-region design is sufficient.

## Phase 11 — Complete System Design Interview Problem Bank

**Priority:** P0/P1 applied mastery. **Prerequisites:** Apply knowledge from Phases 1–5, then add advanced topics as required.

For every problem, practice: requirements, NFRs, BOTE, APIs, data model, high-level architecture, critical deep dives, failure handling, consistency, scaling, security, operations, costs, alternatives, and unresolved risks.

### 11.1 Core interview designs

#### 1. URL shortener

- [ ] Short-code generation and collision handling
- [ ] Redirect latency and cache design
- [ ] Database key selection and uniqueness
- [ ] Expiration, custom aliases, and analytics
- [ ] Abuse prevention and capacity estimates

#### 2. Rate limiter

- [ ] Fixed window, sliding window, and token bucket
- [ ] Local versus distributed enforcement
- [ ] Atomic counters and concurrent requests
- [ ] Burst allowance and quota accuracy
- [ ] Redis failure and fallback policies

#### 3. Notification delivery system

- [ ] Scheduled campaigns and recipient expansion
- [ ] Queue partitioning and worker autoscaling
- [ ] Provider rate limits and retries
- [ ] Delivery tracking, deduplication, and preferences
- [ ] Traffic spikes and backlog recovery

#### 4. WhatsApp / chat application

- [ ] WebSocket gateways and connection routing
- [ ] Conversation storage and message ordering
- [ ] Online presence and offline delivery
- [ ] Delivery receipts and reconnect recovery
- [ ] Group chat fanout and hot conversations

#### 5. News feed

- [ ] Fanout-on-write versus fanout-on-read
- [ ] Celebrity users and hot keys
- [ ] Feed ranking and materialized timelines
- [ ] Pagination and freshness
- [ ] Cache invalidation and feed updates

#### 6. YouTube / video streaming

- [ ] Upload and transcoding pipelines
- [ ] Adaptive bitrate streaming
- [ ] CDN caching and origin protection
- [ ] Metadata, playback authorization, and thumbnails
- [ ] Storage growth and content distribution

### 11.2 Transactions, scheduling, and workflow systems

#### 7. Distributed task scheduler

- [ ] Durable job state and execution leases
- [ ] Recurring schedules and time-zone handling
- [ ] Leader election and scheduler sharding
- [ ] Retry policies, duplicate execution, and cancellation
- [ ] Worker autoscaling and fairness

#### 8. Ticket booking system

- [ ] Inventory reservation and temporary holds
- [ ] Concurrent requests for the same seat
- [ ] Transaction boundaries and overselling prevention
- [ ] Payment failure and reservation expiry
- [ ] Hot inventory and flash-sale traffic

#### 9. Ride-hailing system

- [ ] Driver location updates and geospatial lookup
- [ ] Nearby-driver matching
- [ ] Trip state transitions and assignment conflicts
- [ ] Real-time communication
- [ ] Location freshness and high-volume updates

#### 10. File storage and synchronization

- [ ] Metadata versus object storage
- [ ] Chunked uploads and resumable transfers
- [ ] Versioning and concurrent edits
- [ ] Change detection and synchronization
- [ ] Conflict resolution and sharing permissions

#### 11. Payment processing system

- [ ] Idempotent payment APIs
- [ ] Double-charge prevention
- [ ] Ledger entries and atomicity
- [ ] Payment provider timeouts and reconciliation
- [ ] Refunds, webhooks, and state transitions

### 11.3 Search, data, and observability systems

#### 12. Search autocomplete

- [ ] Prefix indexes and tries
- [ ] Ranking and popular queries
- [ ] Caching and update propagation
- [ ] Freshness and low-latency retrieval

#### 13. Metrics monitoring platform

- [ ] High-volume ingestion
- [ ] Time-series storage and aggregation
- [ ] Cardinality control
- [ ] Retention and alert evaluation

#### 14. Web crawler

- [ ] URL frontier and deduplication
- [ ] Politeness and crawl scheduling
- [ ] Distributed workers and content extraction
- [ ] Retries, prioritization, and recrawling

#### 15. Large-scale logging pipeline

- [ ] Ingestion and buffering
- [ ] Partitioning and indexing
- [ ] Retention, backpressure, and replay
- [ ] Query latency and cost

#### 16. API analytics platform

- [ ] Event ingestion and dimensional aggregation
- [ ] Approximate counting and late data
- [ ] Query serving and retention

#### 17. Recommendation system

- [ ] Candidate generation and ranking
- [ ] Feature freshness
- [ ] Offline training versus online serving

#### 18. Fraud detection pipeline

- [ ] Streaming signals and decision latency
- [ ] Rule evaluation and model serving
- [ ] False-positive trade-offs

#### 19. Distributed ID generator

- [ ] Uniqueness and ordering
- [ ] Coordination, clock skew, throughput, and ID layout

#### 20. Feature flag service

- [ ] Low-latency evaluation and propagation
- [ ] Caching, safe defaults, and rollout controls

#### 21. Audit log platform

- [ ] Immutability, ordering, and access control
- [ ] Retention, integrity verification, and auditability

### 11.4 Additional senior-level designs

#### 22. Inventory and flash-sale platform

- [ ] Atomic reservations and overselling prevention
- [ ] Hot keys, admission control, and queueing

#### 23. Banking ledger

- [ ] Double-entry accounting and immutable entries
- [ ] Reconciliation and transaction correctness

#### 24. Hotel or airline reservation

- [ ] Availability, holds, expiry, and concurrent booking
- [ ] Compensation and payment integration

#### 25. Collaborative document editor

- [ ] Concurrent updates and synchronization
- [ ] CRDT/OT fundamentals and offline clients

#### 26. Multi-tenant SaaS platform

- [ ] Isolation, quotas, data placement, and noisy neighbors
- [ ] Tenant migration and access boundaries

#### 27. Payment reconciliation platform

- [ ] Settlement files and mismatch detection
- [ ] Idempotent reprocessing and auditability

#### 28. Job execution platform

- [ ] Sandboxing and resource limits
- [ ] Scheduling, retries, and worker isolation

#### 29. E-commerce checkout

- [ ] Cart consistency, pricing, inventory, and payments
- [ ] Saga and recovery

#### 30. Global configuration service

- [ ] Versioning, propagation, caching, and consistency
- [ ] Rollback and safe defaults

#### 31. Webhook delivery platform

- [ ] Durable delivery, signatures, retries, and tenant isolation
- [ ] Replay and per-destination failure handling

#### 32. API gateway platform

- [ ] Routing, authentication, rate limiting, and circuit breaking
- [ ] Configuration distribution and availability

#### 33. Global key-value store

- [ ] Partitioning, replication, and consistency
- [ ] Quorum behavior and failure recovery

**Completion criteria**

You can independently design an unfamiliar system, justify major components, identify the first likely bottleneck, and adapt the architecture when constraints change.

## Phase 12 — Senior-Level Mock Interviews and Architectural Judgment

**Priority:** P0 final validation across the roadmap.

### 12.1 Interview execution

- [ ] Clarify ambiguous requirements before designing
- [ ] Prioritize functional requirements
- [ ] Define measurable non-functional requirements
- [ ] Identify important user workflows
- [ ] Estimate traffic, storage, and capacity
- [ ] Define APIs and data models
- [ ] Draw a clear high-level architecture
- [ ] Explain data flow through the system
- [ ] Identify the critical path and likely bottleneck
- [ ] Deep-dive into the most challenging components
- [ ] Discuss consistency, durability, and availability
- [ ] Explain retries, duplicate processing, and failure recovery
- [ ] Compare alternatives and justify trade-offs
- [ ] Adapt when the interviewer introduces new constraints
- [ ] Summarize the design and remaining risks

### 12.2 Senior-level follow-up questions

For every architecture, be ready to answer:

- What happens if traffic increases 10x?
- What is the first bottleneck?
- What happens when the database or message broker fails?
- Can the system lose, reorder, or duplicate work?
- How does it recover after a prolonged outage?
- What consistency guarantee does the user receive?
- How do you migrate the schema or architecture without downtime?
- What metrics prove that the system is healthy?
- Which components are unnecessary at initial scale?
- What changes if the latency requirement becomes stricter?
- What is the most expensive component, and why?
- What operational burden does the design introduce?

### 12.3 Mock interview scorecard

Score each dimension from 1 to 5 and support the score with evidence.

- [ ] Requirement clarification: scope, constraints, measurable targets
- [ ] Architecture: components that directly solve the stated problem
- [ ] Data modeling: schemas, indexes, and access patterns
- [ ] Scalability: traffic, capacity, and bottlenecks
- [ ] Distributed systems: consistency and partial failures
- [ ] Reliability: retries, recovery, and graceful degradation
- [ ] Trade-offs: viable alternatives and explicit costs
- [ ] Communication: structured reasoning and responsiveness

**Completion criteria**

You can sustain a 45–60 minute design discussion, defend important trade-offs, respond to changing constraints, and identify what still needs validation.

## Cross-cutting topics — Revisit throughout the roadmap

### A. Data correctness and lifecycle

- [ ] Unique identifiers and idempotency keys
- [ ] Duplicate detection and deduplication windows
- [ ] Ordering and versioning
- [ ] Data reconciliation and integrity checks
- [ ] Retention, archival, and deletion
- [ ] Data migrations and backfills
- [ ] Event replay and historical corrections
- [ ] Auditability and provenance
- [ ] Clock skew and timestamp-based ordering
- [ ] Schema and event compatibility

### B. Performance and resource management

- [ ] CPU, memory, disk, and network bottlenecks
- [ ] Thread pools and connection pools
- [ ] Queueing theory and saturation
- [ ] Request fanout and amplification
- [ ] Batching and compression
- [ ] Resource isolation
- [ ] Cache sizing and memory pressure
- [ ] Load shedding and admission control
- [ ] Tail latency and head-of-line blocking
- [ ] Cost per operation and capacity headroom

### C. Migration and evolution

- [ ] Monolith-to-modular-monolith migration
- [ ] Monolith-to-microservices migration
- [ ] Database migration and dual-write risks
- [ ] Expand-and-contract schema evolution
- [ ] Event versioning and consumer compatibility
- [ ] Data backfills and consistency verification
- [ ] Shadow traffic and canary validation
- [ ] Rollback and roll-forward plans
- [ ] Gradual traffic migration
- [ ] Safe removal of legacy dependencies

### D. Operational ownership

- [ ] SLOs and error budgets
- [ ] Capacity forecasting
- [ ] Runbooks and escalation
- [ ] Incident response
- [ ] Postmortems
- [ ] Disaster recovery drills
- [ ] Deployment safety
- [ ] Configuration management
- [ ] Cost and resource utilization reviews
- [ ] Operational toil reduction

### E. Java and backend engineering connections

- [ ] JVM memory, heap, garbage collection, and allocation pressure
- [ ] Thread pools, executors, and bounded task queues
- [ ] Blocking versus non-blocking I/O
- [ ] Connection pool sizing
- [ ] Timeout and deadline propagation
- [ ] Thread safety and shared mutable state
- [ ] JVM profiling and thread dumps
- [ ] JMX metrics and service health
- [ ] Service lifecycle and graceful shutdown
- [ ] Kafka client configuration and consumer lifecycle
- [ ] PostgreSQL connection management and transaction boundaries
- [ ] Redis client pooling and timeout behavior
- [ ] Load testing, profiling, and performance regression analysis

## Recommended learning sequence

1. Foundations and BOTE
2. Database design and internals
3. Distributed systems correctness
4. Messaging and Kafka
5. Core components and scalable architecture patterns
6. Reliability, security, and operations
7. Advanced distributed architecture
8. Complete system design problems
9. Mock interviews and targeted revision

This is a dependency sequence, not a deadline-driven schedule. Move forward based on demonstrated understanding.

## Mastery rule for every topic

1. **Understand:** Explain the concept and the problem it solves.
2. **Apply:** Use it in a practical architecture or engineering exercise.
3. **Defend:** Compare alternatives and explain trade-offs.
4. **Troubleshoot:** Diagnose behavior under overload, partial failure, and changing requirements.

Mark a topic as mastered only after demonstrating all four levels. Track weak concepts and revisit them with new examples.

## Initial learning tracker

- Back-of-the-envelope estimation: practiced; continue with harder scenarios and validate assumptions.
- PostgreSQL execution plans and indexing: introduced; deepen through exercises and query-plan interpretation.
- Distributed systems fundamentals: assess through targeted questions.
- Kafka architecture and reliability: practical background exists; interview depth to assess.
- Full system design interviews: roadmap defined; mock interviews pending.

## Final readiness checklist

- [ ] Clarify requirements and define measurable SLOs
- [ ] Calculate traffic, storage, bandwidth, and capacity
- [ ] Design schemas and justify indexes from query patterns
- [ ] Explain consistency, retries, idempotency, and partial failures
- [ ] Design Kafka processing with ordering, replay, and recovery
- [ ] Identify bottlenecks and propose evidence-based optimizations
- [ ] Compare alternatives using cost, complexity, and reliability
- [ ] Complete a system design and defend it under interviewer challenges

Use this document as the master syllabus. Individual lessons, practice attempts, weak concepts, and mock interview feedback can be tracked separately as preparation progresses.

## Lesson pages (in Notion)

- [Lesson 1 — Functional Requirements & Core User Workflows](https://grizzly-satin-3d9.notion.site/3f83a456da2681f5812bee9e09e19d94)
- [Lesson 2 — Non-Functional Requirements (NFRs)](https://grizzly-satin-3d9.notion.site/3fa3a456da2681218c18f79476a9e03e)
- [Lesson 3 — Latency, Throughput, Availability, Durability, Consistency, Security & Cost Targets](https://grizzly-satin-3d9.notion.site/4003a456da26813f8cd8ffd346135ef1)
- [Lesson 4 — Scope, Exclusions, Assumptions & Constraints](https://grizzly-satin-3d9.notion.site/4003a456da268111ab3ddd75f8007165)
- [Lesson 5 — User Personas, Actors, and Access Patterns](https://grizzly-satin-3d9.notion.site/4003a456da2681d6bf83fc45e933a060)
- [Lesson 6 — Workload Types and Bottleneck Analysis](https://grizzly-satin-3d9.notion.site/4013a456da2681109860e7516d6a4c7f)
- [Lesson 7 — Traffic Distribution, Peak Patterns, Seasonality & Burst Behavior](https://grizzly-satin-3d9.notion.site/4013a456da26814bb77ee9d3aeec4b7c)
- [Lesson 8 — SLI, SLO & SLA](https://grizzly-satin-3d9.notion.site/4013a456da2681b98002ffe31cbd4b5d)
- [Lesson 9 — Hard Requirements vs. Negotiable Targets](https://grizzly-satin-3d9.notion.site/4013a456da26816287a0ce635565a2e2)
- [Lesson 10 — Requirement Prioritization Under Interview Time Constraints](https://grizzly-satin-3d9.notion.site/4013a456da2681d494c2c59ad9c15c7a)
- [Lesson 11 — Latency vs Throughput](https://grizzly-satin-3d9.notion.site/4073a456da268156bb8cd40eb8fd0b6a)
- [Lesson 12 — Average, Median, p90, p95, p99 & Tail Latency](https://grizzly-satin-3d9.notion.site/4093a456da2681378f0fd82e01d44297)
- [Lesson 13 — Concurrency vs Request Rate](https://grizzly-satin-3d9.notion.site/4093a456da2681089412c45e189d353d)
- [Lesson 14 — Little’s Law: Concurrency, Throughput & Latency](https://grizzly-satin-3d9.notion.site/4093a456da26813f989eeddadc1cb0b5)
- [Lesson 15 — Synchronous vs Asynchronous Execution (Production & Java)](https://grizzly-satin-3d9.notion.site/40a3a456da268192a234faba5b01ea6d)
- [Lesson 16 — CPU-bound, Memory-bound, I/O-bound & Network-bound Workloads](https://grizzly-satin-3d9.notion.site/40a3a456da26816d9ed7d63b387d454a)
- [Lesson 17 — Queueing Delay, Saturation & Utilization](https://grizzly-satin-3d9.notion.site/40a3a456da268123affbdc1b475cdc98)
