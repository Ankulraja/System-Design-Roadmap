window.ROADMAP = [
 {
  "id": "1",
  "title": "System Design Foundations",
  "short": "Foundations",
  "extras": [
   {
    "title": "Practice exercises",
    "items": [
     "Estimate capacity for a URL shortener and a service receiving 50,000 RPS.",
     "Estimate storage for a system adding 2 TB of data daily.",
     "Calculate server count from measured per-instance throughput and safe utilization.",
     "Compare normal, peak, and recovery traffic."
    ]
   },
   {
    "title": "Typical interview questions",
    "items": [
     "What breaks first when traffic increases 10x?",
     "How do you estimate capacity without production benchmarks?",
     "Why can average latency look healthy while users experience timeouts?",
     "How do you size a system when assumptions are uncertain?"
    ]
   },
   {
    "title": "Completion criteria",
    "items": [
     "You can clarify a new problem, define measurable requirements, estimate traffic and capacity, identify likely bottlenecks, and justify a simple initial architecture."
    ]
   }
  ],
  "priority": "P0",
  "prerequisites": "None",
  "sections": [
   {
    "id": "1.1",
    "title": "Requirements",
    "topics": [
     {
      "id": "functional-requirements-and-core-user-flows",
      "t": "Functional requirements and core user flows",
      "level": "Beginner",
      "covers": [
       "Functional requirements and core user workflows",
       "Identify important user workflows"
      ],
      "lessons": [
       {
        "title": "Lesson 1 — Functional Requirements & Core User Workflows",
        "url": "https://grizzly-satin-3d9.notion.site/3f83a456da2681f5812bee9e09e19d94"
       }
      ]
     },
     {
      "id": "non-functional-requirements",
      "t": "Non-functional requirements",
      "level": "Beginner",
      "covers": [
       "Non-functional requirements (NFRs)",
       "Define measurable non-functional requirements"
      ],
      "lessons": [
       {
        "title": "Lesson 2 — Non-Functional Requirements (NFRs)",
        "url": "https://grizzly-satin-3d9.notion.site/3fa3a456da2681218c18f79476a9e03e"
       }
      ]
     },
     {
      "id": "scope-assumptions-and-constraints",
      "t": "Scope, assumptions, and constraints",
      "level": "Beginner",
      "covers": [
       "Scope, exclusions, assumptions, and constraints",
       "Hard requirements versus negotiable targets"
      ],
      "lessons": [
       {
        "title": "Lesson 4 — Scope, Exclusions, Assumptions & Constraints",
        "url": "https://grizzly-satin-3d9.notion.site/4003a456da268111ab3ddd75f8007165"
       },
       {
        "title": "Lesson 9 — Hard Requirements vs. Negotiable Targets",
        "url": "https://grizzly-satin-3d9.notion.site/4013a456da26816287a0ce635565a2e2"
       }
      ]
     },
     {
      "id": "users-actors-and-access-patterns",
      "t": "Users, actors, and access patterns",
      "level": "Beginner",
      "covers": [
       "User personas, actors, and access patterns"
      ],
      "lessons": [
       {
        "title": "Lesson 5 — User Personas, Actors, and Access Patterns",
        "url": "https://grizzly-satin-3d9.notion.site/4003a456da2681d6bf83fc45e933a060"
       }
      ]
     },
     {
      "id": "read-heavy-versus-write-heavy-systems",
      "t": "Read-heavy versus write-heavy systems",
      "level": "Beginner",
      "covers": [
       "Read-heavy, write-heavy, compute-heavy, and storage-heavy workloads",
       "Read/write ratios and operation mix"
      ],
      "lessons": [
       {
        "title": "Lesson 6 — Workload Types and Bottleneck Analysis",
        "url": "https://grizzly-satin-3d9.notion.site/4013a456da2681109860e7516d6a4c7f"
       }
      ]
     },
     {
      "id": "prioritizing-requirements-in-an-interview",
      "t": "Prioritizing requirements in an interview",
      "level": "Beginner",
      "covers": [
       "Requirement prioritization under interview time constraints",
       "Prioritize functional requirements"
      ],
      "lessons": [
       {
        "title": "Lesson 10 — Requirement Prioritization Under Interview Time Constraints",
        "url": "https://grizzly-satin-3d9.notion.site/4013a456da2681d494c2c59ad9c15c7a"
       }
      ]
     }
    ]
   },
   {
    "id": "1.2",
    "title": "Quality targets",
    "topics": [
     {
      "id": "latency",
      "t": "Latency",
      "level": "Beginner",
      "covers": [],
      "lessons": [
       {
        "title": "Lesson 3 — Latency, Throughput, Availability, Durability, Consistency, Security & Cost Targets",
        "url": "https://grizzly-satin-3d9.notion.site/4003a456da26813f8cd8ffd346135ef1"
       },
       {
        "title": "Lesson 11 — Latency vs Throughput",
        "url": "https://grizzly-satin-3d9.notion.site/4073a456da268156bb8cd40eb8fd0b6a"
       }
      ]
     },
     {
      "id": "throughput",
      "t": "Throughput",
      "level": "Beginner",
      "covers": [],
      "lessons": [
       {
        "title": "Lesson 3 — Latency, Throughput, Availability, Durability, Consistency, Security & Cost Targets",
        "url": "https://grizzly-satin-3d9.notion.site/4003a456da26813f8cd8ffd346135ef1"
       },
       {
        "title": "Lesson 11 — Latency vs Throughput",
        "url": "https://grizzly-satin-3d9.notion.site/4073a456da268156bb8cd40eb8fd0b6a"
       }
      ]
     },
     {
      "id": "availability-and-the-nines",
      "t": "Availability and the nines",
      "level": "Beginner",
      "covers": [
       "Availability, reliability, and durability"
      ],
      "lessons": [
       {
        "title": "Lesson 3 — Latency, Throughput, Availability, Durability, Consistency, Security & Cost Targets",
        "url": "https://grizzly-satin-3d9.notion.site/4003a456da26813f8cd8ffd346135ef1"
       }
      ]
     },
     {
      "id": "durability",
      "t": "Durability",
      "level": "Beginner",
      "covers": [
       "Consistency versus durability"
      ],
      "lessons": [
       {
        "title": "Lesson 3 — Latency, Throughput, Availability, Durability, Consistency, Security & Cost Targets",
        "url": "https://grizzly-satin-3d9.notion.site/4003a456da26813f8cd8ffd346135ef1"
       }
      ]
     },
     {
      "id": "strong-versus-eventual-consistency",
      "t": "Strong versus eventual consistency",
      "level": "Beginner",
      "covers": [],
      "lessons": [
       {
        "title": "Lesson 3 — Latency, Throughput, Availability, Durability, Consistency, Security & Cost Targets",
        "url": "https://grizzly-satin-3d9.notion.site/4003a456da26813f8cd8ffd346135ef1"
       }
      ]
     },
     {
      "id": "security-basics-in-a-design",
      "t": "Security basics in a design",
      "level": "Beginner",
      "covers": [
       "Security boundaries and trust zones",
       "Least privilege and defense in depth"
      ],
      "lessons": [
       {
        "title": "Lesson 3 — Latency, Throughput, Availability, Durability, Consistency, Security & Cost Targets",
        "url": "https://grizzly-satin-3d9.notion.site/4003a456da26813f8cd8ffd346135ef1"
       }
      ]
     },
     {
      "id": "cost-as-a-design-constraint",
      "t": "Cost as a design constraint",
      "level": "Beginner",
      "covers": [
       "Reliability versus cost trade-offs"
      ],
      "lessons": [
       {
        "title": "Lesson 3 — Latency, Throughput, Availability, Durability, Consistency, Security & Cost Targets",
        "url": "https://grizzly-satin-3d9.notion.site/4003a456da26813f8cd8ffd346135ef1"
       }
      ]
     },
     {
      "id": "sli-slo-and-sla",
      "t": "SLI, SLO, and SLA",
      "level": "Intermediate",
      "covers": [
       "Service-level indicators (SLIs), objectives (SLOs), and agreements (SLAs)",
       "SLOs and error budgets"
      ],
      "lessons": [
       {
        "title": "Lesson 8 — SLI, SLO & SLA",
        "url": "https://grizzly-satin-3d9.notion.site/4013a456da2681b98002ffe31cbd4b5d"
       }
      ]
     },
     {
      "id": "error-budgets",
      "t": "Error budgets",
      "level": "Intermediate",
      "covers": [
       "Error budgets and release policies",
       "Error budgets and alert fatigue"
      ]
     }
    ]
   },
   {
    "id": "1.3",
    "title": "Performance",
    "topics": [
     {
      "id": "average-versus-p50-p95-and-p99",
      "t": "Average versus p50, p95, and p99",
      "level": "Beginner",
      "covers": [
       "Latency distribution analysis",
       "Histograms and latency percentiles"
      ],
      "lessons": [
       {
        "title": "Lesson 12 — Average, Median, p90, p95, p99 & Tail Latency",
        "url": "https://grizzly-satin-3d9.notion.site/4093a456da2681378f0fd82e01d44297"
       }
      ]
     },
     {
      "id": "concurrency-versus-request-rate",
      "t": "Concurrency versus request rate",
      "level": "Beginner",
      "covers": [],
      "lessons": [
       {
        "title": "Lesson 13 — Concurrency vs Request Rate",
        "url": "https://grizzly-satin-3d9.notion.site/4093a456da2681089412c45e189d353d"
       }
      ]
     },
     {
      "id": "synchronous-versus-asynchronous-processing",
      "t": "Synchronous versus asynchronous processing",
      "level": "Beginner",
      "covers": [
       "Synchronous versus asynchronous execution",
       "Synchronous versus asynchronous communication",
       "Synchronous versus asynchronous boundaries"
      ],
      "lessons": [
       {
        "title": "Lesson 15 — Synchronous vs Asynchronous Execution (Production & Java)",
        "url": "https://grizzly-satin-3d9.notion.site/40a3a456da268192a234faba5b01ea6d"
       }
      ]
     },
     {
      "id": "cpu-bound-versus-i-o-bound-work",
      "t": "CPU-bound versus I/O-bound work",
      "level": "Beginner",
      "covers": [
       "CPU-bound, memory-bound, I/O-bound, and network-bound workloads",
       "CPU, memory, disk, and network bottlenecks"
      ],
      "lessons": [
       {
        "title": "Lesson 16 — CPU-bound, Memory-bound, I/O-bound & Network-bound Workloads",
        "url": "https://grizzly-satin-3d9.notion.site/40a3a456da26816d9ed7d63b387d454a"
       }
      ]
     },
     {
      "id": "tail-latency-and-head-of-line-blocking",
      "t": "Tail latency and head-of-line blocking",
      "level": "Intermediate",
      "covers": [],
      "lessons": [
       {
        "title": "Lesson 12 — Average, Median, p90, p95, p99 & Tail Latency",
        "url": "https://grizzly-satin-3d9.notion.site/4093a456da2681378f0fd82e01d44297"
       }
      ]
     },
     {
      "id": "little-s-law",
      "t": "Little's Law",
      "level": "Intermediate",
      "covers": [
       "Little's Law: concurrency, throughput, and latency"
      ],
      "lessons": [
       {
        "title": "Lesson 14 — Little’s Law: Concurrency, Throughput & Latency",
        "url": "https://grizzly-satin-3d9.notion.site/4093a456da26813f989eeddadc1cb0b5"
       }
      ]
     },
     {
      "id": "queueing-utilization-and-saturation",
      "t": "Queueing, utilization, and saturation",
      "level": "Intermediate",
      "covers": [
       "Queueing delay, saturation, and utilization",
       "Queueing and throughput bottlenecks",
       "Queueing theory and saturation"
      ],
      "lessons": [
       {
        "title": "Lesson 17 — Queueing Delay, Saturation & Utilization",
        "url": "https://grizzly-satin-3d9.notion.site/40a3a456da268123affbdc1b475cdc98"
       }
      ]
     },
     {
      "id": "latency-budget-across-services",
      "t": "Latency budget across services",
      "level": "Intermediate",
      "covers": [
       "End-to-end latency budgets across service calls"
      ]
     },
     {
      "id": "finding-the-bottleneck",
      "t": "Finding the bottleneck",
      "level": "Intermediate",
      "covers": [
       "Throughput ceilings, parallelism, and diminishing returns",
       "Bottleneck identification and end-to-end capacity",
       "Identify bottlenecks and propose evidence-based optimizations"
      ]
     }
    ]
   },
   {
    "id": "1.4",
    "title": "Scaling",
    "topics": [
     {
      "id": "vertical-versus-horizontal-scaling",
      "t": "Vertical versus horizontal scaling",
      "level": "Beginner",
      "covers": [
       "Scale-up and scale-out limits"
      ]
     },
     {
      "id": "stateless-versus-stateful-services",
      "t": "Stateless versus stateful services",
      "level": "Beginner",
      "covers": [
       "Stateful versus stateless workloads"
      ]
     },
     {
      "id": "load-balancing",
      "t": "Load balancing",
      "level": "Beginner",
      "covers": []
     },
     {
      "id": "load-balancing-algorithms",
      "t": "Load balancing algorithms",
      "level": "Beginner",
      "covers": [
       "Round-robin, least-connections, weighted routing, and consistent-hash routing"
      ]
     },
     {
      "id": "health-checks",
      "t": "Health checks",
      "level": "Beginner",
      "covers": [
       "Health checks and readiness checks"
      ]
     },
     {
      "id": "autoscaling",
      "t": "Autoscaling",
      "level": "Intermediate",
      "covers": [
       "Autoscaling signals, cooldowns, and scaling lag",
       "Horizontal Pod Autoscaler (HPA)",
       "Cluster autoscaling"
      ]
     },
     {
      "id": "capacity-planning-and-headroom",
      "t": "Capacity planning and headroom",
      "level": "Intermediate",
      "covers": [
       "Capacity headroom and overload behavior",
       "Capacity planning and safety margins",
       "Scaling application, database, cache, and queue tiers independently",
       "Capacity limits and saturation",
       "Capacity headroom and emergency scaling",
       "Capacity reviews and growth forecasts",
       "Cost per operation and capacity headroom",
       "Capacity forecasting"
      ]
     }
    ]
   },
   {
    "id": "1.5",
    "title": "Networking",
    "topics": [
     {
      "id": "dns",
      "t": "DNS",
      "level": "Beginner",
      "covers": [
       "DNS resolution, caching, and propagation"
      ]
     },
     {
      "id": "tcp-versus-udp",
      "t": "TCP versus UDP",
      "level": "Beginner",
      "covers": [
       "TCP, UDP, connection establishment, and retransmission basics"
      ]
     },
     {
      "id": "tls-and-https",
      "t": "TLS and HTTPS",
      "level": "Beginner",
      "covers": []
     },
     {
      "id": "http-methods-and-status-codes",
      "t": "HTTP methods and status codes",
      "level": "Beginner",
      "covers": [
       "HTTP methods, status codes, headers, and semantics"
      ]
     },
     {
      "id": "forward-proxy-versus-reverse-proxy",
      "t": "Forward proxy versus reverse proxy",
      "level": "Beginner",
      "covers": [
       "Reverse proxies and forward proxies"
      ]
     },
     {
      "id": "rest-versus-grpc",
      "t": "REST versus gRPC",
      "level": "Beginner",
      "covers": [
       "REST, RPC, and gRPC"
      ]
     },
     {
      "id": "polling-long-polling-sse-and-websockets",
      "t": "Polling, long polling, SSE, and WebSockets",
      "level": "Beginner",
      "covers": [
       "WebSockets, Server-Sent Events (SSE), and long polling"
      ]
     },
     {
      "id": "http-1-1-http-2-and-http-3",
      "t": "HTTP/1.1, HTTP/2, and HTTP/3",
      "level": "Intermediate",
      "covers": [
       "HTTP/1.1, HTTP/2, and HTTP/3 at an architectural level"
      ]
     },
     {
      "id": "connection-reuse-and-keep-alive",
      "t": "Connection reuse and keep-alive",
      "level": "Intermediate",
      "covers": []
     },
     {
      "id": "layer-4-versus-layer-7-load-balancing",
      "t": "Layer 4 versus Layer 7 load balancing",
      "level": "Intermediate",
      "covers": []
     }
    ]
   },
   {
    "id": "1.6",
    "title": "Caching basics",
    "topics": [
     {
      "id": "why-caching-helps-and-hit-ratio",
      "t": "Why caching helps and hit ratio",
      "level": "Beginner",
      "covers": [
       "Why caching helps and what cache hit ratio means",
       "Cache hit ratio and miss latency"
      ]
     },
     {
      "id": "where-to-cache-browser-cdn-application-database",
      "t": "Where to cache: browser, CDN, application, database",
      "level": "Beginner",
      "covers": [
       "Local versus distributed caches",
       "Browser, application, database, and CDN caching",
       "Local cache versus Redis"
      ]
     },
     {
      "id": "cdn-and-edge-caching",
      "t": "CDN and edge caching",
      "level": "Beginner",
      "covers": [
       "Static versus dynamic content delivery",
       "Geographic distribution and CDN edge caching",
       "CDN integration"
      ]
     }
    ]
   },
   {
    "id": "1.7",
    "title": "Estimation",
    "topics": [
     {
      "id": "traffic-daily-users-to-requests-per-second",
      "t": "Traffic: daily users to requests per second",
      "level": "Beginner",
      "covers": [
       "Daily active users and requests per user",
       "Average and peak requests per second (RPS)"
      ]
     },
     {
      "id": "peak-traffic-and-bursts",
      "t": "Peak traffic and bursts",
      "level": "Beginner",
      "covers": [
       "Traffic distribution, peak patterns, seasonality, and burst behavior",
       "Peak multipliers, bursts, and seasonal load"
      ],
      "lessons": [
       {
        "title": "Lesson 7 — Traffic Distribution, Peak Patterns, Seasonality & Burst Behavior",
        "url": "https://grizzly-satin-3d9.notion.site/4013a456da26814bb77ee9d3aeec4b7c"
       }
      ]
     },
     {
      "id": "storage-estimate",
      "t": "Storage estimate",
      "level": "Beginner",
      "covers": [
       "Storage per day, month, and year",
       "Index, metadata, replication, and operational storage overhead",
       "Retention, deletion, archival, and growth projections"
      ]
     },
     {
      "id": "bandwidth-estimate",
      "t": "Bandwidth estimate",
      "level": "Beginner",
      "covers": [
       "Network latency, bandwidth, and egress",
       "Payload size, request/response bandwidth, and protocol overhead"
      ]
     },
     {
      "id": "cache-memory-estimate",
      "t": "Cache memory estimate",
      "level": "Beginner",
      "covers": [
       "Memory and cache sizing",
       "Redis eviction and memory sizing",
       "Cache sizing and memory pressure"
      ]
     },
     {
      "id": "rounding-units-and-stating-assumptions",
      "t": "Rounding, units, and stating assumptions",
      "level": "Beginner",
      "covers": [
       "Unit conversion and order-of-magnitude checks",
       "Explicit assumptions, uncertainty ranges, and safety margins"
      ]
     },
     {
      "id": "server-count-estimate",
      "t": "Server count estimate",
      "level": "Intermediate",
      "covers": [
       "Server capacity and instance count"
      ]
     },
     {
      "id": "kafka-partition-and-consumer-estimate",
      "t": "Kafka partition and consumer estimate",
      "level": "Intermediate",
      "covers": [
       "Requests per second versus messages per second",
       "Kafka partition and consumer capacity estimates",
       "Kafka capacity planning and partition sizing"
      ]
     },
     {
      "id": "queue-backlog-and-drain-time",
      "t": "Queue backlog and drain time",
      "level": "Intermediate",
      "covers": [
       "Queue backlog and drain-time estimates",
       "Backlog sizing and drain-time estimation"
      ]
     }
    ]
   }
  ]
 },
 {
  "id": "2",
  "title": "Database Design and Internals",
  "short": "Databases",
  "extras": [
   {
    "title": "Practice exercises",
    "items": [
     "Design an orders database and select indexes from query patterns.",
     "Read a PostgreSQL query plan and explain row estimates, loops, buffers, and actual execution time.",
     "Prevent concurrent inventory overselling.",
     "Diagnose connection-pool saturation and lock contention.",
     "Decide when read replicas, partitioning, or sharding are justified."
    ]
   },
   {
    "title": "Typical interview questions",
    "items": [
     "Why can an index make writes slower?",
     "How do you safely handle concurrent inventory reservations?",
     "What happens when a primary fails while replicas are lagging?",
     "Why can a query with an index still be slow?"
    ]
   },
   {
    "title": "Completion criteria",
    "items": [
     "You can design schemas from access patterns, diagnose query plans, explain transaction anomalies, and compare database scaling options without prematurely introducing sharding."
    ]
   }
  ],
  "priority": "P0",
  "prerequisites": "Phase 1 fundamentals",
  "sections": [
   {
    "id": "2.1",
    "title": "Data modeling",
    "topics": [
     {
      "id": "entities-and-relationships",
      "t": "Entities and relationships",
      "level": "Beginner",
      "covers": [
       "Entities, relationships, and cardinality",
       "One-to-one, one-to-many, and many-to-many relationships",
       "Join tables and association entities"
      ]
     },
     {
      "id": "normalization",
      "t": "Normalization",
      "level": "Beginner",
      "covers": [
       "Relational modeling and normalization",
       "First, second, and third normal forms"
      ]
     },
     {
      "id": "denormalization",
      "t": "Denormalization",
      "level": "Beginner",
      "covers": [
       "Denormalization and deliberate data duplication"
      ]
     },
     {
      "id": "primary-and-foreign-keys",
      "t": "Primary and foreign keys",
      "level": "Beginner",
      "covers": [
       "Primary, foreign, natural, and surrogate keys",
       "Unique, check, and referential-integrity constraints"
      ]
     },
     {
      "id": "modeling-from-access-patterns",
      "t": "Modeling from access patterns",
      "level": "Beginner",
      "covers": [
       "Access-pattern-driven data modeling",
       "Data access patterns and query flexibility",
       "Data modeling: schemas, indexes, and access patterns"
      ]
     },
     {
      "id": "soft-delete-versus-hard-delete",
      "t": "Soft delete versus hard delete",
      "level": "Beginner",
      "covers": []
     },
     {
      "id": "audit-history-and-immutable-records",
      "t": "Audit history and immutable records",
      "level": "Intermediate",
      "covers": [
       "Auditability and provenance"
      ]
     }
    ]
   },
   {
    "id": "2.2",
    "title": "SQL performance",
    "topics": [
     {
      "id": "n-1-query-problem",
      "t": "N+1 query problem",
      "level": "Beginner",
      "covers": []
     },
     {
      "id": "offset-versus-cursor-pagination",
      "t": "Offset versus cursor pagination",
      "level": "Beginner",
      "covers": [
       "Offset pagination versus keyset pagination",
       "Search pagination and deep-pagination costs"
      ]
     },
     {
      "id": "how-a-sql-query-runs",
      "t": "How a SQL query runs",
      "level": "Intermediate",
      "covers": [
       "SQL query execution lifecycle: parse, plan, optimize, execute"
      ]
     },
     {
      "id": "reading-explain-analyze",
      "t": "Reading EXPLAIN ANALYZE",
      "level": "Intermediate",
      "covers": [
       "Cardinality estimation and table statistics",
       "Estimated rows versus actual rows",
       "Query plan cost versus actual execution time",
       "PostgreSQL EXPLAIN and EXPLAIN ANALYZE",
       "BUFFERS, WAL, planning time, execution time, loops, and row estimates"
      ]
     },
     {
      "id": "sequential-index-and-index-only-scans",
      "t": "Sequential, index, and index-only scans",
      "level": "Intermediate",
      "covers": [
       "When a sequential scan is appropriate versus problematic",
       "When the optimizer chooses a sequential scan despite an index"
      ]
     },
     {
      "id": "join-types-nested-loop-hash-and-merge",
      "t": "Join types: nested loop, hash, and merge",
      "level": "Intermediate",
      "covers": [
       "Join order and selectivity"
      ]
     },
     {
      "id": "slow-query-diagnosis",
      "t": "Slow query diagnosis",
      "level": "Intermediate",
      "covers": [
       "Slow-query logs and workload analysis",
       "Database query profiling"
      ]
     }
    ]
   },
   {
    "id": "2.3",
    "title": "Indexing",
    "topics": [
     {
      "id": "how-a-b-tree-index-works",
      "t": "How a B-tree index works",
      "level": "Beginner",
      "covers": []
     },
     {
      "id": "unique-indexes-and-constraints",
      "t": "Unique indexes and constraints",
      "level": "Beginner",
      "covers": [
       "Unique constraints as concurrency safeguards"
      ]
     },
     {
      "id": "choosing-indexes-from-query-patterns",
      "t": "Choosing indexes from query patterns",
      "level": "Beginner",
      "covers": [
       "Index selectivity and cardinality",
       "Sorting and index-supported ordering",
       "Design schemas and justify indexes from query patterns"
      ]
     },
     {
      "id": "hash-gin-and-brin-indexes",
      "t": "Hash, GIN, and BRIN indexes",
      "level": "Intermediate",
      "covers": []
     },
     {
      "id": "clustered-versus-non-clustered-indexes",
      "t": "Clustered versus non-clustered indexes",
      "level": "Intermediate",
      "covers": [
       "Clustered versus nonclustered indexing concepts"
      ]
     },
     {
      "id": "composite-indexes-and-column-order",
      "t": "Composite indexes and column order",
      "level": "Intermediate",
      "covers": [
       "Composite indexes and column ordering",
       "Leftmost-prefix behavior",
       "Equality and range predicates"
      ]
     },
     {
      "id": "covering-indexes",
      "t": "Covering indexes",
      "level": "Intermediate",
      "covers": [
       "Covering indexes and index-only scans"
      ]
     },
     {
      "id": "partial-and-expression-indexes",
      "t": "Partial and expression indexes",
      "level": "Intermediate",
      "covers": []
     },
     {
      "id": "write-cost-of-indexes",
      "t": "Write cost of indexes",
      "level": "Intermediate",
      "covers": [
       "Index write amplification",
       "Over-indexing and unused indexes",
       "Index design for high-write workloads"
      ]
     }
    ]
   },
   {
    "id": "2.4",
    "title": "Transactions and concurrency",
    "topics": [
     {
      "id": "acid",
      "t": "ACID",
      "level": "Beginner",
      "covers": [
       "ACID properties and transaction boundaries"
      ]
     },
     {
      "id": "isolation-levels",
      "t": "Isolation levels",
      "level": "Intermediate",
      "covers": [
       "Read uncommitted, read committed, repeatable read, and serializable",
       "PostgreSQL isolation behavior"
      ]
     },
     {
      "id": "dirty-non-repeatable-and-phantom-reads",
      "t": "Dirty, non-repeatable, and phantom reads",
      "level": "Intermediate",
      "covers": []
     },
     {
      "id": "optimistic-versus-pessimistic-locking",
      "t": "Optimistic versus pessimistic locking",
      "level": "Intermediate",
      "covers": [
       "Optimistic concurrency control and version columns"
      ]
     },
     {
      "id": "row-locks-table-locks-and-lock-waits",
      "t": "Row locks, table locks, and lock waits",
      "level": "Intermediate",
      "covers": [
       "Row-level and table-level locks",
       "Transaction duration and contention",
       "Lock waits and long-running transactions"
      ]
     },
     {
      "id": "deadlocks",
      "t": "Deadlocks",
      "level": "Intermediate",
      "covers": [
       "Deadlocks and lock ordering",
       "Lock contention and deadlocks"
      ]
     },
     {
      "id": "mvcc",
      "t": "MVCC",
      "level": "Intermediate",
      "covers": [
       "MVCC and snapshots"
      ]
     },
     {
      "id": "atomic-and-conditional-updates",
      "t": "Atomic and conditional updates",
      "level": "Intermediate",
      "covers": [
       "Atomic updates and conditional writes",
       "Compare-and-set operations"
      ]
     },
     {
      "id": "lost-updates-and-write-skew",
      "t": "Lost updates and write skew",
      "level": "Advanced",
      "covers": []
     }
    ]
   },
   {
    "id": "2.5",
    "title": "Choosing a database",
    "topics": [
     {
      "id": "sql-versus-nosql",
      "t": "SQL versus NoSQL",
      "level": "Beginner",
      "covers": [
       "Relational databases and structured transactions",
       "Relational joins versus application-managed relationships",
       "Partitioning models and operational complexity",
       "Choose a database based on workload, not trend"
      ]
     },
     {
      "id": "key-value-databases",
      "t": "Key-value databases",
      "level": "Beginner",
      "covers": []
     },
     {
      "id": "document-databases",
      "t": "Document databases",
      "level": "Beginner",
      "covers": []
     },
     {
      "id": "database-versus-search-engine",
      "t": "Database versus search engine",
      "level": "Beginner",
      "covers": [
       "Search-oriented indexes",
       "Relational queries versus full-text search"
      ]
     },
     {
      "id": "wide-column-databases",
      "t": "Wide-column databases",
      "level": "Intermediate",
      "covers": []
     },
     {
      "id": "graph-databases",
      "t": "Graph databases",
      "level": "Intermediate",
      "covers": []
     },
     {
      "id": "time-series-databases",
      "t": "Time-series databases",
      "level": "Intermediate",
      "covers": []
     }
    ]
   },
   {
    "id": "2.6",
    "title": "Replication and sharding",
    "topics": [
     {
      "id": "primary-replica-replication",
      "t": "Primary-replica replication",
      "level": "Beginner",
      "covers": [
       "Primary-replica architecture",
       "Primary-backup replication"
      ]
     },
     {
      "id": "read-replicas",
      "t": "Read replicas",
      "level": "Beginner",
      "covers": [
       "Read replicas and read/write routing",
       "Read/write workload isolation"
      ]
     },
     {
      "id": "synchronous-versus-asynchronous-replication",
      "t": "Synchronous versus asynchronous replication",
      "level": "Intermediate",
      "covers": []
     },
     {
      "id": "replication-lag-and-stale-reads",
      "t": "Replication lag and stale reads",
      "level": "Intermediate",
      "covers": [
       "Stale reads and reconciliation"
      ]
     },
     {
      "id": "failover-and-promotion",
      "t": "Failover and promotion",
      "level": "Intermediate",
      "covers": [
       "Failover detection and promotion",
       "Failover testing and failback",
       "Database failover testing"
      ]
     },
     {
      "id": "partitioning-range-list-and-hash",
      "t": "Partitioning: range, list, and hash",
      "level": "Intermediate",
      "covers": [
       "Range-based, list-based, and hash-based partitioning"
      ]
     },
     {
      "id": "sharding-and-choosing-a-shard-key",
      "t": "Sharding and choosing a shard key",
      "level": "Intermediate",
      "covers": [
       "Range, hash, geographic, and directory-based sharding",
       "Shard key selection and cardinality",
       "Partition-aware routing"
      ]
     },
     {
      "id": "sharding-versus-partitioning",
      "t": "Sharding versus partitioning",
      "level": "Intermediate",
      "covers": [
       "Table partitioning versus distributed sharding"
      ]
     },
     {
      "id": "hot-shards-and-hot-partitions",
      "t": "Hot shards and hot partitions",
      "level": "Intermediate",
      "covers": [
       "Hot shards and uneven distribution",
       "Fanout bottlenecks and hot partitions",
       "Hot keys and hot partitions",
       "Skew detection and mitigation"
      ]
     },
     {
      "id": "consistent-hashing",
      "t": "Consistent hashing",
      "level": "Intermediate",
      "covers": [
       "Consistent hashing and virtual nodes"
      ]
     },
     {
      "id": "cross-shard-queries-and-transactions",
      "t": "Cross-shard queries and transactions",
      "level": "Advanced",
      "covers": [
       "Distributed joins and aggregation"
      ]
     },
     {
      "id": "resharding-and-rebalancing",
      "t": "Resharding and rebalancing",
      "level": "Advanced",
      "covers": [
       "Resharding and data migration",
       "Rebalancing and shard placement",
       "Shard splitting and merging",
       "Rebalancing with minimal disruption",
       "Online resharding and migration"
      ]
     },
     {
      "id": "secondary-indexes-across-shards",
      "t": "Secondary indexes across shards",
      "level": "Advanced",
      "covers": [
       "Global secondary indexes"
      ]
     }
    ]
   },
   {
    "id": "2.7",
    "title": "Running a database",
    "topics": [
     {
      "id": "connection-pooling",
      "t": "Connection pooling",
      "level": "Intermediate",
      "covers": [
       "Database connection and pool sizing",
       "Connection exhaustion and connection storms",
       "Database pool saturation",
       "PostgreSQL connection management and transaction boundaries"
      ]
     },
     {
      "id": "zero-downtime-schema-changes",
      "t": "Zero-downtime schema changes",
      "level": "Intermediate",
      "covers": [
       "Schema evolution and backward compatibility",
       "Database migrations and online schema changes",
       "Expand-and-contract schema changes"
      ]
     },
     {
      "id": "batch-writes",
      "t": "Batch writes",
      "level": "Intermediate",
      "covers": [
       "Bulk inserts and batch updates"
      ]
     },
     {
      "id": "data-retention-and-archiving",
      "t": "Data retention and archiving",
      "level": "Intermediate",
      "covers": [
       "Data lifecycle, retention, and deletion",
       "Retention, archival, and deletion"
      ]
     },
     {
      "id": "when-a-database-needs-to-scale",
      "t": "When a database needs to scale",
      "level": "Intermediate",
      "covers": [
       "Database CPU, memory, disk IOPS, and storage throughput",
       "Database capacity limits and scaling triggers"
      ]
     }
    ]
   }
  ]
 },
 {
  "id": "3",
  "title": "Distributed Systems Fundamentals",
  "short": "Distributed systems",
  "extras": [
   {
    "title": "Practice exercises",
    "items": [
     "An order service commits a transaction but crashes before returning the response. Design safe retry behavior.",
     "A distributed lock expires while its owner is paused. Prevent the old owner from corrupting data.",
     "A downstream service slows down and upstream services start retrying. Design recovery.",
     "Two regions accept writes during a network partition. State the consistency trade-offs."
    ]
   },
   {
    "title": "Completion criteria",
    "items": [
     "You can distinguish a timeout from a failed operation, design safe retries, explain consistency choices, and recover from partial success across service boundaries."
    ]
   }
  ],
  "priority": "P0",
  "prerequisites": "Database transactions and networking fundamentals",
  "sections": [
   {
    "id": "3.1",
    "title": "Foundations",
    "topics": [
     {
      "id": "partial-failures-in-distributed-systems",
      "t": "Partial failures in distributed systems",
      "level": "Beginner",
      "covers": [
       "Distributed processes, nodes, and communication",
       "Partial failures versus complete failures",
       "End-to-end correctness across service boundaries"
      ]
     },
     {
      "id": "redundancy-and-single-points-of-failure",
      "t": "Redundancy and single points of failure",
      "level": "Beginner",
      "covers": [
       "Fault tolerance and redundancy",
       "Reliability of critical dependencies",
       "Redundant application and data tiers"
      ]
     },
     {
      "id": "network-partitions",
      "t": "Network partitions",
      "level": "Intermediate",
      "covers": []
     },
     {
      "id": "lost-duplicated-and-reordered-messages",
      "t": "Lost, duplicated, and reordered messages",
      "level": "Intermediate",
      "covers": [
       "Message delay, duplication, loss, and reordering"
      ]
     },
     {
      "id": "failure-detection-and-heartbeats",
      "t": "Failure detection and heartbeats",
      "level": "Intermediate",
      "covers": [
       "Failure detection and its limitations"
      ]
     },
     {
      "id": "failure-domains-and-blast-radius",
      "t": "Failure domains and blast radius",
      "level": "Intermediate",
      "covers": [
       "Redundancy and failure-domain isolation",
       "Failure isolation and blast-radius reduction"
      ]
     },
     {
      "id": "clock-skew-and-ordering-events",
      "t": "Clock skew and ordering events",
      "level": "Advanced",
      "covers": [
       "Independent clocks and clock skew",
       "Wall-clock time versus monotonic time",
       "Clock skew and timestamp-based ordering"
      ]
     }
    ]
   },
   {
    "id": "3.2",
    "title": "CAP and consistency",
    "topics": [
     {
      "id": "cap-theorem",
      "t": "CAP theorem",
      "level": "Beginner",
      "covers": [
       "Consistency, availability, and partition tolerance",
       "CAP theorem and practical limitations"
      ]
     },
     {
      "id": "strong-consistency-and-linearizability",
      "t": "Strong consistency and linearizability",
      "level": "Intermediate",
      "covers": []
     },
     {
      "id": "eventual-consistency",
      "t": "Eventual consistency",
      "level": "Intermediate",
      "covers": [
       "Eventual consistency between services",
       "Eventual consistency between database and consumers"
      ]
     },
     {
      "id": "read-your-writes-and-monotonic-reads",
      "t": "Read-your-writes and monotonic reads",
      "level": "Intermediate",
      "covers": [
       "Client-visible consistency guarantees"
      ]
     },
     {
      "id": "quorum-reads-and-writes",
      "t": "Quorum reads and writes",
      "level": "Intermediate",
      "covers": [
       "Quorum-based decisions",
       "Quorum and replica availability",
       "Quorums and majority intersection"
      ]
     },
     {
      "id": "choosing-consistency-for-each-operation",
      "t": "Choosing consistency for each operation",
      "level": "Intermediate",
      "covers": [
       "Consistency requirements by business operation",
       "Discuss consistency, durability, and availability"
      ]
     },
     {
      "id": "causal-consistency",
      "t": "Causal consistency",
      "level": "Advanced",
      "covers": []
     },
     {
      "id": "read-repair-and-hinted-handoff",
      "t": "Read repair and hinted handoff",
      "level": "Advanced",
      "covers": []
     }
    ]
   },
   {
    "id": "3.3",
    "title": "Coordination",
    "topics": [
     {
      "id": "leader-election",
      "t": "Leader election",
      "level": "Intermediate",
      "covers": [
       "Scheduler leader election",
       "Leader election and terms/epochs"
      ]
     },
     {
      "id": "coordination-services-zookeeper-and-etcd",
      "t": "Coordination services: ZooKeeper and etcd",
      "level": "Intermediate",
      "covers": [
       "Membership changes and node failure",
       "Distributed metadata and configuration"
      ]
     },
     {
      "id": "leader-based-versus-leaderless-replication",
      "t": "Leader-based versus leaderless replication",
      "level": "Advanced",
      "covers": [
       "Leader-follower and leaderless designs"
      ]
     },
     {
      "id": "split-brain-and-fencing-tokens",
      "t": "Split brain and fencing tokens",
      "level": "Advanced",
      "covers": [
       "Split-brain scenarios",
       "Fencing tokens and stale lock holders",
       "Client pauses and stale lock holders",
       "Split-brain prevention"
      ]
     },
     {
      "id": "consensus-and-raft",
      "t": "Consensus and Raft",
      "level": "Advanced",
      "covers": [
       "Raft and Paxos at a conceptual level",
       "Replicated logs and state-machine replication",
       "Raft: leader election, log replication, and commitment",
       "Consensus limitations under network partitions",
       "Consensus versus ordinary replication"
      ]
     }
    ]
   },
   {
    "id": "3.4",
    "title": "Reliable network calls",
    "topics": [
     {
      "id": "timeouts",
      "t": "Timeouts",
      "level": "Beginner",
      "covers": [
       "Timeouts, connection limits, and network failure modes",
       "Connection, request, and end-to-end timeouts"
      ]
     },
     {
      "id": "retries-exponential-backoff-and-jitter",
      "t": "Retries, exponential backoff, and jitter",
      "level": "Beginner",
      "covers": [
       "Retry policies and exponential backoff",
       "Jitter and retry synchronization",
       "Retryable versus non-retryable errors"
      ]
     },
     {
      "id": "fallbacks-and-graceful-degradation",
      "t": "Fallbacks and graceful degradation",
      "level": "Beginner",
      "covers": [
       "Fallbacks and degraded responses",
       "Dependency degradation and fallback behavior"
      ]
     },
     {
      "id": "idempotency-keys",
      "t": "Idempotency keys",
      "level": "Intermediate",
      "covers": [
       "Idempotent database operations",
       "Idempotent API design",
       "Unique identifiers and idempotency keys"
      ]
     },
     {
      "id": "retry-storms-and-cascading-failures",
      "t": "Retry storms and cascading failures",
      "level": "Intermediate",
      "covers": [
       "Retry budgets",
       "Cascading failure prevention",
       "Retry-storm testing"
      ]
     },
     {
      "id": "circuit-breakers",
      "t": "Circuit breakers",
      "level": "Intermediate",
      "covers": [
       "Bulkheads and circuit breakers"
      ]
     },
     {
      "id": "bulkheads-and-concurrency-limits",
      "t": "Bulkheads and concurrency limits",
      "level": "Intermediate",
      "covers": [
       "Bulkheads and resource isolation",
       "Workload isolation"
      ]
     },
     {
      "id": "deadline-propagation-and-cancellation",
      "t": "Deadline propagation and cancellation",
      "level": "Intermediate",
      "covers": [
       "Timeout budgeting across service chains",
       "Cancellation and abandoned work"
      ]
     },
     {
      "id": "hedged-requests",
      "t": "Hedged requests",
      "level": "Advanced",
      "covers": [
       "Hedged requests and duplicate work"
      ]
     }
    ]
   },
   {
    "id": "3.5",
    "title": "Transactions across services",
    "topics": [
     {
      "id": "why-one-transaction-cannot-cover-many-services",
      "t": "Why one transaction cannot cover many services",
      "level": "Intermediate",
      "covers": [
       "Why local database transactions do not cover multiple services"
      ]
     },
     {
      "id": "saga-pattern",
      "t": "Saga pattern",
      "level": "Intermediate",
      "covers": [
       "Sagas and compensating actions",
       "Compensation failure and manual recovery",
       "Saga orchestration and choreography"
      ]
     },
     {
      "id": "choreography-versus-orchestration",
      "t": "Choreography versus orchestration",
      "level": "Intermediate",
      "covers": []
     },
     {
      "id": "long-running-workflows-and-saved-state",
      "t": "Long-running workflows and saved state",
      "level": "Intermediate",
      "covers": [
       "Workflow state persistence",
       "Long-running business processes",
       "Idempotent state transitions",
       "Durable workflow state",
       "Retries and compensation",
       "Cancellation and pause/resume"
      ]
     },
     {
      "id": "change-data-capture-cdc",
      "t": "Change data capture (CDC)",
      "level": "Advanced",
      "covers": [
       "CDC-based publication",
       "CDC pipelines"
      ]
     },
     {
      "id": "two-phase-commit-2pc",
      "t": "Two-phase commit (2PC)",
      "level": "Advanced",
      "covers": [
       "Distributed transaction coordinators"
      ]
     }
    ]
   },
   {
    "id": "3.6",
    "title": "Distributed locks",
    "topics": [
     {
      "id": "distributed-locks-and-lease-expiry",
      "t": "Distributed locks and lease expiry",
      "level": "Intermediate",
      "covers": [
       "Why local locks do not coordinate multiple instances",
       "Distributed lock acquisition and release",
       "Lease expiry and renewal"
      ]
     },
     {
      "id": "database-constraint-instead-of-a-distributed-lock",
      "t": "Database constraint instead of a distributed lock",
      "level": "Intermediate",
      "covers": [
       "When a database constraint is safer than a distributed lock",
       "When coordination is unnecessary"
      ]
     }
    ]
   },
   {
    "id": "3.7",
    "title": "Overload control",
    "topics": [
     {
      "id": "rate-limiting",
      "t": "Rate limiting",
      "level": "Beginner",
      "covers": [
       "API quotas and usage limits",
       "Rate limits by user, tenant, and credential"
      ]
     },
     {
      "id": "rate-limiting-algorithms",
      "t": "Rate limiting algorithms",
      "level": "Intermediate",
      "covers": [
       "Token bucket and leaky bucket",
       "Fixed-window and sliding-window limiters"
      ]
     },
     {
      "id": "load-shedding-and-admission-control",
      "t": "Load shedding and admission control",
      "level": "Intermediate",
      "covers": [
       "Graceful overload handling",
       "Priority queues and workload isolation"
      ]
     },
     {
      "id": "recovering-after-overload",
      "t": "Recovering after overload",
      "level": "Advanced",
      "covers": [
       "Recovery after overload",
       "Backlog recovery after an outage",
       "Recovery capacity after a prolonged outage"
      ]
     }
    ]
   }
  ]
 },
 {
  "id": "4",
  "title": "Messaging and Event-Driven Architecture",
  "short": "Messaging & Kafka",
  "extras": [
   {
    "title": "Practice exercises",
    "items": [
     "Design a Kafka-backed background processing system.",
     "Estimate partitions and consumer capacity from measured throughput and message size.",
     "Design notification fanout for 10 million recipients.",
     "Design reliable database-to-event publication.",
     "Model backlog growth and drain time; handle replay, poison messages, and duplicate delivery."
    ]
   },
   {
    "title": "Completion criteria",
    "items": [
     "You can explain producer-to-broker-to-consumer flow, estimate capacity, prevent unsafe duplicate effects, preserve required ordering, and recover from consumer and broker failures."
    ]
   }
  ],
  "priority": "P0",
  "prerequisites": "Phase 3 fundamentals",
  "sections": [
   {
    "id": "4.1",
    "title": "Messaging basics",
    "topics": [
     {
      "id": "what-is-a-message-queue",
      "t": "What is a message queue",
      "level": "Beginner",
      "covers": []
     },
     {
      "id": "request-response-versus-messaging",
      "t": "Request-response versus messaging",
      "level": "Beginner",
      "covers": [
       "Synchronous request-response versus asynchronous messaging"
      ]
     },
     {
      "id": "producers-consumers-and-brokers",
      "t": "Producers, consumers, and brokers",
      "level": "Beginner",
      "covers": [
       "Producers, consumers, brokers, and message envelopes",
       "Message keys, headers, payloads, and schemas"
      ]
     },
     {
      "id": "events-versus-commands",
      "t": "Events versus commands",
      "level": "Beginner",
      "covers": [
       "Event notification versus event-carried state transfer"
      ]
     },
     {
      "id": "queue-versus-publish-subscribe",
      "t": "Queue versus publish-subscribe",
      "level": "Beginner",
      "covers": [
       "Work queues and competing consumers",
       "Consumer groups versus independent subscriptions"
      ]
     },
     {
      "id": "push-versus-pull",
      "t": "Push versus pull",
      "level": "Beginner",
      "covers": [
       "Push versus pull delivery",
       "Push versus pull models"
      ]
     },
     {
      "id": "message-acknowledgment-ack-and-nack",
      "t": "Message acknowledgment: ACK and NACK",
      "level": "Beginner",
      "covers": []
     },
     {
      "id": "visibility-timeout",
      "t": "Visibility timeout",
      "level": "Intermediate",
      "covers": []
     },
     {
      "id": "message-schemas-and-compatibility",
      "t": "Message schemas and compatibility",
      "level": "Intermediate",
      "covers": [
       "Serialization and deserialization",
       "Schema evolution and compatibility",
       "Event versioning and schema registries",
       "Event versioning and consumer compatibility"
      ]
     }
    ]
   },
   {
    "id": "4.2",
    "title": "Kafka",
    "topics": [
     {
      "id": "rabbitmq-kafka-or-amazon-sqs",
      "t": "RabbitMQ, Kafka, or Amazon SQS",
      "level": "Beginner",
      "covers": []
     },
     {
      "id": "topics-partitions-and-brokers",
      "t": "Topics, partitions, and brokers",
      "level": "Beginner",
      "covers": [
       "Brokers, topics, partitions, and replicas"
      ]
     },
     {
      "id": "consumer-groups",
      "t": "Consumer groups",
      "level": "Beginner",
      "covers": [
       "Consumer groups and partition assignment"
      ]
     },
     {
      "id": "replication-leaders-and-isr",
      "t": "Replication, leaders, and ISR",
      "level": "Intermediate",
      "covers": [
       "Leaders and followers",
       "Partition leadership and replication",
       "Replication factor and in-sync replicas (ISR)"
      ]
     },
     {
      "id": "producer-acknowledgments",
      "t": "Producer acknowledgments",
      "level": "Intermediate",
      "covers": [
       "Producer acknowledgments and durability"
      ]
     },
     {
      "id": "choosing-a-partition-key",
      "t": "Choosing a partition key",
      "level": "Intermediate",
      "covers": [
       "Partition keys and key distribution"
      ]
     },
     {
      "id": "consumer-offsets-and-commits",
      "t": "Consumer offsets and commits",
      "level": "Intermediate",
      "covers": [
       "Offset commits before versus after processing",
       "Kafka client configuration and consumer lifecycle"
      ]
     },
     {
      "id": "consumer-rebalancing",
      "t": "Consumer rebalancing",
      "level": "Intermediate",
      "covers": [
       "Rebalancing and cooperative assignment",
       "Consumer crash and rebalance behavior"
      ]
     },
     {
      "id": "consumer-lag",
      "t": "Consumer lag",
      "level": "Intermediate",
      "covers": [
       "Consumer lag and backlog growth",
       "Queue age versus queue depth",
       "Queue lag and consumer health"
      ]
     },
     {
      "id": "scaling-kafka-consumers",
      "t": "Scaling Kafka consumers",
      "level": "Intermediate",
      "covers": [
       "Consumer throughput and parallelism limits"
      ]
     },
     {
      "id": "batching-and-compression",
      "t": "Batching and compression",
      "level": "Intermediate",
      "covers": [
       "Producer batching, compression, and buffering"
      ]
     },
     {
      "id": "retention-and-log-compaction",
      "t": "Retention and log compaction",
      "level": "Intermediate",
      "covers": [
       "Queue persistence and retention",
       "Retention policies and log compaction"
      ]
     },
     {
      "id": "broker-failure-and-recovery",
      "t": "Broker failure and recovery",
      "level": "Intermediate",
      "covers": [
       "Availability and recovery during broker failures"
      ]
     },
     {
      "id": "idempotent-producer-and-kafka-transactions",
      "t": "Idempotent producer and Kafka transactions",
      "level": "Advanced",
      "covers": [
       "Producer idempotence",
       "Kafka transactions and their scope"
      ]
     }
    ]
   },
   {
    "id": "4.3",
    "title": "Delivery guarantees",
    "topics": [
     {
      "id": "delivery-guarantees-at-most-once-at-least-once-and-exactly-once",
      "t": "Delivery guarantees: at-most-once, at-least-once, and exactly-once",
      "level": "Beginner",
      "covers": [
       "At-most-once and at-least-once RPC execution realities",
       "At-least-once task execution",
       "Limits of end-to-end exactly-once effects",
       "Exactly-once semantics within supported transactional boundaries",
       "Effectively-once business outcomes",
       "Exactly-once processing boundaries"
      ]
     },
     {
      "id": "retry-topics-and-delayed-retries",
      "t": "Retry topics and delayed retries",
      "level": "Beginner",
      "covers": [
       "Retry topics, delayed retries, and retry scheduling"
      ]
     },
     {
      "id": "dead-letter-queues-and-poison-messages",
      "t": "Dead-letter queues and poison messages",
      "level": "Beginner",
      "covers": [
       "Dead-letter queues and dead-letter topics",
       "Retry limits and poison jobs"
      ]
     },
     {
      "id": "idempotent-consumers-and-deduplication",
      "t": "Idempotent consumers and deduplication",
      "level": "Intermediate",
      "covers": [
       "Inbox and deduplication patterns",
       "Duplicate detection and deduplication",
       "Duplicate publication",
       "Duplicate execution and business idempotency",
       "Duplicate detection and deduplication windows"
      ]
     },
     {
      "id": "message-ordering",
      "t": "Message ordering",
      "level": "Intermediate",
      "covers": [
       "Ordering requirements and delivery latency",
       "Ordering across retries",
       "Per-key ordering"
      ]
     },
     {
      "id": "out-of-order-events-and-stale-updates",
      "t": "Out-of-order events and stale updates",
      "level": "Intermediate",
      "covers": [
       "Event-time ordering and out-of-order data",
       "Duplicate and out-of-order updates",
       "Ordering and versioning"
      ]
     },
     {
      "id": "preventing-message-loss",
      "t": "Preventing message loss",
      "level": "Intermediate",
      "covers": []
     },
     {
      "id": "dual-write-problem",
      "t": "Dual-write problem",
      "level": "Intermediate",
      "covers": [
       "Database commits versus offset commits"
      ]
     },
     {
      "id": "transactional-outbox",
      "t": "Transactional outbox",
      "level": "Intermediate",
      "covers": [
       "Polling outbox publishers",
       "Recovery from publication gaps",
       "Transactional outbox and inbox"
      ]
     },
     {
      "id": "replaying-events-safely",
      "t": "Replaying events safely",
      "level": "Intermediate",
      "covers": [
       "Replay and recovery after consumer bugs",
       "Replay, cancellation, and manual redrive",
       "Safe replay and reprocessing",
       "Event replay and historical corrections"
      ]
     }
    ]
   },
   {
    "id": "4.4",
    "title": "Queues in real systems",
    "topics": [
     {
      "id": "traffic-spikes-and-load-leveling",
      "t": "Traffic spikes and load leveling",
      "level": "Beginner",
      "covers": []
     },
     {
      "id": "backpressure",
      "t": "Backpressure",
      "level": "Intermediate",
      "covers": [
       "Bounded and unbounded queues",
       "Queue saturation",
       "Backpressure for slow clients"
      ]
     },
     {
      "id": "estimating-a-message-queue-system",
      "t": "Estimating a message queue system",
      "level": "Intermediate",
      "covers": []
     },
     {
      "id": "real-world-message-queue-designs",
      "t": "Real-world message queue designs",
      "level": "Intermediate",
      "covers": []
     },
     {
      "id": "message-queue-mistakes-and-when-not-to-use-one",
      "t": "Message queue mistakes and when not to use one",
      "level": "Intermediate",
      "covers": []
     }
    ]
   },
   {
    "id": "4.5",
    "title": "Background jobs",
    "topics": [
     {
      "id": "background-job-processing",
      "t": "Background job processing",
      "level": "Beginner",
      "covers": [
       "Background jobs versus domain events",
       "Queue processor architecture"
      ]
     },
     {
      "id": "delayed-and-recurring-jobs",
      "t": "Delayed and recurring jobs",
      "level": "Intermediate",
      "covers": [
       "Job schedulers and delayed jobs",
       "Scheduled versus immediate execution",
       "Time-based scheduling",
       "Cron semantics and time zones",
       "Recurring schedules and daylight-saving transitions"
      ]
     },
     {
      "id": "claiming-jobs-with-leases",
      "t": "Claiming jobs with leases",
      "level": "Intermediate",
      "covers": [
       "Job leasing and visibility timeouts",
       "Claiming jobs safely under concurrency",
       "Lease-based job claiming"
      ]
     },
     {
      "id": "worker-autoscaling",
      "t": "Worker autoscaling",
      "level": "Intermediate",
      "covers": []
     },
     {
      "id": "job-priority-and-fairness",
      "t": "Job priority and fairness",
      "level": "Intermediate",
      "covers": [
       "Workload isolation and tenant fairness",
       "Priority scheduling and fairness"
      ]
     },
     {
      "id": "graceful-shutdown-and-draining",
      "t": "Graceful shutdown and draining",
      "level": "Intermediate",
      "covers": [
       "Graceful worker shutdown and draining",
       "Graceful shutdown and connection draining",
       "Service lifecycle and graceful shutdown"
      ]
     },
     {
      "id": "scheduler-sharding-and-missed-runs",
      "t": "Scheduler sharding and missed runs",
      "level": "Advanced",
      "covers": [
       "Misfires and catch-up execution",
       "Duplicate schedule triggers",
       "Scheduler sharding and partitioning"
      ]
     }
    ]
   },
   {
    "id": "4.6",
    "title": "Stream processing",
    "topics": [
     {
      "id": "batch-versus-stream-processing",
      "t": "Batch versus stream processing",
      "level": "Beginner",
      "covers": [
       "Batch processing versus streaming",
       "Batch versus streaming pipelines"
      ]
     },
     {
      "id": "event-time-versus-processing-time",
      "t": "Event time versus processing time",
      "level": "Intermediate",
      "covers": [
       "Event-time versus processing-time semantics",
       "Event-time and processing-time windows"
      ]
     },
     {
      "id": "windowing-tumbling-sliding-and-session",
      "t": "Windowing: tumbling, sliding, and session",
      "level": "Intermediate",
      "covers": [
       "Tumbling, sliding, and session windows"
      ]
     },
     {
      "id": "late-events-and-watermarks",
      "t": "Late events and watermarks",
      "level": "Advanced",
      "covers": [
       "Late-arriving events and watermarks",
       "Event duplication and late-arriving data"
      ]
     },
     {
      "id": "stateful-streams-and-checkpoints",
      "t": "Stateful streams and checkpoints",
      "level": "Advanced",
      "covers": [
       "Stateful stream processing",
       "Checkpointing and recovery",
       "State stores"
      ]
     }
    ]
   }
  ]
 },
 {
  "id": "5",
  "title": "Core Architecture Components",
  "short": "Core components",
  "extras": [
   {
    "title": "Practice exercises",
    "items": [
     "Design a search backend, secure file-upload platform, multi-channel notification service, and real-time chat connection layer.",
     "Explain which components are needed at small scale and which are introduced only when a measured bottleneck appears."
    ]
   },
   {
    "title": "Completion criteria",
    "items": [
     "You can choose components based on workload, consistency, security, and failure requirements rather than technology popularity."
    ]
   }
  ],
  "priority": "P1",
  "prerequisites": "Phases 1–4",
  "sections": [
   {
    "id": "5.1",
    "title": "APIs",
    "topics": [
     {
      "id": "rest-api-design",
      "t": "REST API design",
      "level": "Beginner",
      "covers": [
       "API design and resource modeling"
      ]
     },
     {
      "id": "api-gateway",
      "t": "API gateway",
      "level": "Beginner",
      "covers": [
       "API gateways and reverse proxies"
      ]
     },
     {
      "id": "pagination-filtering-and-sorting",
      "t": "Pagination, filtering, and sorting",
      "level": "Beginner",
      "covers": [
       "Pagination, filtering, sorting, and bulk APIs"
      ]
     },
     {
      "id": "api-versioning",
      "t": "API versioning",
      "level": "Intermediate",
      "covers": [
       "API versioning and backward compatibility",
       "API deprecation and consumer migration",
       "Backward-compatible API and event evolution"
      ]
     },
     {
      "id": "service-discovery",
      "t": "Service discovery",
      "level": "Intermediate",
      "covers": [
       "Client-side versus server-side load balancing"
      ]
     },
     {
      "id": "async-apis-and-status-polling",
      "t": "Async APIs and status polling",
      "level": "Intermediate",
      "covers": [
       "Long-running operations and status APIs"
      ]
     },
     {
      "id": "webhooks",
      "t": "Webhooks",
      "level": "Intermediate",
      "covers": [
       "Webhooks, callback delivery, and signature verification",
       "Webhook signature validation"
      ]
     },
     {
      "id": "graphql",
      "t": "GraphQL",
      "level": "Intermediate",
      "covers": [
       "GraphQL and its trade-offs where relevant"
      ]
     }
    ]
   },
   {
    "id": "5.2",
    "title": "Caching",
    "topics": [
     {
      "id": "cache-aside",
      "t": "Cache-aside",
      "level": "Beginner",
      "covers": []
     },
     {
      "id": "ttl-and-expiration",
      "t": "TTL and expiration",
      "level": "Beginner",
      "covers": [
       "TTL selection"
      ]
     },
     {
      "id": "eviction-policies-lru-and-lfu",
      "t": "Eviction policies: LRU and LFU",
      "level": "Beginner",
      "covers": [
       "LRU, LFU, and TTL-based eviction"
      ]
     },
     {
      "id": "redis-data-structures",
      "t": "Redis data structures",
      "level": "Beginner",
      "covers": []
     },
     {
      "id": "read-through-and-write-through",
      "t": "Read-through and write-through",
      "level": "Intermediate",
      "covers": []
     },
     {
      "id": "write-back-and-write-around",
      "t": "Write-back and write-around",
      "level": "Intermediate",
      "covers": [
       "Write-behind and write-back"
      ]
     },
     {
      "id": "cache-invalidation-and-stale-data",
      "t": "Cache invalidation and stale data",
      "level": "Intermediate",
      "covers": [
       "Cache consistency and stale-data risk",
       "Cache consistency for critical data"
      ]
     },
     {
      "id": "cache-stampede",
      "t": "Cache stampede",
      "level": "Intermediate",
      "covers": [
       "Cache stampedes and request coalescing",
       "Thundering herds after expiration"
      ]
     },
     {
      "id": "cache-penetration-and-negative-caching",
      "t": "Cache penetration and negative caching",
      "level": "Intermediate",
      "covers": []
     },
     {
      "id": "hot-keys",
      "t": "Hot keys",
      "level": "Intermediate",
      "covers": [
       "Hot keys and key distribution"
      ]
     },
     {
      "id": "cache-warming",
      "t": "Cache warming",
      "level": "Intermediate",
      "covers": [
       "Cache warming and preloading",
       "Cache precomputation"
      ]
     },
     {
      "id": "cache-failure-and-database-fallback",
      "t": "Cache failure and database fallback",
      "level": "Intermediate",
      "covers": []
     },
     {
      "id": "redis-persistence-and-replication",
      "t": "Redis persistence and replication",
      "level": "Intermediate",
      "covers": []
     },
     {
      "id": "redis-cluster",
      "t": "Redis Cluster",
      "level": "Intermediate",
      "covers": [
       "Redis Cluster, hash slots, and resharding"
      ]
     }
    ]
   },
   {
    "id": "5.3",
    "title": "Files and media",
    "topics": [
     {
      "id": "object-block-and-file-storage",
      "t": "Object, block, and file storage",
      "level": "Beginner",
      "covers": []
     },
     {
      "id": "keeping-file-metadata-in-a-database",
      "t": "Keeping file metadata in a database",
      "level": "Beginner",
      "covers": [
       "Blob metadata and object identifiers",
       "Metadata database versus object store"
      ]
     },
     {
      "id": "pre-signed-urls-and-direct-uploads",
      "t": "Pre-signed URLs and direct uploads",
      "level": "Intermediate",
      "covers": [
       "Pre-signed upload and download URLs",
       "Direct client-to-object-storage transfer"
      ]
     },
     {
      "id": "multipart-and-resumable-uploads",
      "t": "Multipart and resumable uploads",
      "level": "Intermediate",
      "covers": [
       "Large-file transfer reliability"
      ]
     },
     {
      "id": "media-processing-thumbnails-and-transcoding",
      "t": "Media processing: thumbnails and transcoding",
      "level": "Intermediate",
      "covers": [
       "Asynchronous media processing",
       "Thumbnails, transcoding, and derived assets",
       "Content delivery and media transcoding"
      ]
     },
     {
      "id": "storage-tiers-and-cleanup",
      "t": "Storage tiers and cleanup",
      "level": "Intermediate",
      "covers": [
       "Object versioning and lifecycle policies",
       "Orphaned objects and cleanup"
      ]
     }
    ]
   },
   {
    "id": "5.4",
    "title": "Search",
    "topics": [
     {
      "id": "inverted-index",
      "t": "Inverted index",
      "level": "Beginner",
      "covers": [
       "Inverted indexes"
      ]
     },
     {
      "id": "text-analysis-and-typo-tolerance",
      "t": "Text analysis and typo tolerance",
      "level": "Intermediate",
      "covers": [
       "Tokenization, stemming, and analyzers",
       "Fuzzy search and typo tolerance"
      ]
     },
     {
      "id": "search-ranking",
      "t": "Search ranking",
      "level": "Intermediate",
      "covers": [
       "Search relevance and ranking"
      ]
     },
     {
      "id": "elasticsearch-shards-and-replicas",
      "t": "Elasticsearch shards and replicas",
      "level": "Intermediate",
      "covers": [
       "Elasticsearch/OpenSearch-style distributed search",
       "Index shards and replicas",
       "Write indexing versus query serving"
      ]
     },
     {
      "id": "keeping-search-in-sync-with-the-database",
      "t": "Keeping search in sync with the database",
      "level": "Intermediate",
      "covers": [
       "Asynchronous index updates",
       "Eventual consistency between database and search",
       "Index freshness and lag monitoring"
      ]
     },
     {
      "id": "autocomplete-and-prefix-matching",
      "t": "Autocomplete and prefix matching",
      "level": "Intermediate",
      "covers": [
       "Search autocomplete and prefix matching"
      ]
     },
     {
      "id": "rebuilding-a-search-index-without-downtime",
      "t": "Rebuilding a search index without downtime",
      "level": "Advanced",
      "covers": [
       "Index rebuilds and backfills"
      ]
     }
    ]
   },
   {
    "id": "5.5",
    "title": "Notifications",
    "topics": [
     {
      "id": "notification-channels-email-sms-push-and-in-app",
      "t": "Notification channels: email, SMS, push, and in-app",
      "level": "Beginner",
      "covers": []
     },
     {
      "id": "user-preferences-and-quiet-hours",
      "t": "User preferences and quiet hours",
      "level": "Intermediate",
      "covers": [
       "Notification preferences and user opt-outs",
       "Quiet hours and time-zone handling"
      ]
     },
     {
      "id": "transactional-versus-bulk-notifications",
      "t": "Transactional versus bulk notifications",
      "level": "Intermediate",
      "covers": [
       "Large recipient lists and recipient expansion",
       "Recipient expansion and fanout",
       "Notification prioritization",
       "Bulk campaigns versus transactional messages"
      ]
     },
     {
      "id": "provider-limits-and-failover",
      "t": "Provider limits and failover",
      "level": "Intermediate",
      "covers": [
       "Provider quotas and throttling",
       "Provider quotas and rate limits",
       "Provider failover and fallback"
      ]
     },
     {
      "id": "delivery-tracking",
      "t": "Delivery tracking",
      "level": "Intermediate",
      "covers": [
       "Delivery receipts and status tracking",
       "Delivery, failure, and bounce tracking"
      ]
     }
    ]
   },
   {
    "id": "5.6",
    "title": "Real-time systems",
    "topics": [
     {
      "id": "scaling-websocket-connections",
      "t": "Scaling WebSocket connections",
      "level": "Intermediate",
      "covers": [
       "Persistent connection management",
       "Connection routing and sticky sessions",
       "Connection registries",
       "Horizontal scaling of connection servers"
      ]
     },
     {
      "id": "heartbeats-and-reconnection",
      "t": "Heartbeats and reconnection",
      "level": "Intermediate",
      "covers": [
       "Heartbeats and idle timeouts",
       "Reconnection and missed-message recovery"
      ]
     },
     {
      "id": "online-presence",
      "t": "Online presence",
      "level": "Intermediate",
      "covers": [
       "Online/offline presence"
      ]
     },
     {
      "id": "message-acknowledgments-in-chat",
      "t": "Message acknowledgments in chat",
      "level": "Intermediate",
      "covers": [
       "Message delivery acknowledgments",
       "Ordering and delivery guarantees"
      ]
     },
     {
      "id": "group-message-fan-out",
      "t": "Group message fan-out",
      "level": "Intermediate",
      "covers": [
       "Per-user and per-room fanout"
      ]
     }
    ]
   },
   {
    "id": "5.7",
    "title": "Authentication and authorization",
    "topics": [
     {
      "id": "authentication-versus-authorization",
      "t": "Authentication versus authorization",
      "level": "Beginner",
      "covers": []
     },
     {
      "id": "sessions-versus-jwt",
      "t": "Sessions versus JWT",
      "level": "Beginner",
      "covers": [
       "Sessions and cookies",
       "JWTs and token validation"
      ]
     },
     {
      "id": "api-keys",
      "t": "API keys",
      "level": "Beginner",
      "covers": [
       "API keys and key rotation"
      ]
     },
     {
      "id": "role-based-access-control-rbac",
      "t": "Role-based access control (RBAC)",
      "level": "Beginner",
      "covers": []
     },
     {
      "id": "attribute-based-access-control-abac",
      "t": "Attribute-based access control (ABAC)",
      "level": "Intermediate",
      "covers": []
     },
     {
      "id": "access-and-refresh-tokens",
      "t": "Access and refresh tokens",
      "level": "Intermediate",
      "covers": [
       "Access and refresh token lifecycle"
      ]
     },
     {
      "id": "oauth-2-0-and-openid-connect",
      "t": "OAuth 2.0 and OpenID Connect",
      "level": "Intermediate",
      "covers": []
     },
     {
      "id": "service-to-service-authentication",
      "t": "Service-to-service authentication",
      "level": "Intermediate",
      "covers": [
       "Service identities and machine-to-machine authentication",
       "Secure service-to-service communication"
      ]
     },
     {
      "id": "permission-caching-and-revocation",
      "t": "Permission caching and revocation",
      "level": "Intermediate",
      "covers": []
     }
    ]
   },
   {
    "id": "5.8",
    "title": "Observability",
    "topics": [
     {
      "id": "logs-metrics-and-traces",
      "t": "Logs, metrics, and traces",
      "level": "Beginner",
      "covers": [
       "Logs, metrics, and distributed traces",
       "Structured logging",
       "Metrics collection and dashboards"
      ]
     },
     {
      "id": "distributed-tracing-and-correlation-ids",
      "t": "Distributed tracing and correlation IDs",
      "level": "Intermediate",
      "covers": [
       "Correlation IDs and trace context propagation",
       "Trace sampling"
      ]
     },
     {
      "id": "red-and-use-methods",
      "t": "RED and USE methods",
      "level": "Intermediate",
      "covers": [
       "RED: rate, errors, duration",
       "USE: utilization, saturation, errors",
       "RED and USE methodologies"
      ]
     },
     {
      "id": "alerting-on-slos",
      "t": "Alerting on SLOs",
      "level": "Intermediate",
      "covers": [
       "Alert thresholds and actionable alerts",
       "SLO-based alerting"
      ]
     },
     {
      "id": "business-metrics-versus-system-metrics",
      "t": "Business metrics versus system metrics",
      "level": "Intermediate",
      "covers": [
       "Business metrics versus infrastructure metrics",
       "Business-level success and failure metrics"
      ]
     },
     {
      "id": "high-cardinality-metrics",
      "t": "High-cardinality metrics",
      "level": "Advanced",
      "covers": [
       "High-cardinality metric risks",
       "Cardinality and telemetry cost"
      ]
     }
    ]
   }
  ]
 },
 {
  "id": "6",
  "title": "Scalable Architecture Patterns",
  "short": "Scalable patterns",
  "extras": [
   {
    "title": "Practice exercises",
    "items": [
     "Design a multi-tenant SaaS backend, durable distributed scheduler, and news feed with extremely popular users.",
     "Compare a modular monolith with microservices for a growing product.",
     "Design a read model and explain how it stays consistent with the source of truth."
    ]
   },
   {
    "title": "Completion criteria",
    "items": [
     "You can explain why a pattern is necessary, the complexity it introduces, and when a simpler design is preferable."
    ]
   }
  ],
  "priority": "P1",
  "prerequisites": "Phases 1–5",
  "sections": [
   {
    "id": "6.1",
    "title": "Service design",
    "topics": [
     {
      "id": "monolith-versus-microservices",
      "t": "Monolith versus microservices",
      "level": "Beginner",
      "covers": [
       "Monolith, modular monolith, and microservices",
       "Distributed monolith failure modes",
       "Service proliferation and operational overhead",
       "Monolith-to-microservices migration"
      ]
     },
     {
      "id": "service-boundaries-and-bounded-contexts",
      "t": "Service boundaries and bounded contexts",
      "level": "Intermediate",
      "covers": [
       "Domain-driven design (DDD) fundamentals",
       "Bounded contexts and aggregates",
       "Service boundaries and ownership"
      ]
     },
     {
      "id": "database-per-service",
      "t": "Database per service",
      "level": "Intermediate",
      "covers": [
       "Data ownership and database-per-service trade-offs",
       "Shared databases and coupling"
      ]
     },
     {
      "id": "synchronous-versus-event-driven-integration",
      "t": "Synchronous versus event-driven integration",
      "level": "Intermediate",
      "covers": [
       "Service-to-service communication",
       "Event-driven architecture"
      ]
     },
     {
      "id": "strangler-migration",
      "t": "Strangler migration",
      "level": "Intermediate",
      "covers": [
       "Strangler fig and incremental modernization",
       "Monolith-to-modular-monolith migration",
       "Gradual traffic migration"
      ]
     }
    ]
   },
   {
    "id": "6.2",
    "title": "Patterns",
    "topics": [
     {
      "id": "cqrs",
      "t": "CQRS",
      "level": "Intermediate",
      "covers": [
       "CQRS: Command Query Responsibility Segregation"
      ]
     },
     {
      "id": "materialized-views-and-read-models",
      "t": "Materialized views and read models",
      "level": "Intermediate",
      "covers": [
       "Materialized aggregates",
       "Materialized views and aggregation tables"
      ]
     },
     {
      "id": "api-composition",
      "t": "API composition",
      "level": "Intermediate",
      "covers": []
     },
     {
      "id": "backend-for-frontend-bff",
      "t": "Backend for frontend (BFF)",
      "level": "Intermediate",
      "covers": []
     },
     {
      "id": "event-sourcing",
      "t": "Event sourcing",
      "level": "Advanced",
      "covers": []
     },
     {
      "id": "sidecar-and-service-mesh",
      "t": "Sidecar and service mesh",
      "level": "Advanced",
      "covers": [
       "Sidecar and ambassador patterns",
       "Service meshes and their trade-offs"
      ]
     }
    ]
   },
   {
    "id": "6.3",
    "title": "Fan-out and aggregation",
    "topics": [
     {
      "id": "fan-out-on-write-versus-fan-out-on-read",
      "t": "Fan-out on write versus fan-out on read",
      "level": "Intermediate",
      "covers": [
       "Fanout-on-write versus fanout-on-read"
      ]
     },
     {
      "id": "celebrity-and-hot-user-problem",
      "t": "Celebrity and hot user problem",
      "level": "Intermediate",
      "covers": [
       "Hot users, hot keys, and celebrity workloads"
      ]
     },
     {
      "id": "scatter-gather-and-partial-results",
      "t": "Scatter-gather and partial results",
      "level": "Intermediate",
      "covers": [
       "Scatter-gather queries",
       "Parallel execution and partial results",
       "Request fanout and amplification"
      ]
     },
     {
      "id": "request-batching-and-coalescing",
      "t": "Request batching and coalescing",
      "level": "Intermediate",
      "covers": [
       "Batch processing and micro-batching",
       "Request aggregation and batching",
       "Debouncing and coalescing"
      ]
     },
     {
      "id": "mapreduce",
      "t": "MapReduce",
      "level": "Advanced",
      "covers": []
     }
    ]
   },
   {
    "id": "6.4",
    "title": "Data pipelines",
    "topics": [
     {
      "id": "oltp-versus-olap",
      "t": "OLTP versus OLAP",
      "level": "Beginner",
      "covers": []
     },
     {
      "id": "etl-versus-elt",
      "t": "ETL versus ELT",
      "level": "Intermediate",
      "covers": []
     },
     {
      "id": "data-warehouse-versus-data-lake",
      "t": "Data warehouse versus data lake",
      "level": "Intermediate",
      "covers": [
       "Data lake, warehouse, and lakehouse concepts"
      ]
     },
     {
      "id": "backfills-and-reprocessing",
      "t": "Backfills and reprocessing",
      "level": "Intermediate",
      "covers": [
       "Reprocessing historical events",
       "Data migrations and backfills",
       "Data backfills and consistency verification"
      ]
     }
    ]
   },
   {
    "id": "6.5",
    "title": "Multi-tenant systems",
    "topics": [
     {
      "id": "tenant-isolation-models",
      "t": "Tenant isolation models",
      "level": "Intermediate",
      "covers": [
       "Multi-tenant data models",
       "Shared database and shared schema",
       "Shared database and tenant-specific schema",
       "Database-per-tenant",
       "Tenant routing and tenant metadata"
      ]
     },
     {
      "id": "noisy-neighbors-and-tenant-quotas",
      "t": "Noisy neighbors and tenant quotas",
      "level": "Intermediate",
      "covers": [
       "Isolation and noisy-neighbor protection",
       "Per-tenant quotas and rate limits",
       "Fair resource allocation",
       "Resource quotas and noisy-neighbor controls"
      ]
     },
     {
      "id": "preventing-cross-tenant-access",
      "t": "Preventing cross-tenant access",
      "level": "Intermediate",
      "covers": [
       "Tenant-scoped authorization",
       "Tenant-aware cache keys",
       "Tenant data isolation",
       "Tenant identity propagation",
       "Authorization at service and data layers",
       "Cross-tenant access prevention",
       "Tenant-scoped cache and search keys"
      ]
     },
     {
      "id": "moving-a-tenant-to-another-shard-or-region",
      "t": "Moving a tenant to another shard or region",
      "level": "Advanced",
      "covers": [
       "Tenant migration and data residency"
      ]
     }
    ]
   }
  ]
 },
 {
  "id": "7",
  "title": "Reliability, Availability, and Disaster Recovery",
  "short": "Reliability & recovery",
  "extras": [
   {
    "title": "Practice exercises",
    "items": [
     "A database fails over with replication lag.",
     "A region becomes unavailable.",
     "A downstream dependency remains slow for 30 minutes.",
     "Define recovery strategies, data-loss implications, and availability trade-offs."
    ]
   },
   {
    "title": "Completion criteria",
    "items": [
     "You can quantify reliability targets, identify failure domains, explain recovery trade-offs, and design systems that remain useful during partial outages."
    ]
   }
  ],
  "priority": "P1",
  "prerequisites": "Distributed systems and core architecture",
  "sections": [
   {
    "id": "7.1",
    "title": "High availability",
    "topics": [
     {
      "id": "active-passive-versus-active-active",
      "t": "Active-passive versus active-active",
      "level": "Intermediate",
      "covers": [
       "Active-passive architecture"
      ]
     },
     {
      "id": "load-balancer-high-availability",
      "t": "Load balancer high availability",
      "level": "Intermediate",
      "covers": [
       "Load-balancer failure handling"
      ]
     },
     {
      "id": "fail-open-versus-fail-closed",
      "t": "Fail-open versus fail-closed",
      "level": "Intermediate",
      "covers": [
       "Fail-open versus fail-closed decisions",
       "Secure defaults and fail-safe behavior"
      ]
     },
     {
      "id": "mttd-and-mttr",
      "t": "MTTD and MTTR",
      "level": "Intermediate",
      "covers": [
       "Mean time to detect (MTTD)",
       "Mean time to recover (MTTR)"
      ]
     }
    ]
   },
   {
    "id": "7.2",
    "title": "Disaster recovery",
    "topics": [
     {
      "id": "rto-and-rpo",
      "t": "RTO and RPO",
      "level": "Beginner",
      "covers": [
       "Recovery time objective (RTO)",
       "Recovery point objective (RPO)",
       "Recovery objectives and regional capacity"
      ]
     },
     {
      "id": "backups-and-restore-testing",
      "t": "Backups and restore testing",
      "level": "Beginner",
      "covers": [
       "Backup and restore strategies",
       "Full, incremental, and differential backups",
       "Restore validation and recovery drills",
       "Replication versus backup"
      ]
     },
     {
      "id": "point-in-time-recovery",
      "t": "Point-in-time recovery",
      "level": "Intermediate",
      "covers": [
       "Data corruption and accidental deletion recovery"
      ]
     },
     {
      "id": "disaster-recovery-strategies",
      "t": "Disaster recovery strategies",
      "level": "Intermediate",
      "covers": [
       "Cross-zone and cross-region recovery",
       "Disaster recovery runbooks",
       "Disaster recovery testing",
       "Disaster recovery drills"
      ]
     }
    ]
   },
   {
    "id": "7.3",
    "title": "Testing",
    "topics": [
     {
      "id": "load-stress-spike-and-soak-tests",
      "t": "Load, stress, spike, and soak tests",
      "level": "Intermediate",
      "covers": [
       "Load, stress, spike, and soak testing",
       "JMeter and load-test design",
       "Load testing, profiling, and performance regression analysis"
      ]
     },
     {
      "id": "chaos-engineering",
      "t": "Chaos engineering",
      "level": "Advanced",
      "covers": [
       "Fault injection and chaos engineering",
       "Dependency latency injection",
       "Partial outage simulations"
      ]
     }
    ]
   }
  ]
 },
 {
  "id": "8",
  "title": "Security, Privacy, and Multi-Tenancy",
  "short": "Security & privacy",
  "extras": [
   {
    "title": "Practice exercises",
    "items": [
     "Design a multi-tenant SaaS platform.",
     "Prevent one customer from accessing another customer's data.",
     "Secure a public file-processing API.",
     "Explain how security controls affect performance and availability."
    ]
   },
   {
    "title": "Completion criteria",
    "items": [
     "You can identify the threat model, enforce authorization across the architecture, protect sensitive data, and explain the impact of security decisions."
    ]
   }
  ],
  "priority": "P1",
  "prerequisites": "API and architecture fundamentals",
  "sections": [
   {
    "id": "8.1",
    "title": "Protecting systems",
    "topics": [
     {
      "id": "encryption-in-transit-and-at-rest",
      "t": "Encryption in transit and at rest",
      "level": "Beginner",
      "covers": [
       "TLS in transit and encryption at rest",
       "Encryption and key isolation"
      ]
     },
     {
      "id": "secrets-and-key-management",
      "t": "Secrets and key management",
      "level": "Intermediate",
      "covers": [
       "Key management and rotation"
      ]
     },
     {
      "id": "threat-modeling",
      "t": "Threat modeling",
      "level": "Intermediate",
      "covers": [
       "Threat modeling and attack surfaces"
      ]
     },
     {
      "id": "zero-trust",
      "t": "Zero trust",
      "level": "Intermediate",
      "covers": [
       "Zero-trust architecture fundamentals"
      ]
     }
    ]
   },
   {
    "id": "8.2",
    "title": "Common attacks",
    "topics": [
     {
      "id": "injection-and-input-validation",
      "t": "Injection and input validation",
      "level": "Beginner",
      "covers": [
       "Request validation and payload limits",
       "OWASP Top 10 concepts"
      ]
     },
     {
      "id": "broken-access-control-and-idor",
      "t": "Broken access control and IDOR",
      "level": "Intermediate",
      "covers": []
     },
     {
      "id": "xss-csrf-and-cors",
      "t": "XSS, CSRF, and CORS",
      "level": "Intermediate",
      "covers": []
     },
     {
      "id": "ssrf",
      "t": "SSRF",
      "level": "Intermediate",
      "covers": [
       "SSRF and unsafe URL fetching"
      ]
     },
     {
      "id": "replay-attacks-and-request-signing",
      "t": "Replay attacks and request signing",
      "level": "Intermediate",
      "covers": []
     },
     {
      "id": "api-abuse-and-credential-stuffing",
      "t": "API abuse and credential stuffing",
      "level": "Intermediate",
      "covers": [
       "Authentication and session attacks",
       "Rate limiting and abuse detection"
      ]
     },
     {
      "id": "secure-file-uploads",
      "t": "Secure file uploads",
      "level": "Intermediate",
      "covers": [
       "Content validation and malware scanning"
      ]
     }
    ]
   },
   {
    "id": "8.3",
    "title": "Data privacy",
    "topics": [
     {
      "id": "protecting-personal-data-pii",
      "t": "Protecting personal data (PII)",
      "level": "Intermediate",
      "covers": [
       "Data classification and sensitivity",
       "PII identification and minimization",
       "Data masking and redaction",
       "Privacy-preserving observability"
      ]
     },
     {
      "id": "audit-logging",
      "t": "Audit logging",
      "level": "Intermediate",
      "covers": [
       "Audit logs and access reviews",
       "Audit trails and security event monitoring",
       "Access logging and auditability"
      ]
     },
     {
      "id": "data-deletion-and-gdpr",
      "t": "Data deletion and GDPR",
      "level": "Intermediate",
      "covers": [
       "Data retention and deletion",
       "Backup retention and deletion obligations",
       "Regulatory requirements relevant to the product"
      ]
     },
     {
      "id": "data-residency",
      "t": "Data residency",
      "level": "Intermediate",
      "covers": [
       "Data residency and regional boundaries",
       "Data locality and residency"
      ]
     }
    ]
   }
  ]
 },
 {
  "id": "9",
  "title": "Infrastructure, Deployment, and Production Operations",
  "short": "Infrastructure & operations",
  "extras": [
   {
    "title": "Practice exercises",
    "items": [
     "Diagnose a service with high p99 latency, saturated database connections, and rising Kafka consumer lag.",
     "Design a safe deployment for a schema change while old and new application versions run concurrently.",
     "Explain how dashboards, logs, and traces work together during an incident."
    ]
   },
   {
    "title": "Completion criteria",
    "items": [
     "You can connect architecture choices to deployment safety, observability, failure diagnosis, and ongoing operational cost."
    ]
   }
  ],
  "priority": "P1",
  "prerequisites": "Foundational architecture knowledge",
  "sections": [
   {
    "id": "9.1",
    "title": "Compute",
    "topics": [
     {
      "id": "virtual-machines-versus-containers",
      "t": "Virtual machines versus containers",
      "level": "Beginner",
      "covers": [
       "Container images and registries"
      ]
     },
     {
      "id": "kubernetes-basics",
      "t": "Kubernetes basics",
      "level": "Beginner",
      "covers": [
       "Pods, deployments, services, and ingress"
      ]
     },
     {
      "id": "regions-and-availability-zones",
      "t": "Regions and availability zones",
      "level": "Beginner",
      "covers": [
       "Availability zones and placement strategies",
       "Regional and availability-zone selection",
       "Single-region multi-zone design"
      ]
     },
     {
      "id": "readiness-and-liveness-probes",
      "t": "Readiness and liveness probes",
      "level": "Intermediate",
      "covers": [
       "Readiness, liveness, and startup probes"
      ]
     },
     {
      "id": "resource-limits-and-cpu-throttling",
      "t": "Resource limits and CPU throttling",
      "level": "Intermediate",
      "covers": [
       "Resource requests and limits",
       "CPU throttling and memory pressure"
      ]
     }
    ]
   },
   {
    "id": "9.2",
    "title": "Deployment",
    "topics": [
     {
      "id": "rolling-deployment",
      "t": "Rolling deployment",
      "level": "Beginner",
      "covers": [
       "Zero-downtime deployment strategies"
      ]
     },
     {
      "id": "blue-green-deployment",
      "t": "Blue-green deployment",
      "level": "Beginner",
      "covers": []
     },
     {
      "id": "feature-flags",
      "t": "Feature flags",
      "level": "Beginner",
      "covers": []
     },
     {
      "id": "canary-release",
      "t": "Canary release",
      "level": "Intermediate",
      "covers": [
       "Progressive delivery and automated rollback",
       "Release health checks and deployment gates",
       "Shadow traffic and canary validation"
      ]
     },
     {
      "id": "rollback-versus-roll-forward",
      "t": "Rollback versus roll-forward",
      "level": "Intermediate",
      "covers": [
       "Rollback versus roll-forward recovery",
       "Rollback and emergency mitigation",
       "Rollback and roll-forward plans",
       "Deployment safety"
      ]
     }
    ]
   },
   {
    "id": "9.3",
    "title": "Incidents",
    "topics": [
     {
      "id": "root-cause-analysis-and-postmortems",
      "t": "Root cause analysis and postmortems",
      "level": "Beginner",
      "covers": [
       "Root-cause analysis and incident timelines",
       "Postmortems and corrective actions"
      ]
     },
     {
      "id": "incident-response",
      "t": "Incident response",
      "level": "Intermediate",
      "covers": [
       "Incident response and severity",
       "On-call ownership and escalation",
       "Incident severity and communication"
      ]
     }
    ]
   },
   {
    "id": "9.4",
    "title": "Java performance",
    "topics": [
     {
      "id": "jvm-memory-and-garbage-collection",
      "t": "JVM memory and garbage collection",
      "level": "Intermediate",
      "covers": [
       "Heap analysis and garbage collection",
       "JVM memory, heap, garbage collection, and allocation pressure"
      ]
     },
     {
      "id": "thread-pools-and-bounded-queues",
      "t": "Thread pools and bounded queues",
      "level": "Intermediate",
      "covers": [
       "Connection and thread-pool saturation",
       "Thread pools, executors, and bounded task queues"
      ]
     },
     {
      "id": "blocking-versus-non-blocking-i-o",
      "t": "Blocking versus non-blocking I/O",
      "level": "Intermediate",
      "covers": []
     },
     {
      "id": "thread-dumps-and-deadlock-diagnosis",
      "t": "Thread dumps and deadlock diagnosis",
      "level": "Intermediate",
      "covers": [
       "Thread safety and shared mutable state",
       "JVM profiling and thread dumps"
      ]
     },
     {
      "id": "cpu-and-memory-profiling",
      "t": "CPU and memory profiling",
      "level": "Intermediate",
      "covers": [
       "Profiling before optimization"
      ]
     }
    ]
   },
   {
    "id": "9.5",
    "title": "Cost",
    "topics": [
     {
      "id": "managed-versus-self-hosted-services",
      "t": "Managed versus self-hosted services",
      "level": "Beginner",
      "covers": []
     },
     {
      "id": "main-cost-drivers-in-the-cloud",
      "t": "Main cost drivers in the cloud",
      "level": "Intermediate",
      "covers": [
       "Compute, storage, and network cost models",
       "Egress and inter-region transfer costs",
       "Capacity reservation and autoscaling costs",
       "Cost of replicas and redundancy",
       "Cost per request, tenant, or transaction"
      ]
     }
    ]
   }
  ]
 },
 {
  "id": "10",
  "title": "Advanced Distributed Architecture",
  "short": "Advanced architecture",
  "extras": [
   {
    "title": "Practice exercises",
    "items": [
     "Design a globally available key-value service.",
     "Design a globally distributed collaboration tool.",
     "Design a metrics ingestion platform.",
     "Design a vector search service and explain how its operational needs differ from relational search."
    ]
   },
   {
    "title": "Completion criteria",
    "items": [
     "You can explain when specialized coordination or consistency mechanisms are required, articulate their costs, and recognize when a conventional database or single-region design is sufficient."
    ]
   }
  ],
  "priority": "P2",
  "prerequisites": "Core phases and applied designs",
  "sections": [
   {
    "id": "10.1",
    "title": "Multi-region",
    "topics": [
     {
      "id": "global-load-balancing",
      "t": "Global load balancing",
      "level": "Intermediate",
      "covers": [
       "Global load balancing and traffic steering"
      ]
     },
     {
      "id": "multi-region-active-passive",
      "t": "Multi-region active-passive",
      "level": "Advanced",
      "covers": [
       "Active-passive regional architecture",
       "Region failover and failback"
      ]
     },
     {
      "id": "multi-region-active-active",
      "t": "Multi-region active-active",
      "level": "Advanced",
      "covers": [
       "Active-active regional architecture",
       "Write routing and ownership",
       "Split-brain writes during isolation",
       "Global versus regional consistency"
      ]
     },
     {
      "id": "cross-region-replication-and-latency",
      "t": "Cross-region replication and latency",
      "level": "Advanced",
      "covers": [
       "Regional data replication",
       "Cross-region latency and bandwidth",
       "Data locality"
      ]
     }
    ]
   },
   {
    "id": "10.2",
    "title": "Conflict resolution",
    "topics": [
     {
      "id": "last-write-wins-and-merge-rules",
      "t": "Last-write-wins and merge rules",
      "level": "Advanced",
      "covers": [
       "Conflict detection and resolution",
       "Last-write-wins and its limitations",
       "Deterministic conflict resolution",
       "Data reconciliation and merge policies"
      ]
     },
     {
      "id": "version-vectors",
      "t": "Version vectors",
      "level": "Advanced",
      "covers": [
       "Version vectors and causal metadata"
      ]
     },
     {
      "id": "crdts-versus-operational-transformation",
      "t": "CRDTs versus operational transformation",
      "level": "Advanced",
      "covers": [
       "Conflict-free replicated data types (CRDTs)"
      ]
     },
     {
      "id": "offline-first-sync",
      "t": "Offline-first sync",
      "level": "Advanced",
      "covers": [
       "Offline-first synchronization"
      ]
     }
    ]
   },
   {
    "id": "10.3",
    "title": "Building blocks",
    "topics": [
     {
      "id": "distributed-id-generation",
      "t": "Distributed ID generation",
      "level": "Intermediate",
      "covers": [
       "Distributed ID generation: UUIDs and Snowflake-style IDs"
      ]
     },
     {
      "id": "distributed-rate-limiting",
      "t": "Distributed rate limiting",
      "level": "Intermediate",
      "covers": []
     },
     {
      "id": "geospatial-indexing-geohash-and-quadtree",
      "t": "Geospatial indexing: geohash and quadtree",
      "level": "Intermediate",
      "covers": [
       "Geospatial indexing and proximity queries"
      ]
     },
     {
      "id": "real-time-location-updates",
      "t": "Real-time location updates",
      "level": "Intermediate",
      "covers": []
     },
     {
      "id": "high-volume-counters",
      "t": "High-volume counters",
      "level": "Intermediate",
      "covers": [
       "High-volume counters and approximate counting"
      ]
     },
     {
      "id": "bloom-filters",
      "t": "Bloom filters",
      "level": "Intermediate",
      "covers": [
       "Bloom filters and probabilistic data structures"
      ]
     },
     {
      "id": "hyperloglog-and-count-min-sketch",
      "t": "HyperLogLog and Count-Min Sketch",
      "level": "Advanced",
      "covers": [
       "HyperLogLog and cardinality estimation"
      ]
     },
     {
      "id": "time-series-ingestion-and-downsampling",
      "t": "Time-series ingestion and downsampling",
      "level": "Advanced",
      "covers": [
       "Metrics collection and aggregation"
      ]
     },
     {
      "id": "recommendation-and-ranking-pipeline",
      "t": "Recommendation and ranking pipeline",
      "level": "Advanced",
      "covers": []
     }
    ]
   },
   {
    "id": "10.4",
    "title": "AI systems",
    "topics": [
     {
      "id": "vector-databases-and-nearest-neighbor-search",
      "t": "Vector databases and nearest-neighbor search",
      "level": "Intermediate",
      "covers": [
       "Vector databases and approximate nearest-neighbor search"
      ]
     },
     {
      "id": "embedding-pipelines",
      "t": "Embedding pipelines",
      "level": "Intermediate",
      "covers": [
       "Embedding generation and indexing pipelines"
      ]
     },
     {
      "id": "retrieval-augmented-generation-rag",
      "t": "Retrieval-augmented generation (RAG)",
      "level": "Intermediate",
      "covers": [
       "Retrieval-augmented generation (RAG) architecture"
      ]
     },
     {
      "id": "llm-cost-evaluation-and-monitoring",
      "t": "LLM cost, evaluation, and monitoring",
      "level": "Intermediate",
      "covers": [
       "AI evaluation, monitoring, and privacy",
       "Token budgets and cost optimization"
      ]
     },
     {
      "id": "llm-inference-and-gpu-serving",
      "t": "LLM inference and GPU serving",
      "level": "Advanced",
      "covers": [
       "LLM inference latency, throughput, and batching",
       "Model serving and GPU capacity constraints"
      ]
     },
     {
      "id": "ai-agents-and-reliable-tool-calls",
      "t": "AI agents and reliable tool calls",
      "level": "Advanced",
      "covers": [
       "AI workflow orchestration and asynchronous execution",
       "Tool-call reliability and idempotency"
      ]
     }
    ]
   }
  ]
 },
 {
  "id": "11",
  "title": "Complete System Design Interview Problem Bank",
  "short": "Design problems",
  "extras": [
   {
    "title": "Completion criteria",
    "items": [
     "You can independently design an unfamiliar system, justify major components, identify the first likely bottleneck, and adapt the architecture when constraints change."
    ]
   }
  ],
  "priority": "P0/P1 applied mastery",
  "prerequisites": "Apply knowledge from Phases 1–5, then add advanced topics as required",
  "sections": [
   {
    "id": "11.1",
    "title": "Start here",
    "topics": [
     {
      "id": "url-shortener",
      "t": "URL shortener",
      "level": "Beginner",
      "covers": [
       "Short-code generation and collision handling",
       "Redirect latency and cache design",
       "Database key selection and uniqueness",
       "Expiration, custom aliases, and analytics",
       "Abuse prevention and capacity estimates"
      ]
     },
     {
      "id": "rate-limiter",
      "t": "Rate limiter",
      "level": "Beginner",
      "covers": [
       "Fixed window, sliding window, and token bucket",
       "Local versus distributed enforcement",
       "Atomic counters and concurrent requests",
       "Burst allowance and quota accuracy",
       "Redis failure and fallback policies"
      ]
     },
     {
      "id": "unique-id-generator",
      "t": "Unique ID generator",
      "level": "Beginner",
      "covers": [
       "Uniqueness and ordering",
       "Coordination, clock skew, throughput, and ID layout"
      ]
     }
    ]
   },
   {
    "id": "11.2",
    "title": "Most asked",
    "topics": [
     {
      "id": "notification-system",
      "t": "Notification system",
      "level": "Intermediate",
      "covers": [
       "Scheduled campaigns and recipient expansion",
       "Queue partitioning and worker autoscaling",
       "Provider rate limits and retries",
       "Delivery tracking, deduplication, and preferences",
       "Traffic spikes and backlog recovery"
      ]
     },
     {
      "id": "chat-application-like-whatsapp",
      "t": "Chat application like WhatsApp",
      "level": "Intermediate",
      "covers": [
       "WebSocket gateways and connection routing",
       "Conversation storage and message ordering",
       "Online presence and offline delivery",
       "Delivery receipts and reconnect recovery",
       "Group chat fanout and hot conversations"
      ]
     },
     {
      "id": "news-feed",
      "t": "News feed",
      "level": "Intermediate",
      "covers": [
       "Fanout-on-write versus fanout-on-read",
       "Celebrity users and hot keys",
       "Feed ranking and materialized timelines",
       "Pagination and freshness",
       "Cache invalidation and feed updates"
      ]
     },
     {
      "id": "video-streaming-like-youtube",
      "t": "Video streaming like YouTube",
      "level": "Intermediate",
      "covers": [
       "Upload and transcoding pipelines",
       "Adaptive bitrate streaming",
       "CDN caching and origin protection",
       "Metadata, playback authorization, and thumbnails",
       "Storage growth and content distribution"
      ]
     },
     {
      "id": "file-storage-and-sync-like-google-drive",
      "t": "File storage and sync like Google Drive",
      "level": "Intermediate",
      "covers": [
       "Metadata versus object storage",
       "Chunked uploads and resumable transfers",
       "Versioning and concurrent edits",
       "Change detection and synchronization",
       "Conflict resolution and sharing permissions"
      ]
     },
     {
      "id": "ticket-or-hotel-booking",
      "t": "Ticket or hotel booking",
      "level": "Intermediate",
      "covers": [
       "Inventory reservation and temporary holds",
       "Concurrent requests for the same seat",
       "Transaction boundaries and overselling prevention",
       "Payment failure and reservation expiry",
       "Hot inventory and flash-sale traffic",
       "Availability, holds, expiry, and concurrent booking",
       "Compensation and payment integration"
      ]
     },
     {
      "id": "search-autocomplete",
      "t": "Search autocomplete",
      "level": "Intermediate",
      "covers": [
       "Prefix indexes and tries",
       "Ranking and popular queries",
       "Caching and update propagation",
       "Freshness and low-latency retrieval"
      ]
     },
     {
      "id": "web-crawler",
      "t": "Web crawler",
      "level": "Intermediate",
      "covers": [
       "URL frontier and deduplication",
       "Politeness and crawl scheduling",
       "Distributed workers and content extraction",
       "Retries, prioritization, and recrawling"
      ]
     },
     {
      "id": "e-commerce-checkout",
      "t": "E-commerce checkout",
      "level": "Intermediate",
      "covers": [
       "Cart consistency, pricing, inventory, and payments",
       "Saga and recovery"
      ]
     },
     {
      "id": "flash-sale-and-inventory",
      "t": "Flash sale and inventory",
      "level": "Intermediate",
      "covers": [
       "Atomic reservations and overselling prevention",
       "Hot keys, admission control, and queueing"
      ]
     },
     {
      "id": "logging-pipeline",
      "t": "Logging pipeline",
      "level": "Intermediate",
      "covers": [
       "Large-scale log ingestion and indexing",
       "Ingestion and buffering",
       "Partitioning and indexing",
       "Retention, backpressure, and replay",
       "Query latency and cost"
      ]
     },
     {
      "id": "feature-flags-and-configuration-service",
      "t": "Feature flags and configuration service",
      "level": "Intermediate",
      "covers": [
       "Low-latency evaluation and propagation",
       "Caching, safe defaults, and rollout controls",
       "Versioning, propagation, caching, and consistency",
       "Rollback and safe defaults"
      ]
     },
     {
      "id": "webhook-delivery-platform",
      "t": "Webhook delivery platform",
      "level": "Intermediate",
      "covers": [
       "Durable delivery, signatures, retries, and tenant isolation",
       "Replay and per-destination failure handling"
      ]
     }
    ]
   },
   {
    "id": "11.3",
    "title": "Hard problems",
    "topics": [
     {
      "id": "ride-hailing-like-uber",
      "t": "Ride-hailing like Uber",
      "level": "Advanced",
      "covers": [
       "Driver location updates and geospatial lookup",
       "Nearby-driver matching",
       "Trip state transitions and assignment conflicts",
       "Real-time communication",
       "Location freshness and high-volume updates"
      ]
     },
     {
      "id": "payment-system",
      "t": "Payment system",
      "level": "Advanced",
      "covers": [
       "Idempotent payment APIs",
       "Double-charge prevention",
       "Ledger entries and atomicity",
       "Payment provider timeouts and reconciliation",
       "Refunds, webhooks, and state transitions",
       "Settlement files and mismatch detection",
       "Idempotent reprocessing and auditability"
      ]
     },
     {
      "id": "banking-ledger",
      "t": "Banking ledger",
      "level": "Advanced",
      "covers": [
       "Double-entry accounting and immutable entries",
       "Reconciliation and transaction correctness"
      ]
     },
     {
      "id": "distributed-job-scheduler",
      "t": "Distributed job scheduler",
      "level": "Advanced",
      "covers": [
       "Durable job state and execution leases",
       "Recurring schedules and time-zone handling",
       "Leader election and scheduler sharding",
       "Retry policies, duplicate execution, and cancellation",
       "Worker autoscaling and fairness",
       "Sandboxing and resource limits",
       "Scheduling, retries, and worker isolation"
      ]
     },
     {
      "id": "distributed-key-value-store",
      "t": "Distributed key-value store",
      "level": "Advanced",
      "covers": [
       "Partitioning, replication, and consistency",
       "Quorum behavior and failure recovery"
      ]
     },
     {
      "id": "metrics-and-monitoring-system",
      "t": "Metrics and monitoring system",
      "level": "Advanced",
      "covers": [
       "High-volume ingestion",
       "Time-series storage and aggregation",
       "Cardinality control",
       "Retention and alert evaluation"
      ]
     },
     {
      "id": "ad-click-and-event-analytics",
      "t": "Ad click and event analytics",
      "level": "Advanced",
      "covers": [
       "Event ingestion and dimensional aggregation",
       "Approximate counting and late data",
       "Query serving and retention"
      ]
     },
     {
      "id": "collaborative-editor-like-google-docs",
      "t": "Collaborative editor like Google Docs",
      "level": "Advanced",
      "covers": [
       "Collaborative editing fundamentals",
       "Concurrent updates and synchronization",
       "CRDT/OT fundamentals and offline clients"
      ]
     },
     {
      "id": "recommendation-system",
      "t": "Recommendation system",
      "level": "Advanced",
      "covers": [
       "Candidate generation and ranking",
       "Feature freshness",
       "Offline training versus online serving"
      ]
     }
    ]
   }
  ]
 },
 {
  "id": "12",
  "title": "Mock Interviews",
  "short": "Mock interviews",
  "extras": [
   {
    "title": "For every architecture, be ready to answer",
    "items": [
     "What happens if traffic increases 10x?",
     "What is the first bottleneck?",
     "What happens when the database or message broker fails?",
     "Can the system lose, reorder, or duplicate work?",
     "How does it recover after a prolonged outage?",
     "What consistency guarantee does the user receive?",
     "How do you migrate the schema or architecture without downtime?",
     "What metrics prove that the system is healthy?",
     "Which components are unnecessary at initial scale?",
     "What changes if the latency requirement becomes stricter?",
     "What is the most expensive component, and why?",
     "What operational burden does the design introduce?"
    ]
   },
   {
    "title": "Completion criteria",
    "items": [
     "You can sustain a 45–60 minute design discussion, defend important trade-offs, respond to changing constraints, and identify what still needs validation."
    ]
   }
  ],
  "priority": "P0 final validation across the roadmap",
  "prerequisites": "",
  "sections": [
   {
    "id": "12.1",
    "title": "Running the interview",
    "topics": [
     {
      "id": "clarify-the-requirements",
      "t": "Clarify the requirements",
      "level": "Beginner",
      "covers": [
       "Clarify ambiguous requirements before designing",
       "Requirement clarification: scope, constraints, measurable targets",
       "Clarify requirements and define measurable SLOs"
      ]
     },
     {
      "id": "estimate-the-scale",
      "t": "Estimate the scale",
      "level": "Beginner",
      "covers": [
       "Estimate traffic, storage, and capacity",
       "Calculate traffic, storage, bandwidth, and capacity"
      ]
     },
     {
      "id": "define-apis-and-data-model",
      "t": "Define APIs and data model",
      "level": "Beginner",
      "covers": []
     },
     {
      "id": "draw-the-high-level-design",
      "t": "Draw the high-level design",
      "level": "Beginner",
      "covers": [
       "Draw a clear high-level architecture",
       "Explain data flow through the system",
       "Architecture: components that directly solve the stated problem"
      ]
     },
     {
      "id": "summarize-design-and-risks",
      "t": "Summarize design and risks",
      "level": "Beginner",
      "covers": [
       "Summarize the design and remaining risks",
       "Communication: structured reasoning and responsiveness"
      ]
     },
     {
      "id": "deep-dive-into-the-hardest-part",
      "t": "Deep dive into the hardest part",
      "level": "Intermediate",
      "covers": [
       "Identify the critical path and likely bottleneck",
       "Deep-dive into the most challenging components",
       "Scalability: traffic, capacity, and bottlenecks",
       "Design Kafka processing with ordering, replay, and recovery"
      ]
     },
     {
      "id": "explain-failures-and-recovery",
      "t": "Explain failures and recovery",
      "level": "Intermediate",
      "covers": [
       "Explain retries, duplicate processing, and failure recovery",
       "Distributed systems: consistency and partial failures",
       "Reliability: retries, recovery, and graceful degradation",
       "Explain consistency, retries, idempotency, and partial failures"
      ]
     },
     {
      "id": "defend-your-trade-offs",
      "t": "Defend your trade-offs",
      "level": "Intermediate",
      "covers": [
       "Compare alternatives and justify trade-offs",
       "Trade-offs: viable alternatives and explicit costs",
       "Compare alternatives using cost, complexity, and reliability"
      ]
     },
     {
      "id": "handle-a-changed-requirement",
      "t": "Handle a changed requirement",
      "level": "Intermediate",
      "covers": [
       "Adapt when the interviewer introduces new constraints"
      ]
     },
     {
      "id": "full-mock-interview",
      "t": "Full mock interview",
      "level": "Advanced",
      "covers": [
       "Complete a system design and defend it under interviewer challenges"
      ]
     }
    ]
   }
  ]
 }
];
window.MOVED = {"1.1/functional-requirements-and-core-user-workflows":"functional-requirements-and-core-user-flows","12.1/identify-important-user-workflows":"functional-requirements-and-core-user-flows","1.1/non-functional-requirements-nfrs":"non-functional-requirements","12.1/define-measurable-non-functional-requirements":"non-functional-requirements","1.1/scope-exclusions-assumptions-and-constraints":"scope-assumptions-and-constraints","1.1/hard-requirements-versus-negotiable-targets":"scope-assumptions-and-constraints","1.1/user-personas-actors-and-access-patterns":"users-actors-and-access-patterns","1.1/read-heavy-write-heavy-compute-heavy-and-storage-heavy-workloads":"read-heavy-versus-write-heavy-systems","1.6/read-write-ratios-and-operation-mix":"read-heavy-versus-write-heavy-systems","1.1/requirement-prioritization-under-interview-time-constraints":"prioritizing-requirements-in-an-interview","12.1/prioritize-functional-requirements":"prioritizing-requirements-in-an-interview","1.1/latency-throughput-availability-durability-consistency-security-and-cost-targets":"latency","1.2/latency-versus-throughput":"latency","7.1/availability-reliability-and-durability":"availability-and-the-nines","3.2/consistency-versus-durability":"durability","2.5/strong-consistency-versus-eventual-consistency":"strong-versus-eventual-consistency","8.1/security-boundaries-and-trust-zones":"security-basics-in-a-design","8.1/least-privilege-and-defense-in-depth":"security-basics-in-a-design","7.1/reliability-versus-cost-trade-offs":"cost-as-a-design-constraint","1.1/service-level-indicators-slis-objectives-slos-and-agreements-slas":"sli-slo-and-sla","7.1/sli-slo-and-sla-design":"sli-slo-and-sla","D/slos-and-error-budgets":"sli-slo-and-sla","7.1/error-budgets-and-release-policies":"error-budgets","5.8/error-budgets-and-alert-fatigue":"error-budgets","1.2/average-median-p90-p95-p99-and-tail-latency":"average-versus-p50-p95-and-p99","9.4/latency-distribution-analysis":"average-versus-p50-p95-and-p99","5.8/histograms-and-latency-percentiles":"average-versus-p50-p95-and-p99","1.2/head-of-line-blocking":"tail-latency-and-head-of-line-blocking","B/tail-latency-and-head-of-line-blocking":"tail-latency-and-head-of-line-blocking","1.2/concurrency-versus-request-rate":"concurrency-versus-request-rate","1.2/little-s-law-concurrency-throughput-and-latency":"little-s-law","1.2/synchronous-versus-asynchronous-execution":"synchronous-versus-asynchronous-processing","3.1/synchronous-versus-asynchronous-communication":"synchronous-versus-asynchronous-processing","5.1/synchronous-versus-asynchronous-boundaries":"synchronous-versus-asynchronous-processing","1.2/cpu-bound-memory-bound-i-o-bound-and-network-bound-workloads":"cpu-bound-versus-i-o-bound-work","B/cpu-memory-disk-and-network-bottlenecks":"cpu-bound-versus-i-o-bound-work","1.2/queueing-delay-saturation-and-utilization":"queueing-utilization-and-saturation","9.4/queueing-and-throughput-bottlenecks":"queueing-utilization-and-saturation","B/queueing-theory-and-saturation":"queueing-utilization-and-saturation","1.2/end-to-end-latency-budgets-across-service-calls":"latency-budget-across-services","1.2/throughput-ceilings-parallelism-and-diminishing-returns":"finding-the-bottleneck","1.3/bottleneck-identification-and-end-to-end-capacity":"finding-the-bottleneck","F/identify-bottlenecks-and-propose-evidence-based-optimizations":"finding-the-bottleneck","1.3/vertical-versus-horizontal-scaling":"vertical-versus-horizontal-scaling","1.3/scale-up-and-scale-out-limits":"vertical-versus-horizontal-scaling","1.3/stateless-versus-stateful-services":"stateless-versus-stateful-services","9.1/stateful-versus-stateless-workloads":"stateless-versus-stateful-services","1.3/load-balancing-health-checks-and-unhealthy-instance-removal":"load-balancing","1.3/round-robin-least-connections-weighted-routing-and-consistent-hash-routing":"load-balancing-algorithms","7.2/health-checks-and-readiness-checks":"health-checks","1.3/autoscaling-signals-cooldowns-and-scaling-lag":"autoscaling","9.1/horizontal-pod-autoscaler-hpa":"autoscaling","9.1/cluster-autoscaling":"autoscaling","1.2/capacity-headroom-and-overload-behavior":"capacity-planning-and-headroom","1.3/capacity-planning-and-safety-margins":"capacity-planning-and-headroom","1.3/scaling-application-database-cache-and-queue-tiers-independently":"capacity-planning-and-headroom","7.4/capacity-limits-and-saturation":"capacity-planning-and-headroom","7.4/capacity-headroom-and-emergency-scaling":"capacity-planning-and-headroom","9.6/capacity-reviews-and-growth-forecasts":"capacity-planning-and-headroom","B/cost-per-operation-and-capacity-headroom":"capacity-planning-and-headroom","D/capacity-forecasting":"capacity-planning-and-headroom","1.4/dns-resolution-caching-and-propagation":"dns","1.4/tcp-udp-connection-establishment-and-retransmission-basics":"tcp-versus-udp","1.4/tls-and-https":"tls-and-https","1.4/http-methods-status-codes-headers-and-semantics":"http-methods-and-status-codes","1.4/http-1-1-http-2-and-http-3-at-an-architectural-level":"http-1-1-http-2-and-http-3","1.4/keep-alive-and-connection-reuse":"connection-reuse-and-keep-alive","1.4/reverse-proxies-and-forward-proxies":"forward-proxy-versus-reverse-proxy","1.4/layer-4-versus-layer-7-load-balancing":"layer-4-versus-layer-7-load-balancing","1.4/rest-rpc-and-grpc":"rest-versus-grpc","5.1/rest-versus-rpc-versus-grpc":"rest-versus-grpc","1.4/websockets-server-sent-events-sse-and-long-polling":"polling-long-polling-sse-and-websockets","5.6/polling-long-polling-sse-and-websockets":"polling-long-polling-sse-and-websockets","1.5/why-caching-helps-and-what-cache-hit-ratio-means":"why-caching-helps-and-hit-ratio","5.2/cache-hit-ratio-and-miss-latency":"why-caching-helps-and-hit-ratio","1.5/local-versus-distributed-caches":"where-to-cache-browser-cdn-application-database","1.5/browser-application-database-and-cdn-caching":"where-to-cache-browser-cdn-application-database","5.2/local-cache-versus-redis":"where-to-cache-browser-cdn-application-database","1.5/static-versus-dynamic-content-delivery":"cdn-and-edge-caching","1.5/geographic-distribution-and-cdn-edge-caching":"cdn-and-edge-caching","5.3/cdn-integration":"cdn-and-edge-caching","1.6/daily-active-users-and-requests-per-user":"traffic-daily-users-to-requests-per-second","1.6/average-and-peak-requests-per-second-rps":"traffic-daily-users-to-requests-per-second","1.1/traffic-distribution-peak-patterns-seasonality-and-burst-behavior":"peak-traffic-and-bursts","1.6/peak-multipliers-bursts-and-seasonal-load":"peak-traffic-and-bursts","1.6/storage-per-day-month-and-year":"storage-estimate","1.6/index-metadata-replication-and-operational-storage-overhead":"storage-estimate","1.6/retention-deletion-archival-and-growth-projections":"storage-estimate","1.4/network-latency-bandwidth-and-egress":"bandwidth-estimate","1.6/payload-size-request-response-bandwidth-and-protocol-overhead":"bandwidth-estimate","1.6/memory-and-cache-sizing":"cache-memory-estimate","5.2/redis-eviction-and-memory-sizing":"cache-memory-estimate","B/cache-sizing-and-memory-pressure":"cache-memory-estimate","1.6/server-capacity-and-instance-count":"server-count-estimate","1.6/requests-per-second-versus-messages-per-second":"kafka-partition-and-consumer-estimate","1.6/kafka-partition-and-consumer-capacity-estimates":"kafka-partition-and-consumer-estimate","4.2/kafka-capacity-planning-and-partition-sizing":"kafka-partition-and-consumer-estimate","1.6/queue-backlog-and-drain-time-estimates":"queue-backlog-and-drain-time","4.5/backlog-sizing-and-drain-time-estimation":"queue-backlog-and-drain-time","1.6/unit-conversion-and-order-of-magnitude-checks":"rounding-units-and-stating-assumptions","1.6/explicit-assumptions-uncertainty-ranges-and-safety-margins":"rounding-units-and-stating-assumptions","2.1/entities-relationships-and-cardinality":"entities-and-relationships","2.1/one-to-one-one-to-many-and-many-to-many-relationships":"entities-and-relationships","2.1/join-tables-and-association-entities":"entities-and-relationships","2.1/relational-modeling-and-normalization":"normalization","2.1/first-second-and-third-normal-forms":"normalization","2.1/denormalization-and-deliberate-data-duplication":"denormalization","2.1/primary-foreign-natural-and-surrogate-keys":"primary-and-foreign-keys","2.1/unique-check-and-referential-integrity-constraints":"primary-and-foreign-keys","2.1/access-pattern-driven-data-modeling":"modeling-from-access-patterns","2.5/data-access-patterns-and-query-flexibility":"modeling-from-access-patterns","12.3/data-modeling-schemas-indexes-and-access-patterns":"modeling-from-access-patterns","2.1/soft-deletes-versus-hard-deletes":"soft-delete-versus-hard-delete","2.1/audit-history-and-immutable-records":"audit-history-and-immutable-records","A/auditability-and-provenance":"audit-history-and-immutable-records","2.2/sql-query-execution-lifecycle-parse-plan-optimize-execute":"how-a-sql-query-runs","2.2/cardinality-estimation-and-table-statistics":"reading-explain-analyze","2.2/estimated-rows-versus-actual-rows":"reading-explain-analyze","2.2/query-plan-cost-versus-actual-execution-time":"reading-explain-analyze","2.2/postgresql-explain-and-explain-analyze":"reading-explain-analyze","2.2/buffers-wal-planning-time-execution-time-loops-and-row-estimates":"reading-explain-analyze","2.2/sequential-scans-index-scans-and-index-only-scans":"sequential-index-and-index-only-scans","2.2/when-a-sequential-scan-is-appropriate-versus-problematic":"sequential-index-and-index-only-scans","2.3/when-the-optimizer-chooses-a-sequential-scan-despite-an-index":"sequential-index-and-index-only-scans","2.2/nested-loop-hash-and-merge-joins":"join-types-nested-loop-hash-and-merge","2.2/join-order-and-selectivity":"join-types-nested-loop-hash-and-merge","2.2/n-1-query-problems":"n-1-query-problem","2.2/offset-pagination-versus-keyset-pagination":"offset-versus-cursor-pagination","5.4/search-pagination-and-deep-pagination-costs":"offset-versus-cursor-pagination","2.7/slow-query-logs-and-workload-analysis":"slow-query-diagnosis","9.4/database-query-profiling":"slow-query-diagnosis","2.3/b-tree-hash-gin-gist-and-brin-index-use-cases":"how-a-b-tree-index-works","2.3/clustered-versus-nonclustered-indexing-concepts":"clustered-versus-non-clustered-indexes","2.3/composite-indexes-and-column-ordering":"composite-indexes-and-column-order","2.3/leftmost-prefix-behavior":"composite-indexes-and-column-order","2.3/equality-and-range-predicates":"composite-indexes-and-column-order","2.3/covering-indexes-and-index-only-scans":"covering-indexes","2.3/partial-and-expression-indexes":"partial-and-expression-indexes","2.3/unique-indexes-and-constraints":"unique-indexes-and-constraints","2.4/unique-constraints-as-concurrency-safeguards":"unique-indexes-and-constraints","2.3/index-selectivity-and-cardinality":"choosing-indexes-from-query-patterns","2.3/sorting-and-index-supported-ordering":"choosing-indexes-from-query-patterns","F/design-schemas-and-justify-indexes-from-query-patterns":"choosing-indexes-from-query-patterns","2.3/index-write-amplification":"write-cost-of-indexes","2.3/over-indexing-and-unused-indexes":"write-cost-of-indexes","2.3/index-design-for-high-write-workloads":"write-cost-of-indexes","2.4/acid-properties-and-transaction-boundaries":"acid","2.4/read-uncommitted-read-committed-repeatable-read-and-serializable":"isolation-levels","2.4/postgresql-isolation-behavior":"isolation-levels","2.4/dirty-reads-non-repeatable-reads-and-phantom-reads":"dirty-non-repeatable-and-phantom-reads","2.4/lost-updates-and-write-skew":"lost-updates-and-write-skew","2.4/optimistic-versus-pessimistic-locking":"optimistic-versus-pessimistic-locking","2.4/optimistic-concurrency-control-and-version-columns":"optimistic-versus-pessimistic-locking","3.6/optimistic-concurrency-control":"optimistic-versus-pessimistic-locking","2.4/row-level-and-table-level-locks":"row-locks-table-locks-and-lock-waits","2.4/transaction-duration-and-contention":"row-locks-table-locks-and-lock-waits","2.7/lock-waits-and-long-running-transactions":"row-locks-table-locks-and-lock-waits","2.4/deadlocks-and-lock-ordering":"deadlocks","3.6/lock-contention-and-deadlocks":"deadlocks","2.4/mvcc-and-snapshots":"mvcc","2.4/atomic-updates-and-conditional-writes":"atomic-and-conditional-updates","3.6/compare-and-set-operations":"atomic-and-conditional-updates","2.5/relational-databases-and-structured-transactions":"sql-versus-nosql","2.5/relational-joins-versus-application-managed-relationships":"sql-versus-nosql","2.5/partitioning-models-and-operational-complexity":"sql-versus-nosql","2.5/choose-a-database-based-on-workload-not-trend":"sql-versus-nosql","2.5/key-value-databases":"key-value-databases","2.5/document-databases":"document-databases","2.5/wide-column-databases":"wide-column-databases","2.5/graph-databases":"graph-databases","2.5/time-series-databases":"time-series-databases","2.5/search-oriented-indexes":"database-versus-search-engine","5.4/relational-queries-versus-full-text-search":"database-versus-search-engine","2.6/primary-replica-architecture":"primary-replica-replication","3.3/primary-backup-replication":"primary-replica-replication","2.6/read-replicas-and-read-write-routing":"read-replicas","2.7/read-write-workload-isolation":"read-replicas","2.6/synchronous-and-asynchronous-replication":"synchronous-versus-asynchronous-replication","3.3/synchronous-versus-asynchronous-replication":"synchronous-versus-asynchronous-replication","2.6/replication-lag-and-stale-reads":"replication-lag-and-stale-reads","3.2/stale-reads-and-reconciliation":"replication-lag-and-stale-reads","2.6/failover-and-promotion":"failover-and-promotion","7.2/failover-detection-and-promotion":"failover-and-promotion","7.2/failover-testing-and-failback":"failover-and-promotion","7.4/database-failover-testing":"failover-and-promotion","2.6/range-based-hash-based-and-directory-based-partitioning":"partitioning-range-list-and-hash","2.6/table-partitioning-versus-distributed-sharding":"sharding-and-choosing-a-shard-key","2.6/shard-key-selection-and-cardinality":"sharding-and-choosing-a-shard-key","10.4/partition-aware-routing":"sharding-and-choosing-a-shard-key","2.6/hot-shards-and-uneven-distribution":"hot-shards-and-hot-partitions","4.7/fanout-bottlenecks-and-hot-partitions":"hot-shards-and-hot-partitions","10.4/hot-keys-and-hot-partitions":"hot-shards-and-hot-partitions","10.4/skew-detection-and-mitigation":"hot-shards-and-hot-partitions","2.6/consistent-hashing-and-virtual-nodes":"consistent-hashing","10.4/consistent-hashing-and-virtual-nodes":"consistent-hashing","2.6/cross-shard-queries-and-transactions":"cross-shard-queries-and-transactions","10.4/distributed-joins-and-aggregation":"cross-shard-queries-and-transactions","10.4/cross-shard-transactions":"cross-shard-queries-and-transactions","2.6/resharding-and-data-migration":"resharding-and-rebalancing","2.6/rebalancing-and-shard-placement":"resharding-and-rebalancing","10.4/shard-splitting-and-merging":"resharding-and-rebalancing","10.4/rebalancing-with-minimal-disruption":"resharding-and-rebalancing","10.4/online-resharding-and-migration":"resharding-and-rebalancing","2.6/global-secondary-indexes":"secondary-indexes-across-shards","10.4/global-indexes":"secondary-indexes-across-shards","1.6/database-connection-and-pool-sizing":"connection-pooling","2.7/connection-pooling-and-pool-sizing":"connection-pooling","2.7/connection-exhaustion-and-connection-storms":"connection-pooling","5.8/database-pool-saturation":"connection-pooling","E/connection-pool-sizing":"connection-pooling","E/postgresql-connection-management-and-transaction-boundaries":"connection-pooling","2.1/schema-evolution-and-backward-compatibility":"zero-downtime-schema-changes","2.7/database-migrations-and-online-schema-changes":"zero-downtime-schema-changes","9.2/database-migration-compatibility":"zero-downtime-schema-changes","9.2/expand-and-contract-schema-changes":"zero-downtime-schema-changes","C/expand-and-contract-schema-evolution":"zero-downtime-schema-changes","2.7/bulk-inserts-and-batch-updates":"batch-writes","2.1/data-lifecycle-retention-and-deletion":"data-retention-and-archiving","2.7/data-retention-archiving-and-deletion":"data-retention-and-archiving","A/retention-archival-and-deletion":"data-retention-and-archiving","2.7/database-cpu-memory-disk-iops-and-storage-throughput":"when-a-database-needs-to-scale","2.7/database-capacity-limits-and-scaling-triggers":"when-a-database-needs-to-scale","3.1/distributed-processes-nodes-and-communication":"partial-failures-in-distributed-systems","3.1/partial-failures-versus-complete-failures":"partial-failures-in-distributed-systems","3.1/end-to-end-correctness-across-service-boundaries":"partial-failures-in-distributed-systems","3.1/network-partitions-and-message-loss":"network-partitions","3.1/message-delay-duplication-loss-and-reordering":"lost-duplicated-and-reordered-messages","3.1/fault-tolerance-and-redundancy":"redundancy-and-single-points-of-failure","7.1/single-points-of-failure":"redundancy-and-single-points-of-failure","7.1/reliability-of-critical-dependencies":"redundancy-and-single-points-of-failure","7.2/redundant-application-and-data-tiers":"redundancy-and-single-points-of-failure","3.1/failure-detection-and-its-limitations":"failure-detection-and-heartbeats","3.1/failure-domains-and-blast-radius":"failure-domains-and-blast-radius","7.1/redundancy-and-failure-domain-isolation":"failure-domains-and-blast-radius","7.2/failure-isolation-and-blast-radius-reduction":"failure-domains-and-blast-radius","3.1/independent-clocks-and-clock-skew":"clock-skew-and-ordering-events","3.1/wall-clock-time-versus-monotonic-time":"clock-skew-and-ordering-events","A/clock-skew-and-timestamp-based-ordering":"clock-skew-and-ordering-events","3.2/consistency-availability-and-partition-tolerance":"cap-theorem","3.2/cap-theorem-and-practical-limitations":"cap-theorem","3.2/strong-consistency-and-linearizability":"strong-consistency-and-linearizability","3.2/eventual-consistency":"eventual-consistency","3.5/eventual-consistency-between-services":"eventual-consistency","4.4/eventual-consistency-between-database-and-consumers":"eventual-consistency","3.2/read-your-writes-and-monotonic-reads":"read-your-writes-and-monotonic-reads","3.2/client-visible-consistency-guarantees":"read-your-writes-and-monotonic-reads","3.2/quorum-reads-and-writes":"quorum-reads-and-writes","3.3/quorum-based-decisions":"quorum-reads-and-writes","7.2/quorum-and-replica-availability":"quorum-reads-and-writes","10.1/quorums-and-majority-intersection":"quorum-reads-and-writes","3.2/consistency-requirements-by-business-operation":"choosing-consistency-for-each-operation","12.1/discuss-consistency-durability-and-availability":"choosing-consistency-for-each-operation","3.2/causal-consistency":"causal-consistency","3.2/read-repair-and-hinted-handoff-concepts":"read-repair-and-hinted-handoff","3.3/leader-election":"leader-election","6.4/scheduler-leader-election":"leader-election","10.1/leader-election-and-terms-epochs":"leader-election","3.3/membership-changes-and-node-failure":"coordination-services-zookeeper-and-etcd","3.3/coordination-services-and-trade-offs":"coordination-services-zookeeper-and-etcd","10.1/coordination-services-and-membership-changes":"coordination-services-zookeeper-and-etcd","10.1/distributed-metadata-and-configuration":"coordination-services-zookeeper-and-etcd","3.3/leader-follower-and-leaderless-designs":"leader-based-versus-leaderless-replication","3.3/split-brain-scenarios":"split-brain-and-fencing-tokens","3.3/fencing-tokens-and-stale-lock-holders":"split-brain-and-fencing-tokens","3.6/client-pauses-and-stale-lock-holders":"split-brain-and-fencing-tokens","3.6/fencing-tokens":"split-brain-and-fencing-tokens","7.2/split-brain-prevention":"split-brain-and-fencing-tokens","10.1/split-brain-and-fencing":"split-brain-and-fencing-tokens","3.3/consensus-fundamentals":"consensus-and-raft","3.3/raft-and-paxos-at-a-conceptual-level":"consensus-and-raft","3.3/replicated-logs-and-state-machine-replication":"consensus-and-raft","10.1/raft-leader-election-log-replication-and-commitment":"consensus-and-raft","10.1/state-machine-replication":"consensus-and-raft","10.1/consensus-limitations-under-network-partitions":"consensus-and-raft","10.1/consensus-versus-ordinary-replication":"consensus-and-raft","1.4/timeouts-connection-limits-and-network-failure-modes":"timeouts","3.4/connection-request-and-end-to-end-timeouts":"timeouts","3.4/retry-policies-and-exponential-backoff":"retries-exponential-backoff-and-jitter","3.4/jitter-and-retry-synchronization":"retries-exponential-backoff-and-jitter","3.4/retryable-versus-non-retryable-errors":"retries-exponential-backoff-and-jitter","3.4/fallbacks-and-degraded-responses":"fallbacks-and-graceful-degradation","7.1/graceful-degradation":"fallbacks-and-graceful-degradation","7.2/dependency-degradation-and-fallback-behavior":"fallbacks-and-graceful-degradation","2.4/idempotent-database-operations":"idempotency-keys","3.4/idempotency-keys":"idempotency-keys","5.1/idempotent-api-design":"idempotency-keys","A/unique-identifiers-and-idempotency-keys":"idempotency-keys","3.4/retry-storms-and-cascading-failures":"retry-storms-and-cascading-failures","3.7/retry-budgets":"retry-storms-and-cascading-failures","3.7/cascading-failure-prevention":"retry-storms-and-cascading-failures","7.4/retry-storm-testing":"retry-storms-and-cascading-failures","3.4/circuit-breakers":"circuit-breakers","6.2/bulkheads-and-circuit-breakers":"circuit-breakers","3.4/bulkheads-and-resource-isolation":"bulkheads-and-concurrency-limits","3.7/concurrency-limits":"bulkheads-and-concurrency-limits","6.3/workload-isolation":"bulkheads-and-concurrency-limits","B/resource-isolation":"bulkheads-and-concurrency-limits","3.4/timeout-budgeting-across-service-chains":"deadline-propagation-and-cancellation","3.4/deadline-propagation":"deadline-propagation-and-cancellation","3.4/cancellation-and-abandoned-work":"deadline-propagation-and-cancellation","E/timeout-and-deadline-propagation":"deadline-propagation-and-cancellation","3.4/hedged-requests-and-duplicate-work":"hedged-requests","3.5/why-local-database-transactions-do-not-cover-multiple-services":"why-one-transaction-cannot-cover-many-services","4.3/database-commits-versus-offset-commits":"dual-write-problem","4.4/dual-write-problem":"dual-write-problem","3.5/sagas-and-compensating-actions":"saga-pattern","3.5/compensation-failure-and-manual-recovery":"saga-pattern","6.2/saga-orchestration-and-choreography":"saga-pattern","3.5/choreography-versus-orchestration":"choreography-versus-orchestration","3.5/transactional-outbox":"transactional-outbox","4.4/transactional-outbox-pattern":"transactional-outbox","4.4/polling-outbox-publishers":"transactional-outbox","4.4/recovery-from-publication-gaps":"transactional-outbox","6.2/transactional-outbox-and-inbox":"transactional-outbox","3.5/workflow-state-persistence":"long-running-workflows-and-saved-state","3.5/long-running-business-processes":"long-running-workflows-and-saved-state","3.5/idempotent-state-transitions":"long-running-workflows-and-saved-state","6.4/durable-workflow-state":"long-running-workflows-and-saved-state","6.4/retries-and-compensation":"long-running-workflows-and-saved-state","6.4/cancellation-and-pause-resume":"long-running-workflows-and-saved-state","6.4/long-running-workflows":"long-running-workflows-and-saved-state","3.5/change-data-capture-cdc":"change-data-capture-cdc","4.4/cdc-based-publication":"change-data-capture-cdc","6.5/cdc-pipelines":"change-data-capture-cdc","3.5/two-phase-commit-2pc":"two-phase-commit-2pc","3.5/distributed-transaction-coordinators":"two-phase-commit-2pc","3.6/why-local-locks-do-not-coordinate-multiple-instances":"distributed-locks-and-lease-expiry","3.6/distributed-lock-acquisition-and-release":"distributed-locks-and-lease-expiry","3.6/lease-expiry-and-renewal":"distributed-locks-and-lease-expiry","3.6/when-a-database-constraint-is-safer-than-a-distributed-lock":"database-constraint-instead-of-a-distributed-lock","3.6/when-coordination-is-unnecessary":"database-constraint-instead-of-a-distributed-lock","3.7/rate-limiting":"rate-limiting","5.1/api-quotas-and-usage-limits":"rate-limiting","5.7/rate-limits-by-user-tenant-and-credential":"rate-limiting","3.7/token-bucket-and-leaky-bucket":"rate-limiting-algorithms","3.7/fixed-window-and-sliding-window-limiters":"rate-limiting-algorithms","3.7/backpressure":"backpressure","3.7/bounded-and-unbounded-queues":"backpressure","3.7/queue-saturation":"backpressure","5.6/backpressure-for-slow-clients":"backpressure","1.3/graceful-overload-handling":"load-shedding-and-admission-control","3.7/load-shedding":"load-shedding-and-admission-control","3.7/admission-control":"load-shedding-and-admission-control","3.7/priority-queues-and-workload-isolation":"load-shedding-and-admission-control","B/load-shedding-and-admission-control":"load-shedding-and-admission-control","3.7/recovery-after-overload":"recovering-after-overload","4.7/backlog-recovery-after-an-outage":"recovering-after-overload","7.4/recovery-capacity-after-a-prolonged-outage":"recovering-after-overload","4.1/synchronous-request-response-versus-asynchronous-messaging":"request-response-versus-messaging","4.1/queues-versus-publish-subscribe":"queue-versus-publish-subscribe","4.1/work-queues-and-competing-consumers":"queue-versus-publish-subscribe","4.7/consumer-groups-versus-independent-subscriptions":"queue-versus-publish-subscribe","4.1/producers-consumers-brokers-and-message-envelopes":"producers-consumers-and-brokers","4.1/message-keys-headers-payloads-and-schemas":"producers-consumers-and-brokers","4.1/event-notification-versus-event-carried-state-transfer":"events-versus-commands","4.1/commands-versus-events":"events-versus-commands","4.7/push-versus-pull-delivery":"push-versus-pull","6.3/push-versus-pull-models":"push-versus-pull","4.1/serialization-and-deserialization":"message-schemas-and-compatibility","4.1/schema-evolution-and-compatibility":"message-schemas-and-compatibility","4.4/event-versioning-and-schema-registries":"message-schemas-and-compatibility","A/schema-and-event-compatibility":"message-schemas-and-compatibility","C/event-versioning-and-consumer-compatibility":"message-schemas-and-compatibility","4.2/brokers-topics-partitions-and-replicas":"topics-partitions-and-brokers","4.2/consumer-groups-and-partition-assignment":"consumer-groups","4.2/leaders-and-followers":"replication-leaders-and-isr","4.2/partition-leadership-and-replication":"replication-leaders-and-isr","4.2/replication-factor-and-in-sync-replicas-isr":"replication-leaders-and-isr","4.2/producer-acknowledgments-and-durability":"producer-acknowledgments","4.2/partition-keys-and-key-distribution":"choosing-a-partition-key","4.2/consumer-offsets-and-offset-commits":"consumer-offsets-and-commits","4.3/offset-commits-before-versus-after-processing":"consumer-offsets-and-commits","E/kafka-client-configuration-and-consumer-lifecycle":"consumer-offsets-and-commits","4.2/rebalancing-and-cooperative-assignment":"consumer-rebalancing","4.3/consumer-crash-and-rebalance-behavior":"consumer-rebalancing","4.2/consumer-lag-and-backlog-growth":"consumer-lag","4.5/queue-age-versus-queue-depth":"consumer-lag","5.8/queue-lag-and-consumer-health":"consumer-lag","4.2/consumer-throughput-and-parallelism-limits":"scaling-kafka-consumers","4.2/producer-batching-compression-and-buffering":"batching-and-compression","B/batching-and-compression":"batching-and-compression","4.1/queue-persistence-and-retention":"retention-and-log-compaction","4.2/retention-policies-and-log-compaction":"retention-and-log-compaction","4.2/availability-and-recovery-during-broker-failures":"broker-failure-and-recovery","4.2/producer-idempotence":"idempotent-producer-and-kafka-transactions","4.2/kafka-transactions-and-their-scope":"idempotent-producer-and-kafka-transactions","4.3/at-most-once-delivery":"delivery-guarantees-at-most-once-at-least-once-and-exactly-once","3.1/at-most-once-and-at-least-once-rpc-execution-realities":"delivery-guarantees-at-most-once-at-least-once-and-exactly-once","4.3/at-least-once-delivery":"delivery-guarantees-at-most-once-at-least-once-and-exactly-once","4.5/at-least-once-task-execution":"delivery-guarantees-at-most-once-at-least-once-and-exactly-once","3.4/limits-of-end-to-end-exactly-once-effects":"delivery-guarantees-at-most-once-at-least-once-and-exactly-once","4.3/exactly-once-semantics-within-supported-transactional-boundaries":"delivery-guarantees-at-most-once-at-least-once-and-exactly-once","4.3/effectively-once-business-outcomes":"delivery-guarantees-at-most-once-at-least-once-and-exactly-once","4.6/exactly-once-processing-boundaries":"delivery-guarantees-at-most-once-at-least-once-and-exactly-once","3.4/deduplication-and-idempotent-consumers":"idempotent-consumers-and-deduplication","3.5/inbox-and-deduplication-patterns":"idempotent-consumers-and-deduplication","4.3/duplicate-detection-and-deduplication":"idempotent-consumers-and-deduplication","4.4/duplicate-publication":"idempotent-consumers-and-deduplication","4.4/inbox-pattern-and-idempotent-consumers":"idempotent-consumers-and-deduplication","4.5/duplicate-execution-and-business-idempotency":"idempotent-consumers-and-deduplication","A/duplicate-detection-and-deduplication-windows":"idempotent-consumers-and-deduplication","4.1/ordering-requirements-and-delivery-latency":"message-ordering","4.3/ordering-across-retries":"message-ordering","4.3/per-key-ordering":"message-ordering","4.3/out-of-order-events-and-stale-updates":"out-of-order-events-and-stale-updates","4.6/event-time-ordering-and-out-of-order-data":"out-of-order-events-and-stale-updates","10.3/duplicate-and-out-of-order-updates":"out-of-order-events-and-stale-updates","A/ordering-and-versioning":"out-of-order-events-and-stale-updates","4.3/poison-messages":"dead-letter-queues-and-poison-messages","4.3/dead-letter-queues-and-dead-letter-topics":"dead-letter-queues-and-poison-messages","4.5/retry-limits-and-poison-jobs":"dead-letter-queues-and-poison-messages","4.3/retry-topics-delayed-retries-and-retry-scheduling":"retry-topics-and-delayed-retries","4.3/replay-and-recovery-after-consumer-bugs":"replaying-events-safely","4.5/replay-cancellation-and-manual-redrive":"replaying-events-safely","9.6/safe-replay-and-reprocessing":"replaying-events-safely","A/event-replay-and-historical-corrections":"replaying-events-safely","4.5/background-jobs-versus-domain-events":"background-job-processing","4.5/queue-processor-architecture":"background-job-processing","4.5/job-schedulers-and-delayed-jobs":"delayed-and-recurring-jobs","4.5/scheduled-versus-immediate-execution":"delayed-and-recurring-jobs","6.4/time-based-scheduling":"delayed-and-recurring-jobs","6.4/cron-semantics-and-time-zones":"delayed-and-recurring-jobs","6.4/recurring-schedules-and-daylight-saving-transitions":"delayed-and-recurring-jobs","6.4/delayed-job-execution":"delayed-and-recurring-jobs","4.5/job-leasing-and-visibility-timeouts":"claiming-jobs-with-leases","4.5/claiming-jobs-safely-under-concurrency":"claiming-jobs-with-leases","6.4/lease-based-job-claiming":"claiming-jobs-with-leases","4.5/worker-autoscaling":"worker-autoscaling","4.5/job-priority-and-fairness":"job-priority-and-fairness","4.5/workload-isolation-and-tenant-fairness":"job-priority-and-fairness","6.3/priority-scheduling-and-fairness":"job-priority-and-fairness","4.5/graceful-worker-shutdown-and-draining":"graceful-shutdown-and-draining","7.2/graceful-shutdown-and-connection-draining":"graceful-shutdown-and-draining","9.2/connection-draining-and-graceful-shutdown":"graceful-shutdown-and-draining","E/service-lifecycle-and-graceful-shutdown":"graceful-shutdown-and-draining","6.4/misfires-and-catch-up-execution":"scheduler-sharding-and-missed-runs","6.4/duplicate-schedule-triggers":"scheduler-sharding-and-missed-runs","6.4/scheduler-sharding-and-partitioning":"scheduler-sharding-and-missed-runs","4.6/batch-processing-versus-streaming":"batch-versus-stream-processing","6.5/batch-versus-streaming-pipelines":"batch-versus-stream-processing","4.6/event-time-versus-processing-time-semantics":"event-time-versus-processing-time","4.6/event-time-and-processing-time-windows":"event-time-versus-processing-time","4.6/tumbling-sliding-and-session-windows":"windowing-tumbling-sliding-and-session","4.6/late-arriving-events-and-watermarks":"late-events-and-watermarks","6.5/event-duplication-and-late-arriving-data":"late-events-and-watermarks","4.6/stateful-stream-processing":"stateful-streams-and-checkpoints","4.6/checkpointing-and-recovery":"stateful-streams-and-checkpoints","4.6/state-stores":"stateful-streams-and-checkpoints","5.1/api-design-and-resource-modeling":"rest-api-design","5.1/api-gateways-and-reverse-proxies":"api-gateway","5.1/pagination-filtering-sorting-and-bulk-apis":"pagination-filtering-and-sorting","5.1/api-versioning-and-backward-compatibility":"api-versioning","5.1/api-deprecation-and-consumer-migration":"api-versioning","9.2/backward-compatible-api-and-event-evolution":"api-versioning","5.1/service-discovery":"service-discovery","5.1/client-side-versus-server-side-load-balancing":"service-discovery","5.1/long-running-operations-and-status-apis":"async-apis-and-status-polling","5.1/webhooks-callback-delivery-and-signature-verification":"webhooks","8.2/webhook-signature-validation":"webhooks","5.1/graphql-and-its-trade-offs-where-relevant":"graphql","1.5/cache-aside-fundamentals":"cache-aside","5.2/cache-aside":"cache-aside","1.5/ttl-expiration-and-invalidation":"ttl-and-expiration","5.2/ttl-selection":"ttl-and-expiration","5.2/lru-lfu-and-ttl-based-eviction":"eviction-policies-lru-and-lfu","5.2/read-through-and-write-through":"read-through-and-write-through","5.2/write-behind-and-write-back":"write-back-and-write-around","5.2/write-around":"write-back-and-write-around","1.5/cache-consistency-and-stale-data-risk":"cache-invalidation-and-stale-data","5.2/cache-invalidation-and-consistency":"cache-invalidation-and-stale-data","5.2/cache-consistency-for-critical-data":"cache-invalidation-and-stale-data","5.2/cache-stampedes-and-request-coalescing":"cache-stampede","5.2/thundering-herds-after-expiration":"cache-stampede","5.2/cache-penetration-and-negative-caching":"cache-penetration-and-negative-caching","5.2/hot-keys-and-key-distribution":"hot-keys","5.2/cache-warming-and-preloading":"cache-warming","6.3/cache-precomputation":"cache-warming","5.2/cache-failure-and-database-fallback":"cache-failure-and-database-fallback","5.2/redis-data-structures-and-use-cases":"redis-data-structures","5.2/redis-replication-and-persistence":"redis-persistence-and-replication","5.2/redis-cluster-hash-slots-and-resharding":"redis-cluster","5.3/object-storage-versus-block-and-file-storage":"object-block-and-file-storage","5.3/blob-metadata-and-object-identifiers":"keeping-file-metadata-in-a-database","5.3/metadata-database-versus-object-store":"keeping-file-metadata-in-a-database","5.3/pre-signed-upload-and-download-urls":"pre-signed-urls-and-direct-uploads","5.3/direct-client-to-object-storage-transfer":"pre-signed-urls-and-direct-uploads","5.3/multipart-and-resumable-uploads":"multipart-and-resumable-uploads","5.3/large-file-transfer-reliability":"multipart-and-resumable-uploads","5.3/asynchronous-media-processing":"media-processing-thumbnails-and-transcoding","5.3/thumbnails-transcoding-and-derived-assets":"media-processing-thumbnails-and-transcoding","10.5/content-delivery-and-media-transcoding":"media-processing-thumbnails-and-transcoding","5.3/object-versioning-and-lifecycle-policies":"storage-tiers-and-cleanup","5.3/orphaned-objects-and-cleanup":"storage-tiers-and-cleanup","9.5/storage-tiers-and-lifecycle-policies":"storage-tiers-and-cleanup","5.4/inverted-indexes":"inverted-index","5.4/tokenization-stemming-and-analyzers":"text-analysis-and-typo-tolerance","5.4/fuzzy-search-and-typo-tolerance":"text-analysis-and-typo-tolerance","5.4/search-relevance-and-ranking":"search-ranking","5.4/elasticsearch-opensearch-style-distributed-search":"elasticsearch-shards-and-replicas","5.4/index-shards-and-replicas":"elasticsearch-shards-and-replicas","5.4/write-indexing-versus-query-serving":"elasticsearch-shards-and-replicas","5.4/asynchronous-index-updates":"keeping-search-in-sync-with-the-database","5.4/eventual-consistency-between-database-and-search":"keeping-search-in-sync-with-the-database","5.4/index-freshness-and-lag-monitoring":"keeping-search-in-sync-with-the-database","5.4/search-autocomplete-and-prefix-matching":"autocomplete-and-prefix-matching","5.4/index-rebuilds-and-backfills":"rebuilding-a-search-index-without-downtime","5.5/email-sms-push-and-in-app-notifications":"notification-channels-email-sms-push-and-in-app","5.5/notification-preferences-and-user-opt-outs":"user-preferences-and-quiet-hours","5.5/quiet-hours-and-time-zone-handling":"user-preferences-and-quiet-hours","4.7/large-recipient-lists-and-recipient-expansion":"transactional-versus-bulk-notifications","5.5/recipient-expansion-and-fanout":"transactional-versus-bulk-notifications","5.5/notification-prioritization":"transactional-versus-bulk-notifications","5.5/bulk-campaigns-versus-transactional-messages":"transactional-versus-bulk-notifications","4.7/provider-quotas-and-throttling":"provider-limits-and-failover","5.5/provider-quotas-and-rate-limits":"provider-limits-and-failover","5.5/provider-failover-and-fallback":"provider-limits-and-failover","4.7/delivery-receipts-and-status-tracking":"delivery-tracking","5.5/delivery-failure-and-bounce-tracking":"delivery-tracking","5.6/persistent-connection-management":"scaling-websocket-connections","5.6/connection-routing-and-sticky-sessions":"scaling-websocket-connections","5.6/connection-registries":"scaling-websocket-connections","5.6/horizontal-scaling-of-connection-servers":"scaling-websocket-connections","5.6/heartbeats-and-idle-timeouts":"heartbeats-and-reconnection","5.6/reconnection-and-missed-message-recovery":"heartbeats-and-reconnection","5.6/online-offline-presence":"online-presence","5.6/message-delivery-acknowledgments":"message-acknowledgments-in-chat","5.6/ordering-and-delivery-guarantees":"message-acknowledgments-in-chat","5.6/per-user-and-per-room-fanout":"group-message-fan-out","5.7/authentication-versus-authorization":"authentication-versus-authorization","5.7/sessions-and-cookies":"sessions-versus-jwt","5.7/jwts-and-token-validation":"sessions-versus-jwt","5.7/api-keys-and-key-rotation":"api-keys","5.7/role-based-access-control-rbac":"role-based-access-control-rbac","5.7/attribute-based-access-control-abac":"attribute-based-access-control-abac","5.7/access-and-refresh-token-lifecycle":"access-and-refresh-tokens","5.7/oauth-2-0-and-openid-connect":"oauth-2-0-and-openid-connect","5.7/service-identities-and-machine-to-machine-authentication":"service-to-service-authentication","8.1/secure-service-to-service-communication":"service-to-service-authentication","5.7/permission-caching-and-revocation":"permission-caching-and-revocation","5.8/logs-metrics-and-distributed-traces":"logs-metrics-and-traces","9.3/structured-logging":"logs-metrics-and-traces","9.3/metrics-collection-and-dashboards":"logs-metrics-and-traces","5.8/correlation-ids-and-trace-context-propagation":"distributed-tracing-and-correlation-ids","5.8/trace-sampling":"distributed-tracing-and-correlation-ids","9.3/distributed-tracing":"distributed-tracing-and-correlation-ids","9.3/trace-and-correlation-context-propagation":"distributed-tracing-and-correlation-ids","5.8/red-rate-errors-duration":"red-and-use-methods","5.8/use-utilization-saturation-errors":"red-and-use-methods","9.3/red-and-use-methodologies":"red-and-use-methods","5.8/alert-thresholds-and-actionable-alerts":"alerting-on-slos","5.8/slo-based-alerting":"alerting-on-slos","9.3/slo-based-alerts":"alerting-on-slos","5.8/business-metrics-versus-infrastructure-metrics":"business-metrics-versus-system-metrics","9.3/business-level-success-and-failure-metrics":"business-metrics-versus-system-metrics","5.8/high-cardinality-metric-risks":"high-cardinality-metrics","9.3/cardinality-and-telemetry-cost":"high-cardinality-metrics","6.1/monolith-modular-monolith-and-microservices":"monolith-versus-microservices","6.1/distributed-monolith-failure-modes":"monolith-versus-microservices","6.1/service-proliferation-and-operational-overhead":"monolith-versus-microservices","C/monolith-to-microservices-migration":"monolith-versus-microservices","6.1/domain-driven-design-ddd-fundamentals":"service-boundaries-and-bounded-contexts","6.1/bounded-contexts-and-aggregates":"service-boundaries-and-bounded-contexts","6.1/service-boundaries-and-ownership":"service-boundaries-and-bounded-contexts","6.1/data-ownership-and-database-per-service-trade-offs":"database-per-service","6.1/shared-databases-and-coupling":"database-per-service","5.1/service-to-service-communication":"synchronous-versus-event-driven-integration","6.1/synchronous-versus-event-driven-service-integration":"synchronous-versus-event-driven-integration","6.2/event-driven-architecture":"synchronous-versus-event-driven-integration","6.1/strangler-migration-pattern":"strangler-migration","6.2/strangler-fig-and-incremental-modernization":"strangler-migration","C/monolith-to-modular-monolith-migration":"strangler-migration","C/gradual-traffic-migration":"strangler-migration","6.2/cqrs-command-query-responsibility-segregation":"cqrs","6.2/materialized-views-and-read-models":"materialized-views-and-read-models","6.3/materialized-aggregates":"materialized-views-and-read-models","6.5/materialized-views-and-aggregation-tables":"materialized-views-and-read-models","6.2/api-composition":"api-composition","6.2/backend-for-frontend-bff":"backend-for-frontend-bff","6.2/event-sourcing":"event-sourcing","6.2/sidecar-and-ambassador-patterns":"sidecar-and-service-mesh","9.1/service-meshes-and-their-trade-offs":"sidecar-and-service-mesh","4.7/fanout-on-write-versus-fanout-on-read":"fan-out-on-write-versus-fan-out-on-read","6.3/fanout-on-write-versus-fanout-on-read":"fan-out-on-write-versus-fan-out-on-read","6.3/hot-users-hot-keys-and-celebrity-workloads":"celebrity-and-hot-user-problem","6.3/scatter-gather-queries":"scatter-gather-and-partial-results","6.3/parallel-execution-and-partial-results":"scatter-gather-and-partial-results","B/request-fanout-and-amplification":"scatter-gather-and-partial-results","4.7/batch-processing-and-micro-batching":"request-batching-and-coalescing","6.3/request-aggregation-and-batching":"request-batching-and-coalescing","6.3/micro-batching":"request-batching-and-coalescing","6.3/debouncing-and-coalescing":"request-batching-and-coalescing","6.3/mapreduce-fundamentals":"mapreduce","6.5/oltp-versus-olap":"oltp-versus-olap","6.5/etl-versus-elt":"etl-versus-elt","6.5/data-lake-warehouse-and-lakehouse-concepts":"data-warehouse-versus-data-lake","4.6/reprocessing-historical-events":"backfills-and-reprocessing","6.5/backfills-and-reprocessing":"backfills-and-reprocessing","A/data-migrations-and-backfills":"backfills-and-reprocessing","C/data-backfills-and-consistency-verification":"backfills-and-reprocessing","2.1/multi-tenant-data-models":"tenant-isolation-models","6.6/shared-database-and-shared-schema":"tenant-isolation-models","6.6/shared-database-and-tenant-specific-schema":"tenant-isolation-models","6.6/database-per-tenant":"tenant-isolation-models","6.6/tenant-routing-and-tenant-metadata":"tenant-isolation-models","6.6/isolation-and-noisy-neighbor-protection":"noisy-neighbors-and-tenant-quotas","6.6/per-tenant-quotas-and-rate-limits":"noisy-neighbors-and-tenant-quotas","6.6/fair-resource-allocation":"noisy-neighbors-and-tenant-quotas","8.4/resource-quotas-and-noisy-neighbor-controls":"noisy-neighbors-and-tenant-quotas","5.7/tenant-scoped-authorization":"preventing-cross-tenant-access","6.6/tenant-aware-cache-keys":"preventing-cross-tenant-access","8.3/tenant-data-isolation":"preventing-cross-tenant-access","8.4/tenant-identity-propagation":"preventing-cross-tenant-access","8.4/authorization-at-service-and-data-layers":"preventing-cross-tenant-access","8.4/cross-tenant-access-prevention":"preventing-cross-tenant-access","8.4/tenant-scoped-cache-and-search-keys":"preventing-cross-tenant-access","6.6/tenant-migration-and-data-residency":"moving-a-tenant-to-another-shard-or-region","7.2/active-passive-architecture":"active-passive-versus-active-active","7.2/active-active-architecture":"active-passive-versus-active-active","7.2/load-balancer-failure-handling":"load-balancer-high-availability","7.1/fail-open-versus-fail-closed-decisions":"fail-open-versus-fail-closed","8.1/secure-defaults-and-fail-safe-behavior":"fail-open-versus-fail-closed","7.1/mean-time-to-detect-mttd":"mttd-and-mttr","7.1/mean-time-to-recover-mttr":"mttd-and-mttr","7.3/recovery-time-objective-rto":"rto-and-rpo","7.3/recovery-point-objective-rpo":"rto-and-rpo","10.2/recovery-objectives-and-regional-capacity":"rto-and-rpo","2.7/backup-restore-and-point-in-time-recovery":"backups-and-restore-testing","7.3/backup-and-restore-strategies":"backups-and-restore-testing","7.3/full-incremental-and-differential-backups":"backups-and-restore-testing","7.3/restore-validation-and-recovery-drills":"backups-and-restore-testing","7.3/replication-versus-backup":"backups-and-restore-testing","7.3/point-in-time-recovery":"point-in-time-recovery","7.3/data-corruption-and-accidental-deletion-recovery":"point-in-time-recovery","7.3/cross-zone-and-cross-region-recovery":"disaster-recovery-strategies","7.3/disaster-recovery-runbooks":"disaster-recovery-strategies","10.2/disaster-recovery-testing":"disaster-recovery-strategies","D/disaster-recovery-drills":"disaster-recovery-strategies","7.4/load-stress-spike-and-soak-testing":"load-stress-spike-and-soak-tests","9.4/jmeter-and-load-test-design":"load-stress-spike-and-soak-tests","E/load-testing-profiling-and-performance-regression-analysis":"load-stress-spike-and-soak-tests","7.4/fault-injection-and-chaos-engineering":"chaos-engineering","7.4/dependency-latency-injection":"chaos-engineering","7.4/partial-outage-simulations":"chaos-engineering","8.1/tls-in-transit-and-encryption-at-rest":"encryption-in-transit-and-at-rest","8.3/encryption-and-key-isolation":"encryption-in-transit-and-at-rest","5.7/secrets-management":"secrets-and-key-management","8.1/key-management-and-rotation":"secrets-and-key-management","8.1/secrets-management":"secrets-and-key-management","8.1/threat-modeling-and-attack-surfaces":"threat-modeling","8.1/zero-trust-architecture-fundamentals":"zero-trust","5.1/request-validation-and-payload-limits":"injection-and-input-validation","8.2/owasp-top-10-concepts":"injection-and-input-validation","8.2/injection-and-input-validation":"injection-and-input-validation","8.2/broken-access-control-and-idor":"broken-access-control-and-idor","8.2/csrf-xss-and-cors":"xss-csrf-and-cors","8.2/ssrf-and-unsafe-url-fetching":"ssrf","8.2/replay-attacks-and-request-signing":"replay-attacks-and-request-signing","8.2/authentication-and-session-attacks":"api-abuse-and-credential-stuffing","8.2/api-abuse-and-credential-stuffing":"api-abuse-and-credential-stuffing","8.2/rate-limiting-and-abuse-detection":"api-abuse-and-credential-stuffing","5.3/content-validation-and-malware-scanning":"secure-file-uploads","8.2/secure-file-uploads-and-content-validation":"secure-file-uploads","8.3/data-classification-and-sensitivity":"protecting-personal-data-pii","8.3/pii-identification-and-minimization":"protecting-personal-data-pii","8.3/data-masking-and-redaction":"protecting-personal-data-pii","8.3/privacy-preserving-observability":"protecting-personal-data-pii","5.7/audit-logs-and-access-reviews":"audit-logging","8.2/audit-trails-and-security-event-monitoring":"audit-logging","8.3/access-logging-and-auditability":"audit-logging","8.3/data-retention-and-deletion":"data-deletion-and-gdpr","8.3/backup-retention-and-deletion-obligations":"data-deletion-and-gdpr","8.3/regulatory-requirements-relevant-to-the-product":"data-deletion-and-gdpr","8.3/data-residency-and-regional-boundaries":"data-residency","10.2/data-locality-and-residency":"data-residency","9.1/virtual-machines-versus-containers":"virtual-machines-versus-containers","9.1/container-images-and-registries":"virtual-machines-versus-containers","9.1/kubernetes-fundamentals":"kubernetes-basics","9.1/pods-deployments-services-and-ingress":"kubernetes-basics","9.1/readiness-liveness-and-startup-probes":"readiness-and-liveness-probes","9.1/resource-requests-and-limits":"resource-limits-and-cpu-throttling","9.1/cpu-throttling-and-memory-pressure":"resource-limits-and-cpu-throttling","9.1/availability-zones-and-placement-strategies":"regions-and-availability-zones","9.5/regional-and-availability-zone-selection":"regions-and-availability-zones","10.2/single-region-multi-zone-design":"regions-and-availability-zones","9.2/rolling-deployments":"rolling-deployment","9.2/zero-downtime-deployment-strategies":"rolling-deployment","9.2/blue-green-deployments":"blue-green-deployment","9.2/canary-releases":"canary-release","9.2/progressive-delivery-and-automated-rollback":"canary-release","9.2/release-health-checks-and-deployment-gates":"canary-release","C/shadow-traffic-and-canary-validation":"canary-release","9.2/feature-flags":"feature-flags","9.2/rollback-versus-roll-forward-recovery":"rollback-versus-roll-forward","9.6/rollback-and-emergency-mitigation":"rollback-versus-roll-forward","C/rollback-and-roll-forward-plans":"rollback-versus-roll-forward","D/deployment-safety":"rollback-versus-roll-forward","9.3/incident-response-and-severity":"incident-response","9.6/on-call-ownership-and-escalation":"incident-response","9.6/incident-severity-and-communication":"incident-response","D/incident-response":"incident-response","5.8/root-cause-analysis-and-incident-timelines":"root-cause-analysis-and-postmortems","9.3/root-cause-analysis":"root-cause-analysis-and-postmortems","9.3/postmortems-and-corrective-actions":"root-cause-analysis-and-postmortems","D/postmortems":"root-cause-analysis-and-postmortems","9.4/heap-analysis-and-garbage-collection":"jvm-memory-and-garbage-collection","E/jvm-memory-heap-garbage-collection-and-allocation-pressure":"jvm-memory-and-garbage-collection","9.4/connection-and-thread-pool-saturation":"thread-pools-and-bounded-queues","B/thread-pools-and-connection-pools":"thread-pools-and-bounded-queues","E/thread-pools-executors-and-bounded-task-queues":"thread-pools-and-bounded-queues","E/blocking-versus-non-blocking-i-o":"blocking-versus-non-blocking-i-o","9.4/thread-dumps-and-deadlock-diagnosis":"thread-dumps-and-deadlock-diagnosis","E/thread-safety-and-shared-mutable-state":"thread-dumps-and-deadlock-diagnosis","E/jvm-profiling-and-thread-dumps":"thread-dumps-and-deadlock-diagnosis","9.4/cpu-and-memory-profiling":"cpu-and-memory-profiling","9.4/profiling-before-optimization":"cpu-and-memory-profiling","9.5/managed-versus-self-hosted-services":"managed-versus-self-hosted-services","9.5/compute-storage-and-network-cost-models":"main-cost-drivers-in-the-cloud","9.5/egress-and-inter-region-transfer-costs":"main-cost-drivers-in-the-cloud","9.5/capacity-reservation-and-autoscaling-costs":"main-cost-drivers-in-the-cloud","9.5/cost-of-replicas-and-redundancy":"main-cost-drivers-in-the-cloud","9.5/cost-per-request-tenant-or-transaction":"main-cost-drivers-in-the-cloud","10.2/global-load-balancing-and-traffic-steering":"global-load-balancing","10.2/active-passive-regional-architecture":"multi-region-active-passive","10.2/region-failover-and-failback":"multi-region-active-passive","10.2/active-active-regional-architecture":"multi-region-active-active","10.2/write-routing-and-ownership":"multi-region-active-active","10.2/split-brain-writes-during-isolation":"multi-region-active-active","10.2/global-versus-regional-consistency":"multi-region-active-active","10.2/regional-data-replication":"cross-region-replication-and-latency","10.2/cross-region-latency-and-bandwidth":"cross-region-replication-and-latency","10.4/data-locality":"cross-region-replication-and-latency","10.2/conflict-detection-and-resolution":"last-write-wins-and-merge-rules","10.3/last-write-wins-and-its-limitations":"last-write-wins-and-merge-rules","10.3/deterministic-conflict-resolution":"last-write-wins-and-merge-rules","10.3/data-reconciliation-and-merge-policies":"last-write-wins-and-merge-rules","10.3/version-vectors-and-causal-metadata":"version-vectors","10.3/conflict-free-replicated-data-types-crdts":"crdts-versus-operational-transformation","10.3/operational-transformation-versus-crdts":"crdts-versus-operational-transformation","10.3/offline-first-synchronization":"offline-first-sync","10.5/distributed-id-generation-uuids-and-snowflake-style-ids":"distributed-id-generation","10.5/distributed-rate-limiting":"distributed-rate-limiting","10.5/geospatial-indexing-and-proximity-queries":"geospatial-indexing-geohash-and-quadtree","10.5/real-time-location-updates":"real-time-location-updates","10.5/high-volume-counters-and-approximate-counting":"high-volume-counters","10.5/approximate-membership-and-frequency-estimation":"bloom-filters","10.5/bloom-filters-and-probabilistic-data-structures":"bloom-filters","10.5/hyperloglog-and-cardinality-estimation":"hyperloglog-and-count-min-sketch","10.5/time-series-ingestion-and-downsampling":"time-series-ingestion-and-downsampling","10.5/metrics-collection-and-aggregation":"time-series-ingestion-and-downsampling","10.5/recommendation-and-ranking-pipelines":"recommendation-and-ranking-pipeline","10.6/vector-databases-and-approximate-nearest-neighbor-search":"vector-databases-and-nearest-neighbor-search","10.6/embedding-generation-and-indexing-pipelines":"embedding-pipelines","10.6/retrieval-augmented-generation-rag-architecture":"retrieval-augmented-generation-rag","10.6/ai-evaluation-monitoring-and-privacy":"llm-cost-evaluation-and-monitoring","10.6/token-budgets-and-cost-optimization":"llm-cost-evaluation-and-monitoring","10.6/llm-inference-latency-throughput-and-batching":"llm-inference-and-gpu-serving","10.6/model-serving-and-gpu-capacity-constraints":"llm-inference-and-gpu-serving","10.6/ai-workflow-orchestration-and-asynchronous-execution":"ai-agents-and-reliable-tool-calls","10.6/tool-call-reliability-and-idempotency":"ai-agents-and-reliable-tool-calls","11-1/short-code-generation-and-collision-handling":"url-shortener","11-1/redirect-latency-and-cache-design":"url-shortener","11-1/database-key-selection-and-uniqueness":"url-shortener","11-1/expiration-custom-aliases-and-analytics":"url-shortener","11-1/abuse-prevention-and-capacity-estimates":"url-shortener","11-2/fixed-window-sliding-window-and-token-bucket":"rate-limiter","11-2/local-versus-distributed-enforcement":"rate-limiter","11-2/atomic-counters-and-concurrent-requests":"rate-limiter","11-2/burst-allowance-and-quota-accuracy":"rate-limiter","11-2/redis-failure-and-fallback-policies":"rate-limiter","11-19/uniqueness-and-ordering":"unique-id-generator","11-19/coordination-clock-skew-throughput-and-id-layout":"unique-id-generator","11-3/scheduled-campaigns-and-recipient-expansion":"notification-system","11-3/queue-partitioning-and-worker-autoscaling":"notification-system","11-3/provider-rate-limits-and-retries":"notification-system","11-3/delivery-tracking-deduplication-and-preferences":"notification-system","11-3/traffic-spikes-and-backlog-recovery":"notification-system","11-4/websocket-gateways-and-connection-routing":"chat-application-like-whatsapp","11-4/conversation-storage-and-message-ordering":"chat-application-like-whatsapp","11-4/online-presence-and-offline-delivery":"chat-application-like-whatsapp","11-4/delivery-receipts-and-reconnect-recovery":"chat-application-like-whatsapp","11-4/group-chat-fanout-and-hot-conversations":"chat-application-like-whatsapp","11-5/fanout-on-write-versus-fanout-on-read":"news-feed","11-5/celebrity-users-and-hot-keys":"news-feed","11-5/feed-ranking-and-materialized-timelines":"news-feed","11-5/pagination-and-freshness":"news-feed","11-5/cache-invalidation-and-feed-updates":"news-feed","11-6/upload-and-transcoding-pipelines":"video-streaming-like-youtube","11-6/adaptive-bitrate-streaming":"video-streaming-like-youtube","11-6/cdn-caching-and-origin-protection":"video-streaming-like-youtube","11-6/metadata-playback-authorization-and-thumbnails":"video-streaming-like-youtube","11-6/storage-growth-and-content-distribution":"video-streaming-like-youtube","11-10/metadata-versus-object-storage":"file-storage-and-sync-like-google-drive","11-10/chunked-uploads-and-resumable-transfers":"file-storage-and-sync-like-google-drive","11-10/versioning-and-concurrent-edits":"file-storage-and-sync-like-google-drive","11-10/change-detection-and-synchronization":"file-storage-and-sync-like-google-drive","11-10/conflict-resolution-and-sharing-permissions":"file-storage-and-sync-like-google-drive","11-8/inventory-reservation-and-temporary-holds":"ticket-or-hotel-booking","11-8/concurrent-requests-for-the-same-seat":"ticket-or-hotel-booking","11-8/transaction-boundaries-and-overselling-prevention":"ticket-or-hotel-booking","11-8/payment-failure-and-reservation-expiry":"ticket-or-hotel-booking","11-8/hot-inventory-and-flash-sale-traffic":"ticket-or-hotel-booking","11-24/availability-holds-expiry-and-concurrent-booking":"ticket-or-hotel-booking","11-24/compensation-and-payment-integration":"ticket-or-hotel-booking","11-12/prefix-indexes-and-tries":"search-autocomplete","11-12/ranking-and-popular-queries":"search-autocomplete","11-12/caching-and-update-propagation":"search-autocomplete","11-12/freshness-and-low-latency-retrieval":"search-autocomplete","11-14/url-frontier-and-deduplication":"web-crawler","11-14/politeness-and-crawl-scheduling":"web-crawler","11-14/distributed-workers-and-content-extraction":"web-crawler","11-14/retries-prioritization-and-recrawling":"web-crawler","11-29/cart-consistency-pricing-inventory-and-payments":"e-commerce-checkout","11-29/saga-and-recovery":"e-commerce-checkout","11-22/atomic-reservations-and-overselling-prevention":"flash-sale-and-inventory","11-22/hot-keys-admission-control-and-queueing":"flash-sale-and-inventory","10.5/large-scale-log-ingestion-and-indexing":"logging-pipeline","11-15/ingestion-and-buffering":"logging-pipeline","11-15/partitioning-and-indexing":"logging-pipeline","11-15/retention-backpressure-and-replay":"logging-pipeline","11-15/query-latency-and-cost":"logging-pipeline","11-20/low-latency-evaluation-and-propagation":"feature-flags-and-configuration-service","11-20/caching-safe-defaults-and-rollout-controls":"feature-flags-and-configuration-service","11-30/versioning-propagation-caching-and-consistency":"feature-flags-and-configuration-service","11-30/rollback-and-safe-defaults":"feature-flags-and-configuration-service","11-31/durable-delivery-signatures-retries-and-tenant-isolation":"webhook-delivery-platform","11-31/replay-and-per-destination-failure-handling":"webhook-delivery-platform","11-9/driver-location-updates-and-geospatial-lookup":"ride-hailing-like-uber","11-9/nearby-driver-matching":"ride-hailing-like-uber","11-9/trip-state-transitions-and-assignment-conflicts":"ride-hailing-like-uber","11-9/real-time-communication":"ride-hailing-like-uber","11-9/location-freshness-and-high-volume-updates":"ride-hailing-like-uber","11-11/idempotent-payment-apis":"payment-system","11-11/double-charge-prevention":"payment-system","11-11/ledger-entries-and-atomicity":"payment-system","11-11/payment-provider-timeouts-and-reconciliation":"payment-system","11-11/refunds-webhooks-and-state-transitions":"payment-system","11-27/settlement-files-and-mismatch-detection":"payment-system","11-27/idempotent-reprocessing-and-auditability":"payment-system","11-23/double-entry-accounting-and-immutable-entries":"banking-ledger","11-23/reconciliation-and-transaction-correctness":"banking-ledger","11-7/durable-job-state-and-execution-leases":"distributed-job-scheduler","11-7/recurring-schedules-and-time-zone-handling":"distributed-job-scheduler","11-7/leader-election-and-scheduler-sharding":"distributed-job-scheduler","11-7/retry-policies-duplicate-execution-and-cancellation":"distributed-job-scheduler","11-7/worker-autoscaling-and-fairness":"distributed-job-scheduler","11-28/sandboxing-and-resource-limits":"distributed-job-scheduler","11-28/scheduling-retries-and-worker-isolation":"distributed-job-scheduler","11-33/partitioning-replication-and-consistency":"distributed-key-value-store","11-33/quorum-behavior-and-failure-recovery":"distributed-key-value-store","11-13/high-volume-ingestion":"metrics-and-monitoring-system","11-13/time-series-storage-and-aggregation":"metrics-and-monitoring-system","11-13/cardinality-control":"metrics-and-monitoring-system","11-13/retention-and-alert-evaluation":"metrics-and-monitoring-system","11-16/event-ingestion-and-dimensional-aggregation":"ad-click-and-event-analytics","11-16/approximate-counting-and-late-data":"ad-click-and-event-analytics","11-16/query-serving-and-retention":"ad-click-and-event-analytics","10.3/collaborative-editing-fundamentals":"collaborative-editor-like-google-docs","11-25/concurrent-updates-and-synchronization":"collaborative-editor-like-google-docs","11-25/crdt-ot-fundamentals-and-offline-clients":"collaborative-editor-like-google-docs","11-17/candidate-generation-and-ranking":"recommendation-system","11-17/feature-freshness":"recommendation-system","11-17/offline-training-versus-online-serving":"recommendation-system","12.1/clarify-ambiguous-requirements-before-designing":"clarify-the-requirements","12.3/requirement-clarification-scope-constraints-measurable-targets":"clarify-the-requirements","F/clarify-requirements-and-define-measurable-slos":"clarify-the-requirements","12.1/estimate-traffic-storage-and-capacity":"estimate-the-scale","F/calculate-traffic-storage-bandwidth-and-capacity":"estimate-the-scale","12.1/define-apis-and-data-models":"define-apis-and-data-model","12.1/draw-a-clear-high-level-architecture":"draw-the-high-level-design","12.1/explain-data-flow-through-the-system":"draw-the-high-level-design","12.3/architecture-components-that-directly-solve-the-stated-problem":"draw-the-high-level-design","12.1/identify-the-critical-path-and-likely-bottleneck":"deep-dive-into-the-hardest-part","12.1/deep-dive-into-the-most-challenging-components":"deep-dive-into-the-hardest-part","12.3/scalability-traffic-capacity-and-bottlenecks":"deep-dive-into-the-hardest-part","F/design-kafka-processing-with-ordering-replay-and-recovery":"deep-dive-into-the-hardest-part","12.1/explain-retries-duplicate-processing-and-failure-recovery":"explain-failures-and-recovery","12.3/distributed-systems-consistency-and-partial-failures":"explain-failures-and-recovery","12.3/reliability-retries-recovery-and-graceful-degradation":"explain-failures-and-recovery","F/explain-consistency-retries-idempotency-and-partial-failures":"explain-failures-and-recovery","12.1/compare-alternatives-and-justify-trade-offs":"defend-your-trade-offs","12.3/trade-offs-viable-alternatives-and-explicit-costs":"defend-your-trade-offs","F/compare-alternatives-using-cost-complexity-and-reliability":"defend-your-trade-offs","12.1/adapt-when-the-interviewer-introduces-new-constraints":"handle-a-changed-requirement","12.1/summarize-the-design-and-remaining-risks":"summarize-design-and-risks","12.3/communication-structured-reasoning-and-responsiveness":"summarize-design-and-risks","F/complete-a-system-design-and-defend-it-under-interviewer-challenges":"full-mock-interview","at-most-once-delivery":"delivery-guarantees-at-most-once-at-least-once-and-exactly-once","at-least-once-delivery":"delivery-guarantees-at-most-once-at-least-once-and-exactly-once","exactly-once-processing":"delivery-guarantees-at-most-once-at-least-once-and-exactly-once","partitioning-range-hash-and-directory":"partitioning-range-list-and-hash"};
