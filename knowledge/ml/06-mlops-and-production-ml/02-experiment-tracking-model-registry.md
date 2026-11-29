# MLOps and Production ML: Experiment tracking, versioning and model registry

## Experiment tracking
Log for every run: code version (git commit), data version or snapshot ID, hyperparameters, metrics over time, evaluation results per slice, artifacts (model files, plots, confusion matrices), environment (library versions) and hardware. MLflow, Weights & Biases, Neptune and Comet make runs comparable and reproducible, so you can answer "which data and code produced the model in production?"

## Data versioning
Datasets change: new rows, relabeling, fixed bugs. Version them with DVC (git-like pointers to data in object storage), lakeFS, or table formats with time travel (Delta Lake, Apache Iceberg). Store training data snapshots or exact queries with timestamps, so you can rebuild a training set.

## Model registry
A central catalog of model versions with metadata: lineage (run, data, code), metrics, stage or alias (staging, production, archived), approvals, and deployment history. Deployment systems pull a specific registered version, never "latest from a laptop". It enables rollback to a previous version and audits.

## Model packaging
Serialize with formats appropriate to the framework (TorchScript, ONNX, SafeTensors for weights, joblib or skops for scikit-learn; avoid untrusted pickles since they execute code on load). Package the preprocessing with the model (pipelines) and pin dependencies in a container image so training and serving behave identically.

## Model cards and documentation
Describe intended use, training data, evaluation results by slice, limitations, ethical considerations and owners, which is important for governance and handovers.

## Interview questions
- How do you make a model reproducible six months later?
- What does a model registry give you beyond storing files?
- Why is loading pickled models from unknown sources dangerous?
