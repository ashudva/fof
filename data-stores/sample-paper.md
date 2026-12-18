# Data Stores and Pipelines (MDS DF406): Solved Question Papers and Comprehensive Sample Paper

**Course:** Data Stores and Pipelines (`MDS DF406`)  
**Term:** First Trimester 2026  
**Style:** Simple English, ordered from basic storage ideas to production pipelines and governance.

---

## How to Use This Guide

1. **Part I** solves every question from the two official Comprehensive Exam papers (**Slot 1** and **Slot 2**).
2. **Part II** is a long conceptual sample paper ordered across **Weeks 1 to 13**. It covers every course concept using the same question styles as Slot 1, Slot 2, and the live-lecture exam hints (concept explanations, comparisons, system design scenarios, and fill-in-the-blank code).
3. Read each answer's **Core Idea** first, then study the tables, steps, and **Exam Watch-Out** notes.

---

# Part I: Solved Comprehensive Exam Papers (Slot 1 and Slot 2)

---

## Section A: Comprehensive Exam — Slot 1

*Course: MDS DF406 | Nature: Close Book | Weightage: 40% | Duration: 2 Hours | Total: 40 Marks*

---

### Question 1a [6 Marks]
**Explain the evolution of data storage systems starting from Flat Files -> File Systems -> DBMS -> NoSQL -> Distributed Storage Systems. Highlight key limitations that led to each transition.**

#### Answer

**Core Idea:** Each new storage generation solved the scale, schema, concurrency, or speed limit of the generation before it.

```mermaid
flowchart TD
  A["1. Flat Files (No schema, no relations)"] -->|"Added directories & OS paths"| B["2. File Systems (Slow search, no ACID)"]
  B -->|"Added tables, SQL, keys, ACID"| C["3. DBMS / RDBMS (Vertical limit, rigid schema)"]
  C -->|"Added flexible schemas, horizontal scale"| D["4. NoSQL (Lacks cross-node analytics)"]
  D -->|"Added cluster storage & parallel compute"| E["5. Distributed Storage Systems"]
```

1. **Flat Files (CSV, TXT, LOG)**
   - **How it works:** Stores one record per line in plain text with commas or tabs (for example, `101, Alice, 22, CS`).
   - **Limitations that forced the move to File Systems:** All data sits in isolated files with no folder structure, no indexing, and no access control. Programs must scan entire files line by line.

2. **File Systems (OS Directories + Structured Files)**
   - **How it works:** Organizes files inside operating-system folders with basic OS permissions.
   - **Limitations that forced the move to DBMS:**
     - **No schema enforcement:** One row can hold `22` while another holds `"twenty-two"`.
     - **Data duplication:** The same customer record repeats across separate department files and drifts out of sync.
     - **No concurrency or relationships:** Two users editing one file overwrite each other, and files cannot link via keys.

3. **DBMS / RDBMS (Relational Model, Edgar F. Codd, 1970)**
   - **How it works:** Stores structured data in tables linked by primary keys and foreign keys. Uses SQL and enforces **ACID** transactions (MySQL, PostgreSQL, Oracle).
   - **Limitations that forced the move to NoSQL (driven by the 3 Vs: Volume, Velocity, Variety):**
     - **Vertical scaling wall:** Scaling requires upgrading CPU, RAM, and disk on one machine, which hits hardware and cost limits.
     - **Rigid schema-on-write:** Adding new attributes or storing unstructured data (JSON, images, logs — 99% of modern data) is hard and slow.

4. **NoSQL Databases (Document, Key-Value, Column, Graph)**
   - **How it works:** Relaxes strict relational joins and rigid schemas to scale horizontally across commodity servers (MongoDB, Redis, Cassandra, Neo4j). Favors **BASE** availability over strict global locks.
   - **Limitations that forced the move to Distributed Storage Systems:**
     - Individual NoSQL stores target operational lookups, not petabyte-scale batch analytics, multi-format data lakes, or multi-engine SQL processing across all enterprise files.

5. **Distributed Storage Systems (HDFS, Cloud Object Storage, MPP Warehouses, Lakehouses)**
   - **How it works:** Splits massive structured, semi-structured, and unstructured datasets across clusters of independent machines with built-in replication (such as HDFS replication factor 3 or S3 11-nines durability) and parallel processing (Spark, Redshift, Snowflake, Delta Lake, Iceberg, Hudi).
   - **Result:** Handles petabytes of raw and curated data with fault tolerance, horizontal scaling, and low cost.

| Stage | Primary Strength | Key Limitation That Triggered Next Stage |
|---|---|---|
| **Flat Files** | Simple and human-readable | No structure, no index, slow full-file scans |
| **File Systems** | OS folders and file permissions | Data duplication, no schema rules, no safe concurrent writes |
| **DBMS / RDBMS** | ACID, SQL, primary and foreign keys | Vertical scaling limit, rigid schema, poor unstructured fit |
| **NoSQL** | Flexible schema, horizontal scale | Weak cross-dataset analytics and multi-format lake support |
| **Distributed Storage** | Petabyte scale, replication, parallel compute | Needs metadata/table layers (Lakehouse) for ACID |

---

### Question 1b [4 Marks]
**Explain the architecture of a Data Lake. How does it differ from a Data Warehouse in terms of schema, storage, and processing?**

#### Answer

**Core Idea:** A Data Lake stores all raw data types cheaply at scale using schema-on-read, while a Data Warehouse stores cleaned structured data for fast SQL analytics using schema-on-write.

**Architecture of a Data Lake:**
1. **Ingestion Layer:** Pulls batch files (daily exports, CSV) and real-time streams (Kafka, Kinesis, IoT) from operational databases, APIs, and logs.
2. **Raw Landing / Storage Layer:** Keeps native files on low-cost distributed object storage (AWS S3, Azure ADLS, Google GCS, or HDFS) without forcing upfront cleaning.
3. **Catalog and Governance Layer:** Tracks dataset locations, schemas, permissions, and lineage (AWS Glue Catalog, Hive Metastore, Unity Catalog) so the lake does not turn into an unusable "data swamp".
4. **Processing and Serving Layer:** Engines such as Apache Spark, Trino, and Presto transform raw files into curated tables (Bronze -> Silver -> Gold) for ML, data science, and BI dashboards.

**Data Lake vs Data Warehouse:**

| Feature | Data Lake | Data Warehouse |
|---|---|---|
| **Schema** | **Schema-on-Read:** Data lands as-is. Schema applies only when a query or job reads it. | **Schema-on-Write:** Data must match a strict predefined table schema before loading. |
| **Storage** | Low-cost cloud object storage (S3, ADLS, GCS). Holds structured, semi-structured (JSON, Parquet), and unstructured data (images, logs, video). | Higher-cost managed columnar storage (Snowflake, Redshift, BigQuery). Holds mainly structured and curated historical tables. |
| **Processing** | Flexible multi-engine processing (Spark, Flink, Python, ML) for ETL, streaming, and AI, but slower for raw unindexed BI queries. | **MPP** SQL engines optimized for fast aggregations, joins, and BI dashboards (Power BI, Tableau). |

---

### Question 2a [3 Marks]
**Describe the concept of Schema-on-Read vs Schema-on-Write with suitable examples.**

#### Answer

**Core Idea:** Schema-on-Write checks structure before data enters storage, while Schema-on-Read saves raw data first and applies structure only at query time.

1. **Schema-on-Write**
   - **Definition:** You define columns, data types, and constraints (`NOT NULL`, `CHECK`) before inserting any record. The database rejects rows that break the rules.
   - **Pros and Cons:** Guarantees high data quality and fast queries, but slows ingestion when source formats change.
   - **Example:** A PostgreSQL `bookings` table defines `fare NUMERIC(10,2) CHECK (fare >= 0)`. Inserting a booking with `fare = -500` or `"free"` fails immediately at write time. Traditional Data Warehouses (Redshift, Snowflake) also use Schema-on-Write for curated tables.

2. **Schema-on-Read**
   - **Definition:** Data lands in storage in its raw native form without upfront type checks. The reading application applies a schema when parsing the file.
   - **Pros and Cons:** Ingestion is fast and handles changing or nested sources easily, but queries run slower and can fail if raw records contain unexpected formats.
   - **Example:** A mobile app sends raw JSON clickstream logs to AWS S3 (`{"user_id": 101, "event": "click"}`). Later, a marketing team adds a `"campaign"` field without changing S3 storage. PySpark reads the files with `spark.read.schema(custom_schema).json(...)` to extract only the fields it needs.

---

### Question 2b [7 Marks]
**Explain the concept of ETL vs ELT pipelines. Discuss their advantages and use cases in modern data systems.**

#### Answer

**Core Idea:** ETL transforms data on a separate compute server before loading it into the warehouse, while ELT loads raw data into the warehouse first and transforms it inside using cloud SQL compute.

```mermaid
flowchart LR
  subgraph ETL["ETL (Transform before Load)"]
    S1["Sources"] --> E1["Extract"] --> T1["Transform (Spark / Glue)"] --> L1["Load to DW"]
  end
  subgraph ELT["ELT (Transform after Load)"]
    S2["Sources"] --> E2["Extract"] --> L2["Load Raw to Cloud DW"] --> T2["Transform (SQL / dbt)"]
  end
```

1. **ETL (Extract, Transform, Load)**
   - **How it works:** Data is extracted from OLTP databases, APIs, and files into a staging server (such as Spark or AWS Glue), where it is cleaned, masked, joined, and aggregated before loading into the target warehouse.
   - **Advantages:**
     - Protects privacy because sensitive fields (PII such as Aadhaar or card numbers) are masked or removed before reaching the warehouse.
     - Works well when transformations need complex Python, ML, or non-SQL logic.
     - Saves warehouse storage because only clean, reduced tables are loaded.
   - **Modern Use Cases:**
     - Banking and healthcare pipelines that must mask PII or PHI before cloud storage.
     - Real-time streaming transformations (Kafka + Spark Structured Streaming) before writing alerts or Gold tables.
     - Legacy on-premises warehouses with limited compute power.

2. **ELT (Extract, Load, Transform)**
   - **How it works:** Ingestion tools (Fivetran, Airbyte, NiFi) extract raw data and load it directly into a scalable cloud Data Warehouse or Lakehouse (Snowflake, BigQuery, Redshift, Databricks). Analysts then run SQL and **dbt** inside the warehouse to build clean and aggregated tables.
   - **Advantages:**
     - Faster initial ingestion because transformation does not block loading.
     - Scales elastically using the cloud warehouse's **MPP** compute engine.
     - Keeps raw data inside the warehouse, so teams can reprocess or build new models anytime without re-extracting from source systems.
     - Empowers SQL-first analytics engineers.
   - **Modern Use Cases:**
     - High-volume e-commerce clickstream analytics in BigQuery or Snowflake.
     - Fast-changing SaaS and startup analytics where schemas evolve often and new KPIs emerge weekly.

3. **Summary Comparison:**

| Dimension | ETL | ELT |
|---|---|---|
| **Order** | Extract -> Transform -> Load | Extract -> Load -> Transform |
| **Where Transform Runs** | External engine (Spark, Glue, Informatica) | Inside target Cloud DW (Snowflake, BigQuery, dbt) |
| **Raw Data Saved?** | Usually in staging only | Preserved inside DW or Lakehouse |
| **Best Fit** | PII masking, complex Python/ML, streaming | Cloud DWs, SQL teams, rapid schema changes |

---

### Question 3a [5 Marks]
**Scenario:** A social media platform collects posts, likes, comments, and user interactions (2 TB/day). Data is highly unstructured and rapidly evolving.
- **Design the data pipeline using Medallion Architecture.**
- **Explain how you will handle schema evolution and unstructured data.**
- **Describe how gold layer supports trending analytics.**

#### Answer

**Core Idea:** Land raw nested social events in Bronze as-is, standardize and flatten schemas in Silver with Delta or Iceberg, and pre-aggregate time-window counts in Gold for trending feeds.

1. **Medallion Architecture Design (2 TB/day):**
   - **Ingestion:** Stream high-velocity likes, comments, and posts through **Apache Kafka** (partitioned by `post_id` or `user_id`) and ingest media metadata or batch logs into cloud object storage (S3 / GCS).
   - **Bronze Layer (Raw):** Store raw JSON payloads, text posts, and media pointers (images/videos stored in object storage with S3 URIs in metadata) in append-only **Avro** or compressed JSON partitioned by ingestion date and hour. Keep all duplicates and malformed payloads for replay and audit.
   - **Silver Layer (Cleaned and Enriched):** Use **Spark Structured Streaming** (or Spark batch) to parse JSON, remove duplicate `event_id` records, cast timestamps to UTC, filter bot traffic, enrich events with user/post metadata, and write to **Delta Lake** or **Apache Iceberg** (backed by Parquet).
   - **Gold Layer (Curated Analytics):** Build aggregate tables partitioned by `event_date` and `hour` for trending hashtags, engagement scores, and user activity.

2. **Handling Schema Evolution and Unstructured Data:**
   - **Unstructured Data:** Keep heavy binary media (images, short videos) directly in S3/GCS object storage and store only their object URLs, content type, and extracted tags in structured metadata tables. Parse semi-structured JSON payloads with Spark `from_json` and `explode` for nested comments or reactions.
   - **Schema Evolution:** When new reaction types (such as `"celebrate"`) or new JSON fields appear, **Delta Lake** (`option("mergeSchema", "true")`) or **Apache Iceberg** (tracking columns by numeric column ID) adds new columns without rewriting the existing 2 TB/day historical Parquet files. Older rows automatically show `null` for new fields.

3. **How Gold Layer Supports Trending Analytics:**
   - Gold stores pre-computed **tumbling and sliding window** summaries (for example, 5-minute and 1-hour counts of likes, comments, shares, and hashtag mentions per `post_id` and `region`).
   - BI tools and recommendation APIs query small Gold **Parquet/Delta** tables (or load them into Snowflake/Redshift or Redis) in milliseconds instead of scanning terabytes of raw Bronze JSON.

---

### Question 3b [5 Marks]
**Scenario:** A smart city project collects sensor data (traffic, pollution, weather) in real time. Data is noisy and may contain missing or duplicate values.
- **Design ingestion and transformation layers.**
- **Explain how you will clean and standardize data in the silver layer.**
- **Suggest optimizations for time-series queries in the gold layer.**

#### Answer

**Core Idea:** Ingest noisy streams via Kafka into Bronze, apply Spark watermarking, deduplication, and range cleaning in Silver, and optimize Gold time-series queries with date/hour partitioning, Parquet/Z-Ordering, and pre-aggregated rollups.

1. **Ingestion and Transformation Layers:**
   - **Ingestion Layer:** Edge IoT sensors publish JSON/Avro readings (`sensor_id, sensor_type, timestamp, value, city_zone`) to **Apache Kafka** (or AWS Kinesis / GCP Pub/Sub). **Spark Structured Streaming** reads from Kafka and writes raw events untouched into the **Bronze** zone on S3/ADLS with a `checkpointLocation` for fault tolerance.
   - **Transformation Layer (Bronze -> Silver -> Gold):** Spark Structured Streaming cleans, deduplicates, and validates records into **Silver** (Delta Lake or Apache Hudi for incremental upserts), then aggregates window metrics into **Gold** Parquet tables or a time-series store (such as InfluxDB or AWS Timestream) plus dashboards.

2. **Cleaning and Standardization in the Silver Layer:**
   - **Deduplication:** Apply `.withWatermark("event_time", "15 minutes").dropDuplicates(["sensor_id", "event_time"])` so network retries do not create duplicate readings.
   - **Timestamp and Unit Standardization:** Cast all local time strings to a uniform UTC `TimestampType`, and convert units (for example, Fahrenheit to Celsius, or inconsistent pollutant units to standard ppm).
   - **Missing Values:** For non-critical short sensor gaps, fill missing readings using previous valid values (forward-fill) or zone averages. Drop or quarantine rows missing `sensor_id` or `event_time`.
   - **Noise and Outlier Filtering:** Apply physical range rules (for example, reject negative traffic counts or temperature `> 70°C` / `< -50°C`) and statistical checks (**IQR** or **Z-score**) to route faulty sensor spikes to a **Dead Letter Queue / Quarantine** table.

3. **Gold Layer Optimizations for Time-Series Queries:**
   - **Time-Based Partitioning:** Partition Gold Parquet/Delta tables by `date` (and `hour` or `city_zone`) so queries like `"last 24 hours traffic in Zone A"` prune old folders automatically.
   - **Columnar Storage + Compaction (`OPTIMIZE` + `ZORDER`):** Use **Parquet** (with Snappy compression) and compact small streaming files into larger files using `OPTIMIZE ... ZORDER BY (sensor_id, event_time)` so row-group `min`/`max` stats skip irrelevant chunks fast.
   - **Pre-Aggregated Rollup Tables:** Store pre-computed 5-minute, hourly, and daily rollups (min, max, average AQI, peak traffic) so dashboards avoid scanning raw second-by-second records.

---

### Question 4a [5 Marks]
**Explain the Lakehouse architecture and how it combines features of Data Lakes and Data Warehouses.**

#### Answer

**Core Idea:** A Data Lakehouse adds a metadata and ACID transaction layer directly on top of low-cost cloud object storage, removing the need to maintain and sync a separate Data Lake and Data Warehouse.

```mermaid
flowchart TD
  D["4. Governance & Serving (Unity Catalog / Glue, BI, ML, SQL)"]
  C["3. Compute Engines (Spark, Trino, Flink, Databricks SQL)"]
  B["2. Metadata & ACID Layer (Delta Lake, Iceberg, Hudi)"]
  A["1. Cloud Object Storage (S3, ADLS, GCS in Parquet / ORC)"]
  A --> B --> C --> D
```

**Four Layers of a Lakehouse:**
1. **Storage Layer:** Low-cost, infinitely scalable object storage (S3, ADLS, GCS) storing open columnar files such as Parquet and ORC.
2. **Metadata and Transaction Layer:** Open table formats (**Delta Lake**, **Apache Iceberg**, **Apache Hudi**) track file versions, schemas, and stats.
3. **Compute Layer:** Decoupled engines (Spark, Flink, Trino, Snowflake, Databricks SQL) run batch ETL, streaming, SQL BI, and ML on the same copy of data.
4. **Governance and Security Layer:** Unified catalogs (AWS Glue, Unity Catalog, Hive Metastore) enforce RBAC, column masking, lineage, and audit logs.

**How It Combines Data Lake and Data Warehouse Strengths:**

| Capability | From Data Lake | From Data Warehouse | How Lakehouse Delivers Both |
|---|---|---|---|
| **Cost & Scale** | Cheap object storage for structured, semi-structured, and raw files | — | Keeps single copy of open Parquet files on S3/ADLS/GCS (no duplicate ETL) |
| **Reliability (ACID)** | — | Safe concurrent reads, updates, deletes | Table format logs (`_delta_log`, Iceberg snapshots, Hudi timeline) give ACID |
| **Schema & Quality** | Flexible schema evolution | Strict schema enforcement | Rejects bad types while letting new columns evolve safely |
| **Speed & BI** | — | Columnar pruning, caching, fast SQL | Uses Parquet stats, `ZORDER` clustering, and engine caching for BI dashboards |
| **Workloads** | ML, Python, streaming | SQL reporting | Unified batch + streaming + ML + BI on one platform |

---

### Question 4b [5 Marks]
**What are Delta Tables / ACID transactions in Data Lakes, and why are they important?**

#### Answer

**Core Idea:** Delta Tables add a JSON transaction log (`_delta_log`) over Parquet files in a Data Lake so multiple pipelines can safely update, delete, merge, and query data with full ACID guarantees.

**What Are Delta Tables?**
- Standard Data Lakes store raw immutable Parquet files on S3/ADLS/GCS. They cannot update one row without rewriting entire files, and concurrent jobs can leave half-written broken tables.
- A **Delta Table** (from **Delta Lake**) stores data in standard **Parquet** files and maintains an ordered transaction log inside a `_delta_log/` folder at the table root. Every commit records which Parquet files were added or removed.

**How ACID Transactions Work in Data Lakes:**
- **Atomicity:** A job either commits its entire list of new Parquet files into `_delta_log` or nothing at all. Crashed jobs never leave partial dirty files visible to readers.
- **Consistency (Schema Enforcement):** Writes validate column names and types before committing, blocking corrupted schemas.
- **Isolation (Optimistic Concurrency):** Readers always see a consistent snapshot while writers run. Concurrent writers check `_delta_log` for conflicts before committing.
- **Durability:** Both Parquet files and `_delta_log` JSON files live on durable cloud object storage (such as S3 with 11-nines durability).

**Why They Are Important:**
1. **Row-Level Upserts and Deletes (`MERGE INTO`):** Makes CDC syncs and GDPR/CCPA *"Right to be Forgotten"* user deletions practical without rebuilding whole petabyte tables.
2. **Time Travel and Rollback:** Lets engineers query older table snapshots (`VERSION AS OF` or `TIMESTAMP AS OF`) for audits, ML reproducibility, and instant rollback from bad writes.
3. **Unified Batch and Streaming:** One Delta table can act as both a streaming sink and a batch/streaming source at the same time.
4. **Small-File Compaction and Speed:** Commands like `OPTIMIZE` and `ZORDER BY` merge tiny streaming files and cluster data for fast BI reads.

---

## Section B: Comprehensive Exam — Slot 2

*Course: MDS DF406 | Nature: Close Book | Weightage: 40% | Duration: 2 Hours 30 Minutes | Total: 40 Marks*

---

### Question 1a [4 Marks]
**What are the challenges in handling streaming data pipelines compared to batch processing?**

#### Answer

**Core Idea:** Batch pipelines process bounded static snapshots on a schedule, while streaming pipelines must process unbounded, continuous events in real time without losing data, blowing up memory, or breaking on late arrivals.

1. **Out-of-Order and Late-Arriving Events:** Network delays or offline mobile apps cause events to arrive minutes or hours after they occurred (`event_time` lags `processing_time`). Batch waits until all files arrive, whereas streaming must use **Watermarking** (`withWatermark`) to hold window state briefly and drop overly late records.
2. **Duplicates and Delivery Semantics:** Producer retries or consumer crashes cause duplicate events (`at-least-once`). Achieving **exactly-once** processing (no loss and no duplicates) requires idempotent producers, transactional sinks, checkpoints (`checkpointLocation`), and `dropDuplicates` with watermarks.
3. **Unbounded State and Memory Management:** Running joins or windowed counts across endless streams can exhaust executor RAM unless state is bounded by time windows and watermarks.
4. **Backpressure and Latency Spikes:** If incoming event throughput exceeds processing speed, consumer lag and backlogs grow continuously (causing failures in legacy micro-batch systems).
5. **Schema Drift and 24/7 Fault Tolerance:** Upstream apps adding a new JSON field can crash live consumers if schemas are not validated (for example, Avro Schema Registry or Dead Letter Queues). Unlike batch jobs that simply rerun overnight, streams run 24/7 and must recover cleanly from **checkpoints** and **Write-Ahead Logs (WAL)**.

---

### Question 1b [6 Marks]
**Explain the Lakehouse architecture and how it combines features of Data Lakes and Data Warehouses.**

#### Answer

**Core Idea:** A Lakehouse unifies Data Lake cost/flexibility with Data Warehouse ACID reliability, schema governance, and fast SQL performance on a single open storage layer.

*(See the 4-layer diagram in Slot 1 Q4a. Below is the full 6-mark breakdown.)*

**1. Why Traditional Split Architectures Failed:**
Previously, companies kept cheap raw files in a **Data Lake** (for ML/Spark) and copied subsets via fragile ETL pipelines into an expensive **Data Warehouse** (for BI). This caused **data duplication**, **stale reports**, **higher cost**, and **governance drift** between the two copies.

**2. Four Core Layers of the Lakehouse:**
- **Storage Layer:** Scalable, cheap object storage (AWS S3, Azure ADLS, Google GCS) holding open columnar files (**Parquet**, **ORC**). Compute and storage scale independently.
- **Metadata and Transaction Layer:** Open table formats (**Delta Lake**, **Apache Iceberg**, **Apache Hudi**) maintain transaction logs or snapshot manifests over the files. They deliver:
  - **ACID transactions** for safe concurrent reads, updates, and deletes.
  - **Time travel** and versioning for audits and rollbacks.
  - **Schema enforcement and evolution** without rewriting old data.
- **Compute Layer:** Multiple engines (Spark, Flink, Trino, Databricks SQL, Snowflake) run batch, streaming, SQL BI, and ML directly on the same tables.
- **Governance and Security Layer:** Central catalogs (Unity Catalog, AWS Glue Catalog, Apache Atlas) enforce fine-grained access control, PII masking, and data lineage.

**3. How Lakehouse Combines Lake + Warehouse Features:**

| Need | Data Lake Alone | Data Warehouse Alone | Lakehouse Solution |
|---|---|---|---|
| **Data Variety & Low Cost** | Yes (all formats on S3) | No (expensive, structured focus) | Stores open Parquet/ORC on S3/ADLS/GCS |
| **ACID Updates & Deletes** | No | Yes | `_delta_log` / Iceberg OCC / Hudi timeline |
| **Fast SQL & BI** | Slow unindexed scans | Yes (MPP + stats) | File pruning (`min`/`max`), `ZORDER`, caching |
| **ML & Streaming** | Yes (Python, Spark) | Limited SQL focus | Native Spark/Flink batch + streaming + ML |

---

### Question 2a [7 Marks]
**Describe the different types of joins supported by Spark, including:**
*Inner Join, Left Outer Join, Right Outer Join, Full Outer Join, Broadcast Join, Left Semi Join, Left Anti Join, Cross Join.*
**For each join type: (i) Provide a brief explanation, (ii) Give a small sample input (2–3 rows per table), (iii) Show the expected output, (iv) Include skeleton code indicating the join condition.**

#### Answer

**Core Idea:** Spark joins combine two DataFrames by key (or all pairs in Cross Join) to enrich rows, filter matches, find missing records, or avoid shuffles with Broadcast.

Assume we have two small tables, **`orders`** (`df1`) and **`customers`** (`df2`), joined on `cust_id` (except Cross Join, which uses `colors` and `sizes` to keep it clear):

**Sample Input `orders` (`df1`):**

| order_id | cust_id | amount |
|---|---|---|
| 101 | 1 | 500 |
| 102 | 2 | 300 |
| 103 | 4 | 200 |

**Sample Input `customers` (`df2`):**

| cust_id | name |
|---|---|
| 1 | Asha |
| 2 | Ravi |
| 3 | Maya |

---

#### 1. Inner Join (`"inner"`)
- **(i) How it works:** Returns only rows whose `cust_id` exists in **both** `df1` and `df2`. Unmatched rows (`cust_id` 3 and 4) are dropped.
- **(ii) Input:** `orders` (3 rows above) and `customers` (3 rows above).
- **(iii) Expected Output:**

| cust_id | order_id | amount | name |
|---|---|---|---|
| 1 | 101 | 500 | Asha |
| 2 | 102 | 300 | Ravi |

- **(iv) Skeleton Code:**
```python
result = df1.join(df2, on=df1.cust_id == df2.cust_id, how="inner")
```

---

#### 2. Left Outer Join (`"left"` / `"left_outer"`)
- **(i) How it works:** Keeps **all** rows from the left DataFrame (`df1`), attaches matching columns from `df2`, and fills `null` where `df2` has no match.
- **(ii) Input:** `orders` (3 rows) and `customers` (3 rows).
- **(iii) Expected Output:**

| cust_id | order_id | amount | name |
|---|---|---|---|
| 1 | 101 | 500 | Asha |
| 2 | 102 | 300 | Ravi |
| 4 | 103 | 200 | null |

- **(iv) Skeleton Code:**
```python
result = df1.join(df2, on="cust_id", how="left")
```

---

#### 3. Right Outer Join (`"right"` / `"right_outer"`)
- **(i) How it works:** Keeps **all** rows from the right DataFrame (`df2`), attaches matching columns from `df1`, and fills `null` where `df1` has no match.
- **(ii) Input:** `orders` (3 rows) and `customers` (3 rows).
- **(iii) Expected Output:**

| cust_id | order_id | amount | name |
|---|---|---|---|
| 1 | 101 | 500 | Asha |
| 2 | 102 | 300 | Ravi |
| 3 | null | null | Maya |

- **(iv) Skeleton Code:**
```python
result = df1.join(df2, on="cust_id", how="right")
```

---

#### 4. Full Outer Join (`"outer"` / `"full"`)
- **(i) How it works:** Keeps **all** rows from both `df1` and `df2`. Matches pairs where keys agree, and fills `null` for missing columns on either side.
- **(ii) Input:** `orders` (3 rows) and `customers` (3 rows).
- **(iii) Expected Output:**

| cust_id | order_id | amount | name |
|---|---|---|---|
| 1 | 101 | 500 | Asha |
| 2 | 102 | 300 | Ravi |
| 3 | null | null | Maya |
| 4 | 103 | 200 | null |

- **(iv) Skeleton Code:**
```python
result = df1.join(df2, on="cust_id", how="outer")
```

---

#### 5. Broadcast Join (`F.broadcast(small_df)`)
- **(i) How it works:** A performance join strategy (commonly inner or left). Spark sends a complete copy of the small DataFrame (`df2`, under the **10 MB** default auto-broadcast threshold) to every executor so the huge left table (`df1`) never shuffles across the network.
- **(ii) Input:** Large `orders` (`df1`, 3 sample rows above) and small `customers` (`df2`, 3 sample rows above).
- **(iii) Expected Output (with `how="inner"`):**

| cust_id | order_id | amount | name |
|---|---|---|---|
| 1 | 101 | 500 | Asha |
| 2 | 102 | 300 | Ravi |

- **(iv) Skeleton Code:**
```python
from pyspark.sql.functions import broadcast
result = df1.join(broadcast(df2), on="cust_id", how="inner")
```

---

#### 6. Left Semi Join (`"left_semi"`)
- **(i) How it works:** Acts like SQL `EXISTS`. Keeps rows from `df1` that have a match in `df2`, **returning only columns from `df1`** (none from `df2`).
- **(ii) Input:** `orders` (3 rows) and `customers` (3 rows).
- **(iii) Expected Output:**

| order_id | cust_id | amount |
|---|---|---|
| 101 | 1 | 500 |
| 102 | 2 | 300 |

- **(iv) Skeleton Code:**
```python
result = df1.join(df2, on="cust_id", how="left_semi")
```

---

#### 7. Left Anti Join (`"left_anti"`)
- **(i) How it works:** Acts like SQL `NOT EXISTS`. Keeps rows from `df1` that have **no match** in `df2`, returning only `df1` columns. Ideal for finding orphan records or new inserts.
- **(ii) Input:** `orders` (3 rows) and `customers` (3 rows).
- **(iii) Expected Output:**

| order_id | cust_id | amount |
|---|---|---|
| 103 | 4 | 200 |

- **(iv) Skeleton Code:**
```python
result = df1.join(df2, on="cust_id", how="left_anti")
```

---

#### 8. Cross Join (`df1.crossJoin(df2)`)
- **(i) How it works:** Produces the Cartesian product by pairing every row of `df1` with every row of `df2` (`N x M` rows). Uses no join key.
- **(ii) Input:** `colors` (`["Red", "Blue"]`, 2 rows) and `sizes` (`["S", "M"]`, 2 rows).
- **(iii) Expected Output (2 x 2 = 4 rows):**

| color | size |
|---|---|
| Red | S |
| Red | M |
| Blue | S |
| Blue | M |

- **(iv) Skeleton Code:**
```python
result = colors_df.crossJoin(sizes_df)
```

---

### Question 2b [3 Marks]
**What are Delta Tables / ACID transactions in Data Lakes, and why are they important?**

#### Answer

**Core Idea:** Delta Tables add a `_delta_log` JSON transaction log over Data Lake Parquet files to provide ACID guarantees, safe row-level updates, and time travel.

1. **What They Are:** A **Delta Table** pairs standard Parquet data files on object storage (S3, ADLS, GCS) with an ordered `_delta_log/` transaction log that records every commit atomically.
2. **How ACID Works:**
   - **Atomicity & Isolation:** Readers always see a clean committed snapshot while writers execute. Failed jobs never expose half-written files.
   - **Consistency & Durability:** Schema enforcement blocks invalid column types on write, and committed changes persist on durable cloud object storage.
3. **Why They Are Important:**
   - Enables reliable `MERGE INTO` upserts and deletes (critical for CDC pipelines and GDPR user deletions).
   - Supports **Time Travel** (`versionAsOf`, `timestampAsOf`) for audits and instant error recovery.
   - Allows batch and streaming jobs to read and write the same table concurrently without corruption.

---

### Question 3a [5 Marks]
**Scenario:** A fintech company processes real-time payment transactions (500 GB/day) from multiple sources (mobile apps, POS systems, APIs). Data may arrive out-of-order and requires fraud detection within seconds.
1. **Design a Bronze -> Silver -> Gold pipeline for this system.**
2. **Suggest storage formats for each layer.**
3. **Explain how you will handle late events and real-time processing requirements.**

#### Answer

**Core Idea:** Stream payment events through Kafka into Bronze Avro/JSON, run low-latency Spark Structured Streaming with watermarking and fraud scoring in Silver, and store Gold aggregates and alerts in Delta/Parquet plus low-latency serving stores.

```mermaid
flowchart LR
  SRC["Apps / POS / APIs"] --> K["Kafka (TLS + Keyed by account_id)"]
  K --> B["Bronze: Raw Avro/JSON"]
  K --> SS["Spark Structured Streaming (Watermark + Fraud Rules)"]
  SS --> S["Silver: Delta Lake / Hudi (Parquet)"]
  SS --> AL["Fraud Alert Topic -> Block / PagerDuty (< 5s)"]
  S --> G["Gold: Delta / Parquet + Snowflake/Redis"]
```

1. **Bronze -> Silver -> Gold Pipeline Design (500 GB/day):**
   - **Ingestion:** Mobile apps, POS terminals, and payment APIs publish events (serialized in **Avro** or JSON over TLS) to **Apache Kafka** topics partitioned by `account_id` or `card_id` with `acks=all` for zero message loss.
   - **Bronze Layer (Raw):** Spark Structured Streaming writes raw events untouched with Kafka metadata (topic, offset, ingestion timestamp) to cloud object storage (S3/ADLS) partitioned by `ingest_date` and `hour`.
   - **Silver Layer (Cleaned & Fraud-Scored):** Spark Structured Streaming parses schemas, validates `amount > 0` and non-null `transaction_id`, removes duplicates, enriches with cached/broadcast customer risk profiles (stream-to-static join), runs real-time fraud rules (such as sudden location change or amount spike), and triggers immediate fraud alerts within seconds while persisting clean records to Silver.
   - **Gold Layer (Business & Compliance):** Aggregates daily and hourly transaction counts, merchant volumes, and confirmed fraud rates for BI dashboards and regulatory reporting.

2. **Storage Formats for Each Layer:**
   - **Bronze:** **Apache Avro** (compact row-based format with embedded JSON schema, fast streaming writes, clean schema evolution) or compressed JSON.
   - **Silver:** **Delta Lake** or **Apache Hudi (Merge-on-Read)** backed by **Parquet** — supports fast streaming upserts (such as updating a transaction from `pending` to `flagged` or `settled`), ACID transactions, and time travel.
   - **Gold:** **Parquet** (or Delta Lake) partitioned by `txn_date` for fast columnar BI analytics and warehouse queries.

3. **Handling Late Events and Real-Time Fraud Requirements:**
   - **Late & Out-of-Order Events:** Use **Event Time** (`txn_timestamp`) rather than arrival time. Apply **Watermarking** and deduplication:
     `.withWatermark("txn_timestamp", "10 minutes").dropDuplicates(["transaction_id", "txn_timestamp"])`
     This keeps state bounded in memory while correctly updating sliding fraud windows (such as `"5 transactions in 10 minutes"`) when delayed POS events arrive within 10 minutes.
   - **Sub-Second / Few-Second Fraud Detection:** Use Spark Structured Streaming **continuous processing** (`trigger(continuous="1 second")`) or tight micro-batches (`trigger(processingTime="2 seconds")`) with `checkpointLocation` on S3/HDFS, routing flagged events immediately to a high-priority Kafka `fraud_alerts` topic rather than waiting for Gold batch jobs.

---

### Question 3b [5 Marks]
**Scenario:** A hospital collects patient vitals, lab reports, and IoT device data. Data is sensitive, partially structured, and must comply with strict audit requirements.
- **Design a Medallion Architecture for this system.**
- **Explain how you will ensure data privacy, consistency, and auditability.**
- **Recommend formats and partitioning strategies.**

#### Answer

**Core Idea:** Isolate raw PHI/PII in encrypted Bronze storage, standardize and mask/tokenize sensitive fields in ACID-backed Silver tables with full lineage, and serve only anonymized or role-restricted Gold aggregates.

1. **Medallion Architecture Design:**
   - **Ingestion:** Stream IoT vitals (Kafka over TLS) and pull lab reports (HL7/FHIR JSON) plus EHR database changes (CDC/JDBC over SSL) into an isolated, encrypted landing zone.
   - **Bronze Layer (Restricted Raw):** Store raw vitals, lab JSON payloads, and device logs untouched with ingestion metadata (`source_system`, `ingest_time`). Access is locked strictly to automated service accounts.
   - **Silver Layer (Cleaned, Standardized, Protected):** Spark cleans missing or noisy IoT spikes, normalizes units and timestamps, converts nested lab JSON into typed columns, enforces schema rules, and applies **masking, tokenization, and de-identification** before analysts can touch the data.
   - **Gold Layer (Clinical & Compliance Analytics):** Pre-computed patient-risk views, ward occupancy KPIs, and de-identified research cohorts exposed through RBAC-controlled BI views.

2. **Ensuring Data Privacy, Consistency, and Auditability:**
   - **Privacy (HIPAA / PII Compliance):**
     - **Classify & Minimize:** Tag **PHI** (diagnoses, lab results) and **PII** (patient name, SSN/Aadhaar, phone) at ingestion. Drop direct identifiers like SSN where not needed.
     - **Masking, Tokenization, Encryption:** Replace direct IDs with vault-backed **tokens** (`patient_token`) in Silver/Gold, and mask contact fields for non-clinical analysts. Encrypt data **at rest** (S3 SSE with KMS customer-managed keys) and **in transit** (TLS 1.3 mTLS).
     - **Access Control & Secrets:** Apply **Least Privilege** with **RBAC** and **ABAC** (for example, doctors see their ward patients while researchers see only anonymized aggregates) and store DB/vault keys in **HashiCorp Vault** or **AWS Secrets Manager**.
   - **Consistency:** Enforce explicit `StructType` schemas and **Great Expectations / Deequ** rules (valid vital ranges such as heart rate `20–250 bpm`) in Silver, routing invalid IoT rows to a quarantine table. Use ACID table transactions so partial writes never appear.
   - **Auditability:** Use **Delta Lake** (`_delta_log`) or **Apache Iceberg** snapshots for **Time Travel** (reproducing the exact data state at any past clinical date). Track end-to-end **Data Lineage** (`Apache Atlas` / `OpenLineage`) and log every data access (`user_id`, timestamp, table, purpose) into immutable centralized logs (**ELK / CloudWatch**).

3. **Recommended Formats and Partitioning Strategies:**
   - **Formats:** **Avro** or compressed JSON in **Bronze** (handles partially structured lab/IoT payloads). Use **Delta Lake** or **Apache Iceberg (Parquet)** in **Silver** and **Gold** (gives ACID, schema evolution, time travel, and fast columnar analytics).
   - **Partitioning Strategies:**
     - Partition **Bronze/Silver IoT vitals** by `event_date` (and `facility_id` or `department` if high volume) to prune time-range scans while avoiding tiny files per patient.
     - Do **not** partition directly by `patient_id` (too many small files and privacy leakage in folder names). Instead use **`ZORDER BY (patient_token, event_time)`** (Delta) or Iceberg **hidden partitioning** by day.

---

### Question 4a [7 Marks]
**Explain the working of Apache Spark architecture, including Driver, Executor, DAG, and Cluster Manager.**

#### Answer

**Core Idea:** Spark separates coordination (Driver), resource allocation (Cluster Manager), execution planning (DAG), and parallel worker computation (Executors) to process data in memory across a cluster.

```mermaid
flowchart TD
  DRV["Driver Program (SparkSession / SparkContext)<br/>Builds DAG -> DAGScheduler -> TaskScheduler"]
  CM["Cluster Manager<br/>(YARN / Kubernetes / Standalone / Mesos)"]
  E1["Worker Node 1: Executor<br/>(Tasks + RAM Cache + Disk Spill)"]
  E2["Worker Node 2: Executor<br/>(Tasks + RAM Cache + Disk Spill)"]
  DRV -->|"Requests resources"| CM
  CM -->|"Launches & allocates"| E1
  CM -->|"Launches & allocates"| E2
  DRV -->|"Sends serialized tasks & monitors"| E1
  DRV -->|"Sends serialized tasks & monitors"| E2
```

1. **Driver Program (`SparkSession` / `SparkContext`):**
   - Acts as the "brain" or head chef of the Spark application.
   - Runs the user's main code, defines DataFrames/RDDs, tracks metadata and RDD lineage, asks the Cluster Manager for resources, schedules tasks onto executors, and collects final results (for actions like `collect()` or `show()`).

2. **Cluster Manager (YARN, Kubernetes, Apache Mesos, Spark Standalone):**
   - Allocates CPU cores and RAM across competing applications on the cluster.
   - Starts **Executors** on worker nodes for the Driver, then steps back from task-level execution.

3. **DAG (Directed Acyclic Graph) & Lazy Evaluation:**
   - **Transformations** (`filter`, `map`, `withColumn`, `join`, `groupBy`) do **not** run immediately (**lazy evaluation**). Instead, Spark records them as a **DAG** of logical steps.
   - When an **Action** (`count`, `show`, `write`, `collect`) is called, the **Catalyst Optimizer** (for DataFrames) and **DAGScheduler** optimize the plan and split the DAG at **shuffle boundaries** (wide dependencies like `groupBy` or `join`) into sequential **Stages** (`ShuffleMapStage` and final `ResultStage`).
   - Each Stage breaks into parallel **Tasks** (one task per data partition).

4. **Executors (Worker Nodes):**
   - Long-lived JVM worker processes running on cluster machines ("cooks").
   - Each Executor runs assigned **Tasks** in parallel across its CPU cores, holds intermediate partitions in **RAM** (spilling to disk only if RAM fills), exchanges shuffle blocks with other executors, and sends task metrics/results back to the Driver.
   - The **TaskScheduler** assigns tasks using **data locality** (sending code to the node holding the data), retries failed tasks automatically, and can launch **speculative execution** copies for slow straggler tasks.

---

### Question 4b [3 Marks]
**List any three techniques to optimize Spark jobs performance.**

#### Answer

**Core Idea:** Fast Spark jobs minimize network shuffles, minimize disk I/O read size, and reuse intermediate data in RAM.

1. **Broadcast Join (and Skew Handling / AQE):**
   - Wrap small lookup DataFrames (under the 10 MB default threshold or small enough for executor RAM) in `broadcast(small_df)`. Spark copies the small table to every executor and avoids shuffling the huge fact table.
   - For skewed joins (where one hot key holds most rows), enable **Adaptive Query Execution (AQE)** (`spark.sql.adaptive.enabled = true`) or apply key **salting**.

2. **Columnar Formats + Partition Pruning (`Parquet` + `partitionBy` + `coalesce`/`repartition`):**
   - Store data in **Parquet** or **ORC** rather than CSV/JSON so Spark reads only needed columns (**projection pushdown**) and skips irrelevant row groups using `min`/`max` statistics (**predicate pushdown**).
   - Partition output by query filters (such as `date` or `year`) and tune partition counts (`repartition` before large shuffles/joins, and `coalesce` before writing output to avoid thousands of tiny files).

3. **Caching / Persisting Reused DataFrames and Filtering Early:**
   - Call `.cache()` or `.persist(StorageLevel.MEMORY_AND_DISK)` when a DataFrame is reused across multiple downstream actions or Gold aggregations so Spark does not recompute the DAG from scratch.
   - Filter rows (`filter`/`where`) and drop unused columns (`select`) as early as possible, and avoid calling `collect()` on large DataFrames so the Driver does not run out of memory.

---

# Part II: Full-Course Comprehensive Sample Paper (Weeks 1–13)

*Ordered conceptually from storage foundations to production governance and observability. Follows the question styles of Slot 1, Slot 2, and live-lecture exam hints (Theory, Comparisons, Scenarios, and Fill-in-the-Blank Code).*

---

## Unit 1: Storage Foundations, Reliability, and Cloud Data Warehouses (Weeks 1–2)

---

### Question 1 (Week 1 — OLTP vs OLAP and CRUD) [5 Marks]
**Compare OLTP and OLAP systems across purpose, schema, workload, latency, and tools. Explain how CRUD operations feed an OLAP Data Warehouse.**

#### Answer

**Core Idea:** OLTP keeps the business running today with fast row-level transactions, while OLAP plans tomorrow by scanning historical aggregates.

1. **OLTP vs OLAP Comparison:**

| Feature | OLTP (Online Transaction Processing) | OLAP (Online Analytical Processing) |
|---|---|---|
| **Purpose** | Runs daily operations (orders, bookings, payments) | Supports BI dashboards, trends, and forecasting |
| **Data Scope** | Current operational state | Historical data across months or years |
| **Query Pattern** | Short, frequent reads and writes on single records | Long, complex scans, joins, `GROUP BY`, roll-ups |
| **Schema Design** | Highly **normalized** (reduces write duplication) | **Denormalized** (star or snowflake schemas) |
| **Storage Layout** | Row-oriented (stores full row together) | Column-oriented (stores each column together) |
| **Concurrency & Scale** | Thousands to millions of short concurrent ops/sec | Fewer concurrent queries, huge scan volume |
| **Tools** | PostgreSQL, MySQL, Oracle, SQL Server | Amazon Redshift, Snowflake, BigQuery, ClickHouse, Druid |

2. **How CRUD Connects OLTP to OLAP:**
   - User apps execute **CRUD** (**C**reate = `INSERT`, **R**ead = `SELECT`, **U**pdate = `UPDATE`, **D**elete = `DELETE`) against the OLTP database (such as PostgreSQL `ride_booking_db`).
   - Running heavy BI queries directly on OLTP slows down customer bookings (especially during sale spikes like Big Billion Days).
   - Therefore, an **ETL or ELT pipeline** extracts changed rows from OLTP (or via CDC/exports), transforms and cleans them, and loads them into an **OLAP Data Warehouse** (such as Redshift Serverless or Snowflake) for dashboards and reporting.

---

### Question 2 (Week 1 & 3 — Row-Oriented vs Column-Oriented Storage) [4 Marks]
**Explain how row-oriented and column-oriented databases store data physically on disk. Why are columnar databases faster for analytical queries?**

#### Answer

**Core Idea:** Row stores optimize `"give me this one record"` lookups, while column stores optimize `"summarize these two columns across millions of records"` scans.

1. **Physical Disk Layout:**
   - **Row-Oriented Storage (RDBMS / OLTP):** Writes all columns of Row 1 together on a disk block, followed by all columns of Row 2 (`[101, Asha, Delhi, 500] [102, Ravi, Mumbai, 800]`). Inserting or updating one customer record touches one contiguous spot.
   - **Column-Oriented Storage (OLAP / Parquet / Redshift):** Writes all values of Column 1 together, then all values of Column 2 (`[101, 102] [Asha, Ravi] [Delhi, Mumbai] [500, 800]`).

2. **Why Columnar Databases Are Faster for Analytics:**
   - **Column Projection (Less Disk I/O):** A query like `SELECT city, SUM(fare) FROM bookings GROUP BY city` reads only the `city` and `fare` column blocks instead of loading 20 unused columns per row.
   - **Higher Compression:** Similar values sit next to each other (for example, repeated city names or numbers of the same type). Run-length and dictionary encoding shrink storage by 2x to 4x, fitting more data in RAM.
   - **Vectorized CPU Execution:** CPUs scan tight arrays of identical types in batches instead of jumping across mixed-type fields.

**Exam Watch-Out:** In the Week 3 live lecture, DuckDB was momentarily described as row-oriented during Q&A, but DuckDB is an analytical columnar engine (`week-01` & `dsp-summary-notes` confirm analytical engines store/process columnarly, and DuckDB reads Parquet directly).

---

### Question 3 (Week 1 & 2 — ACID, BASE, and the CAP Theorem) [6 Marks]
**Distinguish ACID from BASE using concrete examples. Explain the CAP theorem and justify why ride-booking payments choose CP while social media feeds choose AP.**

#### Answer

**Core Idea:** ACID guarantees strict correctness for single-record or multi-step transactions, while BASE and AP trade immediate consistency for high availability across distributed nodes.

1. **ACID Properties (RDBMS / OLTP — such as PostgreSQL):**
   - **Atomicity:** All steps succeed together or the entire transaction rolls back (`BEGIN; INSERT rider 1100; INSERT booking with invalid driver 9999; ROLLBACK;` leaves zero partial rows).
   - **Consistency:** Data must obey all table rules (`PRIMARY KEY`, `FOREIGN KEY`, `CHECK (fare >= 0)`). Inserting `fare = -500` fails immediately.
   - **Isolation:** Concurrent transactions do not corrupt each other or expose uncommitted **dirty reads** (row locks pause Terminal 2 while Terminal 1 updates `booking_id = 1001`).
   - **Durability:** Once `COMMIT` finishes, data survives power loss or server restarts. *(Exam distinction: **Integrity** enforces table rules, while **Durability** guarantees crash recovery.)*

2. **BASE Model (NoSQL / Distributed Systems — such as Cassandra, DynamoDB):**
   - **Basically Available:** Every request gets a response, even if some nodes are down or data is slightly stale.
   - **Soft State:** Data across nodes can keep changing in the background without new user input as replication catches up.
   - **Eventual Consistency:** Replicas converge to the same value after a short delay rather than instantly (for example, Instagram like counts or WhatsApp `"sent"` state syncing across regions).

3. **CAP Theorem (`Consistency`, `Availability`, `Partition Tolerance`):**
   - A single-server database has no network partition (`P`), so it achieves **CA**.
   - In a distributed cluster, network failures (**Partitions, `P`**) always happen. When `P` occurs, the system must choose **CP** or **AP**:
     - **CP (Consistency over Availability — MongoDB, HBase):** During a network split between Server A and Server B, the system rejects writes on the isolated side rather than risk two riders double-booking the same driver `D100` (or two customers spending the same bank balance).
     - **AP (Availability over Consistency — Cassandra, DynamoDB):** Both servers keep accepting reads and writes even during a partition, then sync later. Ideal for social media likes, product views, or train-search browsing where brief staleness causes no financial harm.

---

### Question 4 (Week 1 — Polyglot Persistence and NoSQL / Specialized Stores) [5 Marks]
**Classify the four NoSQL database types and four specialized data stores. Design a polyglot storage architecture for a food-delivery app like Zomato or Swiggy.**

#### Answer

**Core Idea:** No single database handles transactions, fast search, caching, and analytics equally well, so modern apps match each workload to the right store (**polyglot persistence**).

1. **Four NoSQL Store Types:**
   - **Document Store (MongoDB):** Stores flexible nested JSON/BSON documents. Ideal for catalogs, menus, and user profiles with varying attributes.
   - **Key-Value Store (Redis):** Ultra-fast in-memory lookup by key. Ideal for session state and hot caches.
   - **Wide-Column Store (Cassandra):** High-throughput distributed writes partitioned by key. Ideal for time-ordered logs, telemetry, and messaging.
   - **Graph Database (Neo4j):** Stores nodes and edges. Ideal for social networks, LinkedIn connections, and fraud rings.

2. **Four Specialized Data Stores:**
   - **In-Memory Cache (Redis):** Sub-millisecond reads to reduce database load.
   - **Search Engine (Elasticsearch / OpenSearch):** Full-text fuzzy search, autocomplete, and faceted filtering.
   - **Cloud Object Storage (AWS S3, Azure ADLS, GCS):** Cheap petabyte storage for raw logs, images, and Parquet files.
   - **Time-Series Database (InfluxDB, AWS Timestream):** Optimized for timestamped IoT and GPS metrics.

3. **Polyglot Design for Food Delivery (Swiggy / Zomato):**
   - **Payments and Orders:** **PostgreSQL (RDBMS)** for strict ACID compliance and zero double-charging.
   - **Restaurant Menus and Reviews:** **MongoDB (Document)** for flexible, nested dish options and add-ons.
   - **Menu Search and Autocomplete:** **Elasticsearch** for fast typo-tolerant food search.
   - **Live Driver GPS and Surge Cache:** **Redis** (or **Cassandra / Timestream**) for rapid location updates.
   - **Raw Clickstream and Historical Analytics:** **AWS S3 + Redshift / Snowflake** for monthly delivery-time KPIs and ML recommendations.

---

### Question 5 (Week 2 — Traditional vs Modern Data Warehouses and MPP) [5 Marks]
**Contrast Traditional and Modern Data Warehouses. Trace the 6-step MPP query parallelization flow and state when a data shuffle is avoided.**

#### Answer

**Core Idea:** Modern cloud warehouses decouple compute from storage and use Massively Parallel Processing (MPP) across shared-nothing nodes to scan billions of rows in seconds.

1. **Traditional vs Modern Data Warehouse:**

| Dimension | Traditional DWH (Teradata, Netezza, Exadata) | Modern Cloud DWH (Snowflake, Redshift, BigQuery) |
|---|---|---|
| **Cost & Setup** | High upfront CapEx (*crores* before first query) | Pay-as-you-go, low upfront cost |
| **Compute & Storage** | Tightly coupled (buying compute forces storage) | **Decoupled** (scale compute and storage separately) |
| **Scaling Speed** | Slow hardware procurement (weeks/months) | Elastic auto-scaling in seconds (handles Diwali surges) |
| **Data Types** | Structured tables only | Native structured + semi-structured (JSON, Parquet, Avro) |
| **Lake Integration** | Rigid overnight batch ETL | Direct external queries (Redshift Spectrum, ELT) |

2. **MPP Shared-Nothing Architecture & 6-Step Query Flow:**
   - **Shared-Nothing:** Each **Compute Node** owns its own CPU, RAM, and local storage so nodes never fight over shared disks. A **Leader / Coordinator Node** manages SQL planning and final assembly.
   - **6-Step Flow:**
     1. Client submits SQL query to the **Leader / Coordinator Node**.
     2. Leader parses SQL and builds an optimized parallel execution plan.
     3. Leader pushes query fragments down to the **Compute Nodes** holding relevant partitions.
     4. Compute Nodes scan columnar slices, filter, and compute **partial aggregations** locally in parallel.
     5. Nodes exchange intermediate rows over a **high-speed interconnect** (**Data Shuffle**) only when grouping or join keys live on different nodes.
     6. Leader merges partial results, sorts, and returns the final answer.
   - **When Shuffle Is Avoided:** If a table is already distributed/partitioned by `region` (North on Node 1, South on Node 2, West on Node 3) and the query runs `SELECT region, SUM(sales) FROM orders GROUP BY region`, each node completes its region locally with **zero network shuffle**.

---

### Question 6 (Week 2 — Snowflake vs Amazon Redshift) [4 Marks]
**Describe Snowflake's 3-layer architecture and compare it with Amazon Redshift (Provisioned vs Serverless).**

#### Answer

**Core Idea:** Snowflake separates storage, multi-cluster virtual warehouses, and cloud services across clouds, while Redshift is an AWS-native MPP warehouse offering both fixed Provisioned clusters and pay-per-second Serverless workgroups.

1. **Snowflake 3-Layer Multi-Cluster Shared Data Architecture:**
   - **Database Storage Layer:** Stores structured and semi-structured (`VARIANT` for JSON/Parquet/Avro) data in compressed, micro-partitioned columnar format.
   - **Query Processing (Compute) Layer:** Independent **Virtual Warehouses** (MPP compute clusters). Teams run separate warehouses (one for BI, one for ETL, one for Data Science) on the same storage without blocking each other. Supports zero-copy cloning and time travel.
   - **Cloud Services Layer ("The Brain"):** Handles SQL parsing, optimization, metadata, authentication, and RBAC security. Runs across AWS, Azure, and GCP.

2. **Amazon Redshift (Provisioned vs Serverless):**
   - **Architecture:** **Leader Node** (parses SQL, builds plans, aggregates results) + **Compute Nodes** (columnar storage + parallel execution). Loads S3 files fast via `COPY` using an **IAM Role** (for example, 49,989 `tickit` users in 4.1 s), and queries raw S3 archives directly via **Redshift Spectrum**.
   - **Provisioned Cluster:** Fixed node types and counts. Best for steady, predictable 24/7 workloads.
   - **Redshift Serverless:** Auto-scales compute and charges **pay-per-second** using a **Namespace** (databases, tables, users, data shares) and a **Workgroup** (compute capacity). Best for spiky or ad-hoc workloads.

---

## Unit 2: Cloud Object Storage, File Formats, and Modern Table Formats (Weeks 3 & 5)

---

### Question 7 (Week 3 & 4 — Cloud Object Storage and Parquet Internals) [5 Marks]
**Explain the structure of an object in Cloud Object Storage and why S3 is durable. Then trace how Parquet internals enable Predicate Pushdown and Projection Pushdown.**

#### Answer

**Core Idea:** Cloud Object Storage holds immutable objects at 11-nines durability, and Parquet organizes each file into row groups, column chunks, and metadata statistics so engines skip both irrelevant rows and unused columns.

1. **Cloud Object Storage (AWS S3, Azure ADLS, GCS, Local MinIO):**
   - **Three Parts of an Object:** (1) **Data** (file payload such as Parquet, CSV, image), (2) **Metadata** (size, content type, creation time), (3) **Unique Identifier** (object key/URI).
   - **Durability:** Stores multiple copies across independent storage facilities. AWS S3 provides **99.999999999% (11 nines)** durability at low pay-per-use cost.

2. **Parquet Physical Internals and Pushdowns:**
   - **File Structure:** `Parquet File -> Row Groups` (horizontal row batches, for example rows 1–1000) `-> Column Chunks` (one per column per row group) `-> Pages + File Footer Metadata` (`min`/`max` and `null` count per column chunk).
   - **Three Complementary Optimization Axes:**
     1. **Partitioning (Folder Pruning):** Directory layout (such as `year=2026/month=10/`) skips entire folders before opening files.
     2. **Predicate Pushdown (Row-Group Pruning):** When querying `WHERE fare > 5000`, the engine reads the Parquet footer metadata first and skips any Row Group whose `max(fare)` is `1500`.
     3. **Projection Pushdown (Column Pruning):** Reads only the column chunks listed in `SELECT driver_name, fare` instead of scanning all columns.

---

### Question 8 (Week 3 — Data Lake File Formats and NYC Taxi Benchmarks) [5 Marks]
**Compare CSV, Apache Avro, Apache Parquet, and Apache ORC using storage layout, schema support, the 1-million-row NYC Taxi benchmarks, and best-fit workloads.**

#### Answer

**Core Idea:** Avro wins for fast row-based streaming writes with schema evolution, while Parquet and ORC win for compressed columnar analytics.

| Format | Layout | Storage Size (1M Rows) | Read Time | Write Time | Compression | Schema & Nested | Best Use Case |
|---|---|---|---|---|---|---|---|
| **CSV** | Row (text) | **250 MB** | **3.2 s** | **0.8 s** | None | No | Small exports, human inspection |
| **Avro** | Row (binary) | **120 MB** | **2.5 s** | **0.9 s** | Snappy | Yes (JSON header) | **Kafka / streaming ingestion**, schema evolution |
| **Parquet** | Columnar | **60 MB** | **0.6 s** | **1.4 s** | Snappy, GZIP | Yes | **General data lakes, Spark, DuckDB, BI** |
| **ORC** | Columnar | **55 MB** | **0.5 s** | **1.5 s** | Zlib, Snappy | Yes | **Hadoop / Apache Hive** heavy analytics |

- **Why CSV Fails at Scale:** No embedded schema (allows `"30"` string inside an integer column), no compression, and forces full-row scans.
- **Why Avro Fits Streaming:** Stores its schema as a JSON header inside the file, handles forward/backward schema evolution cleanly, and appends rows fast (`0.9 s`).
- **Exam Watch-Out:** In the Week 3 video transcript, the speaker accidentally said "Avro" when reading ORC's `1.5 s` write time. `0.9 s` is Avro and `1.5 s` is ORC.

---

### Question 9 (Week 5 — Modern Table Formats: Iceberg vs Delta Lake vs Apache Hudi) [6 Marks]
**Compare Apache Iceberg, Delta Lake, and Apache Hudi across architecture, concurrency, schema/partition evolution, storage modes, and ideal workloads.**

#### Answer

**Core Idea:** All three add ACID transactions, upserts, and time travel to Data Lakes, with Iceberg leading multi-engine neutrality, Delta Lake leading Spark simplicity, and Hudi leading streaming upserts.

| Feature | Apache Iceberg (Netflix) | Delta Lake (Databricks) | Apache Hudi (Uber) |
|---|---|---|---|
| **Metadata Architecture** | Tree: `metadata.json -> Snapshots -> Manifest Lists -> Manifest Files -> Data` | Ordered JSON transaction log in **`_delta_log/`** | **Hudi Timeline** + `_hoodie_commit_time` metadata columns |
| **Concurrency / ACID** | **Optimistic Concurrency Control (OCC)** across engines | OCC serialized in `_delta_log` | Atomic timeline commits + rollbacks |
| **Schema Evolution** | Tracks **unique numeric Column IDs** (safe rename, reorder, add) | `mergeSchema = true` + strict schema enforcement on write | `hoodie.datasource.write.schema.allow.auto.evolution` |
| **Partitioning** | **Hidden partitioning** + **Partition evolution** without rewrite | Explicit partition columns | Explicit `partitionpath.field` + `recordkey` + `precombine` |
| **Storage / Update Model** | Copy-on-Write or Merge-on-Read (**Position & Equality Deletes**) | `MERGE INTO` + `OPTIMIZE` compaction + **`ZORDER BY`** + **CDF** | **Copy-on-Write (CoW)** vs **Merge-on-Read (MoR)** + Avro delta logs |
| **Indexing & Pruning** | Manifest `min`/`max`/`null` stats | File stats + `ZORDER` clustering | `min`/`max`, **Bloom filters**, automated compaction |
| **Best Fit** | Multi-engine warehouses on lakes (Spark, Flink, Trino, Snowflake) | Spark/Databricks unified batch + streaming | **CDC, streaming ingestion, heavy row-level upserts** |

- **Hudi CoW vs MoR Rule:**
  - **Copy-on-Write (CoW):** Rewrites affected Parquet base files on every update. Gives **fast reads** and **slower writes** (best for **read-heavy** analytics).
  - **Merge-on-Read (MoR):** Appends changes to row-based Avro delta logs and merges on read or via async compaction. Gives **fast writes** and slightly slower reads (best for **write-heavy streaming**).
- **Exam Watch-Out:** In Live Lecture 7, the instructor briefly swapped CoW and MoR (saying CoW is for write-heavy). Always state the true technical rule: **MoR optimizes heavy writes, and CoW optimizes heavy reads.**

---

### Question 10 (Week 5 & 8 — Fill-in-the-Blank Code: Apache Hudi Upsert and Incremental Read) [10 Marks]
*This matches the 10-mark fill-in-the-blank programming question pattern highlighted in the Week 11 and Week 13 live lectures.*

**Fill in the five missing blanks (`[A]` through `[E]`) in the PySpark + Apache Hudi Silver-layer pipeline below:**

```python
from pyspark.sql import functions as F

hudi_path = "/home/cloud/lakehouse/silver/hudi/ride_bookings"

hudi_options = {
    "hoodie.table.name": "ride_bookings",
    "hoodie.datasource.write.[A]": "booking_id",
    "hoodie.datasource.write.[B]": "updated_at",
    "hoodie.datasource.write.table.type": "[C]",   # read-heavy Silver table
    "hoodie.datasource.write.operation": "[D]"     # update existing + insert new
}

changes_df.write.format("hudi").options(**hudi_options).mode("append").save(hudi_path)

# Read only records changed since latest_commit_before_upsert
incremental_df = (
    spark.read.format("hudi")
    .option("hoodie.datasource.query.type", "[E]")
    .option("hoodie.datasource.read.begin.instanttime", latest_commit_before_upsert)
    .load(hudi_path)
)
```

#### Answer

**Core Idea:** Hudi uses a primary key (`recordkey`), a tie-breaker timestamp (`precombine`), a table storage type, a write operation, and a query type for incremental reads.

| Blank | Correct Code | Why It Belongs There |
|---|---|---|
| **`[A]`** | `recordkey.field` | Identifies the unique primary key (`booking_id`) so Hudi matches existing rows during upserts. |
| **`[B]`** | `precombine.field` | Breaks ties using `updated_at` when two records share the same `booking_id` in one batch (keeps the latest timestamp). |
| **`[C]`** | `COPY_ON_WRITE` | Read-heavy Silver table mode that merges updates into Parquet base files at write time for fast downstream reads. |
| **`[D]`** | `upsert` | Updates matching keys (`booking_id`) and inserts new keys in one atomic commit (use `"insert"` only for initial load). |
| **`[E]`** | `incremental` | Switches `spark.read.format("hudi")` from snapshot mode to incremental mode, reading only rows changed after `begin.instanttime`. |

---

## Unit 3: Modern Data Stack, Cloud Ecosystems, and Spark Internals (Weeks 4–5)

---

### Question 11 (Week 4 — Modern Data Stack, Microservices, and Distributed Processing) [5 Marks]
**List the 7 layers of the Modern Enterprise Data Stack. Contrast Monolithic vs Microservices architectures and explain how distributed processing cuts batch runtime.**

#### Answer

**Core Idea:** Modern data platforms replace rigid single-server monoliths with modular cloud layers and parallel cluster compute.

1. **Seven Layers of the Modern Data Stack (serving the 5-stage Data Lifecycle: Ingestion -> Storage -> Processing -> Analytics -> Governance):**
   1. **Data Sources:** OLTP databases, SaaS apps (Salesforce), clickstreams, IoT sensors.
   2. **Data Ingestion:** Batch (Fivetran, Airbyte, Glue) and Streaming (Kafka, Kinesis, Pub/Sub).
   3. **Data Storage:** Lakes (S3, ADLS, GCS), Warehouses (Snowflake, Redshift, BigQuery), Lakehouses (Delta, Iceberg, Hudi).
   4. **Data Processing:** Batch (Spark, dbt) and Streaming (Flink, Spark Structured Streaming).
   5. **Analytics and BI:** Power BI, Tableau, Looker, QuickSight.
   6. **Orchestration:** Apache Airflow, Dagster, Prefect.
   7. **Governance and Security:** Catalogs, lineage, RBAC, PII masking (Lake Formation, Collibra, Purview).

2. **Monolith vs Microservices:**
   - **Monolith:** One codebase and one shared database. A UPI payment spike forces scaling the whole app, one bug crashes everything, and teams are locked into one language.
   - **Microservices:** Independent services (User, Cart, Order, Payment, Notification) communicate over APIs, gRPC, or Kafka. Each owns its best-fit database (polyglot persistence), scales independently, and isolates faults.

3. **Distributed Processing Impact:**
   - Splits huge datasets across worker nodes coordinated by a Master node. For example, analyzing **100 TB** of 50-year weather/accident data takes **24 hours** on one top server, drops to **2 hours 40 minutes** across **10 nodes** (10 TB each), and drops to minutes with indexing and caching.

---

### Question 12 (Week 4 — Cloud Deployment Models and AWS / Azure / GCP Ecosystems) [5 Marks]
**Compare Public, Private, Hybrid, and Multi-Cloud models with real-world examples. Map equivalent data engineering services across AWS, Azure, and GCP.**

#### Answer

**Core Idea:** Organizations pick cloud models to balance elasticity, compliance, and vendor lock-in, using functionally parallel services across AWS, Azure, and GCP.

1. **Four Cloud Deployment Models (vs On-Premises):**
   - *(On-Premises: full physical control and air-gapped security, such as defense labs, but slow hardware provisioning and high CapEx.)*
   - **Public Cloud:** Multi-tenant shared cloud infrastructure (AWS, Azure, GCP) with pay-as-you-go elasticity (Zomato scaling for lunch/dinner peaks).
   - **Private Cloud:** Dedicated single-tenant infrastructure for strict regulatory control at higher cost (RBI banking systems).
   - **Hybrid Cloud:** Keeps sensitive data on-premises while bursting heavy analytics to public cloud (a private bank storing customer KYC on-prem and running marketing analytics on AWS EMR).
   - **Multi-Cloud:** Combines >1 public cloud to avoid vendor lock-in, raise disaster resilience, and use best-of-breed services (storing data on AWS S3 while training ML models on GCP Vertex AI GPUs).

2. **AWS vs Azure vs GCP Data Ecosystem Map:**

| Pipeline Layer | AWS | Microsoft Azure | Google Cloud (GCP) |
|---|---|---|---|
| **Streaming Ingestion** | Kinesis Data Streams / Firehose | Azure Event Hubs / IoT Hub | GCP Pub/Sub |
| **Object Storage / Lake** | Amazon S3 | Azure Data Lake Storage (ADLS) | Google Cloud Storage (GCS) |
| **Processing & ETL** | AWS Glue, Amazon EMR, Lambda | Azure Databricks, Data Factory | Dataflow (Beam), Dataproc (Spark) |
| **Data Warehouse** | Amazon Redshift | Azure Synapse Analytics | Google BigQuery (serverless) |
| **AI / ML** | Amazon SageMaker | Azure Machine Learning | Vertex AI |
| **BI & Visualization** | Amazon QuickSight | Power BI | Looker / Looker Studio |
| **Governance & Security** | IAM, Lake Formation, KMS | Azure Purview | IAM, Data Catalog |

---

### Question 13 (Week 4 & 5 — Hadoop MapReduce/YARN vs Spark, RDD vs DataFrame, Lazy Evaluation) [6 Marks]
**Explain why Spark is 10x–100x faster than Hadoop MapReduce (including HDFS and YARN). Compare RDD vs DataFrame, and contrast Transformations vs Actions.**

#### Answer

**Core Idea:** MapReduce writes every intermediate stage to disk, while Spark keeps data in RAM, optimizes DataFrames via Catalyst, and waits for an Action before running its DAG.

1. **Hadoop (HDFS + MapReduce + YARN) vs Spark:**
   - **HDFS:** Splits files into blocks across DataNodes managed by a NameNode with default **Replication Factor = 3** (2 copies on one rack + 1 copy on another rack for fault tolerance).
   - **YARN (Hadoop 2.0):** Separates cluster resource allocation (**ResourceManager**) from per-job coordination (**ApplicationMaster**) and node execution (**NodeManager**).
   - **Why Spark Wins:** MapReduce reads from disk, maps, writes to disk, reduces, and writes to disk again at every step. Spark keeps intermediate data **in RAM** (`MEMORY_ONLY`, `MEMORY_AND_DISK`, `MEMORY_ONLY_SER`, `DISK_ONLY`, `OFF_HEAP`), cutting a 4-hour MapReduce job down to **15 minutes** (10x–100x faster).

2. **RDD vs DataFrame:**
   - **RDD (Resilient Distributed Dataset):** Low-level, immutable distributed objects without column schemas. Recovers lost partitions by replaying its **Lineage Graph**. Good only when low-level custom control is needed.
   - **DataFrame:** Distributed table with named columns and a **schema**, built over RDDs. Optimized automatically by the **Catalyst Query Optimizer** and supports SQL. Standard choice for ETL and analytics.

3. **Transformations vs Actions (Lazy Evaluation):**
   - **Transformations (`filter`, `map`, `flatMap`, `reduceByKey`, `withColumn`, `join`, `groupBy`):** Build the logical DAG without executing immediately (**lazy evaluation**). Because DataFrames are immutable, you must reassign (`df = df.withColumn(...)`).
   - **Actions (`show`, `count`, `collect`, `take(n)`, `write`):** Trigger DAG execution and return results or write output. *(Caution: avoid `collect()` on big tables because it pulls all data into Driver RAM.)*

---

## Unit 4: Ingestion Patterns, CDC, Batch Connectors, and ETL/ELT (Weeks 6–8)

---

### Question 14 (Week 6 — Data Ingestion Patterns and Change Data Capture) [6 Marks]
**Compare Batch, Micro-Batch, and Real-Time ingestion. Then compare the four Change Data Capture (CDC) approaches and list three CDC tools.**

#### Answer

**Core Idea:** Batch moves large scheduled snapshots cheaply, real-time moves events in milliseconds, and Log-Based CDC captures only row changes from database logs without hurting OLTP performance.

1. **Batch vs Micro-Batch vs Real-Time Ingestion:**

| Dimension | Batch Ingestion | Micro-Batch Ingestion | Real-Time / Streaming |
|---|---|---|---|
| **Mechanism** | Scheduled intervals (hourly, daily, nightly) | Small time windows (every 5–10 seconds or minutes) | Continuous event-by-event processing |
| **Latency & Freshness** | High latency (minutes to hours) | Medium latency (seconds to minutes) | Sub-second to seconds |
| **Complexity & Recovery** | Very low complexity, easy job retries | Moderate complexity, batch recovery semantics | High complexity, needs checkpoints and state |
| **Tools** | Apache Sqoop, AWS Glue, NiFi, Airflow | Spark Structured Streaming, Flink | Apache Kafka, Flink, AWS Kinesis, GCP Pub/Sub |
| **Use Case** | Nightly sales ETL, payroll | 5-second driver GPS refresh | Fraud detection, SOS safety alerts |

2. **Four Change Data Capture (CDC) Approaches (`INSERT`, `UPDATE`, `DELETE`):**
   - **Log-Based CDC ("Gold Standard"):** Reads database transaction logs directly (MySQL **binlog**, PostgreSQL **WAL**, Oracle **redo log**). Captures every change including hard deletes with zero extra query load on OLTP.
   - **Trigger-Based CDC:** Database triggers write changes to an audit table on every `INSERT/UPDATE/DELETE`. Works on most databases, but slows down OLTP writes under high traffic.
   - **Timestamp-Based CDC:** Queries `WHERE last_updated_at > last_checkpoint`. Simple to build, but misses hard `DELETE`s and relies on trustworthy timestamp columns.
   - **Query-Based CDC:** Compares full snapshots between yesterday and today via joins or checksums. Very slow and costly, so use it only as a last resort.
   - **CDC Tools:** **Debezium** (open-source, log-based, Kafka-native), **AWS DMS** (cloud migrations and continuous CDC), **Oracle GoldenGate**, **StreamSets**, **Apache NiFi**.

---

### Question 15 (Week 6 — Lambda vs Kappa Architecture and Event-Driven Brokers) [6 Marks]
**Compare Lambda and Kappa processing architectures. Explain Event-Driven Architecture (EDA) and compare Apache Kafka, GCP Pub/Sub, and AWS Kinesis.**

#### Answer

**Core Idea:** Lambda pairs a batch layer with a speed layer for exact historical accuracy, Kappa simplifies operations to one replayable stream, and EDA brokers decouple producers from consumers.

1. **Lambda vs Kappa Architecture:**

| Feature | Lambda Architecture | Kappa Architecture |
|---|---|---|
| **Layers** | **Batch Layer** (Spark/Hive historical exact) + **Speed Layer** (Flink/Storm live approx) + **Serving Layer** | **Single Stream Layer** (Kafka durable log + Flink/Spark) + **Serving Layer** |
| **Codebases** | Two separate codebases (batch + stream) | One unified streaming codebase |
| **Reprocessing** | Easy full historical backfills in batch | Replays stored events from Kafka log (costly for huge multi-year backfills) |
| **Drift Risk** | Higher (two pipelines can produce slightly different results) | Low (single logic path) |
| **Best Fit** | Heavy historical backfills, complex long-window joins (Twitter trends + exact hourly audit) | Streaming-first telemetry, alerts, monitoring (Netflix service monitoring) |

2. **Event-Driven Architecture (EDA):**
   - Instead of polling databases or calling services synchronously, an **Event Producer** emits lightweight state-change events (`order-placed`, `payment-succeeded`) to an **Event Broker**, and independent **Event Consumers** (inventory, email, analytics) react asynchronously.
   - **Benefits:** Loose coupling, real-time speed, and easy scaling (add new consumers without changing the producer).

3. **Three Major Event Brokers:**
   - **Apache Kafka:** Open-source distributed commit log handling millions of events/sec with partition ordering, durable retention, and Kafka Streams. Best for self-managed or multi-cloud high-throughput streaming.
   - **Google Cloud Pub/Sub:** Fully managed serverless GCP messaging with automatic scaling and deep integration with **Dataflow** and **BigQuery**.
   - **AWS Kinesis:** Managed AWS streaming scaled via **Shards** across Data Streams, Data Firehose (auto-loads S3/Redshift), and Data Analytics.

---

### Question 16 (Week 7 — PySpark Batch Ingestion: Files, JDBC, and REST APIs) [6 Marks]
**Explain how PySpark reads and optimizes file formats, ingests RDBMS tables via JDBC, and collects paginated REST API data into a Data Lake.**

#### Answer

**Core Idea:** PySpark uses unified DataFrame readers for files, JDBC connectors with driver JARs for databases, and Python HTTP loops (`requests`) for paginated REST APIs.

1. **File Ingestion and Read Optimization:**
   - Read CSV with `spark.read.option("header", True).option("inferSchema", True).csv(path)` (or prefer an explicit `StructType` schema in production). Read JSON via `spark.read.json(path)` and Parquet via `spark.read.parquet(path)`.
   - **Optimization:** Write curated files in **Parquet** or **ORC** and partition folders by common filters (`.partitionBy("year")` or `date=2025-08-28/`). Queries reading one year skip all other folders automatically.

2. **Database Ingestion via JDBC:**
   - **JDBC** lets JVM-based Spark read bulk batch tables or SQL subqueries directly from PostgreSQL, MySQL, or Oracle without manual CSV exports.
   - **Required Options:** `format("jdbc")`, `url` (`jdbc:postgresql://host:5432/ecommerce`), `dbtable` (`products` or subquery `"(SELECT ...) AS sub"`), `user`, `password` (pulled from secrets, never hardcoded), and `driver` (`org.postgresql.Driver` or `com.mysql.cj.jdbc.Driver`). You must pass the database driver JAR on the Spark classpath (`--packages`).

3. **REST API Batch Ingestion and Pagination:**
   - Used when no direct database access exists (SaaS APIs, weather/traffic feeds). Use Python `requests` (standard synchronous) or `httpx` (async parallel calls).
   - **Pagination Pattern:** APIs cap records per response (for example, 100 rows per page). Loop with `page = 1`, send `GET` request, verify `response.status_code == 200`, parse `.json()`, append to a list, increment `page += 1`, and stop when empty.
   - **Persist to Lake:** Convert the collected JSON list with `spark.createDataFrame(data)` (or `spark.sparkContext.parallelize([json_str])` -> `spark.read.json(rdd)`) and write as **Parquet** (`mode("overwrite")`).

---

### Question 17 (Week 7 & 8 — Data Validation, Error Handling, DLQ, and Incremental Watermarking) [6 Marks]
**Describe the 6 common validation rules and compare the 6 error-handling techniques (including DLQ). How does incremental timestamp watermarking optimize modular ETL?**

#### Answer

**Core Idea:** Validation splits bad data from good data without silent failure, while incremental watermarking avoids re-reading old rows on every daily ETL run.

1. **Four Validation Dimensions & Six Rules:**
   - **Dimensions:** **Accuracy** (sensible values), **Completeness** (required fields present), **Consistency** (standard formats), **Integrity** (valid cross-table references).
   - **Six Rules:** (1) Null checks (`email` present), (2) Data type validation (`.cast("double")`), (3) Value range bounds (`0 <= age <= 120`), (4) Uniqueness (`groupBy("transaction_id").count() > 1`), (5) Regex pattern matching (valid email or 10-digit phone), (6) Referential integrity (`order.customer_id` exists in `customers`).

2. **Six Error-Handling Techniques:**
   - **Fail Fast (`mode="FAILFAST"`):** Stops the entire job on the first invalid record (strict financial ledgers).
   - **Data Rejection with Logging:** Splits valid rows (`amount.isNotNull()`) from invalid rows, loads the 99 good rows, and logs the 1 bad row.
   - **Dead Letter Queue (DLQ) / Quarantine Zone:** Routes bad records with a `validation_error` reason into a dedicated Kafka DLQ topic or S3 quarantine folder (`clean/rejected.jsonl`) for inspection and replay.
   - **Try-Catch Blocks:** Catches transient API or connection failures safely.
   - **Retries:** Re-attempts transient failures such as network timeouts or API rate limits.
   - **Monitoring and Alerts:** Triggers Slack/email/PagerDuty alerts via Great Expectations, Airflow, Datadog, or CloudWatch.

3. **Incremental Watermarking & Spark UI (Week 8 Modular ETL):**
   - Instead of re-reading all 1,000 historical rows daily, the pipeline stores `last_timestamp` in a Delta watermark table (`get_last_timestamp`), filters `updated_at > last_timestamp` (reading only 50 new rows), performs a Delta `MERGE` upsert, and updates the watermark (`set_last_timestamp`).
   - **Spark UI Inspection:** Engineers monitor **Jobs -> Stages -> Tasks**, **Executors** (RAM/disk usage), **Shuffle Read/Write**, and the **SQL/DataFrame DAG** to spot slow stages or skew.

---

### Question 18 (Week 8 — 6-Layer ETL vs 5-Component Cloud ELT Scenario) [6 Marks]
**Describe the 6 layers of a production ETL architecture and the 5 components of a cloud ELT stack. Which pattern would you choose for (a) masking bank PII before cloud storage and (b) e-commerce clickstream analytics in Snowflake?**

#### Answer

**Core Idea:** Production ETL separates extraction, staging, transformation, loading, audit metadata, and orchestration, whereas cloud ELT leans on automated sync tools plus in-warehouse SQL/dbt.

1. **Six Layers of a Production ETL Architecture:**
   1. **Extract Layer:** Pulls from RDBMS (JDBC), REST APIs, files, and Kafka streams.
   2. **Staging Layer:** Temporary landing zone (S3/GCS in Parquet/Avro/CSV) so failed transforms can retry without hitting source OLTP databases again.
   3. **Transformation Layer:** Cleans, casts, deduplicates, masks, joins, and runs DQ rules (PySpark, Beam, Great Expectations).
   4. **Load Layer:** Writes curated tables into DWs (Snowflake, BigQuery, Redshift) or Lakehouses (Delta, Iceberg).
   5. **Metadata, Audit, and Logging Layer:** Records row counts, lineage, and errors (Apache Atlas, Airflow logs).
   6. **Orchestration Layer:** Schedules and enforces task order (Airflow, Dagster, Prefect, Step Functions).

2. **Five Components of Cloud ELT:**
   - (1) Data Sources -> (2) Automated Sync (**Fivetran, Airbyte, NiFi**) -> (3) Cloud DW storing raw + curated (**Snowflake, BigQuery, Redshift**) -> (4) In-DW Transformations (**SQL, dbt**) -> (5) BI / ML Layer (**Looker, Power BI, Tableau**).

3. **Scenario Choices:**
   - **(a) Bank PII Before Cloud Storage -> Choose ETL:** Transform and mask/tokenize sensitive Aadhaar, PAN, and card numbers inside a secure Spark ETL step *before* loading data into the cloud warehouse.
   - **(b) E-Commerce Clickstream in Snowflake -> Choose ELT:** Load raw clickstream events quickly via Airbyte/Fivetran or external stages into Snowflake, then run **dbt** SQL models inside Snowflake's elastic MPP compute to test new funnel KPIs rapidly.

---

## Unit 5: Data Cleaning, Scalable Joins, Skew, and Data Quality (Week 9)

---

### Question 19 (Week 9 — Data Cleaning, Missing Values, and Outliers) [5 Marks]
**Why is explicit `StructType` schema preferred over `inferSchema`? List the 5 strategies for handling missing values and explain how IQR and Z-score handle outliers.**

#### Answer

**Core Idea:** Poor data quality costs organizations trillions (`~$3.1 trillion/year` in the US per IBM) and breaks downstream joins and models, so Silver cleaning enforces explicit schemas, imputes nulls carefully, and flags extreme outliers.

1. **Explicit `StructType` vs `inferSchema`:**
   - `inferSchema=True` forces Spark to scan files twice and guesses types badly (for instance, treating numeric strings `"1000" < "500"` incorrectly or breaking on mixed dates).
   - Defining an explicit `StructType` reads once, loads invalid values safely with `mode="PERMISSIVE"`, and casts columns explicitly (`decimal(18,2)` for money, `to_timestamp` for dates).
   - Remove retry duplicates using `df.dropDuplicates(["transaction_id"])`.

2. **Five Missing / Null Value Strategies:**
   1. **Drop records:** Use `.dropna(subset=["transaction_id", "account_id"])` only when key IDs are missing or affected rows are tiny.
   2. **Default substitution:** Fill categoricals cleanly with `.fillna({"merchant_category": "unknown", "channel": "unknown"})`.
   3. **Statistical imputation:** Replace missing numbers with mean, median, or mode.
   4. **Model-based imputation:** Predict missing values using ML (such as `KNNImputer`).
   5. **Domain-specific rules:** Impute missing `salary` using the department median (`F.percentile_approx("salary", 0.5).over(Window.partitionBy("dept"))`).

3. **Outlier Detection and Normalization:**
   - **Static Bounds:** Reject impossible values (such as `age < 0` or `age > 120`).
   - **IQR (Interquartile Range):** Filters values outside `[Q1 - 1.5*IQR, Q3 + 1.5*IQR]` to remove extreme spikes without distorting normal business totals.
   - **Z-Score Normalization:** Scales values by standard deviations from the mean `(x - mean) / std` to standardize features for ML and detect statistical anomalies.

---

### Question 20 (Week 9 — Partitioning and Skew Handling in Spark Joins) [6 Marks]
**Compare `repartition` and `coalesce` in Spark. Explain what causes Data Skew in joins and describe all four techniques used to fix it.**

#### Answer

**Core Idea:** `repartition` balances keys across partitions with a full shuffle before joins, `coalesce` shrinks file counts cheaply before writes, and salting or AQE rescues joins stalled by one hot key.

1. **`repartition` vs `coalesce`:**

| Method | Shuffle? | Can Increase or Decrease? | Partition Balance | Best Use Case |
|---|---|---|---|---|
| **`repartition(n, "key")`** | Full network shuffle | Both increase and decrease | Evenly balanced | Pre-partitioning large DataFrames on a join key before a big join |
| **`coalesce(n)`** | No full shuffle (merges adjacent partitions) | Decrease only | Can be uneven | Merging 500 small output files into 50 larger Parquet files before writing to S3 |

2. **Data Skew Problem:**
   - Happens when one key dominates the dataset (for example, `user_id = 9999`, `null`, `"unknown"`, or a celebrity ID accounts for **80% of rows**).
   - Every row with `9999` lands on **one single executor**, which runs slowly or hits Out-of-Memory (OOM) while all other executors sit idle waiting.

3. **Four Techniques to Fix Join Skew:**
   1. **Broadcast Join:** If the other table is small (under 10 MB default), wrap it in `broadcast(small_df)`. No shuffle occurs, so the skewed key never moves.
   2. **Salting (with Explode):** Add a random salt `0..9` (`F.floor(F.rand() * 10)`) to the hot key (`9999`) in the large table (splitting 1 hot partition into 10 balanced partitions). Replicate (`explode`) only the hot key `10x` in the dimension table with keys `0..9`, leave normal keys unsalted, and join on `(key, salt)`.
   3. **Spark 3.0 Skew Hint:** Add `df.hint("skew", "user_id")` so Spark splits oversized partitions automatically.
   4. **Adaptive Query Execution (AQE):** Enable `spark.sql.adaptive.enabled = true` (paired with tuning `spark.sql.shuffle.partitions`, default **200**) so Spark dynamically splits skewed shuffle partitions and switches join strategies at runtime.

---

### Question 21 (Week 9 — Data Quality Metrics, Quarantine, and DQ Frameworks) [5 Marks]
**Distinguish basic DQ checks from advanced DQ metrics. Explain how YAML-driven quarantine alerting works and compare Great Expectations, AWS Deequ, Soda Core, and dbt Tests.**

#### Answer

**Core Idea:** Automated DQ frameworks act as "unit tests for data", routing bad batches to quarantine and alerting teams before bad metrics reach dashboards.

1. **Basic vs Advanced DQ Checks:**
   - **Basic Checks:** Schema match, non-null mandatory IDs, uniqueness, numeric ranges (`amount > 0`), referential integrity.
   - **Advanced Checks:** Cross-column business rules (`end_time > start_time`), **Volume checks** (alert if daily orders drop by **90%**, from 1M to 10K), **Timeliness / SLA** (data must land before **8:00 AM**), **Value distribution shifts** (average transaction suddenly drops 90%), and statistical **anomaly detection**.

2. **YAML-Parameterized Rules and Quarantine Alerting:**
   - Store thresholds (`min_price: 0.0`, `allowed_currencies`, email regex) in external **YAML or JSON** config files so pipelines stay reusable without code edits.
   - Route failing records to a **Quarantine Zone** (never drop silently), log DQ pass %, and trigger Slack, PagerDuty, or CloudWatch alerts whenever the invalid rate breaches a threshold (such as **`> 1%`**).

3. **Data Quality Frameworks Comparison:**
   - **Great Expectations (GX):** Open-source Python framework expressing declarative rules ("expectations" like `expect_column_values_to_not_be_null` and `expect_column_values_to_be_between`). It builds HTML validation docs and plugs into Airflow.
   - **AWS Deequ / PyDeequ:** Open-source Spark library ("unit tests for data") built for fast profiling and constraint checks on large distributed datasets.
   - **Soda Core:** Open-source SQL/YAML data quality and observability checks inside pipelines.
   - **dbt Tests:** Built-in SQL assertions (`unique`, `not_null`, `accepted_values`, `relationships`) inside dbt ELT warehouses. *(Commercial enterprise platforms include **BigEye** and **Collibra**.)*

---

## Unit 6: Streaming, Orchestration, CI/CD, Governance, Security, and Observability (Weeks 10–13)

---

### Question 22 (Week 10 & 11 — Apache Kafka Architecture, Replication, and Delivery Guarantees) [6 Marks]
**Why does Kafka replace $N \times M$ point-to-point integrations? Explain Kafka Topics, Partitions, Replication (Leader/Follower/ISR), Consumer Groups, KRaft vs ZooKeeper, and the three delivery guarantees.**

#### Answer

**Core Idea:** Kafka acts as a central "hub-and-spoke" event log that decouples producers and consumers while scaling reads via partitions and protecting data via replica leaders.

1. **Hub-and-Spoke vs $N \times M$ Integration:** Connecting $N$ source apps directly to $M$ target databases creates $N \times M$ fragile point-to-point pipelines. Kafka serves as one central event backbone so every producer writes once and many consumers read independently.

2. **Core Kafka Mechanics:**
   - **Topic & Partitions:** A **Topic** (such as `orders`) splits into ordered, append-only **Partitions** ("highway lanes") where each message receives a sequential **Offset** (`0, 1, 2...`). Keyed messages (`key = order_id`) hash to the same partition to preserve order, while null keys distribute round-robin.
   - **Brokers, Replication & ISR:** Brokers are Kafka servers storing partitions. With Replication Factor `RF=3`, each partition has **1 Leader replica** (handles all reads and writes) and **2 Follower replicas** (**In-Sync Replicas / ISR**). If the Leader crashes, an ISR follower takes over.
   - **Consumer Groups & Rebalancing:** Consumers **pull** (poll) messages by offset. Inside one **Consumer Group**, Kafka assigns each partition to **at most one consumer** (for example, 6 partitions across 3 consumers = 2 partitions each). If one consumer dies, Kafka **rebalances** its partitions to survivors.
   - **ZooKeeper vs KRaft:** Older Kafka relied on **ZooKeeper** externally for cluster metadata and leader election. Modern Kafka uses **KRaft (Kafka Raft)** built directly into Kafka for simpler scaling (`kafka-storage.sh format` runs once at setup—never re-run on live prod clusters because it wipes metadata).

3. **Producer `acks` and Delivery Guarantees:**
   - **At-most-once (`acks=0`):** Producer does not wait for confirmation. Fastest option that never duplicates, but can lose data.
   - **At-least-once (`acks=1` or `acks=all` + retries):** Retries until acknowledged. Never loses data, but can create duplicates on retry.
   - **Exactly-once (`acks=all` + idempotent producer + transactions):** Guarantees no loss and no duplicates (essential for bank payments, whereas `acks=1` fits non-critical logs). Tuning `batch.size` and `linger.ms` trades minor latency for higher throughput.

---

### Question 23 (Week 10 & 11 — Spark DStreams vs Structured Streaming, Windows, and Joins) [5 Marks]
**List four limitations of legacy Spark Streaming (DStreams) and explain how Structured Streaming solves them using the Unbounded Table model, Output Modes, Triggers, and Windows.**

#### Answer

**Core Idea:** Structured Streaming replaces low-level RDD DStreams with Spark SQL DataFrames over an unbounded table, unifying batch and streaming with built-in watermarks and exactly-once checkpoints.

1. **Limitations of Legacy DStreams (RDD-based Micro-Batching):**
   - No schema or Spark SQL Catalyst optimization (harder joins and serialization).
   - Micro-batch only (cannot achieve sub-second continuous latency).
   - Complex receiver management needing Write-Ahead Logs (WAL) to avoid data loss.
   - Hard to guarantee end-to-end **exactly-once** delivery and prone to growing backlogs if batch processing time exceeds the batch interval.

2. **How Structured Streaming Solves Them:**
   - **Unbounded Table Model:** Treats incoming Kafka events as new rows appended to an endlessly growing SQL table, letting you run the exact same DataFrame/SQL code on batch or stream data.
   - **Three Output Modes:**
     - `append`: Writes only new rows added since the last trigger (default for file/Kafka sinks).
     - `complete`: Rewrites the entire updated aggregation table every trigger (`groupBy().count()`).
     - `update`: Writes only rows whose aggregate changed since the last trigger (ideal with `max_by` latest state).
   - **Three Triggers:** `processingTime="10 seconds"` (micro-batch), `once=True` / `availableNow` (runs once like batch and stops), `continuous="1 second"` (sub-second low latency).
   - **Three Window Types:** **Tumbling** (fixed non-overlapping, such as 5-minute blocks), **Sliding** (overlapping windows moving by a step), **Session** (dynamic windows grouped by activity gaps).
   - **Stream Joins & Checkpointing:** Stream-to-static joins enrich events without watermarks, whereas stream-to-stream joins require `withWatermark` to bound state. Setting `checkpointLocation` stores Kafka offsets and state for **exactly-once** recovery.

---

### Question 24 (Week 11 — Fill-in-the-Blank Code: Kafka + Structured Streaming Operational Analytics) [10 Marks]
*Matches Prof. Praveen's 10-mark fill-in-the-blank exam format using the FoodX live streaming lab (`week-11/labs.md`).*

**Complete the five missing blanks (`[A]` through `[E]`) in the PySpark Structured Streaming script below:**

```python
from pyspark.sql.functions import col, from_json, to_timestamp, struct, max_by

orders_stream = (
    spark.readStream.format("[A]")
    .option("kafka.bootstrap.servers", "localhost:9092")
    .option("subscribe", "food_delivery_events")
    .option("startingOffsets", "latest")
    .load()
    .select(from_json(col("value").cast("string"), event_schema).alias("event"))
    .select("event.*")
    .withColumn("event_time", to_timestamp("event_time"))
)

# Allow up to 2 hours for late events and remove duplicate event_id records
dedup_stream = (
    orders_stream
    .[B]("event_time", "2 hours")
    .[C](["event_id", "event_time"])
)

# Keep only the latest status per order_id
latest_order_status = (
    dedup_stream.groupBy("order_id")
    .agg([D](struct("event_time", "event_type", "order_amount"), col("event_time")).alias("latest"))
    .select("order_id", col("latest.event_type").alias("current_status"))
)

query = (
    latest_order_status.writeStream
    .format("console")
    .outputMode("update")
    .option("[E]", "/home/cloud/foodx_order_status_checkpoint")
    .start()
)
```

#### Answer

**Core Idea:** Structured Streaming reads Kafka binary values, parses JSON, bounds late/duplicate state with watermarks, picks the latest record per key with `max_by`, and saves offsets in a checkpoint.

| Blank | Correct Code | Why It Belongs There |
|---|---|---|
| **`[A]`** | `kafka` | Connects Spark Structured Streaming to the Kafka source (`spark-sql-kafka-0-10`). |
| **`[B]`** | `withWatermark` | Sets a 2-hour late-data watermark on `event_time` so Spark drops overly old state safely. |
| **`[C]`** | `dropDuplicates` | Deduplicates repeated `event_id` messages within the 2-hour watermark window. |
| **`[D]`** | `max_by` | Selects the struct values belonging to the row with the maximum `event_time` per `order_id`. |
| **`[E]`** | `checkpointLocation` | Saves committed Kafka offsets and state store snapshots for fault-tolerant exactly-once restarts. |

---

### Question 25 (Week 11 & 12 — Apache Airflow Architecture, Operators, Sensors, and Advanced DAGs) [6 Marks]
**Why does Apache Airflow replace `crontab`? Trace Airflow's internal component flow and explain Operators, Sensors (`poke` vs `reschedule`), Executors, XComs, and four advanced DAG features.**

#### Answer

**Core Idea:** Airflow replaces brittle `crontab` scripts with Python DAGs tracked in a Metadata DB, giving retries, dependency graphs, parallel executors, and full UI observability.

1. **Why Airflow Over `crontab`:** `crontab` has no dependency awareness (`t1 >> t2`), no central Web UI, no built-in retries or SLAs, and breaks down when scaling from 5 to 500 pipelines.

2. **Airflow Internal Component Flow (`Week 12 Live Architecture`):**
   - **DAG File Processor:** Scans `$AIRFLOW_HOME/dags/` periodically, parses Python DAG files, and updates the **Metadata DB**.
   - **Scheduler & Executor:** The Scheduler checks triggers/cron schedules (`minute hour day month weekday`) and queues runnable tasks. The **Executor** assigns Task Instances (`SequentialExecutor` for single-thread test, `LocalExecutor` for single-host parallel, `CeleryExecutor` or `KubernetesExecutor` for distributed prod).
   - **Worker & API Server / Web UI:** **Workers** run the tasks and report status back through the **API Server** to the Metadata DB, powering the Web UI (`Clear`, `Trigger`, `Pause`, logs, task states like `success`, `running`, `queued`, `deferred`, `up_for_retry`, `upstream_failed`, `skipped`).

3. **Building Blocks & Advanced Features:**
   - **Operators & Hooks:** `BashOperator` (shell / `spark-submit`), `PythonOperator`, `SQLOperator`, `SparkSubmitOperator`, and `EmailOperator` do task work. They use **Hooks** (`PostgresHook`, `S3Hook`) and encrypted **Admin Connections / Variables** (never hardcode passwords).
   - **Sensors (`poke` vs `reschedule` / `deferrable`):** Wait for files or upstream DAGs (`FileSensor`, `S3KeySensor`, `ExternalTaskSensor`). `poke` holds a worker slot while polling, while `reschedule` / `deferrable` frees the worker slot between checks (`deferred`).
   - **XComs:** Passes **small metadata** (such as a filename or row count) between tasks via `xcom_push`/`xcom_pull`. Never pass large DataFrames through XComs.
   - **Four Advanced Features:** (1) `BranchPythonOperator` (chooses `full_load` vs `incremental_load` at runtime), (2) `TaskGroup` (visual UI grouping), (3) **Dynamic Task Mapping** (Airflow 2.3+ creates parallel tasks at runtime from dynamic file lists), (4) **Pools, Retries, SLAs & Trigger Rules** (`pools` cap concurrent API calls, and rules like `all_success`, `one_success`, or `none_failed` control downstream flow).

---

### Question 26 (Week 12 — Data Analysis, Git/GitHub, and CI/CD for Data Pipelines) [6 Marks]
**Briefly distinguish the four types of data analysis. Then explain how Git/GitHub, the 6 CI/CD pipeline stages, and GitHub Actions vs Jenkins make data pipeline deployments reliable.**

#### Answer

**Core Idea:** CI/CD brings software discipline to data engineering—testing code (`pytest`) and data quality (`Great Expectations`) automatically on every Pull Request before deploying Airflow or Spark artifacts.

1. **Four Types of Data Analysis (and Pandas EDA):**
   - **Descriptive** (what happened), **Diagnostic** (why it happened), **Predictive** (what will happen, such as forecasting stock demand), and **Prescriptive** (what action to take).
   - Practical Pandas EDA checks `shape`, `info()`, `describe()`, removes duplicates (`drop_duplicates`), fixes types (`pd.to_numeric`), imputes nulls (`fillna`, `KNNImputer`), and bounds outliers with 25th/75th quantiles.

2. **Git and GitHub Workflow:**
   - **Git** is a distributed VCS where every engineer holds full local history. **GitHub** (or GitLab/Bitbucket) hosts remotes, **Pull Requests (PRs)**, and code reviews.
   - **Safe Flow:** Clone repo -> create feature branch (never push straight to `main`) -> commit -> push -> open PR -> peer review + automated CI checks -> merge -> tag release (for fast rollback via `git checkout <tag>`).

3. **CI vs Continuous Delivery vs Continuous Deployment & 6 Stages:**
   - **CI (Continuous Integration):** Automatically builds and tests every commit.
   - **Continuous Delivery vs Deployment:** *Delivery* requires manual approval before production release (preferred in data pipelines to prevent data corruption, often using feature flags), whereas *Deployment* pushes automatically.
   - **6 Pipeline Stages:** (1) **Source** (Git commit) -> (2) **Build** (install `requirements.txt`, build Docker image tagged with commit SHA) -> (3) **Test** (linting `flake8`, secret scans, unit tests `pytest`) -> (4) **Validate** (schema & data rules via **Great Expectations / Deequ / SodaSQL**) -> (5) **Deploy** (Kubernetes / Airflow DAGs) -> (6) **Monitor** (continuous observation and rollback if metrics drop).

4. **GitHub Actions vs Jenkins:**
   - **GitHub Actions:** Cloud YAML workflows (`.github/workflows/ci.yml`), zero server maintenance, event-driven (`push`, `pull_request`), great for GitHub-hosted teams.
   - **Jenkins:** Self-hosted server using Groovy `Jenkinsfile` pipelines and **1,800+ plugins**. It needs higher maintenance, and works best for complex hybrid or on-premises enterprise infrastructure.

---

### Question 27 (Week 13 — Data Governance, Metadata, Lineage, Quality Dimensions, and Compliance) [6 Marks]
**Explain the three pillars of Data Governance, the six Data Quality dimensions, and how data pipelines comply with GDPR, CCPA/CPRA, and HIPAA.**

#### Answer

**Core Idea:** Production readiness requires governance (who owns and traces data), measurable quality across six dimensions, and built-in compliance workflows for deletion, consent, and auditability.

1. **Three Pillars of Data Governance:**
   - **Ownership:** Assigns clear data owners who approve access and maintain definitions.
   - **Metadata (3 Types):** **Technical** (table/column names and types), **Business** (semantic KPI definitions, such as net revenue vs gross bookings), and **Operational** (job runtimes, row counts, error logs).
   - **Data Lineage:** End-to-end provenance (`Kafka -> Spark ETL -> S3 -> dbt -> Snowflake -> Power BI`) tracked via **Apache Atlas**, **DataHub**, or **OpenLineage**. Enables fast root-cause debugging, PII discovery, and change impact analysis.

2. **Six Data Quality Dimensions:**
   - **Accuracy** (reflects reality with no negative age), **Completeness** (no missing required keys), **Consistency** (standard units across systems), **Validity** (matches schema/regex), **Uniqueness** (no duplicate `transaction_id`), and **Timeliness** (arrives within SLA, such as `< 5s` streaming).

3. **Regulatory Compliance in Data Pipelines:**
   - **GDPR (EU — fines up to 4% of global revenue):** Enforces **Data Minimization**, consent tracking, cross-border transfer controls, and **Right to be Forgotten** (pipelines must purge user records across Kafka/S3, Delta/Iceberg tables + vacuum storage, BI caches, and retrain ML models).
   - **CCPA / CPRA (California):** Enforces *"Do Not Sell My Data"* by filtering opted-out consent flags before sharing data with third parties.
   - **HIPAA (US 1996 Healthcare):** Protects **PHI** for **Covered Entities** (hospitals, insurers) and **Business Associates** (third-party administrators). Requires dropping unneeded identifiers (`patient_ssn`), masking, and complete access **audit trails** (`user_id`, timestamp, table, purpose).

---

### Question 28 (Week 13 — End-to-End Pipeline Security, Data Protection, and Access Control) [6 Marks]
**Classify sensitive data types and contrast Masking, Anonymization, Tokenization, Hashing, and Encryption. Explain how Least Privilege (IAM, RBAC, ABAC) and Secrets Management protect all layers of a pipeline.**

#### Answer

**Core Idea:** *"Masking is not encryption, and encryption does not automatically make data anonymous"* — secure pipelines layer classification, protection, strict access models, and vault-based secrets from ingestion to BI.

1. **Sensitive Data Classification (Tag Early at Ingestion):**
   - **PII:** Name, email, phone, address, SSN, **Aadhaar, PAN**.
   - **PHI:** Diagnoses, prescriptions, lab reports.
   - **Financial:** Credit card numbers, bank accounts, transaction history.

2. **Five Data Protection Techniques:**
   - **Masking:** Replaces characters for restricted views or non-prod testing (`arun@example.com -> ar***@example.com`). Reversible only if original remains elsewhere, and *not encryption*.
   - **Anonymization:** Permanently breaks links to individuals (drop IDs, keep aggregates). Removing names alone fails if indirect fields allow re-identification.
   - **Tokenization:** Replaces sensitive values (card numbers) with random tokens (`TOK_ABC123`) mapped inside a secure **token vault**.
   - **Cryptographic Hashing:** One-way irreversible digest (for example, **SHA-256** on Aadhaar numbers) allowing joins without storing raw values.
   - **Encryption:** Scrambles data **at rest** (S3 SSE, KMS Customer-Managed Keys, HDFS/Snowflake) and **in transit** (Kafka **TLS 1.3 mTLS**, JDBC SSL, HTTPS). Authorized keys still decrypt it, so encryption alone does not anonymize data.

3. **Access Control (IAM, RBAC, ABAC) and Secrets Management:**
   - **Authentication vs Authorization & Least Privilege:** Confirm *who you are*, allow only *what your job needs* (Data Engineers maintain pipelines without raw PII, while Analysts read Gold masked/aggregated views), and review access regularly.
   - **Models:** **IAM** (cloud service roles), **RBAC** (role permissions), **ABAC** (attribute rules such as `region == EU AND purpose == analytics`), and **Fine-Grained Access** (row/column masking).
   - **Secrets Management:** Never commit passwords or API keys to code or Git. Fetch credentials dynamically from **HashiCorp Vault**, **AWS Secrets Manager** (auto-rotation), **Kubernetes Secrets**, or Airflow Connections.

4. **End-to-End Layer Protection:** Encrypt and validate schemas at **Ingestion** -> encrypt at rest and tag PII/PHI in **Storage** -> drop unneeded fields and log audits during **Transformation** -> enforce RBAC, masking, and tokenization at **Consumption**.

---

### Question 29 (Week 13 — Monitoring, Observability, Metrics, and Root Cause Analysis) [6 Marks]
**Contrast Monitoring and Observability (Logs, Metrics, Traces). Define SLA, SLO, and SLI, explain the three data-level failure modes, and trace the 5-step RCA workflow using a real-world FinTech incident.**

#### Answer

**Core Idea:** Monitoring tells you *that* a pipeline broke via threshold alerts, while Observability explains *why* it broke by combining structured logs, metrics, traces, and lineage.

1. **Monitoring vs Observability:**
   - **Monitoring ("Are things working?"):** Watches known thresholds (CPU, job success/fail, latency, throughput, error rate) using **Prometheus** metrics and **Grafana** dashboards, alerting via **PagerDuty** or Slack (tuned to avoid **alert fatigue** on single transient retries).
   - **Observability ("Why is it broken?"):** Diagnoses unknown failures across **Three Pillars**: (1) **Logs** (structured JSON with `job_id`, `dataset`, `partition`, `timestamp` in **ELK / CloudWatch**), (2) **Metrics** (rates, volumes, durations), and (3) **Traces** (end-to-end request/task flow) combined with **OpenLineage** and **Great Expectations**.

2. **Key Reliability Definitions:**
   - **Latency & Throughput:** Time per record/job (5s vs 3s target) and volume per second (50,000 msgs/s normal vs 2,000 drop).
   - **Error Rate:** Share of failed or rejected rows (for example, `1,500` rejected out of `100,000` = `1.5%`).
   - **SLA / SLO / SLI:** **SLA** = formal promise (`data ready by 7:00 AM`). **SLO** = internal reliability target (`99% of runs ready by 7:00 AM`). **SLI** = actual observed score (`97%` achieved).

3. **Three Data-Level Failure Modes & 5-Step RCA:**
   - **Failure Modes:** (1) **Schema Drift** (upstream adds or drops columns, such as a new `payment_method`), (2) **Volume Anomalies** (daily rows plunge from 10M to 10K), (3) **Value Constraints** (null spikes, duplicates, `age < 0`).
   - **5-Step RCA (Root Cause Analysis):** `1. Check Alerts -> 2. Inspect Structured Logs -> 3. Trace Data Lineage -> 4. Check Schema/DQ Rules -> 5. Check Infrastructure`.
   - **FinTech Masking Incident Walkthrough:** Target masking compliance is **100%**. A partner silently adds `customer_dob` (**Schema Drift**). Because it is untagged, Spark skips masking and compliance drops to **98%** within 10 minutes. Monitoring fires a PagerDuty alert -> engineer inspects logs and **DataHub** lineage -> tags `customer_dob` as High PII -> updates masking rules and reprocesses the batch before dashboards expose raw PII.
