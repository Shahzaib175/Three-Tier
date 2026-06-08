# 3-Tier App — Frontend

React frontend for the 3-Tier AWS deployment practice project.

---

## Folder Structure

```
frontend/
├── public/
│   └── index.html          # HTML shell
├── src/
│   ├── index.js            # React entry point
│   ├── App.js              # Main component (all logic here)
│   └── App.css             # Styling
├── .env                    # Backend URL configuration  ← EDIT THIS
├── package.json
└── README.md
```

---

## Step 1 — Configure Backend URL

Open `.env` and set the correct URL:

```env
# Local testing (backend on same machine)
REACT_APP_BACKEND_URL=http://localhost:5000

# EC2 deployment (replace with your backend EC2 public IP)
REACT_APP_BACKEND_URL=http://<backend-ec2-public-ip>:5000
```

> **Important:** After changing `.env`, restart the dev server.

---

## Step 2 — Run Locally

```bash
# Navigate to the frontend folder
cd frontend

# Install dependencies (first time only)
npm install

# Start the development server
npm start
```

App will open at: **http://localhost:3000**

---

## Step 3 — Test the Buttons

| Button | What it does | Expected result (backend running) |
|---|---|---|
| **Check Backend** | `GET /health` | ✅ Backend health message |
| **Save Test Data** | `POST /api/data` with JSON | ✅ Data saved confirmation |

> If the backend is not running yet, you will see a red ❌ error — that is expected.

---

## Step 4 — Build for Production (EC2)

```bash
npm run build
```

This creates a `build/` folder with static files.  
You can serve it with any static file server (Nginx later, `npx serve` now):

```bash
npx serve -s build -l 3000
```

---

## EC2 Deployment (Quick Steps)

```bash
# On your frontend EC2 instance:
sudo apt update && sudo apt install -y nodejs npm git

git clone <your-repo-url>
cd 3tier-app/frontend

# Set backend EC2 IP before building
echo "REACT_APP_BACKEND_URL=http://<backend-ec2-ip>:5000" > .env

npm install
npm run build

# Serve the build
npx serve -s build -l 3000
```

Open port **3000** in your EC2 security group for inbound traffic.

---

## API Endpoints Expected from Backend

| Method | Path | Purpose |
|---|---|---|
| GET | `/health` | Health check |
| POST | `/api/data` | Save test data |
| GET | `/api/data` | Get saved data |

---

Built by **Shahzaib Mehmood** — BytesOps
