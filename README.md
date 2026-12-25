# devops-lab

Inventory API built for the DevOps lab exam.

- **Name:** Sufyan Liaqat
- **Reg No:** SP23-BSE-030

## Endpoints

| Method | Path      | Description |
|--------|-----------|-------------|
| GET    | `/health` | returns `{"status":"ok"}` when the app is up |
| POST   | `/stock`  | body `{"quantity": 50, "sold": 20}` returns remaining stock. 400 on bad input or when sold > quantity |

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
