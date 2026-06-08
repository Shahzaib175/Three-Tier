# 3-Tier App — Backend

Node.js Express backend for the 3-Tier AWS deployment practice project.

---

## Folder Structure

```
backend/
├── server.js       # Entry point — starts Express server
├── routes.js       # All API route handlers
├── db.js           # Database layer (in-memory now, DynamoDB later)
├── .env            # Configuration  ← EDIT THIS
├── package.json
└── README.md
```

---

## Step 1 — Install Dependencies

```bash
cd backend
npm install
```

---

## Step 2 — Configure .env

```env
PORT=5000
FRONTEND_URL=http://localhost:3000   # Change to frontend EC2 IP on AWS

# Leave these empty for now (uses in-memory storage)
AWS_REGION=us-east-1
AWS_ACCESS_KEY_ID=
AWS_SECRET_ACCESS_KEY=
DYNAMODB_TABLE_NAME=3tier-test-data
```

---

## Step 3 — Run the Server

```bash
# Production
node server.js

# Development (auto-restarts on file changes)
npm run dev
```

Server starts at: **http://localhost:5000**

---

## API Endpoints

### Health Check
```
GET /health
```
Response:
```json
{
  "success": true,
  "message": "Shahzaib Mehmood your Backend is working perfectly",
  "storage": "In-Memory (local)",
  "timestamp": "2026-06-06T..."
}
```

---

### Save Test Data
```
POST /api/data
Content-Type: application/json

{
  "name": "Shahzaib Mehmood",
  "role": "DevOps Engineer",
  "project": "3-Tier AWS Deployment Practice"
}
```
Response:
```json
{
  "success": true,
  "message": "Test data saved successfully!",
  "savedItem": { "id": "uuid...", "name": "...", "savedAt": "..." }
}
```

---

### Get All Saved Data
```
GET /api/data
```
Response:
```json
{
  "success": true,
  "count": 1,
  "data": [{ "id": "...", "name": "...", "savedAt": "..." }]
}
```

---

## Test with curl (optional)

```bash
# Health check
curl http://localhost:5000/health

# Save test data
curl -X POST http://localhost:5000/api/data \
  -H "Content-Type: application/json" \
  -d '{"name":"Shahzaib","role":"DevOps Engineer"}'

# Get saved data
curl http://localhost:5000/api/data
```

---

## EC2 Deployment

```bash
# On your backend EC2 instance
sudo apt update && sudo apt install -y nodejs npm git

git clone <your-repo-url>
cd 3tier-app/backend

# Edit .env — set FRONTEND_URL to your frontend EC2 public IP
nano .env

npm install
node server.js
```

Open port **5000** in your backend EC2 security group for inbound traffic.

---

## DynamoDB Integration (Later)

When you are ready to connect DynamoDB:

1. Create a DynamoDB table named `3tier-test-data` with partition key `id` (String)
2. Attach an IAM role with `AmazonDynamoDBFullAccess` to your backend EC2
3. Fill in `.env`:
   ```
   AWS_ACCESS_KEY_ID=your-key
   AWS_SECRET_ACCESS_KEY=your-secret
   DYNAMODB_TABLE_NAME=3tier-test-data
   ```
4. Restart the server — it will automatically switch to DynamoDB

No code changes needed. `db.js` handles the switch automatically.

---

Built by **Shahzaib Mehmood** — BytesOps
