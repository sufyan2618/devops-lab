# devops-lab

Inventory API built for the DevOps lab exam.

- **Name:** Sufyan Liaqat
- **Reg No:** SP23-BSE-030

## Endpoints

| Method | Path      | Description |
|--------|-----------|-------------|
| GET    | `/health` | returns `{"status":"ok"}` when the app is up |
| POST   | `/stock`  | body `{"quantity": 50, "sold": 20}` returns remaining stock. 400 on bad input or when sold > quantity |
| GET    | `/metrics` | Prometheus metrics (prom-client default metrics) |

## Run locally

```bash
npm install
npm test
npm start            # http://localhost:3000
```

## Docker

```bash
docker build -t inventory-api:1.0 .
docker run -d --name inventory-api -p 3000:3000 inventory-api:1.0
curl http://localhost:3000/health
```


## CI/CD

- **GitHub Actions** (`.github/workflows/ci.yml`): on every push to `main` it runs `npm ci`, `npm test`, then builds the Docker image. The build job has `needs: test` so the image is never built when a test fails.
- **Jenkins** (`Jenkinsfile`): runs on an EC2 instance (Ubuntu 24.04). Stages are Checkout, Install Dependencies, Test, Build Docker Image and Deploy. Deploy replaces the `inventory-api` container on port 3000 and checks `/health`.
- `scripts/setup-ec2.sh` installs Docker, Jenkins and Node.js on the instance.

## Monitoring

- `ansible/monitoring.yml` installs Prometheus and node_exporter as systemd services.
- `monitoring/prometheus.yml` scrapes the app (`localhost:3000/metrics`) and node_exporter (`localhost:9100`).
- `monitoring/alert_rules.yml` has the `AppDown` alert which fires when `up{job="inventory-api"} == 0` for 30s.

```bash
cd ansible
ansible-playbook -i inventory.ini monitoring.yml
```
