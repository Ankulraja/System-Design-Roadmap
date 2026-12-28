# System design topics for interviews

The tracker app reads this file. Each topic has a level. Lines under a topic show what it covers from the full list in ROADMAP.md.
"Split from" means one long line was divided into separate topics.
After editing, run: node scripts/build-data.mjs

## Phase 1 — System Design Foundations

### 1.1 Requirements

- [Beginner] Functional requirements and core user flows
  - Functional requirements and core user workflows
  - Identify important user workflows
- [Beginner] Non-functional requirements
  - Non-functional requirements (NFRs)
  - Define measurable non-functional requirements
- [Beginner] Scope, assumptions, and constraints
  - Scope, exclusions, assumptions, and constraints
  - Hard requirements versus negotiable targets
- [Beginner] Users, actors, and access patterns
  - User personas, actors, and access patterns
- [Beginner] Read-heavy versus write-heavy systems
  - Read-heavy, write-heavy, compute-heavy, and storage-heavy workloads
  - Read/write ratios and operation mix
- [Beginner] Prioritizing requirements in an interview
  - Requirement prioritization under interview time constraints
  - Prioritize functional requirements

### 1.2 Quality targets

- [Beginner] Latency
  - Split from: Latency, throughput, availability, durability, consistency, security, and cost targets
  - Split from: Latency versus throughput
- [Beginner] Throughput
  - Split from: Latency, throughput, availability, durability, consistency, security, and cost targets
  - Split from: Latency versus throughput
- [Beginner] Availability and the nines
  - Split from: Latency, throughput, availability, durability, consistency, security, and cost targets
  - Availability, reliability, and durability
- [Beginner] Durability
  - Split from: Latency, throughput, availability, durability, consistency, security, and cost targets
  - Consistency versus durability
- [Beginner] Strong versus eventual consistency
  - Split from: Latency, throughput, availability, durability, consistency, security, and cost targets
  - Strong consistency versus eventual consistency
- [Beginner] Security basics in a design
  - Split from: Latency, throughput, availability, durability, consistency, security, and cost targets
  - Security boundaries and trust zones
  - Least privilege and defense in depth
- [Beginner] Cost as a design constraint
  - Split from: Latency, throughput, availability, durability, consistency, security, and cost targets
  - Reliability versus cost trade-offs
- [Intermediate] SLI, SLO, and SLA
  - Service-level indicators (SLIs), objectives (SLOs), and agreements (SLAs)
  - SLI, SLO, and SLA design
  - SLOs and error budgets
- [Intermediate] Error budgets
  - Error budgets and release policies
  - Error budgets and alert fatigue

### 1.3 Performance

- [Beginner] Average versus p50, p95, and p99
  - Split from: Average, median, p90, p95, p99, and tail latency
  - Latency distribution analysis
  - Histograms and latency percentiles
- [Intermediate] Tail latency and head-of-line blocking
  - Split from: Average, median, p90, p95, p99, and tail latency
  - Head-of-line blocking
  - Tail latency and head-of-line blocking
- [Beginner] Concurrency versus request rate
  - Concurrency versus request rate
- [Intermediate] Little's Law
  - Little's Law: concurrency, throughput, and latency
- [Beginner] Synchronous versus asynchronous processing
  - Synchronous versus asynchronous execution
  - Synchronous versus asynchronous communication
  - Synchronous versus asynchronous boundaries
- [Beginner] CPU-bound versus I/O-bound work
  - CPU-bound, memory-bound, I/O-bound, and network-bound workloads
  - CPU, memory, disk, and network bottlenecks
- [Intermediate] Queueing, utilization, and saturation
  - Queueing delay, saturation, and utilization
  - Queueing and throughput bottlenecks
  - Queueing theory and saturation
- [Intermediate] Latency budget across services
  - End-to-end latency budgets across service calls
- [Intermediate] Finding the bottleneck
  - Throughput ceilings, parallelism, and diminishing returns
  - Bottleneck identification and end-to-end capacity
  - Identify bottlenecks and propose evidence-based optimizations

### 1.4 Scaling

- [Beginner] Vertical versus horizontal scaling
  - Vertical versus horizontal scaling
  - Scale-up and scale-out limits
- [Beginner] Stateless versus stateful services
  - Stateless versus stateful services
  - Stateful versus stateless workloads
- [Beginner] Load balancing
  - Split from: Load balancing, health checks, and unhealthy instance removal
- [Beginner] Load balancing algorithms
  - Round-robin, least-connections, weighted routing, and consistent-hash routing
- [Beginner] Health checks
  - Split from: Load balancing, health checks, and unhealthy instance removal
  - Health checks and readiness checks
- [Intermediate] Autoscaling
  - Autoscaling signals, cooldowns, and scaling lag
  - Horizontal Pod Autoscaler (HPA)
  - Cluster autoscaling
- [Intermediate] Capacity planning and headroom
  - Capacity headroom and overload behavior
  - Capacity planning and safety margins
  - Scaling application, database, cache, and queue tiers independently
  - Capacity limits and saturation
  - Capacity headroom and emergency scaling
  - Capacity reviews and growth forecasts
  - Cost per operation and capacity headroom
  - Capacity forecasting

### 1.5 Networking

- [Beginner] DNS
  - DNS resolution, caching, and propagation
- [Beginner] TCP versus UDP
  - TCP, UDP, connection establishment, and retransmission basics
- [Beginner] TLS and HTTPS
  - TLS and HTTPS
- [Beginner] HTTP methods and status codes
  - HTTP methods, status codes, headers, and semantics
- [Intermediate] HTTP/1.1, HTTP/2, and HTTP/3
  - HTTP/1.1, HTTP/2, and HTTP/3 at an architectural level
- [Intermediate] Connection reuse and keep-alive
  - Keep-alive and connection reuse
- [Beginner] Forward proxy versus reverse proxy
  - Reverse proxies and forward proxies
- [Intermediate] Layer 4 versus Layer 7 load balancing
  - Layer 4 versus Layer 7 load balancing
- [Beginner] REST versus gRPC
  - REST, RPC, and gRPC
  - REST versus RPC versus gRPC
- [Beginner] Polling, long polling, SSE, and WebSockets
  - WebSockets, Server-Sent Events (SSE), and long polling
  - Polling, long polling, SSE, and WebSockets

### 1.6 Caching basics

- [Beginner] Why caching helps and hit ratio
  - Why caching helps and what cache hit ratio means
  - Cache hit ratio and miss latency
- [Beginner] Where to cache: browser, CDN, application, database
  - Local versus distributed caches
  - Browser, application, database, and CDN caching
  - Local cache versus Redis
- [Beginner] CDN and edge caching
  - Static versus dynamic content delivery
  - Geographic distribution and CDN edge caching
  - CDN integration

### 1.7 Estimation

- [Beginner] Traffic: daily users to requests per second
  - Daily active users and requests per user
  - Average and peak requests per second (RPS)
- [Beginner] Peak traffic and bursts
  - Traffic distribution, peak patterns, seasonality, and burst behavior
  - Peak multipliers, bursts, and seasonal load
- [Beginner] Storage estimate
  - Storage per day, month, and year
  - Index, metadata, replication, and operational storage overhead
  - Retention, deletion, archival, and growth projections
- [Beginner] Bandwidth estimate
  - Network latency, bandwidth, and egress
  - Payload size, request/response bandwidth, and protocol overhead
- [Beginner] Cache memory estimate
  - Memory and cache sizing
  - Redis eviction and memory sizing
  - Cache sizing and memory pressure
- [Intermediate] Server count estimate
  - Server capacity and instance count
- [Intermediate] Kafka partition and consumer estimate
  - Requests per second versus messages per second
  - Kafka partition and consumer capacity estimates
  - Kafka capacity planning and partition sizing
- [Intermediate] Queue backlog and drain time
  - Queue backlog and drain-time estimates
  - Backlog sizing and drain-time estimation
- [Beginner] Rounding, units, and stating assumptions
  - Unit conversion and order-of-magnitude checks
  - Explicit assumptions, uncertainty ranges, and safety margins

## Phase 2 — Database Design and Internals

### 2.1 Data modeling

- [Beginner] Entities and relationships
  - Entities, relationships, and cardinality
  - One-to-one, one-to-many, and many-to-many relationships
  - Join tables and association entities
- [Beginner] Normalization
  - Relational modeling and normalization
  - First, second, and third normal forms
- [Beginner] Denormalization
  - Denormalization and deliberate data duplication
- [Beginner] Primary and foreign keys
  - Primary, foreign, natural, and surrogate keys
  - Unique, check, and referential-integrity constraints
- [Beginner] Modeling from access patterns
  - Access-pattern-driven data modeling
  - Data access patterns and query flexibility
  - Data modeling: schemas, indexes, and access patterns
- [Beginner] Soft delete versus hard delete
  - Soft deletes versus hard deletes
- [Intermediate] Audit history and immutable records
  - Audit history and immutable records
  - Auditability and provenance

### 2.2 SQL performance

- [Intermediate] How a SQL query runs
  - SQL query execution lifecycle: parse, plan, optimize, execute
- [Intermediate] Reading EXPLAIN ANALYZE
  - Cardinality estimation and table statistics
  - Estimated rows versus actual rows
  - Query plan cost versus actual execution time
  - PostgreSQL EXPLAIN and EXPLAIN ANALYZE
  - BUFFERS, WAL, planning time, execution time, loops, and row estimates
- [Intermediate] Sequential, index, and index-only scans
  - Sequential scans, index scans, and index-only scans
  - When a sequential scan is appropriate versus problematic
  - When the optimizer chooses a sequential scan despite an index
- [Intermediate] Join types: nested loop, hash, and merge
  - Nested-loop, hash, and merge joins
  - Join order and selectivity
- [Beginner] N+1 query problem
  - N+1 query problems
- [Beginner] Offset versus cursor pagination
  - Offset pagination versus keyset pagination
  - Search pagination and deep-pagination costs
- [Intermediate] Slow query diagnosis
  - Slow-query logs and workload analysis
  - Database query profiling

### 2.3 Indexing

- [Beginner] How a B-tree index works
  - Split from: B-tree, hash, GIN, GiST, and BRIN index use cases
- [Intermediate] Hash, GIN, and BRIN indexes
  - Split from: B-tree, hash, GIN, GiST, and BRIN index use cases
- [Intermediate] Clustered versus non-clustered indexes
  - Clustered versus nonclustered indexing concepts
- [Intermediate] Composite indexes and column order
  - Composite indexes and column ordering
  - Leftmost-prefix behavior
  - Equality and range predicates
- [Intermediate] Covering indexes
  - Covering indexes and index-only scans
- [Intermediate] Partial and expression indexes
  - Partial and expression indexes
- [Beginner] Unique indexes and constraints
  - Unique indexes and constraints
  - Unique constraints as concurrency safeguards
- [Beginner] Choosing indexes from query patterns
  - Index selectivity and cardinality
  - Sorting and index-supported ordering
  - Design schemas and justify indexes from query patterns
- [Intermediate] Write cost of indexes
  - Index write amplification
  - Over-indexing and unused indexes
  - Index design for high-write workloads

### 2.4 Transactions and concurrency

- [Beginner] ACID
  - ACID properties and transaction boundaries
- [Intermediate] Isolation levels
  - Read uncommitted, read committed, repeatable read, and serializable
  - PostgreSQL isolation behavior
- [Intermediate] Dirty, non-repeatable, and phantom reads
  - Dirty reads, non-repeatable reads, and phantom reads
- [Advanced] Lost updates and write skew
  - Lost updates and write skew
- [Intermediate] Optimistic versus pessimistic locking
  - Optimistic versus pessimistic locking
  - Optimistic concurrency control and version columns
  - Optimistic concurrency control
- [Intermediate] Row locks, table locks, and lock waits
  - Row-level and table-level locks
  - Transaction duration and contention
  - Lock waits and long-running transactions
- [Intermediate] Deadlocks
  - Deadlocks and lock ordering
  - Lock contention and deadlocks
- [Intermediate] MVCC
  - MVCC and snapshots
- [Intermediate] Atomic and conditional updates
  - Atomic updates and conditional writes
  - Compare-and-set operations

### 2.5 Choosing a database

- [Beginner] SQL versus NoSQL
  - Relational databases and structured transactions
  - Relational joins versus application-managed relationships
  - Partitioning models and operational complexity
  - Choose a database based on workload, not trend
- [Beginner] Key-value databases
  - Key-value databases
- [Beginner] Document databases
  - Document databases
- [Intermediate] Wide-column databases
  - Wide-column databases
- [Intermediate] Graph databases
  - Graph databases
- [Intermediate] Time-series databases
  - Time-series databases
- [Beginner] Database versus search engine
  - Search-oriented indexes
  - Relational queries versus full-text search

### 2.6 Replication and sharding

- [Beginner] Primary-replica replication
  - Primary-replica architecture
  - Primary-backup replication
- [Beginner] Read replicas
  - Read replicas and read/write routing
  - Read/write workload isolation
- [Intermediate] Synchronous versus asynchronous replication
  - Synchronous and asynchronous replication
  - Synchronous versus asynchronous replication
- [Intermediate] Replication lag and stale reads
  - Replication lag and stale reads
  - Stale reads and reconciliation
- [Intermediate] Failover and promotion
  - Failover and promotion
  - Failover detection and promotion
  - Failover testing and failback
  - Database failover testing
- [Intermediate] Partitioning: range, list, and hash
  - Range-based, list-based, and hash-based partitioning
- [Intermediate] Sharding and choosing a shard key
  - Range, hash, geographic, and directory-based sharding
  - Shard key selection and cardinality
  - Partition-aware routing
- [Intermediate] Sharding versus partitioning
  - Table partitioning versus distributed sharding
- [Intermediate] Hot shards and hot partitions
  - Hot shards and uneven distribution
  - Fanout bottlenecks and hot partitions
  - Hot keys and hot partitions
  - Skew detection and mitigation
- [Intermediate] Consistent hashing
  - Consistent hashing and virtual nodes
  - Consistent hashing and virtual nodes
- [Advanced] Cross-shard queries and transactions
  - Cross-shard queries and transactions
  - Distributed joins and aggregation
  - Cross-shard transactions
- [Advanced] Resharding and rebalancing
  - Resharding and data migration
  - Rebalancing and shard placement
  - Shard splitting and merging
  - Rebalancing with minimal disruption
  - Online resharding and migration
- [Advanced] Secondary indexes across shards
  - Global secondary indexes
  - Global indexes

### 2.7 Running a database

- [Intermediate] Connection pooling
  - Database connection and pool sizing
  - Connection pooling and pool sizing
  - Connection exhaustion and connection storms
  - Database pool saturation
  - Connection pool sizing
  - PostgreSQL connection management and transaction boundaries
- [Intermediate] Zero-downtime schema changes
  - Schema evolution and backward compatibility
  - Database migrations and online schema changes
  - Database migration compatibility
  - Expand-and-contract schema changes
  - Expand-and-contract schema evolution
- [Intermediate] Batch writes
  - Bulk inserts and batch updates
- [Intermediate] Data retention and archiving
  - Data lifecycle, retention, and deletion
  - Data retention, archiving, and deletion
  - Retention, archival, and deletion
- [Intermediate] When a database needs to scale
  - Database CPU, memory, disk IOPS, and storage throughput
  - Database capacity limits and scaling triggers

## Phase 3 — Distributed Systems Fundamentals

### 3.1 Foundations

- [Beginner] Partial failures in distributed systems
  - Distributed processes, nodes, and communication
  - Partial failures versus complete failures
  - End-to-end correctness across service boundaries
- [Intermediate] Network partitions
  - Split from: Network partitions and message loss
- [Intermediate] Lost, duplicated, and reordered messages
  - Split from: Network partitions and message loss
  - Message delay, duplication, loss, and reordering
- [Beginner] Redundancy and single points of failure
  - Fault tolerance and redundancy
  - Single points of failure
  - Reliability of critical dependencies
  - Redundant application and data tiers
- [Intermediate] Failure detection and heartbeats
  - Failure detection and its limitations
- [Intermediate] Failure domains and blast radius
  - Failure domains and blast radius
  - Redundancy and failure-domain isolation
  - Failure isolation and blast-radius reduction
- [Advanced] Clock skew and ordering events
  - Independent clocks and clock skew
  - Wall-clock time versus monotonic time
  - Clock skew and timestamp-based ordering

### 3.2 CAP and consistency

- [Beginner] CAP theorem
  - Consistency, availability, and partition tolerance
  - CAP theorem and practical limitations
- [Intermediate] Strong consistency and linearizability
  - Strong consistency and linearizability
- [Intermediate] Eventual consistency
  - Eventual consistency
  - Eventual consistency between services
  - Eventual consistency between database and consumers
- [Intermediate] Read-your-writes and monotonic reads
  - Read-your-writes and monotonic reads
  - Client-visible consistency guarantees
- [Intermediate] Quorum reads and writes
  - Quorum reads and writes
  - Quorum-based decisions
  - Quorum and replica availability
  - Quorums and majority intersection
- [Intermediate] Choosing consistency for each operation
  - Consistency requirements by business operation
  - Discuss consistency, durability, and availability
- [Advanced] Causal consistency
  - Causal consistency
- [Advanced] Read repair and hinted handoff
  - Read repair and hinted handoff concepts

### 3.3 Coordination

- [Intermediate] Leader election
  - Leader election
  - Scheduler leader election
  - Leader election and terms/epochs
- [Intermediate] Coordination services: ZooKeeper and etcd
  - Membership changes and node failure
  - Coordination services and trade-offs
  - Coordination services and membership changes
  - Distributed metadata and configuration
- [Advanced] Leader-based versus leaderless replication
  - Leader-follower and leaderless designs
- [Advanced] Split brain and fencing tokens
  - Split-brain scenarios
  - Fencing tokens and stale lock holders
  - Client pauses and stale lock holders
  - Fencing tokens
  - Split-brain prevention
  - Split brain and fencing
- [Advanced] Consensus and Raft
  - Consensus fundamentals
  - Raft and Paxos at a conceptual level
  - Replicated logs and state-machine replication
  - Raft: leader election, log replication, and commitment
  - State-machine replication
  - Consensus limitations under network partitions
  - Consensus versus ordinary replication

### 3.4 Reliable network calls

- [Beginner] Timeouts
  - Timeouts, connection limits, and network failure modes
  - Connection, request, and end-to-end timeouts
- [Beginner] Retries, exponential backoff, and jitter
  - Retry policies and exponential backoff
  - Jitter and retry synchronization
  - Retryable versus non-retryable errors
- [Beginner] Fallbacks and graceful degradation
  - Fallbacks and degraded responses
  - Graceful degradation
  - Dependency degradation and fallback behavior
- [Intermediate] Idempotency keys
  - Idempotent database operations
  - Idempotency keys
  - Idempotent API design
  - Unique identifiers and idempotency keys
- [Intermediate] Retry storms and cascading failures
  - Retry storms and cascading failures
  - Retry budgets
  - Cascading failure prevention
  - Retry-storm testing
- [Intermediate] Circuit breakers
  - Circuit breakers
  - Bulkheads and circuit breakers
- [Intermediate] Bulkheads and concurrency limits
  - Bulkheads and resource isolation
  - Concurrency limits
  - Workload isolation
  - Resource isolation
- [Intermediate] Deadline propagation and cancellation
  - Timeout budgeting across service chains
  - Deadline propagation
  - Cancellation and abandoned work
  - Timeout and deadline propagation
- [Advanced] Hedged requests
  - Hedged requests and duplicate work

### 3.5 Transactions across services

- [Intermediate] Why one transaction cannot cover many services
  - Why local database transactions do not cover multiple services
- [Intermediate] Saga pattern
  - Sagas and compensating actions
  - Compensation failure and manual recovery
  - Saga orchestration and choreography
- [Intermediate] Choreography versus orchestration
  - Choreography versus orchestration
- [Intermediate] Long-running workflows and saved state
  - Workflow state persistence
  - Long-running business processes
  - Idempotent state transitions
  - Durable workflow state
  - Retries and compensation
  - Cancellation and pause/resume
  - Long-running workflows
- [Advanced] Change data capture (CDC)
  - Change data capture (CDC)
  - CDC-based publication
  - CDC pipelines
- [Advanced] Two-phase commit (2PC)
  - Two-phase commit (2PC)
  - Distributed transaction coordinators

### 3.6 Distributed locks

- [Intermediate] Distributed locks and lease expiry
  - Why local locks do not coordinate multiple instances
  - Distributed lock acquisition and release
  - Lease expiry and renewal
- [Intermediate] Database constraint instead of a distributed lock
  - When a database constraint is safer than a distributed lock
  - When coordination is unnecessary

### 3.7 Overload control

- [Beginner] Rate limiting
  - Rate limiting
  - API quotas and usage limits
  - Rate limits by user, tenant, and credential
- [Intermediate] Rate limiting algorithms
  - Token bucket and leaky bucket
  - Fixed-window and sliding-window limiters
- [Intermediate] Load shedding and admission control
  - Graceful overload handling
  - Load shedding
  - Admission control
  - Priority queues and workload isolation
  - Load shedding and admission control
- [Advanced] Recovering after overload
  - Recovery after overload
  - Backlog recovery after an outage
  - Recovery capacity after a prolonged outage

## Phase 4 — Messaging and Event-Driven Architecture

### 4.1 Messaging basics

- [Beginner] What is a message queue
- [Beginner] Request-response versus messaging
  - Synchronous request-response versus asynchronous messaging
- [Beginner] Producers, consumers, and brokers
  - Producers, consumers, brokers, and message envelopes
  - Message keys, headers, payloads, and schemas
- [Beginner] Events versus commands
  - Event notification versus event-carried state transfer
  - Commands versus events
- [Beginner] Queue versus publish-subscribe
  - Queues versus publish-subscribe
  - Work queues and competing consumers
  - Consumer groups versus independent subscriptions
- [Beginner] Push versus pull
  - Push versus pull delivery
  - Push versus pull models
- [Beginner] Message acknowledgment: ACK and NACK
- [Intermediate] Visibility timeout
- [Intermediate] Message schemas and compatibility
  - Serialization and deserialization
  - Schema evolution and compatibility
  - Event versioning and schema registries
  - Schema and event compatibility
  - Event versioning and consumer compatibility

### 4.2 Kafka

- [Beginner] RabbitMQ, Kafka, or Amazon SQS
- [Beginner] Topics, partitions, and brokers
  - Brokers, topics, partitions, and replicas
- [Beginner] Consumer groups
  - Consumer groups and partition assignment
- [Intermediate] Replication, leaders, and ISR
  - Leaders and followers
  - Partition leadership and replication
  - Replication factor and in-sync replicas (ISR)
- [Intermediate] Producer acknowledgments
  - Producer acknowledgments and durability
- [Intermediate] Choosing a partition key
  - Partition keys and key distribution
- [Intermediate] Consumer offsets and commits
  - Consumer offsets and offset commits
  - Offset commits before versus after processing
  - Kafka client configuration and consumer lifecycle
- [Intermediate] Consumer rebalancing
  - Rebalancing and cooperative assignment
  - Consumer crash and rebalance behavior
- [Intermediate] Consumer lag
  - Consumer lag and backlog growth
  - Queue age versus queue depth
  - Queue lag and consumer health
- [Intermediate] Scaling Kafka consumers
  - Consumer throughput and parallelism limits
- [Intermediate] Batching and compression
  - Producer batching, compression, and buffering
  - Batching and compression
- [Intermediate] Retention and log compaction
  - Queue persistence and retention
  - Retention policies and log compaction
- [Intermediate] Broker failure and recovery
  - Availability and recovery during broker failures
- [Advanced] Idempotent producer and Kafka transactions
  - Producer idempotence
  - Kafka transactions and their scope

### 4.3 Delivery guarantees

- [Beginner] Delivery guarantees: at-most-once, at-least-once, and exactly-once
  - At-most-once delivery
  - At-most-once and at-least-once RPC execution realities
  - At-least-once delivery
  - At-least-once task execution
  - Limits of end-to-end exactly-once effects
  - Exactly-once semantics within supported transactional boundaries
  - Effectively-once business outcomes
  - Exactly-once processing boundaries
- [Beginner] Retry topics and delayed retries
  - Retry topics, delayed retries, and retry scheduling
- [Beginner] Dead-letter queues and poison messages
  - Poison messages
  - Dead-letter queues and dead-letter topics
  - Retry limits and poison jobs
- [Intermediate] Idempotent consumers and deduplication
  - Deduplication and idempotent consumers
  - Inbox and deduplication patterns
  - Duplicate detection and deduplication
  - Duplicate publication
  - Inbox pattern and idempotent consumers
  - Duplicate execution and business idempotency
  - Duplicate detection and deduplication windows
- [Intermediate] Message ordering
  - Ordering requirements and delivery latency
  - Ordering across retries
  - Per-key ordering
- [Intermediate] Out-of-order events and stale updates
  - Out-of-order events and stale updates
  - Event-time ordering and out-of-order data
  - Duplicate and out-of-order updates
  - Ordering and versioning
- [Intermediate] Preventing message loss
- [Intermediate] Dual-write problem
  - Database commits versus offset commits
  - Dual-write problem
- [Intermediate] Transactional outbox
  - Transactional outbox
  - Transactional outbox pattern
  - Polling outbox publishers
  - Recovery from publication gaps
  - Transactional outbox and inbox
- [Intermediate] Replaying events safely
  - Replay and recovery after consumer bugs
  - Replay, cancellation, and manual redrive
  - Safe replay and reprocessing
  - Event replay and historical corrections

### 4.4 Queues in real systems

- [Beginner] Traffic spikes and load leveling
- [Intermediate] Backpressure
  - Backpressure
  - Bounded and unbounded queues
  - Queue saturation
  - Backpressure for slow clients
- [Intermediate] Estimating a message queue system
- [Intermediate] Real-world message queue designs
- [Intermediate] Message queue mistakes and when not to use one

### 4.5 Background jobs

- [Beginner] Background job processing
  - Background jobs versus domain events
  - Queue processor architecture
- [Intermediate] Delayed and recurring jobs
  - Job schedulers and delayed jobs
  - Scheduled versus immediate execution
  - Time-based scheduling
  - Cron semantics and time zones
  - Recurring schedules and daylight-saving transitions
  - Delayed job execution
- [Intermediate] Claiming jobs with leases
  - Job leasing and visibility timeouts
  - Claiming jobs safely under concurrency
  - Lease-based job claiming
- [Intermediate] Worker autoscaling
  - Worker autoscaling
- [Intermediate] Job priority and fairness
  - Job priority and fairness
  - Workload isolation and tenant fairness
  - Priority scheduling and fairness
- [Intermediate] Graceful shutdown and draining
  - Graceful worker shutdown and draining
  - Graceful shutdown and connection draining
  - Connection draining and graceful shutdown
  - Service lifecycle and graceful shutdown
- [Advanced] Scheduler sharding and missed runs
  - Misfires and catch-up execution
  - Duplicate schedule triggers
  - Scheduler sharding and partitioning

### 4.6 Stream processing

- [Beginner] Batch versus stream processing
  - Batch processing versus streaming
  - Batch versus streaming pipelines
- [Intermediate] Event time versus processing time
  - Event-time versus processing-time semantics
  - Event-time and processing-time windows
- [Intermediate] Windowing: tumbling, sliding, and session
  - Tumbling, sliding, and session windows
- [Advanced] Late events and watermarks
  - Late-arriving events and watermarks
  - Event duplication and late-arriving data
- [Advanced] Stateful streams and checkpoints
  - Stateful stream processing
  - Checkpointing and recovery
  - State stores

## Phase 5 — Core Architecture Components

### 5.1 APIs

- [Beginner] REST API design
  - API design and resource modeling
- [Beginner] API gateway
  - API gateways and reverse proxies
- [Beginner] Pagination, filtering, and sorting
  - Pagination, filtering, sorting, and bulk APIs
- [Intermediate] API versioning
  - API versioning and backward compatibility
  - API deprecation and consumer migration
  - Backward-compatible API and event evolution
- [Intermediate] Service discovery
  - Service discovery
  - Client-side versus server-side load balancing
- [Intermediate] Async APIs and status polling
  - Long-running operations and status APIs
- [Intermediate] Webhooks
  - Webhooks, callback delivery, and signature verification
  - Webhook signature validation
- [Intermediate] GraphQL
  - GraphQL and its trade-offs where relevant

### 5.2 Caching

- [Beginner] Cache-aside
  - Cache-aside fundamentals
  - Cache-aside
- [Beginner] TTL and expiration
  - Split from: TTL, expiration, and invalidation
  - TTL selection
- [Beginner] Eviction policies: LRU and LFU
  - LRU, LFU, and TTL-based eviction
- [Intermediate] Read-through and write-through
  - Read-through and write-through
- [Intermediate] Write-back and write-around
  - Write-behind and write-back
  - Write-around
- [Intermediate] Cache invalidation and stale data
  - Split from: TTL, expiration, and invalidation
  - Cache consistency and stale-data risk
  - Cache invalidation and consistency
  - Cache consistency for critical data
- [Intermediate] Cache stampede
  - Cache stampedes and request coalescing
  - Thundering herds after expiration
- [Intermediate] Cache penetration and negative caching
  - Cache penetration and negative caching
- [Intermediate] Hot keys
  - Hot keys and key distribution
- [Intermediate] Cache warming
  - Cache warming and preloading
  - Cache precomputation
- [Intermediate] Cache failure and database fallback
  - Cache failure and database fallback
- [Beginner] Redis data structures
  - Redis data structures and use cases
- [Intermediate] Redis persistence and replication
  - Redis replication and persistence
- [Intermediate] Redis Cluster
  - Redis Cluster, hash slots, and resharding

### 5.3 Files and media

- [Beginner] Object, block, and file storage
  - Object storage versus block and file storage
- [Beginner] Keeping file metadata in a database
  - Blob metadata and object identifiers
  - Metadata database versus object store
- [Intermediate] Pre-signed URLs and direct uploads
  - Pre-signed upload and download URLs
  - Direct client-to-object-storage transfer
- [Intermediate] Multipart and resumable uploads
  - Multipart and resumable uploads
  - Large-file transfer reliability
- [Intermediate] Media processing: thumbnails and transcoding
  - Asynchronous media processing
  - Thumbnails, transcoding, and derived assets
  - Content delivery and media transcoding
- [Intermediate] Storage tiers and cleanup
  - Object versioning and lifecycle policies
  - Orphaned objects and cleanup
  - Storage tiers and lifecycle policies

### 5.4 Search

- [Beginner] Inverted index
  - Inverted indexes
- [Intermediate] Text analysis and typo tolerance
  - Tokenization, stemming, and analyzers
  - Fuzzy search and typo tolerance
- [Intermediate] Search ranking
  - Search relevance and ranking
- [Intermediate] Elasticsearch shards and replicas
  - Elasticsearch/OpenSearch-style distributed search
  - Index shards and replicas
  - Write indexing versus query serving
- [Intermediate] Keeping search in sync with the database
  - Asynchronous index updates
  - Eventual consistency between database and search
  - Index freshness and lag monitoring
- [Intermediate] Autocomplete and prefix matching
  - Search autocomplete and prefix matching
- [Advanced] Rebuilding a search index without downtime
  - Index rebuilds and backfills

### 5.5 Notifications

- [Beginner] Notification channels: email, SMS, push, and in-app
  - Email, SMS, push, and in-app notifications
- [Intermediate] User preferences and quiet hours
  - Notification preferences and user opt-outs
  - Quiet hours and time-zone handling
- [Intermediate] Transactional versus bulk notifications
  - Large recipient lists and recipient expansion
  - Recipient expansion and fanout
  - Notification prioritization
  - Bulk campaigns versus transactional messages
- [Intermediate] Provider limits and failover
  - Provider quotas and throttling
  - Provider quotas and rate limits
  - Provider failover and fallback
- [Intermediate] Delivery tracking
  - Delivery receipts and status tracking
  - Delivery, failure, and bounce tracking

### 5.6 Real-time systems

- [Intermediate] Scaling WebSocket connections
  - Persistent connection management
  - Connection routing and sticky sessions
  - Connection registries
  - Horizontal scaling of connection servers
- [Intermediate] Heartbeats and reconnection
  - Heartbeats and idle timeouts
  - Reconnection and missed-message recovery
- [Intermediate] Online presence
  - Online/offline presence
- [Intermediate] Message acknowledgments in chat
  - Message delivery acknowledgments
  - Ordering and delivery guarantees
- [Intermediate] Group message fan-out
  - Per-user and per-room fanout

### 5.7 Authentication and authorization

- [Beginner] Authentication versus authorization
  - Authentication versus authorization
- [Beginner] Sessions versus JWT
  - Sessions and cookies
  - JWTs and token validation
- [Beginner] API keys
  - API keys and key rotation
- [Beginner] Role-based access control (RBAC)
  - Role-based access control (RBAC)
- [Intermediate] Attribute-based access control (ABAC)
  - Attribute-based access control (ABAC)
- [Intermediate] Access and refresh tokens
  - Access and refresh token lifecycle
- [Intermediate] OAuth 2.0 and OpenID Connect
  - OAuth 2.0 and OpenID Connect
- [Intermediate] Service-to-service authentication
  - Service identities and machine-to-machine authentication
  - Secure service-to-service communication
- [Intermediate] Permission caching and revocation
  - Permission caching and revocation

### 5.8 Observability

- [Beginner] Logs, metrics, and traces
  - Logs, metrics, and distributed traces
  - Structured logging
  - Metrics collection and dashboards
- [Intermediate] Distributed tracing and correlation IDs
  - Correlation IDs and trace context propagation
  - Trace sampling
  - Distributed tracing
  - Trace and correlation context propagation
- [Intermediate] RED and USE methods
  - RED: rate, errors, duration
  - USE: utilization, saturation, errors
  - RED and USE methodologies
- [Intermediate] Alerting on SLOs
  - Alert thresholds and actionable alerts
  - SLO-based alerting
  - SLO-based alerts
- [Intermediate] Business metrics versus system metrics
  - Business metrics versus infrastructure metrics
  - Business-level success and failure metrics
- [Advanced] High-cardinality metrics
  - High-cardinality metric risks
  - Cardinality and telemetry cost

## Phase 6 — Scalable Architecture Patterns

### 6.1 Service design

- [Beginner] Monolith versus microservices
  - Monolith, modular monolith, and microservices
  - Distributed monolith failure modes
  - Service proliferation and operational overhead
  - Monolith-to-microservices migration
- [Intermediate] Service boundaries and bounded contexts
  - Domain-driven design (DDD) fundamentals
  - Bounded contexts and aggregates
  - Service boundaries and ownership
- [Intermediate] Database per service
  - Data ownership and database-per-service trade-offs
  - Shared databases and coupling
- [Intermediate] Synchronous versus event-driven integration
  - Service-to-service communication
  - Synchronous versus event-driven service integration
  - Event-driven architecture
- [Intermediate] Strangler migration
  - Strangler migration pattern
  - Strangler fig and incremental modernization
  - Monolith-to-modular-monolith migration
  - Gradual traffic migration

### 6.2 Patterns

- [Intermediate] CQRS
  - CQRS: Command Query Responsibility Segregation
- [Intermediate] Materialized views and read models
  - Materialized views and read models
  - Materialized aggregates
  - Materialized views and aggregation tables
- [Intermediate] API composition
  - API composition
- [Intermediate] Backend for frontend (BFF)
  - Backend-for-Frontend (BFF)
- [Advanced] Event sourcing
  - Event sourcing
- [Advanced] Sidecar and service mesh
  - Sidecar and ambassador patterns
  - Service meshes and their trade-offs

### 6.3 Fan-out and aggregation

- [Intermediate] Fan-out on write versus fan-out on read
  - Fanout-on-write versus fanout-on-read
  - Fanout-on-write versus fanout-on-read
- [Intermediate] Celebrity and hot user problem
  - Hot users, hot keys, and celebrity workloads
- [Intermediate] Scatter-gather and partial results
  - Scatter-gather queries
  - Parallel execution and partial results
  - Request fanout and amplification
- [Intermediate] Request batching and coalescing
  - Batch processing and micro-batching
  - Request aggregation and batching
  - Micro-batching
  - Debouncing and coalescing
- [Advanced] MapReduce
  - MapReduce fundamentals

### 6.4 Data pipelines

- [Beginner] OLTP versus OLAP
  - OLTP versus OLAP
- [Intermediate] ETL versus ELT
  - ETL versus ELT
- [Intermediate] Data warehouse versus data lake
  - Data lake, warehouse, and lakehouse concepts
- [Intermediate] Backfills and reprocessing
  - Reprocessing historical events
  - Backfills and reprocessing
  - Data migrations and backfills
  - Data backfills and consistency verification

### 6.5 Multi-tenant systems

- [Intermediate] Tenant isolation models
  - Multi-tenant data models
  - Shared database and shared schema
  - Shared database and tenant-specific schema
  - Database-per-tenant
  - Tenant routing and tenant metadata
- [Intermediate] Noisy neighbors and tenant quotas
  - Isolation and noisy-neighbor protection
  - Per-tenant quotas and rate limits
  - Fair resource allocation
  - Resource quotas and noisy-neighbor controls
- [Intermediate] Preventing cross-tenant access
  - Tenant-scoped authorization
  - Tenant-aware cache keys
  - Tenant data isolation
  - Tenant identity propagation
  - Authorization at service and data layers
  - Cross-tenant access prevention
  - Tenant-scoped cache and search keys
- [Advanced] Moving a tenant to another shard or region
  - Tenant migration and data residency

## Phase 7 — Reliability, Availability, and Disaster Recovery

### 7.1 High availability

- [Intermediate] Active-passive versus active-active
  - Active-passive architecture
  - Active-active architecture
- [Intermediate] Load balancer high availability
  - Load-balancer failure handling
- [Intermediate] Fail-open versus fail-closed
  - Fail-open versus fail-closed decisions
  - Secure defaults and fail-safe behavior
- [Intermediate] MTTD and MTTR
  - Mean time to detect (MTTD)
  - Mean time to recover (MTTR)

### 7.2 Disaster recovery

- [Beginner] RTO and RPO
  - Recovery time objective (RTO)
  - Recovery point objective (RPO)
  - Recovery objectives and regional capacity
- [Beginner] Backups and restore testing
  - Split from: Backup, restore, and point-in-time recovery
  - Backup and restore strategies
  - Full, incremental, and differential backups
  - Restore validation and recovery drills
  - Replication versus backup
- [Intermediate] Point-in-time recovery
  - Split from: Backup, restore, and point-in-time recovery
  - Point-in-time recovery
  - Data corruption and accidental deletion recovery
- [Intermediate] Disaster recovery strategies
  - Cross-zone and cross-region recovery
  - Disaster recovery runbooks
  - Disaster recovery testing
  - Disaster recovery drills

### 7.3 Testing

- [Intermediate] Load, stress, spike, and soak tests
  - Load, stress, spike, and soak testing
  - JMeter and load-test design
  - Load testing, profiling, and performance regression analysis
- [Advanced] Chaos engineering
  - Fault injection and chaos engineering
  - Dependency latency injection
  - Partial outage simulations

## Phase 8 — Security, Privacy, and Multi-Tenancy

### 8.1 Protecting systems

- [Beginner] Encryption in transit and at rest
  - TLS in transit and encryption at rest
  - Encryption and key isolation
- [Intermediate] Secrets and key management
  - Secrets management
  - Key management and rotation
  - Secrets management
- [Intermediate] Threat modeling
  - Threat modeling and attack surfaces
- [Intermediate] Zero trust
  - Zero-trust architecture fundamentals

### 8.2 Common attacks

- [Beginner] Injection and input validation
  - Request validation and payload limits
  - OWASP Top 10 concepts
  - Injection and input validation
- [Intermediate] Broken access control and IDOR
  - Broken access control and IDOR
- [Intermediate] XSS, CSRF, and CORS
  - CSRF, XSS, and CORS
- [Intermediate] SSRF
  - SSRF and unsafe URL fetching
- [Intermediate] Replay attacks and request signing
  - Replay attacks and request signing
- [Intermediate] API abuse and credential stuffing
  - Authentication and session attacks
  - API abuse and credential stuffing
  - Rate limiting and abuse detection
- [Intermediate] Secure file uploads
  - Content validation and malware scanning
  - Secure file uploads and content validation

### 8.3 Data privacy

- [Intermediate] Protecting personal data (PII)
  - Data classification and sensitivity
  - PII identification and minimization
  - Data masking and redaction
  - Privacy-preserving observability
- [Intermediate] Audit logging
  - Audit logs and access reviews
  - Audit trails and security event monitoring
  - Access logging and auditability
- [Intermediate] Data deletion and GDPR
  - Data retention and deletion
  - Backup retention and deletion obligations
  - Regulatory requirements relevant to the product
- [Intermediate] Data residency
  - Data residency and regional boundaries
  - Data locality and residency

## Phase 9 — Infrastructure, Deployment, and Production Operations

### 9.1 Compute

- [Beginner] Virtual machines versus containers
  - Virtual machines versus containers
  - Container images and registries
- [Beginner] Kubernetes basics
  - Kubernetes fundamentals
  - Pods, deployments, services, and ingress
- [Intermediate] Readiness and liveness probes
  - Readiness, liveness, and startup probes
- [Intermediate] Resource limits and CPU throttling
  - Resource requests and limits
  - CPU throttling and memory pressure
- [Beginner] Regions and availability zones
  - Availability zones and placement strategies
  - Regional and availability-zone selection
  - Single-region multi-zone design

### 9.2 Deployment

- [Beginner] Rolling deployment
  - Rolling deployments
  - Zero-downtime deployment strategies
- [Beginner] Blue-green deployment
  - Blue-green deployments
- [Intermediate] Canary release
  - Canary releases
  - Progressive delivery and automated rollback
  - Release health checks and deployment gates
  - Shadow traffic and canary validation
- [Beginner] Feature flags
  - Feature flags
- [Intermediate] Rollback versus roll-forward
  - Rollback versus roll-forward recovery
  - Rollback and emergency mitigation
  - Rollback and roll-forward plans
  - Deployment safety

### 9.3 Incidents

- [Intermediate] Incident response
  - Incident response and severity
  - On-call ownership and escalation
  - Incident severity and communication
  - Incident response
- [Beginner] Root cause analysis and postmortems
  - Root-cause analysis and incident timelines
  - Root-cause analysis
  - Postmortems and corrective actions
  - Postmortems

### 9.4 Java performance

- [Intermediate] JVM memory and garbage collection
  - Heap analysis and garbage collection
  - JVM memory, heap, garbage collection, and allocation pressure
- [Intermediate] Thread pools and bounded queues
  - Connection and thread-pool saturation
  - Thread pools and connection pools
  - Thread pools, executors, and bounded task queues
- [Intermediate] Blocking versus non-blocking I/O
  - Blocking versus non-blocking I/O
- [Intermediate] Thread dumps and deadlock diagnosis
  - Thread dumps and deadlock diagnosis
  - Thread safety and shared mutable state
  - JVM profiling and thread dumps
- [Intermediate] CPU and memory profiling
  - CPU and memory profiling
  - Profiling before optimization

### 9.5 Cost

- [Beginner] Managed versus self-hosted services
  - Managed versus self-hosted services
- [Intermediate] Main cost drivers in the cloud
  - Compute, storage, and network cost models
  - Egress and inter-region transfer costs
  - Capacity reservation and autoscaling costs
  - Cost of replicas and redundancy
  - Cost per request, tenant, or transaction

## Phase 10 — Advanced Distributed Architecture

### 10.1 Multi-region

- [Intermediate] Global load balancing
  - Global load balancing and traffic steering
- [Advanced] Multi-region active-passive
  - Active-passive regional architecture
  - Region failover and failback
- [Advanced] Multi-region active-active
  - Active-active regional architecture
  - Write routing and ownership
  - Split-brain writes during isolation
  - Global versus regional consistency
- [Advanced] Cross-region replication and latency
  - Regional data replication
  - Cross-region latency and bandwidth
  - Data locality

### 10.2 Conflict resolution

- [Advanced] Last-write-wins and merge rules
  - Conflict detection and resolution
  - Last-write-wins and its limitations
  - Deterministic conflict resolution
  - Data reconciliation and merge policies
- [Advanced] Version vectors
  - Version vectors and causal metadata
- [Advanced] CRDTs versus operational transformation
  - Conflict-free replicated data types (CRDTs)
  - Operational transformation versus CRDTs
- [Advanced] Offline-first sync
  - Offline-first synchronization

### 10.3 Building blocks

- [Intermediate] Distributed ID generation
  - Distributed ID generation: UUIDs and Snowflake-style IDs
- [Intermediate] Distributed rate limiting
  - Distributed rate limiting
- [Intermediate] Geospatial indexing: geohash and quadtree
  - Geospatial indexing and proximity queries
- [Intermediate] Real-time location updates
  - Real-time location updates
- [Intermediate] High-volume counters
  - High-volume counters and approximate counting
- [Intermediate] Bloom filters
  - Split from: Approximate membership and frequency estimation
  - Bloom filters and probabilistic data structures
- [Advanced] HyperLogLog and Count-Min Sketch
  - Split from: Approximate membership and frequency estimation
  - HyperLogLog and cardinality estimation
- [Advanced] Time-series ingestion and downsampling
  - Time-series ingestion and downsampling
  - Metrics collection and aggregation
- [Advanced] Recommendation and ranking pipeline
  - Recommendation and ranking pipelines

### 10.4 AI systems

- [Intermediate] Vector databases and nearest-neighbor search
  - Vector databases and approximate nearest-neighbor search
- [Intermediate] Embedding pipelines
  - Embedding generation and indexing pipelines
- [Intermediate] Retrieval-augmented generation (RAG)
  - Retrieval-augmented generation (RAG) architecture
- [Intermediate] LLM cost, evaluation, and monitoring
  - AI evaluation, monitoring, and privacy
  - Token budgets and cost optimization
- [Advanced] LLM inference and GPU serving
  - LLM inference latency, throughput, and batching
  - Model serving and GPU capacity constraints
- [Advanced] AI agents and reliable tool calls
  - AI workflow orchestration and asynchronous execution
  - Tool-call reliability and idempotency

## Phase 11 — Complete System Design Interview Problem Bank

### 11.1 Start here

- [Beginner] URL shortener
  - Short-code generation and collision handling
  - Redirect latency and cache design
  - Database key selection and uniqueness
  - Expiration, custom aliases, and analytics
  - Abuse prevention and capacity estimates
- [Beginner] Rate limiter
  - Fixed window, sliding window, and token bucket
  - Local versus distributed enforcement
  - Atomic counters and concurrent requests
  - Burst allowance and quota accuracy
  - Redis failure and fallback policies
- [Beginner] Unique ID generator
  - Uniqueness and ordering
  - Coordination, clock skew, throughput, and ID layout

### 11.2 Most asked

- [Intermediate] Notification system
  - Scheduled campaigns and recipient expansion
  - Queue partitioning and worker autoscaling
  - Provider rate limits and retries
  - Delivery tracking, deduplication, and preferences
  - Traffic spikes and backlog recovery
- [Intermediate] Chat application like WhatsApp
  - WebSocket gateways and connection routing
  - Conversation storage and message ordering
  - Online presence and offline delivery
  - Delivery receipts and reconnect recovery
  - Group chat fanout and hot conversations
- [Intermediate] News feed
  - Fanout-on-write versus fanout-on-read
  - Celebrity users and hot keys
  - Feed ranking and materialized timelines
  - Pagination and freshness
  - Cache invalidation and feed updates
- [Intermediate] Video streaming like YouTube
  - Upload and transcoding pipelines
  - Adaptive bitrate streaming
  - CDN caching and origin protection
  - Metadata, playback authorization, and thumbnails
  - Storage growth and content distribution
- [Intermediate] File storage and sync like Google Drive
  - Metadata versus object storage
  - Chunked uploads and resumable transfers
  - Versioning and concurrent edits
  - Change detection and synchronization
  - Conflict resolution and sharing permissions
- [Intermediate] Ticket or hotel booking
  - Inventory reservation and temporary holds
  - Concurrent requests for the same seat
  - Transaction boundaries and overselling prevention
  - Payment failure and reservation expiry
  - Hot inventory and flash-sale traffic
  - Availability, holds, expiry, and concurrent booking
  - Compensation and payment integration
- [Intermediate] Search autocomplete
  - Prefix indexes and tries
  - Ranking and popular queries
  - Caching and update propagation
  - Freshness and low-latency retrieval
- [Intermediate] Web crawler
  - URL frontier and deduplication
  - Politeness and crawl scheduling
  - Distributed workers and content extraction
  - Retries, prioritization, and recrawling
- [Intermediate] E-commerce checkout
  - Cart consistency, pricing, inventory, and payments
  - Saga and recovery
- [Intermediate] Flash sale and inventory
  - Atomic reservations and overselling prevention
  - Hot keys, admission control, and queueing
- [Intermediate] Logging pipeline
  - Large-scale log ingestion and indexing
  - Ingestion and buffering
  - Partitioning and indexing
  - Retention, backpressure, and replay
  - Query latency and cost
- [Intermediate] Feature flags and configuration service
  - Low-latency evaluation and propagation
  - Caching, safe defaults, and rollout controls
  - Versioning, propagation, caching, and consistency
  - Rollback and safe defaults
- [Intermediate] Webhook delivery platform
  - Durable delivery, signatures, retries, and tenant isolation
  - Replay and per-destination failure handling

### 11.3 Hard problems

- [Advanced] Ride-hailing like Uber
  - Driver location updates and geospatial lookup
  - Nearby-driver matching
  - Trip state transitions and assignment conflicts
  - Real-time communication
  - Location freshness and high-volume updates
- [Advanced] Payment system
  - Idempotent payment APIs
  - Double-charge prevention
  - Ledger entries and atomicity
  - Payment provider timeouts and reconciliation
  - Refunds, webhooks, and state transitions
  - Settlement files and mismatch detection
  - Idempotent reprocessing and auditability
- [Advanced] Banking ledger
  - Double-entry accounting and immutable entries
  - Reconciliation and transaction correctness
- [Advanced] Distributed job scheduler
  - Durable job state and execution leases
  - Recurring schedules and time-zone handling
  - Leader election and scheduler sharding
  - Retry policies, duplicate execution, and cancellation
  - Worker autoscaling and fairness
  - Sandboxing and resource limits
  - Scheduling, retries, and worker isolation
- [Advanced] Distributed key-value store
  - Partitioning, replication, and consistency
  - Quorum behavior and failure recovery
- [Advanced] Metrics and monitoring system
  - High-volume ingestion
  - Time-series storage and aggregation
  - Cardinality control
  - Retention and alert evaluation
- [Advanced] Ad click and event analytics
  - Event ingestion and dimensional aggregation
  - Approximate counting and late data
  - Query serving and retention
- [Advanced] Collaborative editor like Google Docs
  - Collaborative editing fundamentals
  - Concurrent updates and synchronization
  - CRDT/OT fundamentals and offline clients
- [Advanced] Recommendation system
  - Candidate generation and ranking
  - Feature freshness
  - Offline training versus online serving

## Phase 12 — Mock Interviews

### 12.1 Running the interview

- [Beginner] Clarify the requirements
  - Clarify ambiguous requirements before designing
  - Requirement clarification: scope, constraints, measurable targets
  - Clarify requirements and define measurable SLOs
- [Beginner] Estimate the scale
  - Estimate traffic, storage, and capacity
  - Calculate traffic, storage, bandwidth, and capacity
- [Beginner] Define APIs and data model
  - Define APIs and data models
- [Beginner] Draw the high-level design
  - Draw a clear high-level architecture
  - Explain data flow through the system
  - Architecture: components that directly solve the stated problem
- [Intermediate] Deep dive into the hardest part
  - Identify the critical path and likely bottleneck
  - Deep-dive into the most challenging components
  - Scalability: traffic, capacity, and bottlenecks
  - Design Kafka processing with ordering, replay, and recovery
- [Intermediate] Explain failures and recovery
  - Explain retries, duplicate processing, and failure recovery
  - Distributed systems: consistency and partial failures
  - Reliability: retries, recovery, and graceful degradation
  - Explain consistency, retries, idempotency, and partial failures
- [Intermediate] Defend your trade-offs
  - Compare alternatives and justify trade-offs
  - Trade-offs: viable alternatives and explicit costs
  - Compare alternatives using cost, complexity, and reliability
- [Intermediate] Handle a changed requirement
  - Adapt when the interviewer introduces new constraints
- [Beginner] Summarize design and risks
  - Summarize the design and remaining risks
  - Communication: structured reasoning and responsiveness
- [Advanced] Full mock interview
  - Complete a system design and defend it under interviewer challenges
