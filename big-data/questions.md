# Big Data Platforms and Analytics (MDS DF409): Structured Questions

The most important questions from Weeks 1 to 13, in teaching order. Each question joins related concepts into one idea, and the answers follow the lesson videos and the live classes. Use Practice Mode to hide the answers and test yourself.

## Unit 1: Scaling, Distributed Systems, and MapReduce (Weeks 1–3)

### Question 1 (Week 1 — The Three Vs and Schema-on-Read) [6 Marks]

**Define the three Vs and the architectural shift that each one forces. Then compare schema-on-write with schema-on-read, and choose one for an e-commerce click stream whose records grow from 5 fields to 50.**

#### Answer

**Core Idea:** Each V breaks a different part of the single-machine design, and variety breaks the habit of fixing the schema before the data arrives.

1. **The three Vs and their impact:**

| V | What breaks | Architectural shift | Example |
|---|---|---|---|
| **Volume** (amount of data) | One disk is too small | Centralised → **distributed storage** (HDFS) | Walmart stores every click and purchase |
| **Velocity** (speed of arrival) | One processor is too slow | Sequential → **parallel processing** (MapReduce, Spark) | A bank has about 20 ms to judge a card swipe |
| **Variety** (mix of types) | One fixed table does not fit | Fixed schema → **flexible models** (NoSQL, schema-on-read) | A hospital mixes bills, X-rays, and notes |

2. **Variety has three levels:** **structured** (relational rows), **semi-structured** (JSON, XML, logs), and **unstructured** (text, images, video). More than 80% of corporate data is in the last two groups.

3. **When is the schema applied?**

| Factor | Schema-on-write (relational database) | Schema-on-read (data lake) |
|---|---|---|
| **Process** | Parse, validate, then store | Store raw bytes in HDFS or S3. Spark or Hive applies a schema at query time |
| **Ingestion** | Slower: validation is a gate | **Faster:** no gate |
| **Query speed** | **Faster:** data is already organised | Slower: parses on every query |
| **New fields** | Rejects the record until the table changes | Accepts any format |
| **Data quality** | Bad data is stopped early | Bad data must be cleaned later |

4. **Choice for the click stream: schema-on-read.**
   - The growth from 5 to 50 fields is **schema drift**. Schema-on-write would reject these records and stop ingestion.
   - A data lake keeps every record, so the pipeline continues to run.
   - The price is slower queries and later cleanup. Stable data, such as financial transactions, still suits schema-on-write.

---

### Question 2 (Week 1 — Hardware Walls and Scaling Strategy) [8 Marks]

**Explain why one powerful server cannot handle big data, and compare vertical with horizontal scaling. Then find the time to scan 10 TB at 100 MB/s on 1 drive and on 100 parallel drives (1 TB = 1,000,000 MB).**

#### Answer

**Core Idea:** The disk usually limits big data work, so we read from many disks in parallel and pay with network traffic.

1. **The walls of one machine:**
   - **CPU wall:** heat stopped the rise of clock speeds around 2005.
   - **RAM wall:** price rises exponentially with size, and the path to the CPU is narrow.
   - **I/O (storage) wall:** the CPU works in nanoseconds, but a hard disk answers in milliseconds. The CPU sits idle and waits.

2. **Scan time for 10 TB = 10,000,000 MB:**
   - **1 drive:** 10,000,000 ÷ 100 = 100,000 s = **about 27.8 hours**
   - **100 drives:** 10,000,000 ÷ (100 × 100) = 1,000 s = **about 16.7 minutes**

3. **Two ways to scale:**

| Feature | Vertical (scale-up) | Horizontal (scale-out) |
|---|---|---|
| **Method** | Bigger machine | More commodity machines |
| **Cost curve** | **Exponential:** 4x the power of a $5,000 server costs $150,000 | **Linear:** 4 × $5,000 = $20,000 |
| **Limit** | Motherboard slots run out | Almost none; elastic |
| **Failure** | Single point of failure | Other nodes take over |
| **Software** | No code change | Distributed code; harder to manage |
| **Choose for** | Legacy code, small data, short deadline | Petabytes, fast growth, 99.99% availability |

   A global bank that needs 99.99% availability scales **out**. A lab with a one-time 512 GB job due tomorrow scales **up**, because rewriting the code would take months.

4. **The network tax:** scale-out replaces a fast internal bus with a slow network.
   - Filtering bad records is cheap, because each node checks its own data.
   - Revenue by city is costly, because records of one city must meet on one node. This movement is a **shuffle**.
   - To reduce it, move code to the data (**data locality**) and send subtotals only (**local aggregation**).

**Exam Watch-Out:** Vertical cost is exponential and horizontal cost is linear. The live class once says the opposite.

---

### Question 3 (Weeks 1–2 — Design for Failure, Fallacies, and Split Brain) [7 Marks]

**Explain how a cluster of ordinary servers stays reliable when nodes fail. State the eight fallacies of distributed computing. Show how a majority quorum protects a 5-node banking cluster that splits into groups of 3 and 2.**

#### Answer

**Core Idea:** Failure is normal in a cluster, so software must recover from dead nodes and must never trust the network between them.

1. **Design for failure:**
   - **Commodity hardware** means standard, off-the-shelf servers, not low-quality ones. They give good performance per dollar and are quick to replace.
   - The **master** schedules tasks and tracks where data is. **Workers** store data and run tasks.
   - Each block has about **3 copies** on different nodes. If a worker fails, the master runs its task on a node with another copy.
   - Three copies cost 3 × $1,000 on a cluster, but 3 × $1,000,000 on supercomputers. The price is 3 TB of disk for 1 TB of data.

2. **The eight fallacies** are false assumptions about the network:

| Group | False assumption | Reality |
|---|---|---|
| **Performance** | Reliable; zero latency; infinite bandwidth; zero transport cost | Packets drop, distance takes time, and transfers clog links and cost money |
| **Environment** | Secure; fixed topology; one administrator; homogeneous | Attacks occur, routes change, and many teams run many kinds of machines |

   Architects therefore set timeouts, limit retries, and move little data.

3. **Split brain:** the first fallacy can corrupt data.
   - A link breaks, and each group assumes that the other one died.
   - The isolated group elects a second leader. Both leaders accept writes to the same account, and the copies diverge.

4. **Quorum** allows only a strict majority to act: `quorum = floor(N / 2) + 1`
   - For N = 5: floor(5 / 2) + 1 = **3 votes**.
   - The group of 3 continues. The group of 2 refuses writes.
   - A 4-node cluster also needs 3 votes, so a 2–2 split stops both sides. A **witness node** adds a deciding vote. **STONITH** powers off the suspected false leader.

---

### Question 4 (Week 2 — CAP, PACELC, and Choosing CP or AP) [7 Marks]

**Explain the CAP theorem and why a distributed system cannot guarantee all three properties. Extend it with PACELC, then choose CP or AP for a bank ATM, a like counter, a video call, and Amazon on Black Friday.**

#### Answer

**Core Idea:** When the network splits, a node must refuse to answer or risk an old answer, and the business decides which hurts less.

1. **The three guarantees:**
   - **Consistency (C):** every read returns the latest write, or an error.
   - **Availability (A):** every request gets a non-error answer, which may be old.
   - **Partition tolerance (P):** the system still operates when messages between nodes are lost or delayed.

2. **Why all three are impossible:** Nodes A and B lose contact, and A accepts a write. A client then reads from B, which has two options:
   - Refuse or wait: correct but not available (**CP**).
   - Return its old local value: available but not consistent (**AP**).

   Networks do fail, so P is a requirement. The real choice is C or A.

3. **PACELC** adds the normal case: if **P**artition, choose **A** or **C**; **E**lse, choose **L**atency or **C**onsistency. Replicas need time to agree, even on a healthy network.
   - **PA/EL:** available and fast, such as social feeds.
   - **PC/EC:** always consistent but slower, such as financial databases.

4. **Choices during a partition:**

| Scenario | Choice | Reason |
|---|---|---|
| **ATM** | **CP** | Two ATMs could each pay out the same 1,000. A bank prefers offline to wrong. |
| **Like counter** | **AP** | 950 instead of 1,000 likes harms nobody. |
| **Video call** | **AP** | A few lost words are better than a frozen call. |
| **Black Friday** | **AP** | Few items oversell. If two sides each sell the last 5 units, 5 orders are refunded. A closed store loses far more. |

   Inventory can also be **CP** when stock must be exact, such as seat bookings. State the business goal before you choose.

**Exam Watch-Out:** "Pick 2 of 3" is only a shortcut. The choice between C and A applies **during a partition**. CA is possible only in a system that is not distributed.

---

### Question 5 (Week 2 — ACID, BASE, and Tunable Consistency) [8 Marks]

**Compare ACID with BASE, using a ride-booking app. Explain how replicas resolve conflicting writes. Use R + W > N to decide whether (W=3, R=3), (W=4, R=2), and (W=3, R=2) give up-to-date reads on 5 nodes.**

#### Answer

**Core Idea:** Consistency is a dial, not a switch: stronger settings need more coordination, and weaker settings need a plan for conflicts.

1. **ACID vs BASE:**

| | ACID | BASE |
|---|---|---|
| **Meaning** | **Atomicity** (all or nothing), **Consistency** (rules hold), **Isolation** (no interference), **Durability** (survives a crash) | **Basically Available**, **Soft state** (copies change in the background), **Eventual consistency** (copies finally agree) |
| **Cost** | Locks and coordination limit scale-out | The application must handle stale data |
| **Ride app** | **Charge the rider** once, fully or not at all | **Match drivers**: a location a few seconds old is fine |

2. **Between the extremes:** strong → **bounded staleness** (at most, say, 5 seconds old) → **session** (you see your own changes at once) → eventual.

3. **Conflict resolution** is needed when several nodes accept writes:
   - **Last Write Wins** keeps the latest timestamp. It is simple, but **clock skew** can discard the newer write.
   - **Vector clocks** keep one counter per node. [2,3] follows [2,1], so it replaces it. [2,1] and [1,3] are **concurrent**, so the system flags a conflict.
   - **Semantic resolution** gives all versions to the application, which merges them by business rules.

4. **Quorum tuning:** a write waits for W replies, and a read asks R nodes. If `R + W > N`, the two sets overlap, so a read reaches at least one node with the latest write.

| N | W | R | R + W | Result |
|---|---|---|---|---|
| 5 | 3 | 3 | 6 | Up to date, balanced |
| 5 | 4 | 2 | 6 | Up to date, fast reads |
| 5 | 3 | 2 | 5 | **Stale reads possible** |

   W=4, R=2 suits a read-heavy catalogue. If 2 nodes fail, reads continue but writes stop, because only 3 nodes remain.

**Exam Watch-Out:** The rule is strictly greater than. Also, C in ACID means database rules, but C in CAP means the latest write.

---

### Question 6 (Week 3 — MapReduce Data Flow) [8 Marks]

**A company must count the visits to each URL in 10 TB of web logs stored in HDFS. Trace the data through each stage of a MapReduce job, calculate the number of map tasks for 128 MB splits, and identify the bottleneck. Then compare MapReduce with a traditional relational database (RDBMS).**

#### Answer

**Core Idea:** Map works on local pieces in parallel, shuffle brings equal keys together, and reduce turns each group into one answer.

```mermaid
flowchart LR
  A["Input splits"] --> B["Map: (URL, 1)"]
  B --> C["Combine locally"]
  C --> D["Partition by hash"]
  D --> E["Shuffle and sort"]
  E --> F["Reduce: sum"]
```

1. **The developer writes only two functions.** The framework splits the input, schedules tasks, moves data, and re-runs failures.
   - `map(key, value) -> list(key', value')`
   - `reduce(key', list(value')) -> list(value'')`

2. **Stage by stage:**

| Stage | What happens | Data for one URL |
|---|---|---|
| **Split** | HDFS data is cut into 128 MB pieces, with one map task each | Raw log lines |
| **Map** | Runs where the split is stored (**data locality**) and extracts the URL | `(index, 1) (index, 1)` |
| **Combine** | Optional mini-reducer that adds counts on the mapper node | `(index, 2)` |
| **Partition** | `hash(key) % reducers` picks the reducer, so equal keys always meet | Goes to reducer 1 |
| **Shuffle and sort** | Pairs cross the network, then each reducer sorts and groups them by key | `index -> [2, 1, 2]` |
| **Reduce** | Adds the list and writes the total to HDFS | `(index, 5)` |

3. **Number of map tasks:**
   - 10 TB = 10 × 1,024 × 1,024 = 10,485,760 MB
   - 10,485,760 ÷ 128 = **81,920 map tasks**

4. **Why map scales but shuffle does not:**
   - Mappers never talk to each other. If data and nodes both double, map time stays about the same.
   - In the **shuffle**, thousands of mappers send data to many reducers at once. This stage pays the **network tax** and is usually the bottleneck.
   - Tuning therefore means sending less data: filter early in map, and use a combiner.

5. **RDBMS vs MapReduce:**

| Feature | Traditional RDBMS | MapReduce |
|---|---|---|
| **Data size** | Gigabytes | Petabytes |
| **Hardware** | High-end server, scale-up | Commodity servers, scale-out |
| **Processing** | Serial or multi-threaded | Massively parallel |
| **Failure** | Rollback or manual recovery | Automatic re-execution of tasks |

**Exam Watch-Out:** Sorting happens after partitioning, not when the input is split. HDFS splits a file by size, not by meaning.

---

### Question 7 (Week 3 — Fill in the Blanks: MapReduce and Top-K) [10 Marks]

**(a) Fill in blanks `[A]` to `[E]`. (b) Count the records shuffled without and with the combiner for the splits below, and explain why a combiner must not average. (c) Explain why the top 10 URLs need a second job.**

```python
from collections import defaultdict

def mapper(split):
    pairs = []
    for line in split:         # "10.0.0.1 09:00 GET index"
        url = line.split()[3]
        pairs.append(([A]))
    return pairs

def combiner(pairs):
    local = defaultdict(int)
    for url, count in pairs:
        local[url] += [B]
    return list(local.items())

def shuffle(outputs, R):
    reducers = [defaultdict(list) for _ in range(R)]
    for output in outputs:
        for url, count in output:
            target = [C]
            reducers[target][url].append(count)
    return reducers

def reducer(url, counts):
    return url, [D]

def topk_mapper(totals, k):    # Job 2: one call per Job 1 file
    best = sorted(totals, key=lambda t: t[1], reverse=True)[:k]
    return [([E], record) for record in best]
```

- Split 0: index, home, index, about
- Split 1: home, index, products, home
- Split 2: index, home, index, products

#### Answer

**Core Idea:** Each step makes the data smaller before it crosses the network: the combiner shrinks counts, and the Top-K mapper shrinks whole files.

**(a) Blanks**

| Blank | Code | Reason |
|---|---|---|
| **[A]** | `url, 1` | One visit for this key |
| **[B]** | `count` | Adds local counts, including pairs already combined |
| **[C]** | `hash(url) % R` | Equal keys reach the same reducer |
| **[D]** | `sum(counts)` | Folds the list into one total |
| **[E]** | `"all"` | One constant key sends every record to one reducer |

**(b) Effect of the combiner**

- Each split has one repeated URL, so it sends 3 records instead of 4. The total falls from **12 to 9**, a saving of 3 ÷ 12 = **25%**.
- The results do not change: index 5, home 4, products 2, about 1.
- A combiner is safe only if the operation is **commutative and associative**, such as sum, maximum, or minimum.
- **Average fails:** mapper 1 has 10, 20, 30 (average 20), and mapper 2 has 100. The average of averages is 60, but the true average is 160 ÷ 4 = **40**.

**(c) Why Top-K needs a second job**

- With 50 reducers, Job 1 writes 50 files. No reducer sees all totals, so no global ranking exists.
- In Job 2, each mapper keeps the local top 10 of one file. One reducer sorts 50 × 10 = **500 records** and keeps 10.
- This is correct because each URL has its full total in only one file.
- A **driver script** starts Job 2 after Job 1 succeeds. The cost is extra disk I/O, because data between jobs goes through HDFS.

---

### Question 8 (Week 3 — Skew, Stragglers, Failure, and the Move to Spark) [8 Marks]

**Job 1 counts HTTP codes, and 99% of its records are `200 OK`. Job 2 has 1,000 mappers: 999 finish in 2 minutes, but one with a failing disk needs 20. Diagnose and fix each job. Then explain how MapReduce survives a node failure, and why its method led to Spark.**

#### Answer

**Core Idea:** A job is only as fast as its slowest task, and MapReduce buys its safety with slow disk writes.

1. **Same symptom, different causes:**

| | Job 1: data skew | Job 2: straggler |
|---|---|---|
| **Cause** | **Data:** the hash partitioner sends every `200` record to one reducer | **Hardware:** one node is alive but slow |
| **Effect** | One reducer works for hours while the others are idle | 999 mappers each wait 18 minutes = 17,982 node-minutes, or **about 300 node-hours** |
| **Fix** | **Salting** or a **custom partitioner** | **Speculative execution** |

2. **How the fixes work:**
   - **Salting** adds a random suffix (`200_0` to `200_4`), so the hash spreads the key over several reducers. A final step adds the partial totals.
   - A **custom partitioner** uses business rules, such as a split of the huge `.com` domain over several reducers.
   - **Speculative execution** starts a copy of the slow task on a healthy node. The first copy to finish wins, and the other is killed.
   - **Its cost:** copies use CPU and RAM that other jobs need. It makes Job 1 worse: the copy gets the same huge load and adds network congestion.

3. **Recovery from a dead node:**
   - The worker's **heartbeats** stop, so the master gives its tasks to healthy nodes. HDFS has other input copies.
   - Only the lost tasks run again. Results stay correct because map and reduce are **deterministic**: the same input gives the same output.
   - Stage outputs are on disk, so a failure at stage 55 restarts from the output of stage 54.

4. **Why Spark followed:** these disk writes are also the weakness.
   - With 3 copies, 1 TB of intermediate data becomes 3 TB of writes (the **3x write penalty**). Every stage waits for disk.
   - **Spark** keeps intermediate data in memory where possible, so multi-stage jobs run faster, but RAM costs more.
   - MapReduce still suits huge, static batch jobs with no time pressure.

**Exam Watch-Out:** The 3x write penalty is the course model. Real Hadoop keeps map output on the mapper's local disk without replication, and only final output goes to HDFS.

---

## Unit 2: Hadoop to Spark, RDDs, and the Execution Model (Weeks 4–6)

### Question 9 (Week 4 — HDFS Blocks, Replication, and MapReduce Data Flow) [7 Marks]

**A client writes a 1 GB file to HDFS with 128 MB blocks and the default replication factor. Calculate the blocks, block copies, and disk space, and trace how one block is written safely. Then explain where a MapReduce job on this file reads its input and stores its output.**

#### Answer

**Core Idea:** HDFS (Hadoop Distributed File System) cuts files into large replicated blocks, so nodes work in parallel and code runs where the data is.

1. **Block Calculation:**
   - Blocks = 1,024 MB / 128 MB = **8 blocks**.
   - Copies = 8 x 3 = **24 block copies**. Disk space = 1 GB x 3 = **3 GB**.
   - **Why large blocks:** Disk time becomes about 99% streaming and 1% seeking, which suits batch reads.
   - **Rack awareness:** Copy 1 is on the local node. Copies 2 and 3 are on two nodes of a different rack. The file survives the loss of a disk, a node, or a whole rack.

2. **Write Pipeline:**
   - The client asks the **NameNode**, which checks permissions and returns a list of three DataNodes. The NameNode holds metadata only and never touches file data.
   - The client streams 64 KB packets to DataNode 1, which forwards them to DataNode 2, then DataNode 3. The client sends each packet only once, so its network does not choke.
   - Acknowledgements return along the same chain (3 to 2 to 1 to client).
   - If a DataNode crashes, the pipeline skips it and continues. The NameNode later re-creates the missing copy.

3. **MapReduce on HDFS:** Hadoop follows **data locality**: it sends small code to the node that holds the block, instead of moving large data.

| Phase | Reads from | Writes to | Why |
|---|---|---|---|
| **Map** | Local HDFS block | **Local disk** | Output is temporary, so 3 copies would be waste |
| **Shuffle and sort** | Mappers' local disks | Reducer nodes, over the network | Records with the same key must meet |
| **Reduce** | Shuffled data | **HDFS**, 3 copies | The final result must be durable |

**Exam Watch-Out:** Map output does **not** go to HDFS. Only the final reducer output does.

---

### Question 10 (Week 4 — Disk I/O Bottleneck, Spark in Memory, and Total Cost) [7 Marks]

**A K-means job runs 10 iterations over 100 GB, writing 100 GB back each time. Calculate its disk I/O on Hadoop MapReduce and explain how Spark avoids most of it. Hadoop takes 10 hours at USD 20 per hour, and Spark takes 15 minutes at USD 80 per hour: compare the costs, and state when Hadoop is still the right choice.**

#### Answer

**Core Idea:** MapReduce pays for disk and startup on every pass of a loop, while Spark loads the data once and keeps it in RAM.

1. **The Multi-Pass Problem in Hadoop:**
   - Each iteration is a separate job, so 10 reads + 10 writes = **20 disk I/O cycles**.
   - Data read = 10 x 100 GB = **1,000 GB**. Data written with 3 copies = 10 x 100 GB x 3 = **3,000 GB**.
   - **Materialisation cost** is the time spent saving one stage to disk before the next can start.
   - **Job startup** adds to it: every job allocates containers and starts new Java Virtual Machines.
   - Together they can take over **90%** of the run time of an iterative job.

2. **How Spark Removes It:**
   - **Caching:** Iteration 1 reads HDFS and keeps the 100 GB in RAM. Iterations 2 to 10 need no disk reads or writes.
   - **DAG (Directed Acyclic Graph) plan:** Spark plans the whole pipeline first, instead of a rigid map, shuffle, reduce sequence for each job.
   - Iterative jobs can run up to **100 times faster**.

3. **Total Cost of Ownership (TCO):**
   - Hadoop = 10 h x USD 20 = **USD 200**. Spark = 0.25 h x USD 80 = **USD 20**.
   - TCO = **hardware + compute time + human time**. RAM costs more than disk, but a short run cuts the cloud bill, and data scientists do not wait overnight.

4. **Decision Rule:** Ask whether the job touches the same data repeatedly.

| Workload | Choice | Reason |
|---|---|---|
| Clean 3 years of logs once, or archive data | **Hadoop** | Single pass, so the disk cost is paid once on cheap disks |
| Train a machine learning model | **Spark** | Many passes over the same data |
| Interactive exploration | **Spark** | Answers in seconds save human time |

**Exam Watch-Out:** Count reads **and** writes: N chained jobs need 2N cycles. The disk cost grows **linearly** with iterations, not exponentially.

---

### Question 11 (Week 4 — Architecture Case: Fraud Detection and Recommendations) [8 Marks]

**A bank must stop card fraud while the customer is at the terminal. An e-commerce company wants recommendations from 5 years of history and the current session. As the data architect, choose Hadoop or Spark, and batch or streaming, for each client. Justify the design.**

#### Answer

**Core Idea:** The required response time decides between batch and streaming, and repeated work over the same data decides between Hadoop and Spark.

1. **Fraud Detection: Spark Streaming.** An hourly batch raises the alert after the money is gone. MapReduce also starts a new job and writes to disk each time, so it cannot reach **sub-second** scoring. Each swipe passes four layers:
   - **Rules:** a velocity check and an **impossible travel** check (a swipe in Mumbai, then New York soon after).
   - **Feature lookup:** fetch the cardholder's usual behaviour from Redis or DynamoDB.
   - **Trained model:** a random forest returns a fraud score from 0 to 1.
   - **Anomaly detection:** an isolation forest finds unknown patterns and sends them to a human reviewer.

2. **Cluster Size: Dynamic.** A global bank has several peaks a day because of time zones. Scale out at a peak (for example, more Kubernetes pods) and scale in after it, because the cloud also bills for idle servers.

3. **Recommendations: Two Spark Loops.** History may say "electronics" while today the customer wants a baby stroller, so one loop is not enough.

| Point | Loop 1: Batch | Loop 2: Streaming |
|---|---|---|
| **Input** | Years of purchases, reviews, and searches | Clicks from the last 5 to 10 minutes |
| **Tools** | Scheduled Spark jobs | Kafka, then Spark Structured Streaming or Flink |
| **Method** | Collaborative filtering with ALS (Alternating Least Squares) | Lighter models that read current intent |
| **Refresh** | Weekly or monthly | Continuous |
| **Gives** | Deep customer profile | "Shoes in the cart, so suggest socks" |

- Loop 1 saves its lists in DynamoDB or Cassandra. A low-latency **serving layer** then combines both loops.
- **Why not MapReduce for loop 1:** Model training passes over the same data many times, so Spark's memory wins. Hadoop still fits the one-time cleaning of old logs and cheap storage of history.

4. **Trade-Off:** Streaming gives speed but needs always-running resources and lighter models. Batch gives depth but is always a little out of date.

---

### Question 12 (Weeks 4–5 — RDD Properties, Immutability, and Lineage) [7 Marks]

**Define an RDD and describe its five core properties. Explain why RDDs are immutable, and trace how Spark rebuilds a lost partition without keeping three copies of the data.**

#### Answer

**Core Idea:** An RDD (Resilient Distributed Dataset) is one logical collection spread over many machines, and it keeps a recipe to rebuild any lost piece.

1. **Five Core Properties:** You handle one object, while Spark handles many machines through these properties.

| Property | Role |
|---|---|
| **Partitions** | The pieces that Spark processes in parallel |
| **Compute function** | How to build a partition from its parent (such as `map` or `filter`) |
| **Dependencies** | Pointers to parent RDDs, which form the **lineage graph** |
| **Partitioner** (optional) | For key-value RDDs. A hash partitioner puts equal keys in the same partition |
| **Preferred locations** (optional) | Machines that hold the data, for data locality |

2. **Why RDDs Are Immutable:** A transformation never edits an RDD. It creates a new one.
   - **Update cost (main reason):** In-place changes across many machines would need heavy network traffic.
   - **Safe sharing:** Many machines can read the same data without locks.
   - **Safe recovery:** Parents never change, so a replay gives the same result.

3. **Recovery Trace:** A job runs HDFS file → RDD 1 (load) → RDD 2 (`filter`) → RDD 3 (`map`). The node with partition 4 of RDD 3 crashes.
   - RAM is volatile, so partition 4 is gone. The driver still holds the lineage.
   - The driver sends the steps to a healthy node, which recomputes **only partition 4**. Other partitions are untouched.
   - Spark starts from the nearest parent still in memory. If there is none, it goes back to the source file on HDFS or S3.

4. **Trade-Off with Hadoop:** Hadoop keeps 3 copies on cheap disk, so recovery is only a read. Three copies in RAM would cost too much. Spark therefore spends a little **CPU time** after a failure to save expensive **memory** all the time.

**Exam Watch-Out:** The live class says Spark has "no chance of data replication". Lineage is the default, but you can ask Spark to keep a second copy of persisted data.

---

### Question 13 (Week 5 — Creating RDDs, Partitions, and Data Locality) [7 Marks]

**Give the output of each `print` line below, and state the partition count of `my_rdd` on a 4-core laptop if `numSlices` is left out. Compare `parallelize` with `textFile`, and explain how partitions control speed.**

```python
my_rdd = sc.parallelize([10, 20, 30, 40, 50, 60, 70, 80, 90, 100], numSlices=4)
print(my_rdd.getNumPartitions())        # line 1
print(my_rdd.take(3))                   # line 2
print(my_rdd.glom().collect())          # line 3

log_rdd = sc.textFile("hdfs:///logs/web.log")    # 1 GB file, 128 MB blocks
print(log_rdd.getNumPartitions())       # line 4
```

#### Answer

**Core Idea:** A partition is the unit of parallel work: one core processes one partition at a time, close to where the data is stored.

1. **Code Trace:**

| Line | Output | Reason |
|---|---|---|
| **1** | `4` | `numSlices` sets the count |
| **2** | `[10, 20, 30]` | `take` returns only the first elements |
| **3** | `[[10, 20], [30, 40], [50, 60], [70, 80, 90, 100]]` | `glom` shows the elements inside each partition |
| **4** | `8` | One partition for each block: 1,024 / 128 = 8 |

- Without `numSlices`, local mode uses the number of CPU cores, so the laptop also gives **4 partitions**.

2. **Two Ways to Create an RDD:**

| Point | `sc.parallelize(list)` | `sc.textFile(path)` |
|---|---|---|
| **Source** | A list in driver memory | A file on HDFS, S3, or local disk |
| **Limit** | Driver RAM. A 500 GB list crashes it | Petabytes, because each node reads its own part |
| **Use** | Tests and prototypes | Production |

3. **Data Locality:** One partition matches one HDFS block. Spark sends the task to a server that holds the block. The code is a few KB and the data may be 10 GB, so "**don't move your data, move code**".

4. **Partitions and Speed:**
   - A 10-hour job on 1 core ideally takes 10 / 10 = **1 hour** with 10 partitions on 10 cores. With 100 partitions on 100 cores, it takes 0.1 h = **6 minutes**.
   - Real scaling flattens. With fewer partitions than cores, some cores sit idle. Huge partitions do not fit in memory, and many tiny ones add overhead.

**Exam Watch-Out:** `collect()` brings every partition to the driver and can crash it. Use `take(n)` on large data. The 128 MB rule is a default that you can tune.

---

### Question 14 (Week 6 — Lazy Evaluation, Actions, and Deferred Errors) [7 Marks]

**A PySpark script defines 15 RDD transformations on 2 TB of files and reaches line 49 in 0.005 seconds. Line 50 calls `count()` and fails, although the bug is a divide-by-zero on line 5. Use lazy evaluation to explain this behaviour, compare transformations with actions, and describe how to find such bugs.**

#### Answer

**Core Idea:** Spark records the steps and waits for an action, so it can plan the whole job, but errors wait too.

1. **Transformations vs Actions:**

| Point | Transformation | Action |
|---|---|---|
| **When it runs** | Lazy: only recorded in the plan | Immediately: starts a job |
| **Returns** | A new RDD or DataFrame | A value to the driver, or a write to storage |
| **Examples** | `map`, `filter`, `groupBy`, `reduceByKey`, `join` | `count`, `collect`, `take`, `reduce`, `saveAsTextFile` |

2. **Why Waiting Helps:** A kitchen reads the full order before it plans the cooking. In the same way, Spark can:
   - **Optimise** the whole chain, for example filter early.
   - **Pipeline** `map` and `filter` in one memory pass, with no disk write between them.
   - **Recover** a lost partition from the recorded lineage.

3. **Why the Error Appears at Line 50:** Lines 1 to 49 only build a plan, so 0.005 seconds is planning time. Spark has not opened a file or divided a number. `count()` starts the work, and then line 5 fails on a worker. Standard Python is **eager** and would stop at line 5.

4. **How to Debug:**
   - Read the stack trace **from the bottom up**. The **"Caused by"** line gives the real error. Then find the transformation that could cause it.
   - During development, add `take(1)` after every few steps to force them to run. Remove these calls later, because each one starts a job.
   - For DataFrames, call `printSchema()` to find a missing or misnamed column.

5. **Cost of Repeated Actions:** Each action reruns the chain. If the chain takes 40 s, `collect()` and then `count()` take about 40 + 40 = **80 s**, unless you cache the result.

**Exam Watch-Out:** `reduceByKey` is a transformation, but `reduce` is an action. A wrong path in `sc.textFile` fails only at the action, while `spark.read` normally fails at once.

---

### Question 15 (Week 6 — Spark Architecture, Shuffles, Stages, and Tasks) [8 Marks]

**The word count below runs on a 1 GB HDFS file with 128 MB blocks. Explain what the driver, cluster manager, and executors do. Compare narrow and wide dependencies, and calculate the jobs, stages, and tasks.**

```python
lines  = sc.textFile("hdfs:///books.txt")
words  = lines.flatMap(lambda line: line.split(" "))
pairs  = words.map(lambda word: (word, 1))
counts = pairs.reduceByKey(lambda a, b: a + b, 2)   # 2 reduce partitions
counts.collect()
```

#### Answer

**Core Idea:** An action creates a job, each shuffle cuts the job into stages, and each partition in a stage becomes one task.

1. **Who Does What:**
   - **Driver:** Turns code into a DAG (Directed Acyclic Graph), then stages and tasks. It sends each task to the node that holds the data.
   - **Cluster manager (YARN, Mesos, Standalone):** Allocates CPU and RAM.
   - **Executors:** Run tasks, cache data, and send **heartbeats**. If one dies, the driver reruns only its failed tasks elsewhere.

2. **Narrow vs Wide Dependencies:**

| Point | Narrow | Wide |
|---|---|---|
| **Parent partition feeds** | At most one child partition | Many child partitions |
| **Data movement** | None | **Shuffle** over the network |
| **Stage** | Same stage, pipelined | Starts a new stage |
| **Examples** | `map`, `filter`, `flatMap` | `reduceByKey`, `groupByKey`, most joins |

3. **Inside the Shuffle:**
   - **Shuffle write:** Executors hash each key to choose its target partition, and write files to **local disk**. This is for **fault tolerance**: after a crash, Spark reuses these files and need not restart the job.
   - **Shuffle read:** After all writes finish, new tasks pull their share from every executor.
   - The cost is **disk I/O, network I/O, and CPU serialisation**. Filter rows and drop columns before the shuffle to shrink it.

4. **Count for This Job:**
   - Jobs = **1** (one action, `collect`).
   - Stages = 1 shuffle + 1 = **2**. Stage 0 holds `textFile`, `flatMap`, and `map`. Stage 1 holds `reduceByKey`.
   - Tasks = 1,024 / 128 = 8 in stage 0, plus 2 in stage 1 = **10 tasks**.
   - An extra `filter` adds no stage, because it is narrow. An extra `count()` adds a second job.

**Exam Watch-Out:** An executor is replaceable, but the driver holds the lineage. By default it is a **single point of failure** with no standby.

---

### Question 16 (Weeks 5–6 — Catalyst Plans and Reading the Spark UI) [8 Marks]

**`users` has 1 million rows (10% from the USA) and `trans` has 10 million rows (20% above 100). Show how Catalyst improves the query below through its four plans, and calculate the rows saved. Another job groups sales by country, and its median task takes 2 seconds but its longest takes 45 minutes: diagnose and fix it with the Spark UI.**

```python
joined = users.join(trans, "user_id")
result = joined.filter((col("country") == "USA") & (col("amount") > 100))
result.explain(True)
```

#### Answer

**Core Idea:** Catalyst fixes a badly ordered query automatically, but it cannot always fix badly distributed data, so you must read the Spark UI.

1. **Four Plans (printed by `explain(True)`):**
   - **Logical (parsed):** Your steps in your order: join, then filter.
   - **Analyzed logical:** The same steps, with columns and types checked.
   - **Optimized logical:** Each filter moves below the join, onto its own table.
   - **Physical:** The real operations: scan, filter, exchange (shuffle), sort-merge join.

2. **Two Main Optimisations:**
   - **Predicate pushdown** filters rows early. **Column pruning** reads only the needed columns.
   - Join input as written = 1,000,000 + 10,000,000 = **11,000,000 rows**.
   - After pushdown = 100,000 + 2,000,000 = **2,100,000 rows**, about **81% fewer** to shuffle.
   - The order of steps changes, but the result does not.

3. **Diagnosis in the Spark UI (port 4040):** Open the **Stages** tab and the longest stage.

| Metric | What you see | Meaning |
|---|---|---|
| **Task duration** | Median 2 s, maximum 2,700 s (1,350 times) | **Data skew**: one partition is huge, and all other nodes wait for this **straggler** |
| **Shuffle read size** | One task reads far more | Confirms a hot key, here `US` |
| **Spill (memory and disk)** | Values in GB | The partition does not fit in RAM, so Spark uses slow disk |

4. **Fixes:**
   - **Remove null keys** before the shuffle, because they all go to one partition.
   - **Salt the hot key:** `US` becomes `US_0` to `US_9`, so up to 10 tasks share the work. For a sum, add by salted key, then combine the 10 partial totals.
   - **Raise `spark.sql.shuffle.partitions`** when many keys share large partitions.

**Exam Watch-Out:** More shuffle partitions do not split one hot key, but salting does. Catalyst optimises **DataFrame and SQL** code, not the functions inside RDD code.

---

## Unit 3: Resilience, Checkpointing, and Partitioning (Weeks 7–9)

### Question 17 (Week 7 — Lineage, Recovery Cost, and Reading the DAG) [7 Marks]

**Explain why Spark protects RAM data with lineage and not with three copies, as HDFS does, and name the three RDD properties that make this safe. Then use the shortened `toDebugString()` output below to find the stages, and compare the recovery of one lost partition of `mapped` and of `grouped`.**

```python
mapped  = sc.parallelize(["apple", "banana", "cherry", "date"], 4).map(lambda x: (len(x), x))
grouped = mapped.groupByKey()
print(grouped.toDebugString().decode("utf-8"))
```

```text
(4) PythonRDD[5]
 |  MapPartitionsRDD[4]
 |  ShuffledRDD[3]
 +-(4) PairwiseRDD[2]
    |  PythonRDD[1]
    |  ParallelCollectionRDD[0]
```

#### Answer

**Core Idea:** Spark keeps the recipe for the data, not spare copies, and reruns the recipe only for the partition that is lost.

1. **Lineage vs Replication:** The **lineage graph** is a directed acyclic graph (DAG) of every transformation that built an RDD.

| Point | Replication (HDFS) | Lineage (Spark) |
|---|---|---|
| **Stores** | 3 GB for each 1 GB | A few KB of metadata |
| **Cost is paid** | On every write | Only after a failure |
| **Recovery** | Near-instant: use another copy | Slower: recompute the partition |

   Copies in RAM would leave little memory for computation, and sending them would flood the network.

   Three pillars make recovery possible:

   - **Immutability:** An RDD is read-only. Each transformation creates a new RDD.
   - **Ancestry:** Each RDD points to its parent, so Spark knows where to get lost data.
   - **Determinism:** The same code on the same input gives the same result.

2. **Reading the Output:**
   - Read from the **bottom** (source) to the **top** (final RDD). Lines with the same indentation form one stage.
   - The `+-` line marks a shuffle, so this job has **two stages**.

3. **Recovery of One Partition:**
   - **`mapped` (narrow):** Each child has one parent. One healthy executor reruns `map` on that parent partition, with no network traffic.
   - **`grouped` (wide):** Key 6 holds `banana` and `cherry`, which came from two parents. Spark needs shuffled data from all four parents. If that data is gone, it must rebuild the parents first.

4. **Recovery Cost:** This is the sum of all step times since the source or the last checkpoint.
   - Example: read 12 s + parse 5 s + join 40 s + remap 3 s + reduce 20 s = **80 s**.
   - With a checkpoint after the join that takes 4 s to read: 4 + 3 + 20 = **27 s**.
   - So save data after an expensive shuffle.

**Exam Watch-Out:** Lineage does not recover faster than replication. It wins on memory, network cost, and scale.

---

### Question 18 (Week 7 — Shuffle Failure, Task Retry, and Silent Corruption) [7 Marks]

**A 3-hour fraud detection job is at 99% when the cloud provider reclaims one spot node. Spark then reruns an early stage for an hour. The job finishes, but the random IDs that a `map` step created no longer match across tables. Explain the long delay and the wrong data, and give a fix for each.**

#### Answer

**Core Idea:** Spark recovers by running code again, so recovery is slow if shuffle files are lost, and wrong if the code gives a new result each time.

1. **Simple Case, Task Retry:** Spark reruns a failed task, not the whole job. Test this on `local[4,3]` (plain local mode allows 1 attempt):

```python
if ctx.partitionId() == 2 and ctx.attemptNumber() == 0:
    raise RuntimeError("Simulated node failure")
```

   Attempt 1 succeeds. On a cluster, a task gets 4 attempts by default before the job fails.

2. **Why It Took an Hour:** Map tasks write **shuffle files** to the local disk of their own node. Reduce tasks fetch them over the network.

| Failure | What is lost | Recovery |
|---|---|---|
| **Reduce side** | Only the running task | Cheap: start it elsewhere and fetch the files again |
| **Map side** | Shuffle files on the node | Expensive: `FetchFailedException`, then rerun the lost map tasks |

   The reclaimed node also held shuffle files from earlier stages. If the input of those map tasks is gone too, Spark goes back another stage. This is the **cascade effect**.

3. **Why the Data Is Wrong:** Lineage needs **pure functions**: the same input always gives the same output, with no side effects.
   - The rerun gave the lost rows **new** random IDs, while surviving partitions kept the old ones.
   - Spark reports success, so this is **silent data corruption**.

4. **Fixes:**
   - **Delay:** Checkpoint to HDFS or S3 after the major shuffles. Like insurance, it adds about 10 minutes to the 3 hours, but it avoids 1 to 2 hours of recomputation.
   - **Wrong data:** Build the ID from a hash of fixed fields. If it must be random, checkpoint right after that step, so Spark reads the saved IDs.

**Exam Watch-Out:** `persist()` does not make random IDs safe, although the video offers it. It keeps the lineage, so a lost executor runs the random step again.

---

### Question 19 (Weeks 7 & 8 — Lineage as a Liability and How Checkpointing Works) [7 Marks]

**A PySpark clustering job applies transformations in a loop 500 times and then calls `count()`. The driver crashes with `StackOverflowError`, although the cluster has hundreds of GB of free RAM. Explain the crash, and show step by step how checkpointing prevents it. When would you store checkpoints on HDFS, and when on S3?**

#### Answer

**Core Idea:** A long loop makes the lineage dangerously deep, so a checkpoint replaces that history with saved data.

1. **How the Problem Builds:**
   - Normal ETL has about 5 to 10 steps. Iterative jobs such as PageRank, K-means, and ML training have hundreds.
   - Spark is **lazy**, so the loop runs nothing. It only adds layers to the DAG. This growth is **lineage bloat**.

2. **Why the Driver Crashes:**
   - At `count()`, the driver walks the lineage back to the source and serialises it. Both actions are **recursive**.
   - Each layer adds a frame to the driver's fixed-size call stack. The stack overflows before any task starts.
   - More executor RAM does not help, because the limit is stack depth in the driver.

3. **Even Without a Crash:** Recovery time grows with depth. A partition lost at stage 100 can need 99 earlier steps. The driver also spends more time on metadata than on scheduling.

4. **How Checkpointing Works:** It saves the RDD to reliable storage and **truncates its lineage**.
   1. `checkpoint()` marks the RDD.
   2. After an action, a separate job writes all partitions to the checkpoint directory.
   3. Spark replaces the RDD's list of parents with the saved files.
   4. The garbage collector removes the old parents and frees driver memory.

   The RDD is now a new starting point. In this loop, checkpoint every **10 to 20 iterations** and run an action, so the DAG never becomes deep.

5. **Where to Store It:**
   - **HDFS:** On-premise clusters. Data stays near the compute, so writes are fast.
   - **S3:** Short-lived cloud clusters. Writes are slightly slower, but the data survives after the cluster is deleted.

**Exam Watch-Out:** A checkpoint saves the **data** and discards the **lineage**. It does not keep a backup of the DAG.

---

### Question 20 (Week 8 — Cache, Persist, Local Checkpoint, and Reliable Checkpoint) [10 Marks]

**(a) Compare cache/persist, local checkpoint, and reliable checkpoint. Why is `persist(DISK_ONLY)` not a checkpoint? (6 marks)**

**(b) The join below takes 60 minutes to compute and 5 minutes to write. Fill in `[A]` to `[C]`, and find the run time with and without line `[B]`. (4 marks)**

```python
sc.[A]("hdfs:///checkpoints/heavy_join")
rdd = raw_logs.join(user_profiles).map(ml_step)
rdd.[B]()
rdd.[C]()
rdd.count()
```

#### Answer

**Core Idea:** Cache for speed, checkpoint for safety, and use both together so that Spark does not compute the data twice.

**(a) Comparison**

| Point | Cache / persist | Local checkpoint | Reliable checkpoint |
|---|---|---|---|
| **Goal** | Fast reuse | Cut lineage quickly | Survive failures |
| **Storage** | Executor memory or disk | Executor memory and local disk | HDFS or S3 |
| **Lineage** | **Kept** | **Cut** | **Cut** |
| **IO cost** | Low | Low | High: network write |
| **Executor dies** | Recompute from lineage | Data and history are lost: **job fails** | Read the saved copy |

- `cache()` uses the default storage level. `persist()` lets you choose one, such as `MEMORY_AND_DISK`.
- **`persist(DISK_ONLY)` is not a checkpoint:** It writes to the executor's own disk, so the copy dies with the node. It also keeps the full lineage, so the driver can still overflow.
- **Local checkpoint** suits iterative jobs where failures are rare and a full restart is acceptable. It improves performance, not resilience.

**(b) The Checkpoint Gotcha**

| Blank | Code | Reason |
|---|---|---|
| **`[A]`** | `setCheckpointDir` | Spark must know where to write |
| **`[B]`** | `cache` | Keeps the result for the second job |
| **`[C]`** | `checkpoint` | Marks the RDD to be saved |

1. `count()` runs the main job. Only after it ends does Spark start a **second job** to write the checkpoint.
2. Without a cache, the result is gone, so the second job computes the join again.
   - Without `[B]`: 60 + 60 + 5 = **125 minutes**
   - With `[B]`: 60 + 5 = **65 minutes**

**Exam Watch-Out:** The videos call checkpointing eager, but an RDD checkpoint is **lazy**: nothing is saved until an action runs. For `localCheckpoint()` on a PySpark RDD made with `map`, `count()` does not save the data or cut the lineage. An action such as `collect()` on small data does.

---

### Question 21 (Week 8 — Checkpoint Placement and the Recompute, Persist, or Checkpoint Decision) [8 Marks]

**A 24-hour pipeline cleans logs (hour 5), runs massive joins (hour 12), trains an ML model (from hour 18), and writes results (hour 24).**

**(a) A node is lost at hour 23. Find the total time with no checkpoint and with one at hour 18. Ignore checkpoint IO. (2 marks)**

**(b) Where should checkpoints go, and why not after every step? (3 marks)**

**(c) In another job, a failure on 40% of nights repeats 18 hours of work. Compare recompute only, a full checkpoint (14 h of IO), and a selective checkpoint (4 h of IO). Where does `persist` fit? (3 marks)**

#### Answer

**Core Idea:** You pay for a checkpoint on every run, but for recomputation only after a failure, so save only what is expensive to rebuild.

**(a) Finish Time**

- No checkpoint, full rerun: 23 + 24 = **47 hours**
- Checkpoint at hour 18: 23 − 18 = 5 hours lost, so 24 + 5 = **29 hours**

**(b) Placement Rules**

1. **After wide transformations:** Save the massive joins, because a shuffle is costly to repeat.
2. **Before iterative or ML work:** The checkpoint at hour 18 serves rules 1 and 2. Inside the loop, repeat it every **10 to 20 iterations**.
3. **At business boundaries:** Save the clean Silver data after hour 5, so a later failure does not repeat the cleaning.

**Checkpoint everywhere is an anti-pattern.** Terabytes cross the network after each step. The 24-hour job can take 36 to 48 hours without any failure. Spark then behaves like MapReduce. Narrow steps are cheap to recompute.

**(c) Average Cost for Each Night**

| Strategy | Average cost | Best when |
|---|---|---|
| **Recompute only** | 0.4 × 18 = **7.2 h** | Failures are rare, or a checkpoint costs almost as much as the rerun |
| **Full checkpoint** | **14 h** every night | Not worth it here |
| **Selective checkpoint** | **4 h** every night, plus a small rerun after a failure | The saved work is far more expensive than the write |

- **Persist** has a low IO cost and gives quick reuse. It is not safe against node loss, because the data sits on the executors.
- **Decision rule:** Checkpoint if `write time < failure rate × recompute time saved`. Here 4 < 7.2, so choose the **selective checkpoint**.
- The average hides bad nights. With a morning deadline, a predictable finish time is another reason to checkpoint.

---

### Question 22 (Week 9 — Partitioning vs Replication, and Partition Size) [7 Marks]

**(a) Compare partitioning with replication. A 10 TB dataset is on 5 nodes. Find the storage per node with partitioning only, and with 3 copies of each partition. (3 marks)**

**(b) What goes wrong with too few and with too many partitions? Choose a partition count for 50 GB on 100 cores (1 GB = 1,024 MB). (4 marks)**

#### Answer

**Core Idea:** Partitioning is the engine, replication is the insurance policy, and the partition count decides how much of the engine you use.

**(a) Partitioning vs Replication**

| Point | Partitioning | Replication |
|---|---|---|
| **Goal** | Scale and parallel work | Availability and fault tolerance |
| **Each node holds** | A different subset | An identical copy |
| **Writes** | Parallel | All copies must stay in sync |

- Partitioning only: 10 / 5 = **2 TB per node**
- With 3 copies: 10 × 3 = 30 TB in total, and 30 / 5 = **6 TB per node**

A real cluster uses both. Partitioning gives **scalability** (no machine holds everything), **parallelism**, and **data locality** (less data to move).

**(b) Choosing the Partition Count**

One partition becomes **one task**, and one core runs one task at a time. So the number of partitions limits the parallel work.

| Point | Too few | Too many |
|---|---|---|
| **Example** | 500 GB in 5 partitions on 100 cores | 200,000 partitions of a few KB |
| **Effect** | 95 cores stay idle, and each task gets 100 GB | The driver must schedule 200,000 tasks |
| **Failure** | Out-of-memory crash or slow spill to disk | Scheduling takes longer than the work, and small files slow later reads |

A stage also waits for its slowest task, the **straggler**. If 99 tasks take 1 minute and one takes 10, the stage takes 10 minutes. So partitions must be equal in size, not only correct in number.

**Two sizing rules:** 128 to 200 MB for each partition, and 2 to 4 partitions for each core.

- Data: 50 × 1,024 = 51,200 MB
- At 200 MB: 51,200 / 200 = **256 partitions** (about 2.6 per core)
- At 128 MB: 51,200 / 128 = **400 partitions** (4 per core)
- **Answer: 256 to 400 partitions**, which meets both rules.

**Exam Watch-Out:** For very large data the two rules can disagree. Follow the size rule, and let the cores work through the tasks in waves.

---

### Question 23 (Week 9 — Hash, Range, and Custom Partitioning) [10 Marks]

**(a) Compare hash, range, and custom partitioning. Use the keys 101 to 104 on 4 partitions, where the hash of an integer is the integer itself. (4 marks)**

**(b) Why does range partitioning on time create a hotspot for sensor data? How does Spark choose range boundaries? (3 marks)**

**(c) Fill in `[A]` to `[C]`. In which partition does `IN` land? (3 marks)**

```python
def region(key):
    if key in ["US", "CA"]: return 0
    elif key in ["UK", "DE", "FR"]: return 1
    else: return [A]

parts = rdd.[B](3, region)
print(parts.[C]().collect())     # one list for each partition
```

#### Answer

**Core Idea:** Hash scatters keys for balance, range keeps neighbours together for scans, and custom follows a business rule that the other two cannot see.

**(a) Comparison**

| Point | Hash | Range | Custom |
|---|---|---|---|
| **Rule** | `p = hash(key) mod n` | Continuous, sorted ranges | Your own function |
| **Keys 101 to 104** | Partitions 1, 2, 3, 0 | Usually one partition | You decide |
| **Best for** | Lookup by user ID | Time windows, bank statements | Regions, map tiles, very uneven keys |
| **Main risk** | Range query reads all partitions; hot and null keys | Uneven ranges | More code to maintain |

**(b) Range Hotspots and Sampling**

1. **Hotspot:** A "last 24 hours" query reads only the newest partitions, so range suits sensor data. But every new reading also goes to the **newest partition**, so one node takes all the writes.
2. **Guessed boundaries fail:** With names split into A–M and N–Z, the first part can hold 75% of the rows.
3. **Spark samples first:** For n partitions it needs n − 1 boundaries.
   - Each executor takes a small random sample (**reservoir sampling**).
   - The driver sorts the sample, cuts it into equal parts, and broadcasts the boundaries.
   - This costs seconds and can save hours of skewed work.

**(c) Custom Partitioner**

| Blank | Code | Reason |
|---|---|---|
| **`[A]`** | `2` | The third partition ID, for all other regions |
| **`[B]`** | `partitionBy` | Moves each pair to the partition that the function returns |
| **`[C]`** | `glom` | Groups each partition into one list, so you can see the layout |

`IN` is in neither list, so it lands in **partition 2**. Always keep a default branch, or an unknown key can fail the job.

---

### Question 24 (Weeks 8 & 9 — Reducing the Shuffle: reduceByKey and Co-Partitioning) [7 Marks]

**The shuffle is the main bottleneck in distributed processing. (a) User 1 has 1,000,000 records on four mappers (300K, 400K, 200K, 100K). Compare `groupByKey` and `reduceByKey` for a sum. (3 marks) (b) Two very large tables, `users` and `activity_logs`, are often joined on `tenant_id`, and each join takes hours. Design a join that needs no shuffle. (4 marks)**

#### Answer

**Core Idea:** The network is far slower than the CPU, so shrink the data before it moves, or place it so that it stays still.

**(a) Shrink the Data: `reduceByKey`**

| Point | `groupByKey` | `reduceByKey` |
|---|---|---|
| **Before the shuffle** | Nothing is combined | Each mapper adds its own values (**map-side combine**) |
| **Rows sent for user 1** | 300K + 400K + 200K + 100K = **1,000,000** | One subtotal from each mapper = **4** |
| **Reducer work** | Holds and adds 1,000,000 values | Adds 4 numbers |
| **Use when** | You need every single value | Sums, counts, and other results that combine in any order |

Both are **wide**, so both shuffle. The difference is how much data crosses the network.

**(b) Avoid the Move: Co-Partitioning**

1. **Why a join shuffles:** Two matching rows must be in the memory of the same executor. With random layouts they sit on different nodes, so Spark must serialise, send, and regroup them.
2. **Design:** Hash partition both tables on `tenant_id` before the joins, and persist them:

```python
users = users.partitionBy(200).persist()
logs  = logs.partitionBy(200).persist()
joined = users.join(logs, 200)
```

3. **Three conditions:** The **same key**, the **same partitioner**, and the **same number of partitions**. If one is missing, Spark must shuffle at least one table.
4. **Why it works:** `hash(key) mod n` now gives the same partition number in both tables. Partition 1 of `users` joins only with partition 1 of `logs`. The join drops from hours to minutes.
5. **Trade-off:** `partitionBy` is itself a shuffle. You pay once, so the design is worth it only if you join many times. A very large tenant can still create a hot partition.

**Exam Watch-Out:** Equal partition counts alone are not enough. The video joins with a custom partitioner, but a PySpark RDD `join` accepts none, so it shuffles again. Use default hash partitioning here.

---

## Unit 4: Skew, Joins, and Distributed ML (Weeks 9–12)

### Question 25 (Weeks 9 & 10 — Data Skew, Hot Keys, and the Salted Join) [10 Marks]

**A 500-million-row sales table joins a 200-row country table. `USA` holds 80% of the rows. The stage sticks at 99%: median task time is 12 s, maximum is 42 min. (a) Diagnose the problem and explain why more partitions do not help. (b) One task handles 50 million rows safely. How many salts does `USA` need? (c) Fill in blanks [A] to [E].**

```python
N = 8
fact = (sales
    .withColumn("salt", F.floor(F.[A]() * N).cast("int"))
    .withColumn("k", F.concat_ws("_", "country", "salt")))
dim = (countries
    .withColumn("salt", F.[B](F.array([F.lit(i) for i in range([C])])))
    .withColumn("k", F.concat_ws("_", "country", "salt"))
    .select("k", "region"))
joined = fact.join(dim, on="[D]")
total = (joined.groupBy("country", "salt").agg(F.sum("amount").alias("part"))
               .groupBy("[E]").agg(F.sum("part")))
```

#### Answer

**Core Idea:** Equal keys always hash to the same partition, so you must change the key itself to split a heavy one.

1. **(a) Diagnosis:**
   - **Data skew** means that a few partitions are much larger than the rest. The overloaded node is a **hotspot**.
   - A stage ends only when its last task ends. All other cores wait for this one **straggler**.
   - Compare the **median with the maximum**, because the average hides the slow task. High shuffle read and spill on one task confirm skew.
   - Partition = hash(key) mod partition count. With 200 or 2,000 partitions, every `USA` row still lands in **one** partition.
   - **Null keys** behave the same way: all nulls share one hash. Filter them out, or replace each null with a random surrogate key.

2. **(b) Salt count:**
   - `USA` rows = 80% × 500 million = 400 million.
   - Salts = 400 million / 50 million = **8**.
   - The country table grows to 200 × 8 = **1,600 rows**.

3. **(c) Completed blanks:**

| Blank | Code | Reason |
|---|---|---|
| **[A]** | `rand` | Gives each sales row a random salt from 0 to 7. |
| **[B]** | `explode` | Makes one copy of each country row for every salt. |
| **[C]** | `N` | Both sides need the same salts, or rows find no match. |
| **[D]** | `k` | The salted key, such as `USA_3`, now exists on both sides. |
| **[E]** | `country` | The second stage removes the salt and adds the partial totals. |

4. **Trade-off:** salting replaces one straggler with parallel tasks. The cost is extra code, a larger dimension table, and a second aggregation stage. Use only enough salts to break the straggler.

**Exam Watch-Out:** If you salt only the fact table, `USA_3` never matches `USA`, and an inner join loses those rows.

---

### Question 26 (Week 10 — Choosing a Join Strategy) [8 Marks]

**(a) Compare shuffle, broadcast, co-located, and salted joins, and state when to choose each. (b) Calculate the traffic to broadcast a 10 MB table and a 1 GB table to 100 nodes. Explain why a forced broadcast of a 10 GB table crashes a job whose driver has 4 GB of RAM. (c) How does Adaptive Query Execution (AQE) help? (d) Which Spark UI metrics reveal a costly shuffle?**

#### Answer

**Core Idea:** The network is the slow part of a join, so the best strategy moves the least data that memory allows.

1. **(a) Four strategies:**

| Strategy | How it works | Choose it when |
|---|---|---|
| **Shuffle join** | Sends rows of both tables across the network, so equal keys meet | Two large tables, joined once, with even keys |
| **Broadcast join** | Copies the small table to every executor. The large table stays in place | A 10 TB fact table with a 5 MB lookup table |
| **Co-located join** | Stores both tables with the same partitioner, key, and partition count (**bucketing**) | Two 500 GB tables, joined often on `user_id` |
| **Salted join** | Splits a heavy key into several artificial keys | One key holds most of the rows |

   - A shuffle join is a **wide dependency**, with all-to-all traffic and possible disk spill.
   - A broadcast makes it a **narrow dependency**. Each partition joins its local copy with **zero shuffle**.
   - Co-location pays the shuffle cost once, at load time.

2. **(b) The limit of broadcasting:**
   - Traffic = table size × nodes.
   - 10 MB × 100 = **about 1 GB**, acceptable.
   - 1 GB × 100 = **100 GB**, a new bottleneck.
   - **Driver out-of-memory (OOM):** workers first send every piece of the table to the **driver**, which assembles it. A 10 GB table does not fit in 4 GB. The driver coordinates the application, so the **whole application fails**.
   - Spark broadcasts automatically only below **10 MB** (`spark.sql.autoBroadcastJoinThreshold`).

3. **(c) AQE** (on by default from Spark 3.2):
   - A static plan uses only file sizes, so it cannot see skew or filter results.
   - AQE **re-plans after each shuffle map stage** with the real partition sizes. It splits skewed partitions, merges tiny ones, and can switch to a broadcast join.

4. **(d) Shuffle metrics:**
   - **Shuffle read/write bytes** far above the input size: an inefficient join or an unnecessary shuffle.
   - **High fetch wait time:** tasks sit idle for remote data, so the network is the bottleneck.
   - **High remote bytes read** after co-location: the bucketing is not working.

---

### Question 27 (Week 11 — Scaling ML: Data Parallelism, Model Parallelism, and ZeRO) [10 Marks]

**(a) Why does training on 10 GPUs not run 10 times faster? (b) Compare data parallelism with model parallelism, and choose one for a 200-feature fraud model with 500 million rows. (c) A model has 7 billion FP32 parameters, and Adam keeps two values for each. Calculate the memory per GPU without ZeRO and at each ZeRO stage on 8 GPUs.**

#### Answer

**Core Idea:** Distributed training must fit the model in memory and also keep every GPU synchronized over a slow network.

1. **(a) Why scaling is not linear:**
   - Batch analytics can process partitions independently. Training is **iterative and stateful**: each step needs the weights from the previous step.
   - So workers exchange gradients at **every step**. For 7 billion FP32 values, that is 7 × 4 = **28 GB** per worker.
   - GPUs finish in milliseconds and then wait for the network (**starvation**). Communication can take up to 70% of training time.

2. **(b) Comparison:**

| Aspect | Data parallelism | Model parallelism |
|---|---|---|
| **Splits** | The dataset | The model |
| **Each worker holds** | A full model copy and one data shard | One part of the model |
| **Network carries** | Gradients | Activations |
| **Use when** | Data is huge and the model fits | The model exceeds one GPU |
| **Weakness** | Repeated memory, gradient traffic | Idle GPUs, complex communication |

   - **Pipeline parallelism** splits the model by layers. Later layers wait for earlier ones, which creates a **pipeline bubble**.
   - **Tensor parallelism** splits the matrix operations inside one layer.
   - **Fraud model: data parallelism.** 200 features make a small model, so only the rows need sharding.

3. **(c) ZeRO (Zero Redundancy Optimizer):** data parallelism repeats the full training state on every GPU. ZeRO gives each GPU only a slice.
   - Weights = 28 GB, gradients = 28 GB, optimizer states = 2 × 28 = 56 GB.

| Stage | Sharded across 8 GPUs | Calculation (GB) | Per GPU |
|---|---|---|---|
| None | Nothing | 28 + 28 + 56 | **112 GB** |
| 1 | Optimizer states | 28 + 28 + 7 | **63 GB** |
| 2 | + Gradients | 28 + 3.5 + 7 | **38.5 GB** |
| 3 | + Weights | 3.5 + 3.5 + 7 | **14 GB** |

   - At stage 3, a GPU borrows the missing weights just in time, computes the layer, and deletes them.
   - ZeRO gives the memory savings of model parallelism with the simplicity of data parallelism.

---

### Question 28 (Weeks 11 & 12 — Distributed SGD and the Large Batch Dilemma) [8 Marks]

**(a) Trace one distributed stochastic gradient descent (SGD) step as a MapReduce job, and name the TensorFlow call for each stage. (b) Three workers hold weights [1.5, −2.0] and compute gradients [0.2, 0.1], [0.1, 0.2], and [0.3, 0.0]. The learning rate is 0.01. Calculate the new weights. (c) Training moves from 1 to 64 workers, each with a batch of 32. Training accuracy stays high but test accuracy falls. Explain why, and fix it.**

#### Answer

**Core Idea:** Workers compute gradients on different data, and averaging them acts like one step on a much larger batch.

1. **(a) One step:**
   1. **Shard:** each worker gets different data but the **same** weights, sent by broadcast. `strategy.scope()` creates these mirrored variables.
   2. **Map:** each worker runs the forward and backward pass on its mini-batch. `strategy.run()` starts this on all devices at once.
   3. **Reduce:** the system averages the local gradients. `strategy.reduce()` sums or averages values across replicas.
   4. **Update:** new weights = old weights − learning rate × average gradient. `optimizer.apply_gradients()` updates every copy identically.
   - The gradient of a sum equals the sum of the gradients (**linearity**). So a worker adds its own 1,000 record gradients first and sends **one** vector. This works like a MapReduce combiner.

2. **(b) Calculation:**
   - Average = [(0.2 + 0.1 + 0.3) / 3, (0.1 + 0.2 + 0.0) / 3] = **[0.2, 0.1]**.
   - Weight 1 = 1.5 − 0.01 × 0.2 = 1.498.
   - Weight 2 = −2.0 − 0.01 × 0.1 = −2.001.
   - **New weights = [1.498, −2.001]**.

3. **(c) Large batch dilemma:**
   - Global batch = 32 × 64 = **2,048**, so there are 64 times fewer updates in each epoch.

| | Small batch | Very large batch |
|---|---|---|
| **Gradient** | Noisy | Smooth |
| **Ends in** | **Flat minimum** (wide valley) | **Sharp minimum** (narrow valley) |
| **Test data** | Generalizes well | Error jumps after a small shift |

   - Noise helps a small batch bounce out of narrow valleys. The smooth large-batch gradient drops into the nearest one. This is the **generalization gap**.
   - **Linear scaling rule:** if the batch grows k times, multiply the learning rate by k. New rate = 0.01 × 64 = **0.64**.
   - **Warm-up:** a sudden 0.64 can make training diverge. Start at 0.01 and raise the rate over the first few epochs.

**Exam Watch-Out:** An **epoch** is one full pass over the data. An **iteration** is one weight update. In real mirrored code, `apply_gradients()` also combines the gradients, and `reduce()` usually collects the loss.

---

### Question 29 (Weeks 11 & 12 — Synchronous vs Asynchronous Training) [8 Marks]

**Eight GPUs train one model. Seven finish a batch in 1.2 s, but one overheats and takes 4.5 s. (a) Compare synchronous training, asynchronous training, and local SGD. (b) Calculate GPU utilization in synchronous mode, and the throughput of synchronous and asynchronous modes. (c) How can you control stragglers and stale gradients without choosing either extreme?**

#### Answer

**Core Idea:** Synchronous training pays for stability with waiting time, and asynchronous training pays for speed with outdated gradients.

1. **(a) Comparison:**

| Aspect | Synchronous | Asynchronous | Local SGD |
|---|---|---|---|
| **Rule** | Wait for all workers, then update once | Each worker pushes and pulls when it finishes | Many local steps, then synchronize |
| **Strength** | Same weights everywhere, stable convergence | No idle GPUs, high throughput | Far less communication |
| **Weakness** | One **straggler** delays everyone | **Stale gradients**, lower or slower accuracy | **Model drift**: local models diverge |
| **Best for** | Equal, reliable hardware | Uneven or unreliable hardware | Slow networks |

   - **How a stale gradient arises:** the slow GPU pulls the weights and starts its batch. The others update the model many times before it finishes. It then pushes a gradient computed on **old weights**.
   - This adds noise and can make training diverge.

2. **(b) Calculation:**
   - Synchronous step = slowest GPU = 4.5 s.
   - Utilization = (7 × 1.2 + 4.5) / (8 × 4.5) = 12.9 / 36 = **35.8%**.
   - Synchronous throughput = 8 / 4.5 = **1.78 batches/s**.
   - Asynchronous throughput = 7 / 1.2 + 1 / 4.5 = **6.06 batches/s**, about 3.4 times higher.

3. **(c) Four controls between the extremes:**
   - **Backup workers:** use the first gradients that arrive and ignore the slowest few.
   - **Dynamic batch sizing:** give slow nodes smaller batches, so all nodes finish together. This is load balancing for mixed hardware.
   - **Stale synchronous parallel (SSP):** fast workers run ahead only up to a limit. With a threshold of 3, a worker at step 5 pauses while the slowest is at step 1, because the gap is 4.
   - **Gradient discounting:** shrink old updates. If staleness 5 has a factor of 0.5, a gradient of 2.0 counts as 1.0.

4. **Decision here:** repair or replace the hot GPU first. Accept asynchronous training if the model tolerates noise and is retrained regularly. Avoid it if accuracy is critical.

---

### Question 30 (Weeks 11 & 12 — Parameter Server vs Ring-AllReduce) [10 Marks]

**(a) Explain how a parameter server and Ring-AllReduce combine gradients, and compare them. (b) For 100 workers with 4 GB of gradients each, calculate the traffic at a single parameter server and per node in a ring. (c) A step on 8 GPUs takes 800 ms of compute and 100 ms of communication. On 64 GPUs, compute falls 8 times but communication does not change. Calculate the speedup, and suggest three remedies.**

#### Answer

**Core Idea:** A central server is flexible but can choke, while a ring shares the traffic but runs only as fast as its slowest node.

1. **(a) Two architectures:**
   - **Parameter server:** servers store the weights. Workers pull weights, compute, and push gradients. The server applies the update.
   - **Ring-AllReduce:** each node talks only to its neighbor. Gradients are cut into N chunks.
     - **Scatter-reduce (N − 1 steps):** chunks are summed as they travel, until each node holds one complete chunk.
     - **All-gather (N − 1 steps):** the complete chunks travel around the ring, until every node has them all.

| Aspect | Parameter server | Ring-AllReduce |
|---|---|---|
| **Design** | Central hub | No center, all nodes equal |
| **Usual mode** | Asynchronous | Synchronous |
| **Best model** | Large **sparse** (recommendation embeddings) | **Dense** (vision, language) |
| **Hardware** | Mixed machines, unstable network | Equal machines, fast links |
| **Limit** | Server bandwidth | Slowest node or link |

2. **(b) Traffic:**
   - Parameter server: 100 × 4 = **400 GB in and 400 GB out**.
   - Ring: 2 × (N − 1) / N × size = 2 × 99/100 × 4 = **7.92 GB per node**. This stays below 8 GB for any number of nodes.

3. **(c) Compute-bound to communication-bound:**
   - 8 GPUs: 800 + 100 = 900 ms. Communication is 11% of the step, so training is **compute-bound**.
   - 64 GPUs: 100 + 100 = 200 ms. Communication is now 50%, and more GPUs help less and less.
   - Speedup = 900 / 200 = **4.5 times**, not 8.
   - **Remedies:**
     - **Compress gradients:** 16-bit values halve communication to 50 ms, so a step takes 150 ms.
     - **Overlap:** send the gradients of finished layers while others still compute.
     - **Larger batch per worker:** synchronize less often, but watch convergence.

**Exam Watch-Out:** For old CPUs mixed with new GPUs on an unstable network, the expected answer is the **parameter server**. Add a staleness limit to protect accuracy.

---

### Question 31 (Week 12 — TensorFlow Distribution Strategies and Device Placement) [10 Marks]

**(a) Choose a TensorFlow strategy for: (i) one machine with 8 GPUs; (ii) a dense vision model that fits in GPU memory, on 20 machines; (iii) a recommender with 200 million users and 256-dimension FP32 embeddings, on 80 GB GPUs. (b) Fill in blanks [A] to [E]. This code runs on the second of two machines. (c) How does TensorFlow run one graph across devices?**

```python
os.environ["[A]"] = json.dumps({
    "cluster": {"worker": ["10.1.10.58:12345", "10.1.10.250:12345"]},
    "task": {"type": "worker", "index": [B]}})
strategy = tf.distribute.[C]()       # synchronous, many machines
with strategy.[D]():
    model = build_and_compile_model()

# Separate program: manual placement
with tf.device("/CPU:0"):
    a = tf.constant([[1.0, 2.0], [3.0, 4.0]])
with tf.device("[E]"):               # heavy math
    c = tf.matmul(a, a)
```

#### Answer

**Core Idea:** The strategy depends on where the model fits: one machine, a full copy on many machines, or too large to copy at all.

1. **(a) Strategy choice:**

| Case | Strategy | Reason |
|---|---|---|
| (i) | `MirroredStrategy` | Copies the model to every GPU in one machine. Updates are synchronous. |
| (ii) | `MultiWorkerMirroredStrategy` | Same idea across machines, with all-reduce over the network. |
| (iii) | `ParameterServerStrategy` | Shards the variables over servers. Workers usually run asynchronously. |

   - For (iii), the table needs 200 million × 256 × 4 bytes = **204.8 GB**. A mirrored strategy needs a full copy on each 80 GB GPU, so it runs out of memory.
   - With servers, a worker pulls only the rows for its batch and pushes back **sparse updates**.

2. **(b) Completed blanks:**

| Blank | Code | Reason |
|---|---|---|
| **[A]** | `TF_CONFIG` | Tells each machine the cluster layout and its own role. |
| **[B]** | `1` | Indexes start at 0. The `cluster` part is the same on every machine. |
| **[C]** | `MultiWorkerMirroredStrategy` | Synchronous training across machines. |
| **[D]** | `scope` | Variables created inside are mirrored on every replica. |
| **[E]** | `/GPU:0` | Matrix multiplication suits a GPU. |

3. **(c) Graph and device placement:**
   - A model is a **directed acyclic graph** of operations. TensorFlow assigns each operation to a device and cuts the graph into one **subgraph** per device.
   - It inserts a **Send** node and a **Recv** node wherever data crosses devices. Here, `a` moves from RAM to the GPU.
   - Mixing CPU and GPU operations in a tight loop creates hundreds of hidden transfers. Avoid such **chatty loops**.
   - If a device is missing, hard placement raises an error. **Soft placement** falls back to an available device.

---

## Unit 5: Stream Processing (Week 13)

### Question 32 (Week 13 — Batch vs Stream, Windows, Time, and Watermarks) [10 Marks]

**(a) Compare batch and stream processing. Why not move every workload to streaming? (b) Compare the three window types, and state when you need global state. (c) A player scores at 8:55 but the server receives it at 9:10. Which hourly leaderboard gets the score under event time and processing time? (d) A job uses 5-minute tumbling windows and a 10-minute watermark. The latest event time is 12:20. What happens to late events from 12:11 and 12:09?**

#### Answer

**Core Idea:** A stream never ends, so windows cut it into finite groups, and a watermark decides how long each group waits for late data.

1. **(a) Batch vs stream:**

| Aspect | Batch | Stream |
|---|---|---|
| **Data** | Bounded, static | Unbounded, in motion |
| **Latency** | Hours or days | Milliseconds to seconds |
| **Difficulty** | Volume | Velocity and changing state |
| **Example** | Quarterly dashboard | Card fraud check |

   - Streaming uses compute all day, and some work needs full history. Transit time between two PIN codes, for example, comes from all past shipments and stays valid for days.
   - **Rule:** start from the delay that the business can tolerate. Fraud needs under 1 second, but surge pricing can wait about 5 minutes.

2. **(b) Windows and state:**
   - **Tumbling:** fixed size, no overlap. Sales for each 5 minutes.
   - **Sliding:** fixed size, overlapping. The average of the last 10 minutes, updated every minute.
   - **Session:** closes after a gap with no activity. One website visit.
   - **Global state** lives as long as the stream. Use it for running totals, shopping carts, or customer history.

3. **(c) Two clocks:**
   - **Event time** (when it happened): the score counts in **8:00–9:00**, which is correct. Use it for billing and fraud. It needs more waiting.
   - **Processing time** (when it arrived): the score counts in **9:00–10:00**, which is wrong. It is simple and fast, so it suits live CPU monitoring.

4. **(d) Watermark:**
   - Watermark = latest event time − allowed delay = 12:20 − 10 min = **12:10**. Windows that end by 12:10 are closed.
   - **12:11** belongs to 12:10–12:15, which is still open: **counted**.
   - **12:09** belongs to 12:05–12:10, which is closed: **dropped**.
   - **Trade-off:** a longer delay catches more late data but holds more state in memory.

---

### Question 33 (Week 13 — Kafka and Storm Fraud Pipeline, and Delivery Semantics) [10 Marks]

**A bank finds card fraud in a nightly batch job, after the money is gone. (a) Design a streaming pipeline that blocks fraud before authorization, and explain the roles of Kafka and Storm. (b) After a brief network failure, a customer is charged twice. Trace the cause and give two fixes. (c) Compare the three delivery semantics, with a use case for each.**

#### Answer

**Core Idea:** Kafka keeps events safe, Storm acts on each one at once, and the delivery semantic decides what a failure costs you.

1. **(a) Pipeline:**

```mermaid
flowchart LR
  A["Payment gateway (producer)"] --> B["Kafka topic"]
  B --> C["Storm: score the swipe"]
  S["Global state: customer history"] --> C
  C --> D["Approve or reject"]
  D --> A
```

   - **Kafka stores.** Producers push events, **brokers** keep replicated copies on disk, and consumers read at their own pace. This **decouples** the systems. If Storm fails, the events are still safe.
   - **Storm processes.** A **topology** is a directed acyclic graph that runs until you stop it. **Spouts** read the stream from Kafka. **Bolts** filter, join, aggregate, or call the fraud model.
   - The decision returns to the gateway in **under 1 second**, before the payment is authorized.
   - To run 24×7, use a replication factor above 1, durable state, and autoscaling for spikes.
   - The same pattern supports dynamic pricing and ride-hailing arrival times.

2. **(b) Double charge under at-least-once delivery:**
   1. The node charges the card.
   2. The network fails before its acknowledgment (ACK) returns.
   3. The sender times out and sends the message again.
   4. The node charges the card again.
   - **Fix 1:** make processing **idempotent**. Check the transaction ID, and skip a payment that is already done.
   - **Fix 2:** use **exactly-once** processing.

3. **(c) Delivery semantics:**

| Semantic | Mechanism | Risk | Use case |
|---|---|---|---|
| **At-most-once** | Send once, no ACK check | Lost data | Live video calls |
| **At-least-once** | ACK, and resend on timeout | Duplicates | Sensor averages, notifications |
| **Exactly-once** | Read, process, and write in one atomic transaction | Latency and complexity | Billing |

   - **How exactly-once works:** **idempotent producers** make a resend harmless. **Two-phase commit** makes every step commit together or roll back. A **state store** records the transaction state.
   - Do not use exactly-once everywhere. It must track transactions, state, and rollbacks, so pay for it only where accuracy is critical.

---

### Question 34 (Week 13 — Lambda vs Kappa, and Structured Streaming Word Count) [10 Marks]

**(a) Compare the Lambda and Kappa architectures, and recommend one for a small team whose Kafka log keeps one year of events. (b) Fill in blanks [A] to [E] in this Spark word count. Windows are 10 seconds wide, and a new one starts every 5 seconds. (c) `hello` arrives at 12:00:03 and at 12:00:07. Give its count in each window.**

```python
lines = (spark.[A].format("socket")
    .option("host", "localhost").option("port", 9999)
    .option("includeTimestamp", True).load())

words = lines.select(
    [B](split(lines.value, " ")).alias("word"), lines.timestamp)

counts = (words.[C]("timestamp", "10 minutes")
    .groupBy(window("timestamp", "10 seconds", "[D]"), "word")
    .count())

query = (counts.writeStream.outputMode("[E]")   # print the full table
    .format("console").start())
query.awaitTermination()
```

#### Answer

**Core Idea:** Lambda runs batch and streaming side by side, while Kappa treats all data as one stream that you can replay.

1. **(a) Lambda vs Kappa:**

| Aspect | Lambda | Kappa |
|---|---|---|
| **Paths** | **Batch layer** (accurate, slow) and **speed layer** (fast, approximate), merged in a **serving layer** | One stream engine |
| **Correcting errors** | The next batch run overwrites them | Replay the Kafka log from the start |
| **Code** | Same logic written twice | One code base |
| **Best for** | Massive historical joins | Most new real-time systems |

   - Lambda's main weakness is this **code duplication**: two versions are costly to keep in sync.
   - **Recommendation: Kappa.** One code base suits a small team, and the log can replay a full year. Choose Lambda for heavy historical joins or history older than the log.

2. **(b) Completed blanks:**

| Blank | Code | Reason |
|---|---|---|
| **[A]** | `readStream` | Reads unbounded data. `read` loads a static dataset once. |
| **[B]** | `explode` | Makes one row for each word. |
| **[C]** | `withWatermark` | Sets how long Spark waits for late data. |
| **[D]** | `5 seconds` | The slide is shorter than the window, so windows overlap. |
| **[E]** | `complete` | Prints the whole result table at every trigger. |

3. **(c) Window trace:** each event falls in 10 / 5 = **2 windows**.

| Window | Events | Count |
|---|---|---|
| 11:59:55–12:00:05 | 12:00:03 | **1** |
| 12:00:00–12:00:10 | both | **2** |
| 12:00:05–12:00:15 | 12:00:07 | **1** |

**Exam Watch-Out:** `complete` mode keeps every old window, so the watermark drops nothing here. Use `update` or `append` to drop late data and free memory.
