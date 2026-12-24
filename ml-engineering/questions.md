# Machine Learning Model Engineering (MDS DF408): Structured Questions

The most important questions from Weeks 1 to 13, in teaching order. Each question joins related concepts into one idea. The exam has 4 questions of 10 marks: expect business scenarios, justified choices, and short calculations. Use Practice Mode to hide the answers and test yourself.

## Unit 1: ML Lifecycle, Inference, and Serving (Weeks 1–3)

### Question 1 (Week 1 — Notebook to Production and Failure Modes) [7 Marks]

**A telecom company has a churn model with 95% test accuracy, but it has stayed in a notebook for six months. Explain the role of the ML model engineer and trace the ML lifecycle that turns this model into a product. Then describe three ways in which the live model can still fail.**

#### Answer

**Core Idea:** A notebook model is a hypothesis tested on frozen data, while a product must keep working as data, traffic, and users change.

1. **Role of the ML Model Engineer:**
   - Data science asks, "Which model should we use?" Model engineering asks, "How do we run it safely every day?"
   - The engineer makes the model **usable** (an API or batch job), **reliable** (monitoring and rollback), and **scalable** (thousands of requests per second). The 95% score proves none of these.

2. **The ML Lifecycle Is a Loop:**
   - **Seven stages:** problem framing -> data collection and labelling -> feature engineering -> training and evaluation -> deployment -> monitoring -> retraining or deprecation.
   - **Framing comes first** because a good AUC is useless if no business metric moves, such as customers retained.
   - **Monitoring closes the loop.** Its signals start the next data and training cycle. Retrain when data or performance shifts. Deprecate when cost exceeds benefit.

3. **Three Production Failure Modes:** Most failures come from data and pipelines, not from the algorithm.

| Failure | What happens | Fix |
|---|---|---|
| **Training-serving skew** | Training fills missing income with the median, but the live service uses 0. The same customer gets different features. | Share one feature pipeline or feature store |
| **Stale model** | A demand model trained in 2019 still decides in 2023. The code is unchanged, but the input distribution moved (**data drift**). | Monitor drift and set a retraining trigger |
| **Feature outage** | An income feed fails, and the model scores the default 0 for 6 hours. | Data-quality checks, missing-value alerts, safe fallback |

- **Why these failures are dangerous:** They are often **silent**. The API returns 200 and latency looks normal, but the predictions are wrong. So the team must monitor data and predictions, not only system health.

**Exam Watch-Out:** The slides and the live class use "model skew" when training data and production data differ. The usual name is **data drift**. In **training-serving skew**, the feature code differs, so it can appear on day one. More model tuning does not fix it.

---

### Question 2 (Week 1 — MLOps vs DevOps and Production Constraints) [8 Marks]

**An insurer with a strong DevOps team trains its ML models by hand on laptops, so nobody can tell an auditor which model rejected a claim. Explain why DevOps alone is not enough, what MLOps must version and automate, and which five constraints a production model must meet. Then calculate the trade-off between Model A (94.0% accuracy, $0.0002 per prediction) and Model B (95.5%, $0.0008) for 3 million predictions a day.**

#### Answer

**Core Idea:** Normal software changes only with its code, but an ML system also changes with its data, so MLOps = DevOps + data + models.

1. **Why DevOps Alone Is Not Enough:**

| Aspect | DevOps | MLOps |
|---|---|---|
| **What changes behaviour** | Code | Code, data, labels, and model |
| **Flow** | Build, test, deploy, operate | Data, train, deploy, monitor, retrain |
| **Monitoring** | Application and infrastructure | Also drift and prediction quality |
| **CI checks** | Code tests | Also data tests, and "does it beat the baseline?" |

2. **What MLOps Adds:** Its three pillars are **automation**, **quality assurance**, and **governance**.
   - **Version everything together:** code and config in **Git**, data in **DVC**, and experiments and models in **MLflow**.
   - **Automate one reproducible pipeline:** validate data -> build features -> train and evaluate -> package and deploy. The same inputs then give the same model.
   - **Answer the auditor:** Log the model version with every prediction. A rejected claim then leads to one model, its data, and its settings.

3. **Five Production Constraints:**
   - **Latency:** P95 and P99 must stay inside the time limit.
   - **Throughput:** The system must survive **peak** requests per second, not the average.
   - **Cost:** A small price per prediction grows with volume.
   - **Reliability:** A 99.99% uptime target leaves an **error budget** of about 4.3 minutes in 30 days. If the model is down or slow, **fall back** to a simple rule or cached result.
   - **Compliance and privacy:** Rules such as GDPR limit where personal data is stored and what is logged. Decisions must be explainable to an auditor.

4. **The Cost, Latency, and Accuracy Trilemma:** Better accuracy or speed usually costs more.
   - **Model A:** 3,000,000 x $0.0002 = **$600 per day**.
   - **Model B:** 3,000,000 x $0.0008 = **$2,400 per day**, which is $1,800 more.
   - **Extra correct predictions:** 1.5% x 3,000,000 = 45,000 per day, so each one costs $1,800 / 45,000 = **$0.04**.
   - **Decision rule:** Choose B only if one extra correct prediction earns more than $0.04 **and** B meets the latency limit at peak.

---

### Question 3 (Week 2 — Batch, Online, and Streaming Inference) [7 Marks]

**A manufacturer has three needs: warn of machine failure from vibration sensors that run all day, score 2 million spare parts every Sunday, and identify a part from one uploaded photo in under 200 ms. Compare batch, online, and streaming inference, choose a pattern and hardware (CPU, GPU, TPU, or edge accelerator) for each need, and explain the main risk of each pattern.**

#### Answer

**Core Idea:** The model function is the same in all three patterns; what changes is who is waiting and how the data arrives.

1. **Comparison:**

| Aspect | Batch | Online | Streaming |
|---|---|---|---|
| **Trigger** | Schedule (Airflow, cron) | A user or system request | Continuous event flow |
| **Latency** | Minutes to hours | Milliseconds | Sub-second, continuous |
| **Key metrics** | Job time, rows per second | P95, P99, error rate | Event-to-action latency, lag |
| **Output** | Table or file for later | Direct reply to the caller | Alert, dashboard, other service |
| **Complexity** | Low | Moderate | High |

2. **Choices:** The shape of the workload decides both the pattern and the hardware.
   - **Spare parts: batch on a CPU.** Nobody waits, so the job can use cheap off-peak hours. A CPU suits a light model or low request volume.
   - **Photo: online on a GPU.** One technician is blocked until one answer returns. Image models need its parallel matrix computation.
   - **Sensors: streaming.** Events never stop. The path is sensors -> Kafka -> Flink or Spark Streaming -> model -> alert. If the signal is weak, run a **compressed** model on an **edge accelerator**, because the device has little memory and battery power.
   - **TPU: not needed here.** It is built for tensor operations at very large scale, such as web-scale search ranking.

3. **The Price of Fresher Answers:**
   - **Batch goes stale.** Predictions do not change between runs.
   - **Online can cascade.** One slow dependency causes retries, then timeouts in other services. Protect it with timeouts, **circuit breakers**, and a fallback answer.
   - **Streaming is hard to operate.** It keeps state and time windows, and runs 24/7. If events arrive faster than processing, **lag** grows and creates **back-pressure**.

4. **Decision Rule:**
   - Use batch if an answer that is hours old is acceptable, online when a caller waits, and streaming only when continuous events need a fast reaction.
   - **Hybrid** is common: compute heavy features and candidates in batch, then rank them with a light online model.

**Exam Watch-Out:** The live class says that one failure can fail the whole batch. A good job isolates bad records, but a failed **job** can delay the whole batch.

---

### Question 4 (Week 2 — Latency, Throughput, and Dynamic Batching) [10 Marks]

**A search-ranking service promises a p95 of 200 ms or less. Ten requests take 47, 48, 49, 50, 51, 52, 53, 55, 190, and 610 ms. Its GPU runs batches of up to 32 requests, one after another, in 20 ms each.**

**(a) Calculate the average, p50, and p95 (linear interpolation), and judge the Service-Level Agreement (SLA). (b) Calculate the maximum throughput, and the time to fill a batch at 200 requests per second. (c) Explain how batching trades latency for throughput, and how to control it.**

#### Answer

**Core Idea:** Users feel the slowest requests, while the GPU works best with full batches, so serving must balance the tail against throughput.

1. **Part (a): Percentiles and SLA**
   - **Average:** 1,205 / 10 = **120.5 ms**.
   - **Position rule:** 1 + (p / 100) x (n - 1), on sorted values.
   - **p50:** position 5.5, so (51 + 52) / 2 = **51.5 ms**.
   - **p95:** position 9.55, so 190 + 0.55 x (610 - 190) = **421 ms**.
   - **Result:** 421 ms is above 200 ms, so the service **misses the SLA**.
   - **Why not use the average?** It looks safe at 120.5 ms, but it hides the two slow requests. An SLA is a committed target, so it uses **tail latency** (p95 or p99).

2. **Part (b): Batching capacity**
   - **Batches per second:** 1,000 / 20 = 50.
   - **Maximum throughput:** 50 x 32 = **1,600 requests per second**, if every batch is full.
   - **Fill time at low traffic:** 32 / 200 = 0.16 s = **160 ms**. The first request waits 8 times longer than the compute time.

3. **Part (c): The trade-off**
   - **Terms:** **Latency** is the time for one request. **Throughput** is requests completed per second.
   - **Why batching helps:** One pass serves many inputs, so they share the fixed overhead.
   - **Dynamic batching:** The server collects requests until the batch is full **or a max-wait timeout** passes, such as 10 ms. At 200 requests per second, 10 ms collects only about 2 requests, but latency stays low.
   - **Continuous batching:** For LLMs, a finished request frees its slot at once. Static batching waits for the longest request.
   - **Choose batch size by measurement:** A CPU test scored 1,000 texts. One-by-one took 61.55 s, batch 2 took 81.84 s, and batch 64 took 37.92 s. **Padding** made batch 2 slower. Increase the size until throughput stops improving, memory runs out, or p95 breaks the SLA.

**Exam Watch-Out:** p95 means that 95% of **requests** (not users) finish at or below that time. The live class treats dynamic and continuous batching as the same, but they differ.

---

### Question 5 (Week 3 — Serving Layer and Hosting Patterns) [7 Marks]

**A retailer runs one application that holds the web store, a 1 GB fraud model, and a 5 GB ranking model. Fraud traffic now needs 4 copies, but ranking needs only 1. Explain what a serving layer does, compare monolithic, microservice, and serverless hosting, and use the memory cost to recommend a design.**

#### Answer

**Core Idea:** The serving layer turns a model file into a dependable service, and the hosting pattern decides what scales and fails together.

1. **What the Serving Layer Does:**
   - **Artifact vs service:** `model.pkl` is passive. A **model service** is a running process with endpoints such as `POST /predict`, a health check, and monitoring.
   - **Request path:** client -> **API gateway** (authentication, rate limits, routing) -> **model server** (validate, transform, predict, post-process) -> response. Versioned models come from a **model repository**.
   - **Two design rules:** Load the model **once at startup**, because loading can take seconds or minutes. Validate input against a **schema**, so bad data gets a clear 4xx error instead of a crash.

2. **Hosting Patterns:**

| Aspect | Monolith | Microservices | Serverless |
|---|---|---|---|
| **Scaling unit** | Whole application | Each service | Each request, down to zero |
| **Release and failure** | Released together; one bug can stop everything | Released alone; failures stay isolated | Packaged as a function; the provider runs the servers |
| **Operational burden** | Lowest | Highest | Lowest |
| **Main cost** | Wasted resources at scale | Network hops, many deployments, tracing | **Cold start**, memory and GPU limits |
| **Best for** | Small team, 1 or 2 models | Many models and teams | Small models, rare bursts |

3. **Memory Calculation:**
   - **Monolith:** every copy holds both models, so 4 x (1 + 5) = **24 GB**.
   - **Microservices:** 4 x 1 + 1 x 5 = **9 GB**.
   - **Saving:** 15 GB, or **62.5%**.

4. **Recommendation:**
   - Split the models into **microservices**. Fraud can then scale and release without copying the ranking model.
   - Serverless does not suit the 5 GB model, because of its resource limits and slow cold starts. It fits a small invoice model with a few bursts each week.
   - **Hybrid** mixes patterns, such as always-on services for steady traffic and serverless for bursts.
   - A monolith is still the right start for a proof of concept. Split it when models become heavy, traffic grows unevenly, or teams need independence.

---

### Question 6 (Week 3 — REST vs gRPC, Sync vs Async, and Serving Frameworks) [7 Marks]

**A travel platform offers a fare model to partner websites, calls it thousands of times per second from its own booking service, and also scores uploaded files of 5 million rows. Compare REST with gRPC, and choose a protocol and a synchronous or asynchronous style for each client. Then recommend a serving framework if the platform hosts TensorFlow, PyTorch, and ONNX models on one GPU server.**

#### Answer

**Core Idea:** Who calls decides the protocol, how long the work takes decides the calling style, and the model formats decide the framework.

1. **REST vs gRPC:**

| Aspect | REST with JSON | gRPC with Protocol Buffers |
|---|---|---|
| **Payload** | Readable text, larger | Compact binary, smaller |
| **Contract** | Loose, documented with OpenAPI | Strongly typed `.proto` file |
| **Transport** | HTTP request and response | HTTP/2, persistent and multiplexed |
| **Streaming** | Limited | Native, both directions |
| **Strength** | Any client can call and debug it | Low latency at high volume |

2. **Choice for Each Client:**
   - **Partner websites: REST, synchronous.** Partners use many languages, so easy integration matters more than speed.
   - **Booking service: gRPC, synchronous.** The company controls both sides. Fast serialization helps at this volume, and the typed contract catches breaking changes early.
   - **5-million-row file: asynchronous.** The work takes minutes, so a waiting caller would time out.
     1. The client submits the file and gets a **job ID** at once.
     2. The job waits in a **queue** (SQS, Kafka, RabbitMQ), which also absorbs peaks.
     3. A **worker** scores the rows and stores the result.
     4. The client **polls** the job status or receives a **webhook**.

3. **Serving Frameworks:**
   - **TensorFlow Serving:** a proven server for TensorFlow-only teams.
   - **TorchServe:** for PyTorch-first teams (check its maintenance status).
   - **BentoML:** quick packaging of any Python model into an API.
   - **Triton (NVIDIA):** mixed formats, concurrent models, and dynamic batching on GPUs. **Choose Triton here.**
   - **Risk of sharing one server:** a busy model can starve the others (**noisy neighbour**). Set limits for each model, or move the busy one to its own service.

**Exam Watch-Out:** REST is an architectural **style** (Representational State Transfer), not a transport protocol. Synchronous or asynchronous is a separate choice from REST or gRPC.

---

### Question 7 (Week 3 — Blue-Green, Canary, and A/B Testing) [8 Marks]

**A payments company replaces fraud model v1 with v2. Its guardrails allow v2 an error rate at most 0.10 percentage points (pp) above v1, and a p95 latency at most 15% above v1. Compare blue-green, canary, and A/B testing, then use the data to decide what to do after each canary stage.**

| Stage | Version | Requests | Errors | p95 |
|---|---|---|---|---|
| 5% | v1 | 190,000 | 760 | 120 ms |
| 5% | v2 | 10,000 | 47 | 135 ms |
| 25% | v1 | 150,000 | 600 | 120 ms |
| 25% | v2 | 50,000 | 225 | 141 ms |

#### Answer

**Core Idea:** Offline tests cannot prove live safety, so a new version earns traffic in steps and keeps a fast way back.

1. **Comparison:**

| Aspect | Blue-green | Canary | A/B test |
|---|---|---|---|
| **Question** | Can we switch and return fast? | Is it **safe**? | Is it **better**? |
| **Traffic** | All moves at once to green | 5%, 25%, 50%, 100% | Fixed split for a planned time |
| **Watches** | Smoke and load tests before the switch | Errors, latency, resource use | Conversion, revenue, significance |
| **Rollback** | Near-instant, back to warm blue | Set v2 to 0% | End the test |
| **Weakness** | Two full environments, and all users exposed | Slower release | Needs time and enough traffic |

2. **Stage 5%:**
   - **Error rates:** 760 / 190,000 = 0.40%, and 47 / 10,000 = 0.47%. The change is **+0.07 pp**: pass.
   - **p95:** 135 / 120 = 1.125, so **+12.5%**: pass.
   - **Decision: advance to 25%.**

3. **Stage 25%:**
   - **Error rates:** 600 / 150,000 = 0.40%, and 225 / 50,000 = 0.45%. The change is **+0.05 pp**: pass.
   - **p95:** 141 / 120 = 1.175, so **+17.5%**: **breach**.
   - **Decision: roll v2 back to 0%** and fix its latency. One breach is enough.

4. **What the Numbers Teach:**
   - The latency problem crossed the limit only at 25%. This is why the ramp pauses and checks at every step, and why the 5% stage limits the **blast radius**.
   - Run the canary **before** the A/B test. Business value means nothing if the version can break production.
   - Choose blue-green for a critical change that needs an instant switch, if the company can pay for two environments.

**Exam Watch-Out:** Percentage points are not percent. A rise from 0.40% to 0.47% is +0.07 pp, but it is a relative rise of 17.5%.

---

### Question 8 (Week 3 — Autoscaling and Capacity Sizing) [10 Marks]

**A food-delivery app serves a delivery-time model. Each server handles one request at a time in 50 ms, and peak traffic is 530 requests per second.**

**(a) Calculate the servers needed at peak, with 25% headroom, and again after optimization cuts each request to 40 ms. (b) An autoscaler with a 60% CPU target sees 6 replicas at 85% CPU: calculate the desired replicas. (c) Compare horizontal with vertical scaling, and explain which triggers to use and why ML models scale slowly.**

#### Answer

**Core Idea:** Capacity is the work one server can finish per second; size for the peak plus headroom, then let autoscaling follow demand.

1. **Part (a): Capacity Sizing**

| Step | 50 ms per request | 40 ms per request |
|---|---|---|
| **One server** | 1,000 / 50 = 20 requests/s | 1,000 / 40 = 25 requests/s |
| **At peak (530)** | 26.5, round up to **27** | 21.2, round up to **22** |
| **With headroom (530 x 1.25 = 662.5)** | 33.125, round up to **34** | 26.5, round up to **27** |

   - **Always round up**, because 26 servers cannot carry a load of 26.5.
   - **Headroom** covers spikes, and also a server that fails or restarts during a release.
   - **Optimization is a scaling tool:** 20% less time per request saves 7 servers.

2. **Part (b): Desired Replicas**
   - **Formula:** `desired = ceil(current replicas x current metric / target metric)`
   - **Calculation:** ceil(6 x 85 / 60) = ceil(8.5) = **9 replicas**.

3. **Part (c): Scaling Direction**
   - **Horizontal** adds replicas. It suits an online API with changing traffic, and it survives the loss of one replica.
   - **Vertical** gives one machine more CPU, memory, or GPU. It suits a model that does not fit in memory. It has a hardware limit, and it often needs a restart.
   - **For this app:** scale horizontally, because demand follows meal times.

4. **Part (c): Triggers and Slow Scaling**
   - **Triggers:** CPU or GPU use, requests per second, P95 latency, and queue length for asynchronous jobs. Combine them, because CPU can look normal while a GPU or a queue is full.
   - **Cold start:** A new replica must load a large model, which can take seconds or minutes. A spike can arrive first.
   - **Fix:** Keep a **minimum of warm replicas** and scale on early signals. Set a **maximum** to stop runaway cost.
   - **Trade-off:** Too few replicas cause timeouts, while too many pay for idle machines.

---

### Question 9 (Week 3 — FastAPI, Docker, and Kubernetes Canary Code) [10 Marks]

**A wine retailer serves a classifier with FastAPI, packs it with Docker, and sends about 10% of traffic to v2 on Kubernetes, with 10 pods in total. Fill in blanks `[A]` to `[H]`, then explain how the three layers work together.**

```python
model = joblib.load("model.pkl")
app = FastAPI()

class PredictionRequest([A]):
    feature_1: float
    feature_2: float

@app.[B]("/predict")
def predict(r: PredictionRequest):
    x = np.array([C])
    return {"prediction": model.predict(x)[0].item()}
```

```
FROM python:3.12-slim
WORKDIR /app
COPY [D] .
RUN pip install --no-cache-dir -r requirements.txt
COPY model.pkl app.py ./
CMD ["uvicorn", "app:app", "--host", "[E]", "--port", "8000"]
```

```yaml
# Deployments: every pod has app: wine-classifier and version: v1 or v2
wine-classifier-v1: { replicas: [F] }
wine-classifier-v2: { replicas: [G] }
# Service
selector: { [H] }
ports: [{ port: 80, targetPort: 8000 }]
```

#### Answer

**Core Idea:** FastAPI gives the model a checked interface, Docker makes it run the same everywhere, and Kubernetes controls the copies of each version.

| Blank | Code | Reason |
|---|---|---|
| **`[A]`** | `BaseModel` | Pydantic validates the request; bad types get HTTP 422 |
| **`[B]`** | `post` | The client sends features in a JSON body |
| **`[C]`** | `[[r.feature_1, r.feature_2]]` | scikit-learn expects 2D input: one row, two features |
| **`[D]`** | `requirements.txt` | Dependencies come before code, so Docker reuses the cached layer when only `app.py` changes |
| **`[E]`** | `0.0.0.0` | Listens on all interfaces; `127.0.0.1` is reachable only inside the container |
| **`[F]`** | `9` | Nine of ten pods take about 90% of traffic |
| **`[G]`** | `1` | One pod takes about 10% |
| **`[H]`** | `app: wine-classifier` | Matches both versions; adding `version: v1` would hide v2 |

1. **How the Layers Work Together:**
   - **Load once:** `joblib.load` is outside `predict`, so it runs at startup and all requests share the model.
   - **Image vs container:** An image is a read-only template, and a container is a running instance of it.

   ```bash
   docker build -t wine-classifier:v2 .
   docker run -d -p 8080:8000 wine-classifier:v2   # host:container
   ```

   - **Readiness probe:** Kubernetes calls `/health` and sends traffic only after the pod is ready, so users do not reach an unloaded model.

2. **Canary Decision:**
   - Suppose a load test gives a p95 of 4.3 ms for v1 and 11.1 ms for v2. That is 11.1 / 4.3 = 2.58, a rise of **158%** with equal accuracy. **Do not promote v2.**
   - **Rollback:** `kubectl scale deployment wine-classifier-v2 --replicas=0`
   - The replica split is only **approximate**. An exact share needs an ingress controller or a service mesh.

---

## Unit 2: MLOps Pipelines, Monitoring, and Retraining (Weeks 4–6)

### Question 10 (Week 4 — Deployment Pipeline and CI/CD for ML) [6 Marks]

**A payments team copies `model.pkl` to the server by hand, and a renamed column recently broke training after six hours. Design a deployment pipeline with the output of each stage. Explain why classic CI/CD is not enough for ML, state what should run on a code change and on new data, and list what a model must pass before production.**

#### Answer

**Core Idea:** Software behaviour depends on code, but ML behaviour depends on code, data, and model, so a pipeline must check all three before release.

1. **Pipeline Instead of Manual Steps:** An automated pipeline is repeatable and auditable, because each stage has a clear input and output.

| Stage | Output |
|---|---|
| **Prepare data** | Clean, versioned dataset with train, validation, and test splits |
| **Train** | Model file and training metrics |
| **Evaluate** | Evaluation report, such as AUC against the baseline |
| **Package** | Docker image or model bundle |
| **Deploy** | Running service and a registered production version |

2. **Why Classic CI/CD Is Not Enough:**
   - Classic **CI (Continuous Integration)** tests every code change, and **CD (Continuous Delivery)** releases the tested build.
   - In ML, the same code behaves differently when a feature disappears or a distribution shifts. ML therefore adds three checks:
     - **Schema test:** Are the columns, types, and ranges correct?
     - **Distribution test:** Does the data look like the training data?
     - **Model validation test:** Does the model meet or beat the baseline on a hold-out set?

3. **Hybrid Setup, with Two Triggers:**

| Trigger | What runs |
|---|---|
| **Code change** | Linting, unit and integration tests, image build, and a smoke training run |
| **New data or scheduled retrain** | Data checks, full training, baseline comparison, and registration as a candidate |

   - Deploy only when **both** flows pass.
   - CI must **fail fast**. The schema test finds the renamed column in minutes. The **smoke training run** uses a tiny subset for a few steps, to prove that the script runs end to end before the six-hour job.

4. **CD Promotion:** CD promotes a **bundle**: the model, its metrics, and its code and config version.
   - **Gates:** the model must meet a minimum threshold (such as AUC of at least 0.85), beat the current baseline, and pass data and fairness checks (no large drop on a critical segment).
   - One failed gate blocks promotion, even if training succeeded.
   - **Path:** staging, then integration tests, then a canary or blue-green release, then full production.

---

### Question 11 (Week 4 — Reproducibility, Lineage, and MLflow Tracking) [10 Marks]

**A regulator asks a hospital how risk model v7 was trained, but its data scientist has left. Explain which artefacts and lineage links answer this, and how to make training reproducible. Then fill in blanks `[A]` to `[E]` in the training script.**

```python
df = pd.read_csv(config["data"]["path"])
if list(df.columns) != EXPECTED_COLUMNS or df.isnull().sum().sum() > 0:
    sys.exit([A])                      # data quality gate

with mlflow.[B]():
    mlflow.[C](config["parameters"])
    model = train_model(df)
    mlflow.[D]({"accuracy": 0.95, "recall": 0.91})
    mlflow.sklearn.[E](model, "model")
```

#### Answer

**Core Idea:** If every input and output of a run is versioned and linked, the team can explain, rebuild, or roll back any model.

1. **Artefacts and Lineage:**
   - An **ML artefact** is anything that a pipeline stage uses or produces. The four groups are **code and config**, **data snapshots**, **models**, and **metrics and reports**.
   - **Lineage** is the recorded chain from a model back to everything that produced it. For v7, it links the Git commit, config file, data version, run ID, and evaluation report. This chain is the regulator's answer.

2. **Reproducibility:** The same code, config, and data give the same model, within acceptable randomness. Each input needs its own control:
   - **Code:** store the Git commit ID with each run.
   - **Data:** version the snapshot with DVC or LakeFS.
   - **Environment:** pin library versions and Docker images.
   - **Randomness:** fix the seeds.
   - **Settings:** keep them in a config file, so a new run needs no code edit.

3. **Completed Code:**

| Blank | Code | Reason |
|---|---|---|
| **`[A]`** | `1` | A non-zero exit code means failure, so bad data never reaches training |
| **`[B]`** | `start_run` | Opens one run with a unique ID |
| **`[C]`** | `log_params` | Saves the settings, so that runs can be compared |
| **`[D]`** | `log_metrics` | Saves the results of this run |
| **`[E]`** | `log_model` | Links the exact model to the run |

4. **Tracker vs Registry:** An **experiment tracker** records every run and answers "What did we try?" A **model registry** manages named versions and answers "Which version is live?" MLflow provides both.

**Exam Watch-Out:** `log_model` stores the model inside the run only. To create a registry version, also call `mlflow.register_model`.

---

### Question 12 (Week 5 — ML Monitoring Layers and Observability) [6 Marks]

**A bank's loan model returns 0.1% errors at a p95 latency of 45 ms, but its recall has fallen from 91% to 63%. The operations team says that the service is healthy. Diagnose the problem, describe the three layers of ML monitoring, and differentiate logs, metrics, and traces.**

#### Answer

**Core Idea:** System health is not model health; a service can be fast and error-free while its predictions are wrong.

1. **Diagnosis:** The **system is healthy, but the model is broken**. This is a **silent failure**: the API returns valid responses that contain wrong decisions. System monitoring sees only latency, errors, and CPU, so it raises no alarm. The bank keeps making bad loan decisions until someone measures recall.

2. **Three Monitoring Layers, Checked from the Bottom Up:**

| Layer | Question | Example metrics |
|---|---|---|
| **1. System and API** | Is the service working? | p95 and p99 latency, 5xx errors, requests per second, CPU, memory |
| **2. Data and features** | Is the input sane and stable? | Schema, missing rate, value range, number of categories, drift score |
| **3. Predictions and business** | Are the outputs accurate, useful, and fair? | Recall, AUC, recall by segment, score histogram, business KPIs |

   - Each layer depends on the one below it. If the null rate of income jumps in layer 2, recall falls later in layer 3.
   - Check **segments** too. An overall accuracy of 85% can hide a recall of 50% in one region.
   - Labels often arrive late. Until then, the **score histogram** is the early proxy for performance.

3. **Three Pillars of Observability:**

| Pillar | What it holds | Question it answers | Tool |
|---|---|---|---|
| **Logs** | One record for each prediction | What happened in this request? | ELK, CloudWatch |
| **Metrics** | Aggregated numbers over time | What is the trend? | Prometheus |
| **Traces** | The path of one request, split into spans | Which step was slow? | Jaeger, OpenTelemetry |

4. **Why the Prediction Log Matters Most:** Log the request ID, timestamp, model version, privacy-safe features, score, decision, and latency. Add the true label when it arrives. Layer 3 metrics are computed from this log, and it lets the team compare segments and model versions.

**Exam Watch-Out:** If system metrics are green and nobody measures prediction quality, the correct verdict is "cannot tell", not "the model is fine".

---

### Question 13 (Week 5 — Drift Types, Detection Tests, and PSI) [10 Marks]

**An insurer's customers are changing, but its model is not. Compare the three types of drift, and choose a detection test for a continuous, a categorical, and a score feature. Then calculate the PSI of customer age, and state the action. Bands: below 0.1 stable, 0.1 to 0.2 watch, above 0.2 act.**

| Age bin | Expected (training) | Actual (production) |
|---|---|---|
| Low | 50% | 30% |
| Medium | 30% | 30% |
| High | 20% | 40% |

#### Answer

**Core Idea:** Drift means that the world changed but the model did not; the type of drift decides how early you can see it.

1. **Three Types of Drift:**

| Type | What changes | Example | Labels needed? |
|---|---|---|---|
| **Covariate (data) drift** | Inputs, `P(X)` | A new region brings younger customers | No |
| **Label drift** | Outcome mix, `P(Y)` | Fraud rate doubles in the holidays | Yes |
| **Concept drift** | Link from input to label, `P(Y given X)` | Fraudsters change their tactics | Yes; hardest to detect |

   - Covariate drift is the **early warning**, because you can confirm it without labels.

2. **Choosing the Test:**
   - **Continuous (amount): KS (Kolmogorov–Smirnov) test.** It measures the largest gap between two cumulative curves, without bins. On millions of rows, even a tiny gap gives p < 0.05, so read the gap D together with p.
   - **Categorical (device type): chi-square test.** It compares production counts (observed) with the counts expected from training.
   - **Model score: PSI (Population Stability Index) and Jensen–Shannon divergence.** Both compare whole distributions. PSI is easy to explain to business users, but it depends on the bins.

3. **PSI Calculation:** PSI = sum of (Actual − Expected) × ln(Actual ÷ Expected)
   - Low: (0.30 − 0.50) × ln(0.60) = −0.20 × −0.5108 = 0.1022
   - Medium: (0.30 − 0.30) × ln(1) = 0
   - High: (0.40 − 0.20) × ln(2) = 0.20 × 0.6931 = 0.1386
   - **PSI = 0.1022 + 0 + 0.1386 = 0.2408, or about 0.24**

4. **Action:** 0.24 is above 0.2, so this is major drift. **Investigate first:** is it a real customer change, a pipeline bug, or a season? Retrain only if the change is real and the new data is valid.

**Exam Watch-Out:** Course sources use both 0.2 and 0.25 as the "act" limit. Use the bands in the question, or state yours.

---

### Question 14 (Week 5 — From Drift Alert to Action) [6 Marks]

**At 02:07, a fraud model's alert shows a PSI of 0.31 on `merchant_type` (limit 0.25) and a recall of 74% (baseline 88%). The feature pipeline was deployed three hours earlier. Decide what the on-call engineer should do. Then explain how SLOs, good alert rules, dashboards, and Prometheus support this response.**

#### Answer

**Core Idea:** An alert means "stop and look"; the investigation, not the alert, decides the action.

1. **Detect, Investigate, Decide:**
   - **Detect:** Input drift and a 14-point recall drop appear together, so this is not noise.
   - **Investigate:** The recent deployment is the main suspect. Check the schema, encoding, and number of categories in `merchant_type`.
   - **Decide:** **Roll back the feature pipeline**, and confirm that PSI and recall recover. Retrain only if the new categories are real and the pipeline is correct.
   - Do not raise the limit. That silences the alert, but the bank still misses fraud.

2. **SLOs Come First:** Start from the bad outcomes, and turn each one into a measurable **SLO (Service Level Objective)**. Examples are p95 below 200 ms, AUC of at least 0.80, and PSI below 0.2 on key features. Alert when an SLO is breached.

3. **Rules That Avoid Alert Fatigue:**
   - Fire on a **sustained** problem, such as a rolling average over 3–5 windows, not on one spike.
   - Set stricter limits for important features, and group related signals into one incident.
   - Give every alert an owner and a **runbook**: its meaning, common causes, checks, and next actions.

4. **Dashboard vs Alert:** A dashboard is **pull**: people look when they choose. An alert is **push**: the system calls a person. Build one main dashboard for each important model, with system, data, and prediction blocks.

5. **Prometheus in Brief:** The model service exposes `/metrics`, and Prometheus **scrapes** it at a fixed interval, such as 15 seconds. Grafana draws the dashboards.

| Metric type | Behaviour | Use |
|---|---|---|
| **Counter** | Only goes up | Predictions served, errors |
| **Gauge** | Goes up or down | PSI, AUC, recall |
| **Histogram** | Counts values in buckets | Latency, to calculate p95 and p99 |

   - An hourly drift job ends before a scrape can reach it. It pushes its result to the **Pushgateway**, which Prometheus then scrapes.

---

### Question 15 (Week 6 — Retraining Triggers, Label Lag, and Cadence) [6 Marks]

**A lender's credit model starts to degrade on 10 April. Labels arrive after 90 days, and the model makes 2,000 decisions each day. Compare the four retraining triggers, calculate the cost of waiting for labels, and recommend a retraining cadence. When is retraining the wrong response?**

#### Answer

**Core Idea:** Every trigger is blind to something, so combine them, and diagnose the cause before you retrain.

1. **Why Models Degrade:** The model stays the same, but user behaviour, the outcome mix, upstream pipelines, and business rules change.

2. **Four Retraining Triggers:**

| Trigger | Fires when | Blind spot |
|---|---|---|
| **Performance-based** | A key metric breaks its SLO, such as AUC below 0.80 | Must wait for labels |
| **Data drift** | Inputs shift, such as PSI above 0.2 | Drift does not prove that performance fell |
| **Time-based (scheduled)** | A calendar date arrives | Ignores model health; misses sudden drift between runs |
| **Policy or product change** | A regulation bans a feature, or a new market opens | Metrics can still look good, so people must report it |

3. **Label Lag Calculation:**
   - Earliest detection = start of degradation + label delay = 10 April + 90 days = **9 July**.
   - Decisions made before detection = 2,000 × 90 = **180,000 decisions**.
   - A performance trigger alone is too slow here. Add label-free signals: input drift and a shift in the score distribution. In fraud, labels arrive within days, so a performance trigger works well.

4. **Cadence: Choose Hybrid.**
   - **Scheduled** retraining is simple and has a predictable cost, but it can retrain without need.
   - **Event-driven** retraining reacts quickly, but it needs good monitoring and can miss slow drift.
   - **Hybrid** reacts to events and keeps a minimum schedule, such as monthly for credit. It must block duplicate runs when both fire together.

5. **When Retraining Is Wrong:**
   - **Pipeline bug:** the null rate of income jumps to 15% after a schema update. Fix the pipeline, because training on broken data makes the model worse.
   - **Changed labelling rules:** investigate first, because the evaluation may be wrong, not the model.
   - **Retrain** when fresh labels confirm the drop, the pipeline is unchanged, and there is enough new data.

---

### Question 16 (Week 6 — Champion vs Challenger and Safe Rollout) [10 Marks]

**A payments company retrains its fraud model and wants to release it today. Trace the retraining pipeline with its pre-release tests, and use the table to decide whether to promote the challenger (SLO: p95 of at most 120 ms). Then compare backtesting, shadow testing, and A/B testing, and give the rollout order for a model that passes.**

| Metric | Champion | Challenger |
|---|---|---|
| AUC | 0.85 | 0.87 |
| Recall, new customers | 0.71 | 0.62 |
| p95 latency | 90 ms | 130 ms |

#### Answer

**Core Idea:** A challenger must earn its place: first against the champion offline, then on live traffic with little user risk.

1. **Retraining Pipeline:**
   1. Take a versioned **data snapshot**, with the same feature logic as production.
   2. **Train** several candidates on that snapshot.
   3. **Evaluate** them against the **champion** (the live model) on the same held-out data.
   4. **Register** the winner, and test it in staging:
      - **Integration tests** (does it work in the pipeline?): feature shapes and nulls, model loading, API contract, and p95 under load.
      - **Inference tests** (does it behave correctly?): **smoke** (known inputs give known labels), **invariance** (an irrelevant change does not flip the result), **directional** (a higher amount raises the fraud score), and **minimum functionality** (probabilities in 0 to 1, nulls handled).
      - The directional test catches a $5,000 payment that scores lower than a $50 one.
   5. **Roll out** gradually, and monitor.

2. **Promotion Decision:**
   - AUC: 0.87 − 0.85 = +0.02. **Pass.**
   - New-customer recall: 0.71 − 0.62 = 0.09, a 9-point drop. **Fail.**
   - Latency: 130 ms is 10 ms above the SLO. **Fail.**
   - **Reject the challenger.** A better average cannot hide harm to one segment or a broken SLO.

3. **Three Ways to Collect Evidence:**

| Method | How it works | User risk | Limitation |
|---|---|---|---|
| **Backtest** | Replays historical data | None | Assumes that the past looks like the future |
| **Shadow** | Both models get live traffic; only the champion answers | None | About 2 times the compute, and no business outcome |
| **A/B test** | Splits real users between the models | Some | Needs traffic and time for statistical significance |

4. **Order for a Model That Passes:** backtest, shadow, **canary** (5–10% of traffic), A/B test if business proof is needed, then full rollout.
   - Offline tests cannot show how users react.
   - Blue-green can make the final switch: instant rollback, but two environments.

**Exam Watch-Out:** Canary and A/B testing both split traffic. Canary asks "Is it safe?", and A/B asks "Is it better for the business?"

---

### Question 17 (Week 6 & 12 — Governance, Model Registry, and Rollback) [10 Marks]

**A bank replaced its credit model last Tuesday. Complaints are rising, and nobody knows who approved the change or which version was live before. Explain how governance, a model registry, and guardrails prevent this. Fill in blanks `[A]` to `[E]` in the promotion code, and list the rollback steps.**

```python
new = mlflow.[A](f"runs:/{run_id}/model", "credit_risk")
champion = mlflow.sklearn.load_model("models:/credit_risk@[B]")
old_acc = accuracy_score(y_test, champion.predict(X_test))

if new_acc [C] old_acc:        # new run's accuracy, same test set; promote only if strictly better
    alias = "champion"
else:
    alias = [D]                # keep it as a candidate, not live
client.set_registered_model_alias("credit_risk", alias, [E])
```

#### Answer

**Core Idea:** Governance makes every model change visible, owned, and reversible; the registry is where that record lives.

1. **Governance:**
   - **Accountability:** a named owner approves each production release.
   - **Traceability:** the **audit trail** records the version, metrics, data snapshot, code commit, deployment date, and approver.
   - **Controlled risk:** high-impact models, such as credit, need human and fairness reviews.

2. **Model Registry:** The single source of truth for versions, metrics, and artefact locations. It replaces files such as `model_final2.pkl`. **Promotion** marks one version as live. Serving code asks for `@champion`, never for a version number, so the live model changes without a code change.

3. **Completed Code:**

| Blank | Code | Reason |
|---|---|---|
| **`[A]`** | `register_model` | Creates a new version from the run |
| **`[B]`** | `champion` | Loads the current live version |
| **`[C]`** | `>` | Promotes only a better model; a tie keeps the champion |
| **`[D]`** | `"challenger"` | Keeps the losing version, but not live |
| **`[E]`** | `new.version` | The version that receives the alias |

   - A real policy also checks segments, latency, and business cost, not accuracy alone.

4. **Rollback Steps:** Roll back on a clear trigger, such as accuracy more than 5% below the baseline.
   1. Move the `champion` alias to the last good version, and reload the service.
   2. Revert the **feature pipeline** to the matching version.
   3. Clear the **prediction cache**.
   4. Tell stakeholders, and start a root cause analysis.
   - This works only if old versions are still stored.

5. **Guardrails** limit damage while the model is live: rate limits, output checks (no probability above 1), a **kill switch**, and human review of low-confidence cases.

**Exam Watch-Out:** Older MLflow uses stages (Staging, Production, Archived). Newer versions use aliases. The rollback idea is the same.

---

## Unit 3: Optimization, Trade-offs, and Feature Stores (Weeks 7–9)

### Question 18 (Week 7 — Research-to-Production Gap and ONNX Export) [10 Marks]

**A retailer's PyTorch image model wins its accuracy benchmark. In production, it is slow at peak load, too big for the mobile app, and needs custom code on Intel servers. (a) Explain why this happens, and match each problem to a lever. (b) Explain what a standard model format is, and choose one for each target. (c) Fill in blanks [A] to [D], and explain why the exported file is not smaller.**

```python
model.[A]()
dummy = torch.randn(1, 3, 224, 224)
torch.onnx.export(model, dummy, "m.onnx",
    input_names=["input"], output_names=["logits"],
    [B]={"input": {0: "batch"}, "logits": {0: "batch"}})
onnx.checker.[C](onnx.load("m.onnx"))
session = ort.[D]("m.onnx", providers=["CPUExecutionProvider"])
```

#### Answer

**Core Idea:** Accuracy is only one condition; a production model must also be portable, fast, and small enough for its target.

1. **Part (a): The gap and its levers**
   - Research optimizes accuracy on fixed data with a powerful GPU. Production adds live traffic, p95 latency targets, a cost budget, and weaker hardware. Training never tests these.

| Problem | Pain point | Lever |
|---|---|---|
| Custom code for Intel | **Portability** | Standard format |
| Slow at peak load | **Latency and throughput** | Optimized runtime |
| Too big for the app | **Footprint** (disk, memory, power) | Compression |

2. **Part (b): Standard formats**
   - A **model format** stores the graph (operations in order), the parameters (weights), and metadata (input names, shapes, types).
   - It is the contract between training and serving: **train once, deploy widely**. The team maintains one export path, not one integration for each framework and target.

| Target | Format | Reason |
|---|---|---|
| Cloud API | **ONNX** | Works across frameworks, on CPU or GPU |
| Mobile app | **TensorFlow Lite** | Small binary and mobile kernels; runs offline |
| Intel servers | **OpenVINO** | Intel's toolkit, tuned for its CPUs |

3. **Part (c): Export code**

| Blank | Code | Reason |
|---|---|---|
| **[A]** | `eval` | Puts dropout and BatchNorm in inference mode |
| **[B]** | `dynamic_axes` | Lets the batch size vary |
| **[C]** | `check_model` | Checks that the graph is well formed |
| **[D]** | `InferenceSession` | Loads the model on the chosen provider |

   - The **dummy input** only lets the exporter trace the graph. Its shape matters, but its values do not.
   - **Same size:** ResNet-18 is 44.67 MB before export and about 44.5 MB after, because both files hold the same FP32 weights. The gain is portability.

**Exam Watch-Out:** A standard format does not compress a model. Format solves portability, and compression solves footprint.

---

### Question 19 (Week 7 — Numeric Precision, Model Memory, and Quantization) [10 Marks]

**A fashion retailer has a 45-million-parameter FP32 visual-search model and a 50 MB limit in its mobile app. It also wants to run a 13-billion-parameter chat model on a 24 GB server. (a) Calculate the size of each model in FP32, FP16, and INT8, with 20% overhead for the chat model, and choose a precision. (b) Compare Post-Training Quantization (PTQ) and Quantization-Aware Training (QAT), and state when to use each.**

#### Answer

**Core Idea:** Model size = parameters x bytes per parameter, so quantization shrinks a model by storing the same weights with fewer bits.

1. **Part (a): Size and memory**

| Precision | Bytes | Visual search | Chat weights | Chat with 20% overhead |
|---|---|---|---|---|
| **FP32** | 4 | 180 MB | 52 GB | 62.4 GB |
| **FP16** | 2 | 90 MB | 26 GB | 31.2 GB |
| **INT8** | 1 | **45 MB** | 13 GB | **15.6 GB** |

   - **Choice:** Only **INT8** fits both limits.
   - **Compression ratio:** old size / new size = 180 / 45 = **4x**.
   - **Why add overhead?** A language model also needs working memory and a **KV (key-value) cache**, which holds data for the tokens so far. INT8 leaves 24 - 15.6 = **8.4 GB** spare for it.

2. **The Price of Fewer Bits:**
   - INT8 has only 256 values, so each weight is rounded. Many small errors can lower accuracy slightly.
   - In return, the model moves less data in memory, and many processors run low-precision maths faster.

3. **Part (b): PTQ vs QAT**

| Aspect | PTQ | QAT |
|---|---|---|
| **When** | After training | During training or fine-tuning |
| **How** | Calibrate the FP32 model on a small representative dataset, then convert it to INT8 | Simulate rounding in the training loop, so the weights learn to tolerate it |
| **Strength** | Fast, with no retraining | Better accuracy at the same bit width |
| **Weakness** | Larger drop on sensitive models | Needs time, data, and compute |

4. **Decision Rule:**
   - **Try PTQ first.** It suits a Friday deadline or a team with no training budget.
   - **Move to QAT** only if the measured drop is too large and retraining is affordable. For example, use it when PTQ costs 3 points of accuracy and the business refuses that loss.

**Exam Watch-Out:** Quantization changes the bytes per parameter, not the number of parameters. Also, fine-tuning a model that is already INT8 is not QAT. QAT **simulates** quantization during training.

---

### Question 20 (Week 7 — Pruning, Distillation, and the Compression Pipeline) [10 Marks]

**A travel company must fit a 60-million-parameter FP32 image classifier into 50 MB. Its servers have no special sparse kernels. (a) Compare unstructured and structured pruning, and choose one. (b) Explain knowledge distillation. (c) Calculate the size and compression ratio for INT8 alone, for 30% structured pruning plus INT8, and for a 12-million-parameter FP32 student. State when to use each technique, and where compression fits in the pipeline.**

#### Answer

**Core Idea:** Quantization uses fewer bits, pruning removes parameters, and distillation trains a new small model, so the techniques can be combined.

1. **Part (a): Two types of pruning**

| Aspect | Unstructured | Structured |
|---|---|---|
| **Removes** | Single low-importance weights | Whole neurons, channels, filters, or layers |
| **Result** | Sparse matrix with many zeros | Smaller **dense** network |
| **Speedup** | Only with sparse-aware kernels | On standard hardware |

   - **Choose structured pruning.** On these servers, scattered zeros still take part in the calculation, so they save no time. Fine-tune for a few epochs afterwards to recover accuracy.

2. **Part (b): Knowledge distillation**
   - A large **teacher** guides a small **student**. The student copies the teacher's full probabilities (**soft labels**), such as 80% cat, 15% fox, 5% dog.
   - A hard label says only "cat". Soft labels also show which classes look alike. This extra signal helps the student beat an equal-sized model trained on hard labels alone.

3. **Part (c): Calculation**, from an original size of 60M x 4 bytes = 240 MB

| Option | New size | Ratio | Fits 50 MB? |
|---|---|---|---|
| **INT8 only** | 60M x 1 = 60 MB | 240 / 60 = 4x | No |
| **Prune 30%, then INT8** | 60M x 0.70 x 1 = **42 MB** | 240 / 42 = **5.71x** | Yes |
| **FP32 student** | 12M x 4 = **48 MB** | 240 / 48 = **5x** | Yes |

4. **When to Use Each:**
   - **Quantization:** the best first step, with high gain, little effort, and low to moderate risk.
   - **Pruning:** the model is clearly larger than it needs to be, and you can fine-tune.
   - **Distillation:** you can pay for training and need the best accuracy retention.
   - **Pipeline:** train -> compress -> **validate accuracy** -> export -> optimized runtime -> deploy. Never skip validation, because every technique risks accuracy.

**Exam Watch-Out:** Setting filters to zero is only **soft** pruning. The layer shapes and the file size stay the same. You must physically remove the filters to gain size and speed.

---

### Question 21 (Week 7 — Optimized Runtimes and Benchmarking Against SLOs) [8 Marks]

**A smart-camera company needs p95 latency below 50 ms and a file below 10 MB. (a) Explain what an optimized runtime does, and compare ONNX Runtime, TensorRT, and XLA. (b) Describe a fair benchmark, and choose a version from the device results below.**

| Version | Size | p95 latency |
|---|---|---|
| FP32 ONNX | 13.4 MB | 30 ms |
| INT8 ONNX (dynamic) | 3.8 MB | 74 ms |
| INT8 TensorFlow Lite | 3.9 MB | 16 ms |

#### Answer

**Core Idea:** The format says what the model is, the runtime decides how it runs, and only a benchmark on the target proves the gain.

1. **What a Runtime Does:** It keeps the outputs the same and improves speed and memory use.
   - **Graph optimization:** fuses operations, such as Convolution + BatchNorm + ReLU into one.
   - **Kernel selection:** picks the fastest code for the given hardware.
   - **Memory planning:** reuses buffers instead of allocating them each time.

2. **Comparison:**

| Runtime | How it works | Best for |
|---|---|---|
| **ONNX Runtime** | Runs one ONNX file through **execution providers** (CPU, CUDA, TensorRT) | Mixed hardware; the portable default |
| **TensorRT** | Builds an engine tuned for one NVIDIA GPU | Lowest latency on NVIDIA GPUs |
| **XLA** | Compiles the whole TensorFlow or JAX graph to machine code | TPUs or GPUs with stable input shapes |

   - **Trade-off:** TensorRT and XLA spend time on compilation to make each request faster. This pays off for a stable model with heavy traffic, not for daily experiments.
   - **Strategy:** start portable, measure, then specialize only the critical services.

3. **Fair Benchmark:**
   - Keep the model, input shape, and hardware the same, and change **one thing at a time**.
   - Do about 10 **warm-up runs**, because early runs include memory allocation.
   - Time at least 100 runs. Report **p95**, not only the average, with file size and accuracy.

4. **Decision: INT8 TensorFlow Lite**
   - FP32 ONNX fails on size, and INT8 ONNX fails on latency. Only TensorFlow Lite passes both limits.
   - Check its accuracy before release.

**Exam Watch-Out:** Neither INT8 nor ONNX Runtime is always faster. Dynamic INT8 adds work at run time and can be slow on CPUs without fast INT8 instructions. In the course tests, ONNX Runtime cut a Keras MobileNetV2 from 294 ms to 34 ms. It also slowed a PyTorch ResNet-18 on CPU, at batch size 1, from 8 ms to 17 ms.

---

### Question 22 (Week 8 — Four-Way Trade-off, Latency Budget, and Decision Flow) [10 Marks]

**A digital wallet checks fraud while the customer waits, and the whole response must finish in 100 ms. Network and gateway take 12 ms, feature lookup 8 ms, and pre- and post-processing 5 ms. (a) Explain the four forces on a production ML system, and use them to compare precomputed, real-time, and hybrid recommendations for the wallet's offers page. (b) Calculate the model's latency budget and choose a model from the table. (c) Use the decision flow to complete the design.**

| Model | Accuracy | Latency |
|---|---|---|
| Large transformer | 95% | 210 ms |
| Distilled | 92% | 65 ms |
| Lightweight | 85% | 20 ms |

#### Answer

**Core Idea:** There is no best model, only the best trade-off for your constraints, so read the constraints before you choose the model.

1. **Part (a): The four forces**
   - **Accuracy** is how often the model is right. **Latency** is the response time over the whole path. **Cost** is machines, idle capacity, and engineering time. **User experience (UX)** is speed, correctness, and trust.
   - **They pull against each other.** A 3-model ensemble adds accuracy, but every request pays for three models.
   - **Consistency matters.** Users prefer a steady 150 ms at 93% accuracy to 50 to 300 ms at 95%.

| Offers page | Latency (illustrative) | Cost | Freshness | UX | Choose when |
|---|---|---|---|---|---|
| **Precomputed (cached)** | 5 to 10 ms | Low | Stale between refreshes | Fast, consistent | Stale results are acceptable |
| **Real-time re-ranking** | 80 to 150 ms | High | Fully fresh | Slower, variable | Current-session signals matter most |
| **Hybrid:** cached list, light re-rank | 20 to 30 ms | Moderate | Mostly fresh | Fast, adaptive | You need speed and most of the freshness |

2. **Part (b): Latency budget**
   - **Fixed steps:** 12 + 8 + 5 = 25 ms.
   - **Left for the model:** 100 - 25 = **75 ms**. Compare models with this number, not with 100 ms.
   - **Choose the distilled model.** It is the most accurate model that fits, with 75 - 65 = **10 ms** spare. The lightweight model gives up 7 points for speed that nobody needs.
   - For a **nightly** job, choose the transformer, because no user waits.

3. **Part (c): Decision flow**

| Question | Answer here | Design result |
|---|---|---|
| **Is a user waiting?** | Yes | Online inference; otherwise batch |
| **How costly is a mistake?** | High: lost money or a blocked customer | Protect accuracy; canary rollout and strong monitoring |
| **What are the traffic and budget?** | Steady, with sale spikes | On-demand or reserved instances with horizontal autoscaling, not spot |

---

### Question 23 (Week 8 — Autoscaling Behaviour, Cold Starts, and Serverless) [7 Marks]

**A food-delivery company autoscales its arrival-time model on CPU use. Replicas start and stop every minute, and each new one needs 90 seconds to load the model. The company also has an internal document tool that staff use a few times a day. Diagnose the two scaling problems and fix them, choose a scaling pattern for each type of load, and decide whether serverless inference suits each service.**

#### Answer

**Core Idea:** Autoscaling matches capacity to load, but it works only with a stable signal and replicas that are ready before users feel the delay.

1. **Problem 1: Flapping**
   - The autoscaler reacts to every tiny spike, so replicas start and stop constantly. This wastes money and makes the service unstable.
   - **Fix:** Add a **cooldown** of a few minutes, and scale on a **rolling average** instead of single readings. Scale up fast and down slowly.
   - Set **minimum** replicas to protect availability and **maximum** replicas to limit cost.

2. **Problem 2: Cold Start**
   - A new replica must fetch the weights, allocate memory, and start the framework. For 90 seconds, the old replicas stay overloaded.
   - **Fix:** Keep a **warm pool** with the model loaded, put the model **inside the container image**, or load weights from a fast shared cache.

3. **Choose the Pattern by Load:**

| Pattern | Signal | Use it for |
|---|---|---|
| **Reactive** | Live CPU, requests per second, or p95 latency | Unplanned spikes; it lags while replicas start |
| **Predictive (scheduled)** | Known traffic history | The 8 PM order peak; replicas are warm in advance |
| **Queue depth** | Size of the backlog | Batch or asynchronous jobs, where no user waits |

   - Combine the first two: predictive scaling covers the known peak, and reactive scaling covers surprises.

4. **Serverless and Scale to Zero:**
   - In **serverless inference**, the model runs as a function, such as on AWS Lambda. The platform scales it automatically, even to **zero** when idle, so you pay per request.
   - **The price** is a cold start after each idle period, limits on memory and run time, and vendor lock-in.
   - **Document tool: yes.** Use is rare, so an idle server would waste money, and staff can accept a slow first reply.
   - **Arrival-time model: no.** Users wait for it, and at high, steady load a dedicated fleet is usually cheaper.

---

### Question 24 (Week 8 — Cost Levers: Instance Pricing and Batching) [10 Marks]

**A speech company runs a live API on 6 GPU instances all day (24 hours). A nightly batch job uses 8 instances for 5 hours. On-demand costs $3.00 per instance-hour, reserved is 40% cheaper, and spot is 80% cheaper. (a) Compare the three price models and calculate the daily saving from the best mix. (b) The API can accept 12 ms of added latency. Choose a batch size from the table, and calculate the instances for 1,500 requests per second. (c) Explain what each cost lever gives up.**

| Batch size | Added latency | Throughput per instance |
|---|---|---|
| 4 | 3 ms | 180 req/s |
| 8 | 7 ms | 300 req/s |
| 16 | 14 ms | 430 req/s |

#### Answer

**Core Idea:** Every cost lever spends some latency or reliability to save money, so match the lever to what the workload can tolerate.

1. **Part (a): Price models**

| Model | Price | Reliability | Best for |
|---|---|---|---|
| **On-demand** | Highest | Guaranteed | Unpredictable live traffic |
| **Reserved** (1 to 3 years) | 30 to 60% less | Guaranteed | Steady base load |
| **Spot** | Up to 70 to 90% less | Can be reclaimed at short notice | Training and batch jobs |

   - **Best mix:** reserved for the steady API, and spot for the batch job.
   - **All on-demand:** (6 x 24 x $3.00) + (8 x 5 x $3.00) = $432 + $120 = **$552 per day**.
   - **Mix:** (6 x 24 x $1.80) + (8 x 5 x $0.60) = $259.20 + $24 = **$283.20 per day**.
   - **Saving:** $268.80 / $552 = **48.7%**.
   - **Use spot safely** with checkpoints, retries, and a fallback to on-demand.

2. **Part (b): Batch size**
   - **Micro-batching** groups live requests into one GPU call, so they share the fixed cost.
   - Batch 16 adds 14 ms, which breaks the 12 ms limit. **Choose batch 8**, the highest throughput that fits.
   - **Instances:** 1,500 / 300 = **5**. Batch 4 needs 1,500 / 180 = 8.33, so 9.
   - **Low traffic:** At 80 requests per second, a batch of 8 takes 8 / 80 = 100 ms to fill. Set a **maximum wait time**, such as 7 ms, and then send a partial batch.

3. **Part (c): What each lever gives up**
   - **Spot** gives up reliability, so never run a live API only on spot.
   - **Batching** gives up a few milliseconds per request.
   - **Serverless** gives up steady latency, because of cold starts.

**Exam Watch-Out:** **Dynamic batching** groups requests before a GPU call. **Continuous batching**, used by vLLM for LLMs, fills a free slot as soon as one request finishes.

---

### Question 25 (Week 8 — Cloud, On-Premises, Hybrid, and Edge Deployment) [6 Marks]

**Compare cloud, on-premises, hybrid, and edge deployment on latency, privacy, cost, and connectivity. Then choose a target for each case: (a) a crop-disease camera app for farmers who often have no signal; (b) a hospital risk model whose patient data must stay on site; (c) a personalized video feed that must feel instant on a weak network.**

#### Answer

**Core Idea:** The deployment target follows from the constraint that you cannot break, such as no network or data that cannot move.

1. **Comparison:**

| Aspect | Cloud | On-premises | Hybrid | Edge |
|---|---|---|---|---|
| **Latency** | Depends on region and network | Best on the local network | Depends on the split | Lowest: runs on the device |
| **Privacy** | Provider's controls | Full control | Sensitive data stays local | Data stays on the device |
| **Cost** | Pay as you go (OpEx) | Upfront hardware (CapEx) | Mixed | Hardware per device |
| **Connectivity** | Needs a reliable network | Local network is enough | Degrades gracefully | Works offline |
| **Maintenance** | Low | High | Moderate: two environments | Updates to many devices |

2. **(a) Crop-Disease App: Edge**
   - A cloud API is useless without a signal, so the model must run on the phone.
   - **Edge limits** are compute, memory, storage, and battery. So **compression is part of the design**: quantize or distil the model, then export it to TensorFlow Lite or ONNX.
   - Measure model size, power use, latency per frame, and accuracy after compression.
   - Each phone runs its own copy, so autoscaling is not needed. The cloud still trains new versions.

3. **(b) Hospital Model: On-Premises**
   - The law decides, not the price. A public cloud region breaks **data residency**.
   - A hybrid design also works if patient data never leaves the site.

4. **(c) Video Feed: Hybrid Edge and Cloud**
   - **On the device:** a small model creates and filters candidates at once.
   - **In the cloud:** the large model re-ranks them with full personalization signals.
   - **If the network fails:** the app shows the device's own list.
   - This split feels fast and keeps cloud-scale quality. The price is two systems to maintain.

**Exam Watch-Out:** Start from the hard constraint in the scenario, then justify with the table. "Cloud, because it scales" earns little if the data may not leave the site.

---

### Question 26 (Week 9 — Feature Stores: Architecture, Adoption, and Governance) [8 Marks]

**A bank has four versions of "customer 30-day spend" in different teams, and the numbers never match. Its fraud model must also read features within a few milliseconds. Explain how a feature store solves both problems with offline and online stores. State when to adopt one, compare Feast, Tecton, and Hopsworks, and explain how lineage, versioning, and governance keep shared features safe.**

#### Answer

**Core Idea:** A feature store defines each feature once, then supplies the same definition to training, serving, and every team.

1. **One Definition, Two Stores:** Training needs years of history, but serving needs one customer's values now. No single store does both well.

| Aspect | Offline store | Online store |
|---|---|---|
| **Storage** | Lake or warehouse (Parquet, BigQuery) | Key-value store (Redis, DynamoDB) |
| **Used for** | Training, batch scoring | Real-time prediction |
| **Access** | Many rows, heavy joins | One entity by key |
| **Latency** | Minutes to hours | Single-digit milliseconds |
| **Data** | Point-in-time history | Latest values |

   - **Materialization** computes the 30-day spend in advance and copies the latest value to the online store. The fraud model only reads it.
   - A **registry** records each definition, owner, and schema, so teams reuse features instead of rebuilding them.

2. **When to Adopt:**
   - Adopt one when several teams rebuild the same features, skew bugs repeat, or many models need fast online features. This bank shows such signs.

| Tool | Character | Best fit |
|---|---|---|
| **Feast** | Open source; you bring your own stores | Learning, small to mid-size teams |
| **Tecton** | Commercial, fully managed, streaming-first | Enterprise real-time features |
| **Hopsworks** | Feature store inside a full ML platform | One platform for training and serving |

3. **Safe Sharing:** Reuse means that one bad change can break many models.
   - **Lineage:** Trace **upstream** to find why a value is wrong. Trace **downstream** to find which models break if you remove it.
   - **Versioning:** To change 30 days to 60, publish version 2 next to version 1, move the models, then deprecate version 1. The lifecycle is Proposed -> Validated -> Published -> Deprecated.
   - **Governance:** Tag personal data such as email, limit access by role, and log each read. Restrict protected attributes such as race and religion.

**Exam Watch-Out:** The online store holds feature **values**. The **registry** holds the definitions.

---

### Question 27 (Week 9 — Training-Serving Skew, Point-in-Time Joins, and Feast) [10 Marks]

**A telecom company's churn model has 94% AUC offline but performs badly live, with no errors in the logs. Training computes "average spend" over 30 days in SQL, and serving uses 7 days in Java. (a) Explain training-serving skew, its causes, and its fixes. (b) A churn label is dated 10 March, and spend snapshots are 400 (1 March), 650 (8 March), and 900 (15 March). Which value should training use, and why? (c) Fill in blanks [A] to [E] in the Feast code, and define a feature service.**

```python
stats = [A](name="customer_stats", entities=[customer],
    ttl=timedelta(days=90), source=source, online=True,
    schema=[Field(name="avg_spend_30d", dtype=Float32)])
store = FeatureStore(repo_path=".")
store.[B]([customer, stats])
cols = ["customer_stats:avg_spend_30d"]
train = store.[C](entity_df=labels, features=cols).to_df()
store.[D](end_date=datetime.now())
live = store.[E](features=cols,
    entity_rows=[{"customer_id": 101}]).to_df()
```

#### Answer

**Core Idea:** Skew appears when one feature is computed in two ways, so define it once and never let training see the future.

1. **Part (a): Training-serving skew**
   - **Skew** is a difference between the feature values or logic in training and in serving. Here, the model learned from 30-day values but receives 7-day values.
   - It is **silent**: the feature exists, nothing crashes, and offline metrics still look good.

| Cause | Fix |
|---|---|
| Different code (SQL and Java) or time windows | One shared, versioned definition |
| Different sources or filters | Same source; compare live and training distributions |
| Future data in training | Point-in-time join |

2. **Part (b): Point-in-time correctness**
   - Use **650**, the latest value known on or before 10 March.
   - The 900 did not exist yet. Using it is **data leakage**: offline results look too good, and live results fall.

3. **Part (c): Feast workflow**, which is define -> read history -> materialize -> serve

| Blank | Code | Reason |
|---|---|---|
| **[A]** | `FeatureView` | Groups related features of one **entity** (the object described, here a customer), with a source and a time to live |
| **[B]** | `apply` | Saves the definitions in the registry |
| **[C]** | `get_historical_features` | Builds training data with a point-in-time join |
| **[D]** | `materialize_incremental` | **Materialization:** copies new values to the online store |
| **[E]** | `get_online_features` | Reads the latest values by key |

   - **Key difference:** `[C]` needs entity IDs **with event timestamps**, because each row asks, "What did we know then?" `[E]` needs only IDs.
   - Both calls read the same definitions, so two implementations cannot drift apart. A **FeatureService** is a named, versioned bundle of the feature views that one model uses.

**Exam Watch-Out:** Feast manages and serves features. It does not train the model or make the prediction.

---

## Unit 4: Data Pipelines, Security, and Responsible AI (Weeks 10–11)

### Question 28 (Week 10 — Data Pipelines, ETL vs ELT, and Ingestion Modes) [8 Marks]

**A food-delivery app predicts delays from a notebook that an analyst runs by hand. Explain why it needs a data pipeline, compare ETL with ELT, and compare batch, micro-batch, and streaming ingestion. The new pipeline processes an event in 300 ms but publishes order counts in 10-minute windows, and features must be at most 5 minutes old. Which target does it miss, and what is the fix?**

#### Answer

**Core Idea:** A model is only as good as the data that reaches it, so decide where to clean the data and how fresh it must be.

1. **Why a Pipeline:** Production data must be **reliable** (same input, same output), **repeatable** (no manual work), and **timely** (ready before scoring). A notebook fails repeatability first, because a person must run it. Late data means the model learns from old patterns, and wrong data quietly gives wrong predictions.

2. **Where to Clean the Data:**

| Point | ETL (Extract, Transform, Load) | ELT (Extract, Load, Transform) |
|---|---|---|
| **Transformation runs in** | A separate server, before loading | The warehouse, after loading |
| **Flexibility** | Low: the logic is fixed upfront | High: raw data stays for new features |
| **Choose when** | Personal data must be masked before storage | Volume is huge and warehouse compute can scale |
| **Example** | Bank customer records | Raw clicks in Snowflake, reshaped by dbt |

3. **How Often to Bring It In:**

| Mode | Latency | Cost and complexity | Use |
|---|---|---|---|
| **Batch** | Hours to days | Low | Nightly training data |
| **Micro-batch** | Seconds to minutes | Medium | Risk scores every 5 minutes |
| **Streaming** | Milliseconds to seconds | Highest, always on | Fraud check at checkout |

   Lower latency costs more. **Start with batch, and move to a faster mode only where the lower latency pays off.**

4. **Freshness vs Latency:** Latency is how fast the system processes an event. Freshness is the gap from a real event until the features the model uses reflect it.
   - The count published at 10:10 is still in use just before 10:20, so it is up to **10 minutes old**.
   - Latency is low at 300 ms, but the pipeline **misses the 5-minute freshness target**.
   - **Fix:** Use 4-minute windows. Data is then at most about 4 minutes old, without full streaming. The cost is 60 ÷ 4 = 15 runs an hour instead of 6.

---

### Question 29 (Week 10 — Kafka, Stream Engines, and Windowed Features) [10 Marks]

**A card company sends 2,700 transactions per second to a Kafka topic with 6 equal partitions. One fraud consumer handles 500 events per second.**

**(a) Explain how partitions, consumer groups, and replication give Kafka scale and safety. How many consumers are needed, and what happens with 8? (b) Kafka does not compute features: choose between Flink, Spark, and Beam. (c) Explain tumbling and sliding windows. An account spends $50, $40, $45, $35, and $900 within 60 seconds. The rule flags an amount above 4 times the window average. Is the last payment flagged?**

#### Answer

**Core Idea:** Kafka is the highway that carries and keeps events, and a stream engine drives on it to turn events into features.

1. **Kafka's Scale and Safety:**
   - **Producers** publish events to a **topic**, and **consumers** read them at their own pace. Kafka is a durable log, so both sides are decoupled and events can be replayed.
   - **Partitions give scale.** A topic is split into partitions, and inside a **consumer group** each partition goes to one consumer. Order holds only within a partition.
   - **Replication gives safety.** Each partition has a **leader** and **followers** on other brokers. If the leader's broker fails, a follower takes over. A crashed consumer restarts from its last committed **offset**.

2. **Consumers Needed:** 2,700 ÷ 500 = 5.4, so **6 consumers**. With 8, **2 sit idle**, because there are only 6 partitions. More partitions are needed to scale further. A growing **consumer lag** (unread messages) shows that the group is too slow.

3. **Choosing the Engine:**

| Engine | Choose when |
|---|---|
| **Flink** | Latency is tightest; it works event by event with built-in state |
| **Spark** | The team already uses its DataFrame API; it runs micro-batches |
| **Beam** | One pipeline must run on several engines; it is a programming model, not an engine |

   Fraud checks need the lowest latency, so choose **Flink**.

4. **Windows and State:**
   - **Tumbling** windows do not overlap, so each event counts once. **Sliding** windows overlap, so they suit "the last 60 seconds".
   - The job needs **state**, because it must remember each account's earlier payments.
   - Sum = 50 + 40 + 45 + 35 + 900 = 1,070. Average = 1,070 ÷ 5 = $214. Limit = 4 × 214 = $856.
   - 900 is above 856, so **the payment is flagged**.

**Exam Watch-Out:** Extra consumers **in one group** sit idle. Extra **groups** do not: every group reads the full topic.

---

### Question 30 (Week 10 — Data Quality, Data Contracts, and Idempotent Ingestion) [8 Marks]

**A wallet company's fraud model never crashed, but its decisions slowly became worse. Producer retries repeat some payments, and the app team plans to rename `amount` to `amt` and add an optional field `device_fingerprint`. Explain the checks that find bad data, and how a data contract handles the two changes. The daily ingestion job has `last_ingested_day = 5` and 50 training rows. Trace it when `day_6.csv` (10 rows) arrives and the job runs twice.**

#### Answer

**Core Idea:** Bad data rarely crashes the code, so a pipeline must check each event, agree on its structure, and stay correct when a job repeats.

1. **Check the Data before the Model Sees It:**

| Problem | Example | Check |
|---|---|---|
| **Duplicate** | Payment sent again after a retry | Repeated `transaction_id` |
| **Missing events** | Volume falls 40% with no deployment | Event count against the baseline |
| **Invalid value** | Age of −3 or 999 | Range check and null rate |
| **Late event** | 10:01 arrives after 10:03 | Compare event times for each key |

   **Data quality monitoring** watches the source, and **model monitoring** watches predictions and drift. Teams need both to find the root cause: if a null spike and prediction drift appear together, suspect the upstream data first.

2. **Agree on the Structure:** **Schema evolution** means that fields are added, removed, renamed, or change type.
   - **Adding an optional field is backward compatible.** Old consumers ignore it. New code reads it with `event.get("device_fingerprint")`, because old events do not have it.
   - **Renaming `amount` is breaking.** Consumers crash or, worse, silently treat the amount as missing.
   - A **data contract** between producer and consumer defines fields, types, allowed values, meaning, and how changes roll out. A **schema registry** can enforce it, so the rename needs coordination first.

3. **Make Reruns Safe:** **Incremental ingestion** loads only new files, which is cheaper than rebuilding everything. A small **state file** remembers the last day loaded.

| Run | New file | Training rows | State after |
|---|---|---|---|
| **1** | `day_6.csv` | 50 + 10 = **60** | 6 |
| **2** | None above day 6 | **60** | 6 |

   - Run 2 changes nothing. This is **idempotency**: repeating an operation has the same effect as doing it once. Scheduled jobs need it, because they are often retried.
   - Save the training data **first**, and the state **second**. If the state came first and the save failed, the next run would skip day 6 and lose its data.

---

### Question 31 (Week 11 — ML Threat Buckets and Layered Defences) [8 Marks]

**A lender puts a loan-approval model with 95% accuracy behind a public API and says that it is ready to launch. Explain the four threat buckets, with one attack and one defence for each. Then explain how extraction differs from membership inference. An extraction attack needs 1,500 queries, and the API allows 5 queries per hour for each IP address. How long does the attack take with 1 address and with 60?**

#### Answer

**Core Idea:** An accurate model can still be unsafe, because attackers target what it learns, sees, and reveals, and the systems around it.

1. **Four Threat Buckets:** Loan decisions move money, and data feeds, APIs, and logs are all entry points.

| Bucket | Attack | Defence |
|---|---|---|
| **Data** | **Poisoning:** deliberately bad training records create a blind spot | Data validation, provenance tracking |
| **Input** | **Evasion:** a small, deliberate change to an input flips the prediction | Input validation, adversarial training |
| **Model and privacy** | **Extraction** and **membership inference** | Rate limits, rounded scores, differential privacy |
| **Infrastructure and access** | API key pushed to GitHub, unsafe pretrained weights | Secrets vault, least privilege, dependency scanning |

   Intent matters. **Label noise** is accidental, but poisoning is deliberate. An **out-of-distribution** input is just unlike the training data, but an adversarial input is designed to fool the model.

2. **Extraction vs Membership Inference:** Both use only the API's answers.
   - **Extraction steals the model.** The attacker sends realistic fake inputs, saves the predictions, and trains a **surrogate** on them. **Fidelity** is the share of answers that match the original. If 388 of 400 match, fidelity is 97%, so the theft worked.
   - **Membership inference exposes a person.** It asks, "Was this record in the training data?" Models are often more confident on records that they trained on. An attack AUC of 0.5 is guessing, and a higher value shows a leak.
   - Exact probabilities help both attacks, so return only the label or a rounded score.

3. **Attack Time:**
   - 1 address: 1,500 ÷ 5 = 300 hours = **12.5 days**.
   - 60 addresses: 60 × 5 = 300 queries per hour, so 1,500 ÷ 300 = **5 hours**.
   - Rate limiting raises the attacker's effort but does not stop the attack.

4. **Defence in Layers:** No single control is enough. Combine validation, rate limits, authentication, least privilege, and traffic monitoring. Use **secure defaults**: new endpoints start locked down.

**Exam Watch-Out:** Fidelity is agreement with the **target model**. Agreement with the true labels is accuracy.

---

### Question 32 (Week 11 — Privacy, k-Anonymity, and Access Control) [8 Marks]

**A health insurer removes names from the table below and calls it anonymous. Explain why this is wrong, and how minimisation and anonymisation reduce the risk. Calculate k for the raw table, and again with 10-year age bands (30–39, 40–49, 50–59) and only the first four PIN digits. How can it reach k = 3? State how access should be controlled.**

| Record | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 |
|---|---|---|---|---|---|---|---|---|
| **Age** | 31 | 31 | 38 | 42 | 45 | 47 | 52 | 57 |
| **PIN** | 560001 | 560001 | 560004 | 560011 | 560012 | 560011 | 560034 | 560035 |

#### Answer

**Core Idea:** Removing names is not anonymisation, because ordinary columns together can still point to one person.

1. **Why It Is Wrong:** Name is a **direct identifier**. Age and PIN are **quasi-identifiers**: harmless alone, but identifying in combination. A **linkage attack** matches them with a public dataset to find the person. Health data is also a **sensitive attribute**, so the harm is high.

2. **Reduce the Risk:** Start with **minimisation**: collect only the fields that the task needs, and delete them after a fixed period. Then protect what remains.

| Technique | How it works | Limit |
|---|---|---|
| **Masking** | Hides part of a value | The rest may be guessed |
| **Bucketing** | Stores groups, such as age 30–39 | Loses detail |
| **Pseudonymisation** | Replaces the identifier with an ID | Reversible with the mapping |
| **Differential privacy** | Adds calibrated random noise | Can reduce accuracy |

3. **k-Anonymity:** k is the size of the **smallest** group of records that look the same.
   - **Raw:** Records 1 and 2 match, and the other 6 are unique. So **k = 1**, and 6 ÷ 8 = 75% are unique.
   - **Generalised:** Every PIN becomes 5600xx. The groups are {1, 2, 3}, {4, 5, 6}, and {7, 8}, so **k = 2**, and no record is unique.
   - **To reach k = 3:** Remove records 7 and 8 (**suppression**), which loses 25% of the rows, or use wider age bands.
   - This is the **privacy–utility trade-off**: bigger groups are safer, but the model gets less detail.

4. **Control Access:**
   - **RBAC (role-based)** gives access by job role and is simple to audit. **ABAC (attribute-based)** adds conditions, such as "in HR **and** a manager". It is finer but harder to manage.
   - Keep production data off laptops, and give developers masked or synthetic data.
   - **Audit logs** show who read the data. **Lineage** shows where a field came from and why it is used.

**Exam Watch-Out:** k counts the record itself, so k = 1 means unique.

---

### Question 33 (Week 11 — Fairness, Explainability, and Compliance) [10 Marks]

**A bank's fraud model blocks a payment when it predicts fraud. Customers in Region B complain.**

| Region | TP | FN | FP | TN |
|---|---|---|---|---|
| **A** | 80 | 20 | 30 | 270 |
| **B** | 45 | 15 | 28 | 112 |

**(a) Calculate the selection rate, true positive rate, and false positive rate by region, then the demographic parity and equalized odds differences. Who is harmed? Policy allows gaps of at most 10 points in TPR (recall) and FPR: does the model pass in CI/CD, and what record is kept? (b) Differentiate local and global explanations, and state their limits. (c) State what to log for each decision, and compare SOC2, GDPR, and HIPAA.**

#### Answer

**Core Idea:** A good average can hide unfairness, so measure each group, explain decisions, and keep proof.

1. **Fairness by Group:**

| Rate | Formula | A | B | Gap |
|---|---|---|---|---|
| **Selection** | (TP + FP) ÷ total | 110 ÷ 400 = 27.5% | 73 ÷ 200 = 36.5% | 9 points |
| **True positive (TPR)** | TP ÷ (TP + FN) | 80 ÷ 100 = 80% | 45 ÷ 60 = 75% | 5 points |
| **False positive (FPR)** | FP ÷ (FP + TN) | 30 ÷ 300 = 10% | 28 ÷ 140 = 20% | 10 points |

   - **Demographic parity difference** = selection rate gap = **0.09**.
   - **Equalized odds difference** = larger of the TPR and FPR gaps = **0.10**.
   - **Harm:** Honest customers in Region B are blocked **twice as often**, so FPR matters most here.
   - Fairness definitions can **conflict**, so choosing one is a policy decision.
   - **CI/CD gate:** A script fails the model if **any** gap is above its limit. Here 5 and 10 are not above 10, so it **just passes**. A fail stops the release for human review. High-stakes models need tighter limits.
   - **Evidence:** Console output is lost, so append one **JSONL** line per evaluation: model and data versions, timestamp, group metrics, and result.

2. **Explainability:**
   - A **local** explanation answers "Why was this payment blocked?" It supports appeals.
   - A **global** explanation answers "What drives the model overall?" It supports model review.
   - **SHAP** gives both: each feature pushes the average prediction up or down.
   - **Limits:** Explanations are **approximations** and can mislead. They show what the model relies on, not real-world cause. They do not fix biased data or proxies such as postcode.

3. **Audit Trail:** For each decision, log the model and feature versions, score, threshold, timestamp, and request ID, but never raw personal data.

4. **Compliance:**

| Regime | Type | Main ask |
|---|---|---|
| **SOC2** | Voluntary audit standard | Documented security and privacy controls |
| **GDPR** | EU law on personal data | Lawful basis, erasure, explained automated decisions |
| **HIPAA** | US law on health data | De-identification, minimum necessary access, vendor agreements (BAAs) |

---

## Unit 5: Multi-Model Systems and Large-Scale Design (Weeks 12–13)

### Question 34 (Week 12 — Routing, Fallback, Ensembles, and Cascade Cost) [10 Marks]

**A bank replaces its single fraud model with several models. Explain why, and compare routing, fallback, and ensembling. Then calculate the average cost of a cascade in which 800 of 1,000 requests stop at Model A (cost 1.0), 150 stop at Model B (2.5), and 50 reach Model C (3.0).**

#### Answer

**Core Idea:** One model is simple while all traffic looks alike; when regions, tasks, or costs diverge, the system must decide which model answers each request.

1. **Why Many Models:** Fraud patterns differ by region, and credit risk or churn needs its own expert. New versions must also run beside old ones. The price is routing, versioning, and monitoring for every model.

2. **Three Ways to Combine Models:**

| Pattern | What happens | Why use it |
|---|---|---|
| **Routing** | **One** chosen model serves the request | Right expert at low cost |
| **Fallback** | A simpler model answers when the main one times out, crashes, or is unsure | Safety net |
| **Ensembling** | **Several** models score the same input | Better accuracy, at more latency and cost |

   - **Rule-based router:** if/else on a known field, such as India to `model_IN`. It is easy to audit, so start here.
   - **Learned router:** a small classifier picks the model. It suits free-text chatbot queries, but adds latency and needs monitoring.

3. **Ensemble Patterns:**
   - **Voting:** all models run, and the majority or average decides. It has the highest cost.
   - **Stacking:** a **meta-model** learns how to combine the outputs.
   - **Cascade:** the cheap model runs first. Only low-confidence cases, such as below 0.85, escalate to a stronger model.

4. **Cascade Cost:** A request pays for **every** model that it runs.

| Stops at | Requests | Cost of each | Total |
|---|---|---|---|
| Model A | 800 | 1.0 | 800 |
| Model B | 150 | 1.0 + 2.5 = 3.5 | 525 |
| Model C | 50 | 1.0 + 2.5 + 3.0 = 6.5 | 325 |

   - Average cost = 1,650 / 1,000 = **1.65 per request**.
   - Saving against always using Model C = (3.0 - 1.65) / 3.0 = **45%**.
   - A lower threshold stops more requests early. Cost falls, but accuracy can fall too.

**Exam Watch-Out:** A cascade escalates **by design** to a stronger model. A fallback runs only when the main model **fails** or gives an unusable result, and it usually moves to a simpler model. Also, a cascade cuts average latency, not the worst case.

---

### Question 35 (Week 12 — Replication, Sharding, Caching, and Cold Starts) [10 Marks]

**A translation service receives 2,400 requests per second: 55% from the US, 20% from Europe, 15% from India, and 10% from the rest of Asia. Explain how replication, sharding, and caching work together, and size one shard per region if a replica serves 150 requests per second. How should the team handle cold starts?**

#### Answer

**Core Idea:** The cache avoids work, sharding divides work, and replication copies the worker.

1. **Request Path:** `cache check -> shard router -> replica pool -> model`. The cache comes first, because a hit skips everything after it.

2. **Replication vs Sharding:**
   - **Replication** runs copies of the **same** model behind a load balancer. It adds throughput and survives a failed replica.
   - **Sharding** gives each node a **disjoint** slice of traffic or data. It needs a router.
   - **Hash sharding** (`hash(user_id) mod N`) spreads load evenly, but changing N moves many users.
   - **Region sharding** allows local models and rules, but a large region becomes a **hot shard**.

3. **Sizing (always round up):**

| Shard | Load | Load / 150 | Replicas |
|---|---|---|---|
| US | 1,320 | 8.8 | **9** |
| Europe | 480 | 3.2 | **4** |
| India | 360 | 2.4 | **3** |
| Rest of Asia | 240 | 1.6 | **2** |

   - The total is **18 replicas**. The US is the hot shard, with 1,320 / 240 = **5.5x** the smallest load. Give it more replicas instead of an equal share.

4. **Caching:** Cache **responses**, **embeddings**, and hot **model weights**.
   - With 60% hits at 4 ms and misses at 120 ms, average latency = 0.6 x 4 + 0.4 x 120 = **50.4 ms**.
   - The key needs the **normalised input and the model version**. Raw decimals give almost no hits. A missing version returns old predictions after a release.
   - Expire entries by **TTL (time-to-live)**, or by **event** when the source changes, such as a price.

5. **Cold Start:** An idle model must load weights, allocate memory, and warm up, which can take about 2 seconds.
   - **Proactive:** keep a **warm pool**, and pay for idle GPUs.
   - **Reactive:** send the waiting user to a **smaller, always-warm model**.

---

### Question 36 (Week 12 — Multi-Tenancy, Isolation, and Fair Scheduling) [6 Marks]

**On a shared ML platform, a batch job from the search team made an external bank's predictions time out. Explain the problem and the controls that prevent it. Show the effect of a quota of 2 requests per turn on the queue A1–A6, B1, C1, if each request takes 10 ms, and choose an isolation level for the bank.**

#### Answer

**Core Idea:** Tenants share hardware to save money, so the platform must limit how much one tenant can hurt another.

1. **The Problem:** A **tenant** is a team or customer with its own models, data, budget, and **SLO (Service Level Objective)**. A **noisy neighbour** overuses shared GPU, memory, or queue space. Other tenants then see timeouts, although they did nothing wrong.

2. **Controls on Compute:**
   - **Quotas and rate limits** cap each tenant, so a burst stops early.
   - **Priority classes** run online predictions before batch jobs.
   - **Fair scheduling** gives each tenant a turn, instead of first-come-first-served (FCFS).

3. **Effect of the Quota:** The order becomes A1 A2, B1, C1, A3 A4, A5 A6.

| Tenant | Average wait, FCFS | Average wait, quota of 2 |
|---|---|---|
| A (noisy) | 150 / 6 = **25 ms** | 230 / 6 = **38.3 ms** |
| B | **60 ms** | **20 ms** |
| C | **70 ms** | **30 ms** |

   - Tenant A waits a little longer. This is fair, because A caused the load.

4. **Isolation Level:** **Blast radius** means how far an incident spreads.

| | Namespace | Separate cluster |
|---|---|---|
| **Boundary** | Logical, on shared hardware | Physical or virtual |
| **Containment** | Limited | Strongest |
| **Cost** | Low | High |
| **Best for** | Internal teams | External or regulated customers |

   - Give the bank a **separate cluster**. Its strict SLO, such as p95 below 150 ms at 99.9% availability, justifies the cost. Internal teams can share one cluster through namespaces and quotas.

**Exam Watch-Out:** Compute isolation does not stop data leaks. A shared log, metric, or dashboard can still expose the bank, so separate storage, logs, and access rights (**RBAC**, role-based access control) too.

---

### Question 37 (Week 12 — Vector Search and RAG as a Multi-Model System) [8 Marks]

**A software company wants an assistant that answers questions from product documents that change every week. Explain how embeddings, a vector database, and approximate nearest neighbour (ANN) search find the right text. Trace the RAG pipeline, justify RAG over fine-tuning, and state how to fix its common problems at scale.**

#### Answer

**Core Idea:** RAG (Retrieval-Augmented Generation) looks up current facts by meaning, and then lets a language model write an answer from them.

1. **Search by Meaning:**
   - An **embedding** is a vector that captures meaning. "Refund not received" and "money has not come back" share few words, but their vectors are close.
   - A **vector database** has an **index**, **storage** for vectors and metadata, and a **query engine**. It returns the **top-k** nearest vectors, for example by cosine similarity.

2. **Exact vs ANN Search:** Comparing the query with every vector is too slow for millions of documents. ANN gives up a little recall for a large gain in speed.

| Method | Recall | Best for |
|---|---|---|
| **Exact** | 100% | Small collections, offline evaluation |
| **HNSW** (graph index) | About 95–99% | Default for real-time search |
| **IVF** (inverted file index) | About 90–99% | Very large data with limited memory |

3. **RAG Pipeline:**
   - **Index time (offline):** `documents -> chunks -> embedding model -> vector index`.
   - **Request time (online):** `query -> same embedding model -> top-k chunks -> optional re-ranker -> prompt + context -> generator`.
   - This is a **multi-model system**: the embedder, re-ranker, and generator scale and cache separately.

4. **Why RAG Fits:** A language model has a knowledge cut-off and can **hallucinate**. **Fine-tuning** changes the weights, so weekly changes need repeated training. **RAG** changes only the context, so new documents need only an index update.

5. **Problems at Scale:**

| Problem | Fix |
|---|---|
| Index too large for one node | **Shard** the index |
| High embedding cost | **Cache** query embeddings |
| Answers miss new documents | **Incremental re-indexing** |
| Several clients share one index | **Namespace** or index for each tenant, with access control |

**Exam Watch-Out:** The query must use the **same embedding model** as the index. Vectors from different models are not comparable.

---

### Question 38 (Week 13 — Recommendation and Search Ranking Architecture) [8 Marks]

**An online store must pick 10 personalised items from 5 million products in under 200 ms. Explain the two-stage design, trace the online request, and show how search ranking reuses the same pattern. How does the team prove that a new ranker is better, and how does ranking differ from fraud detection?**

#### Answer

**Core Idea:** A cheap first stage cuts millions of items to a few hundred, so a strong model has time to order only the items that matter.

1. **Why Two Stages:** A heavy model cannot score 5 million items within 200 ms. A cheap model alone would order them badly.

| | Candidate generation | Ranking |
|---|---|---|
| **Size** | Millions to a few hundred | A few hundred to the top 10 |
| **Goal** | **Recall:** do not miss good items | **Precise order** |
| **Method** | Trending items, or two-tower embeddings with ANN search | Gradient-boosted trees or a deep network |
| **Features** | User and item vectors | User, item, and context together |

2. **Online Request Path:**
   1. The API gateway calls the recommendation service.
   2. The service reads user features (clicks in 7 days) from the **online feature store**, and adds context (device, time of day).
   3. Candidate generation returns a few hundred items.
   4. The ranker scores each one.
   5. **Business rules** remove out-of-stock items and add diversity. The top 10 return.
   - The **offline feature store** feeds training with the same feature definitions, which prevents **training-serving skew**.

3. **Search Uses the Same Pattern:**
   - **Offline:** build an inverted index (BM25) for words, a vector index for meaning, and popularity features.
   - **Online:** retrieve 100 to 1,000 documents, add query features, rank, filter, and return the top N.

4. **Proving a Better Ranker:** Run an **A/B test** with real users. Compare **click-through rate, conversion, dwell time, and bounce rate**. Logged clicks then become training data, which closes the **feedback loop**.
   - **Hard to operate:** interests change quickly, so features must stay fresh. Chasing only short-term clicks hurts diversity and trust.

5. **Ranking vs Fraud Detection:** Both **share** data pipelines, a feature store, low-latency online scoring, and monitoring with retraining. The priorities differ:

| | Ranking | Fraud detection |
|---|---|---|
| **Optimises** | Order, clicks, and engagement | Risk, fraud loss, and error rates |
| **Bad result** | Annoying | Direct loss or unfair treatment |
| **Working style** | Many A/B tests | One-shot decisions with compliance and audit |

---

### Question 39 (Week 13 — Real-Time Fraud Platform Design) [10 Marks]

**A wallet app must approve, step-up, or block each payment within 100 ms. Design its hot and cold paths, and keep the event stream safe from retried or corrupt events. Explain why accuracy and recent labels mislead the team. Then use the data below to choose a threshold setting and estimate capacity.**

- **Errors in one million payments:** Setting A misses 400 frauds and blocks 2,000 genuine payments. Setting B misses 250 and blocks 5,000. A missed fraud costs $120, and a wrong block costs $15.
- **Load:** average 3,000 and peak 12,000 transactions per second (TPS), 2 KB per event, 60 days of storage, 8 feature reads per payment, and 1,500 scores per second per CPU core (use 2x safety).

#### Answer

**Core Idea:** Decide fast on the hot path, learn slowly on the cold path, and set thresholds by the cost of errors.

1. **Two Paths:**
   - **Hot path (under 100 ms):** `gateway -> Redis features -> rules + ML score -> decision`. Low scores are approved, middle scores get a **step-up** (OTP), and high scores are blocked. A blocklist rule overrides the score.
   - **Cold path (seconds to days):** `Kafka log -> Flink features -> lake -> training -> registry`. Fresh features and models return to the hot path.
   - They are separate because training and aggregation would break the 100 ms limit.
   - **Safe events:** an **idempotency key** for each transaction stops a retry from charging twice. **Partitioning by user** keeps each user's events in order. Corrupt events go to a **dead-letter topic**, so the stream continues.

2. **Threshold by Cost:**

| Setting | Missed fraud (FN) | Wrong block (FP) | Total |
|---|---|---|---|
| **A** | 400 x $120 = $48,000 | 2,000 x $15 = $30,000 | **$78,000** |
| **B** | 250 x $120 = $30,000 | 5,000 x $15 = $75,000 | **$105,000** |

   - Choose **A**. B's extra wrong blocks cost more than it saves.

3. **Misleading Data:**
   - **Imbalance:** if 1 in 500 payments is fraud, a model that approves everything is **99.8% accurate** with **0% recall**. Use **PR-AUC**, or recall at a fixed false-positive rate.
   - **Late labels:** chargebacks take days or weeks, so last week's payments are **unlabelled**, not clean. Train only on mature labels.
   - **Leakage:** use a **time split** and a **point-in-time join**, so each row sees only earlier values.

4. **Capacity (average for storage, peak for compute):**
   - **Storage:** 3,000 x 86,400 s x 2 KB = 518.4 GB per day. 60 days = **about 31 TB**.
   - **Feature reads:** 12,000 x 8 = **96,000 per second**.
   - **CPU:** 12,000 / 1,500 = 8 cores, or **16** with 2x safety.
   - The hard part is feature lookup, not model compute.

---

### Question 40 (Week 13 — ML Platform Layers, Design Framework, and Graceful Degradation) [10 Marks]

**A bank asks for "an AI system that stops fraud" with 99.99% availability and p99 latency below 100 ms. Outline the design steps and the five platform layers. Calculate the yearly downtime allowed, and explain how monitoring and graceful degradation protect these targets.**

#### Answer

**Core Idea:** Requirements drive the architecture, layers keep changes local, and a planned step-down keeps the service answering when a part fails.

1. **Design Steps:** Clarify, metrics, data, model, serving, monitoring, trade-offs. Never start with the model.
   - **Clarify:** Who uses it? What are the peak load and latency target? What happens if it fails?
   - **Metrics:** report **business metrics** (fraud loss, approval rate) to the bank. Engineers use **ML metrics** (PR-AUC, recall).

2. **Five Layers (bottom to top):**

| Layer | Owns |
|---|---|
| **1. Data** | Ingestion, storage, quality, and schema contracts |
| **2. Features** | One definition for offline and online use |
| **3. Training** | Experiments, registry, and promotion |
| **4. Serving** | APIs, rollout, autoscaling, and caching |
| **5. Monitoring** | Drift, quality, and alerts; triggers retraining or rollback |

   - Stable interfaces mean that a feature change does not break the API.

3. **Turning SLAs into Numbers:**
   - One year has 8,760 hours. At 99.99%, downtime = 0.0001 x 8,760 = 0.876 hours, or **about 53 minutes**. At 99.9%, it is **8.76 hours**.
   - The 100 ms covers the **whole path**: network 15, features 25, rules 10, model 20, response 10, and buffer 20. A faster model alone cannot fix a slow feature lookup.

4. **Monitoring:** Watch four areas: **system** (p99, errors), **data** (nulls, freshness), **model** (score drift), and **business** (fraud loss).
   - If the score PSI (Population Stability Index) passes 0.2 before labels arrive, treat it as a warning. Check the inputs, retrain, shadow test, and then promote.

5. **Graceful Degradation:** Give each dependency a timeout, and step down one level at a time:
   1. **Full:** rules + ML + graph checks.
   2. **Degraded:** rules + ML, if the graph store fails.
   3. **Fallback:** rules only, if features or the model fail.
   4. **Last resort:** step-up (OTP) for every payment.
   - The principle is to **fail toward friction, not loss**. An extra OTP annoys customers, but unchecked approval loses money.

---

### Question 41 (Week 13 — Mixed Exam Calculations) [10 Marks]

**A speech-to-text company is planning its production system. Use the data below to calculate (a) replicas, (b) batching throughput, (c) latency percentiles, (d) spot saving, and (e) compressed model size. State what each result means.**

- **(a)** Peak load is 1,500 requests per second. One replica serves 160. Headroom is 30%.
- **(b)** A batch of up to 24 requests takes 40 ms. Night traffic is 90 requests per second.
- **(c)** Latencies in ms: 62, 58, 60, 61, 240, 59, 63, 60, 57, 400.
- **(d)** 20 instances run 10 hours a day. On-demand costs $2.00 per hour, and spot costs $0.70.
- **(e)** The model has 45 million FP32 parameters. The team prunes 30% and stores the rest in INT8.

#### Answer

**Core Idea:** Write the formula, substitute with units, round capacity **up**, and explain the result.

1. **Replicas** = `ceil(load x (1 + headroom) / capacity)`
   - 1,500 x 1.30 = 1,950, and 1,950 / 160 = 12.19, so **13 replicas**.
   - Without headroom, 1,500 / 160 = 9.4, so 10. The extra 3 absorb spikes and failures.

2. **Batching** = `batches per second x batch size`
   - 1,000 / 40 = 25 batches per second. Then 25 x 24 = **600 requests per second**.
   - At night, filling a batch takes 24 / 90 = **267 ms**, far longer than the 40 ms of compute. Set a **maximum wait**, such as 10 ms.

3. **Percentiles:** Sort first, then find `position = 1 + (p / 100) x (n - 1)`.
   - Sorted: 57, 58, 59, 60, 60, 61, 62, 63, 240, 400.
   - **p50:** position 5.5 = (60 + 61) / 2 = **60.5 ms**.
   - **p95:** position 9.55 = 240 + 0.55 x 160 = **328 ms**.
   - **p99:** position 9.91 = 240 + 0.91 x 160 = **385.6 ms**.
   - The average is 112 ms, but no request took that long. It hides the slow tail.

4. **Spot Cost** = `instances x hours x price`
   - On-demand: 20 x 10 x $2.00 = **$400 per day**. Spot: 20 x 10 x $0.70 = **$140 per day**.
   - Saving = 260 / 400 = **65%**. Use spot only for work that can restart, such as old recordings. Keep live captions on-demand.

5. **Model Size** = `parameters x bytes per parameter`
   - FP32: 45 million x 4 bytes = **180 MB**.
   - Pruned INT8: 45 million x 0.70 x 1 byte = **31.5 MB**.
   - Ratio = 180 / 31.5 = **about 5.7x**. Check accuracy on a hold-out set, because both steps can reduce it.

**Exam Watch-Out:** "Prune 30%" means multiply by **0.70**. State "linear interpolation" for percentiles, because other methods give other values.
