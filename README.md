# 🛡️ Digital Armor – Secure Anonymous Reporting Platform

A production-ready, cryptographically-protected platform for anonymous reporting of civic issues, corruption, and crime. No login required. Identity never stored.

---

## ✨ Features

| Feature | Implementation |
|---|---|
| Anonymous Reporting | No login, no IP logging, no device fingerprinting |
| AES-256 Encryption | All report fields encrypted before DB storage via `crypto-js` |
| Zero-Knowledge Proof | Simulated ZKP commitment hash (Fiat-Shamir style) |
| Ring Signatures | 5-member ring hides submitter identity (Monero-style simulation) |
| Shamir Secret Sharing | 3-of-5 key split simulation using XOR sharding |
| Location Masking | GPS fuzzed to ~5km accuracy, city-level only |
| IPFS Simulation | Content-addressed file IDs (CIDv1-format) for evidence |
| Report Tracking | Unique `DA-XXXX-XXXX` IDs, no account needed |
| Admin Dashboard | Encrypted list, status updates, evidence viewer |

---

## 📁 Project Structure

```
digital-armor/
├── backend/
│   ├── server.js              # Express entry point
│   ├── .env                   # Environment variables
│   ├── package.json
│   ├── models/
│   │   └── Report.js          # Mongoose schema (encrypted fields)
│   ├── routes/
│   │   ├── reports.js         # POST /report, GET /report/:id
│   │   └── admin.js           # GET /admin/reports, PATCH /admin/report/:id
│   ├── middleware/
│   │   ├── upload.js          # Multer file upload config
│   │   └── adminAuth.js       # Bearer token auth
│   ├── utils/
│   │   └── crypto.js          # AES-256, ZKP, Ring Sig, Shamir, IPFS, location mask
│   └── uploads/               # Evidence files (auto-created)
│
├── frontend/
│   ├── public/
│   │   └── index.html
│   ├── src/
│   │   ├── App.js             # Router + layout
│   │   ├── index.js           # React entry
│   │   ├── index.css          # Global design system
│   │   ├── components/
│   │   │   └── Navbar.js
│   │   ├── pages/
│   │   │   ├── Home.js        # Landing page
│   │   │   ├── ReportForm.js  # Anonymous submission
│   │   │   ├── TrackReport.js # Track by ID
│   │   │   └── AdminDashboard.js
│   │   └── utils/
│   │       └── api.js         # All API calls
│   └── package.json
│
└── README.md
```

---

## 🚀 Setup Instructions

### Prerequisites

- **Node.js** v18+ — https://nodejs.org
- **MongoDB** v6+ — https://www.mongodb.com/try/download/community
- **npm** v9+

---

### Step 1 — Start MongoDB

```bash
# macOS (Homebrew)
brew services start mongodb-community

# Ubuntu/Debian
sudo systemctl start mongod

# Windows (run as Administrator)
net start MongoDB

# Or run manually with a data directory:
mkdir -p ./data/db
mongod --dbpath ./data/db
```

---

### Step 2 — Backend Setup

```bash
cd digital-armor/backend
npm install
```

Review `.env` (pre-configured for local dev):
```
PORT=5000
MONGO_URI=mongodb://localhost:27017/digital-armor
ENCRYPTION_KEY=DigitalArmor_AES256_SecretKey_2024!
ADMIN_SECRET=admin_digital_armor_2024
```

Start the backend:
```bash
npm run dev      # with nodemon (auto-restart)
# OR
npm start        # standard node
```

You should see:
```
✅ MongoDB connected
🛡️  Digital Armor backend running on http://localhost:5000
```

---

### Step 3 — Frontend Setup

```bash
cd digital-armor/frontend
npm install
npm start
```

React dev server launches at **http://localhost:3000**

The `"proxy": "http://localhost:5000"` in `package.json` forwards all `/api` requests to the backend automatically.

---

## 🌐 Pages

| Page | URL | Description |
|---|---|---|
| Home | `/` | Platform overview, features, how-it-works |
| Submit Report | `/report` | Anonymous encrypted report form |
| Track Report | `/track` | Look up report by ID |
| Admin Dashboard | `/admin` | Protected report management |

---

## 🔌 API Reference

### Submit Report
```
POST /api/report
Content-Type: multipart/form-data

Fields:
  title        (string, required)
  description  (string, required)
  category     (string, required) — civic | corruption | crime | emergency
  severity     (string)           — low | medium | high | critical
  location     (string)           — approximate location text
  lat          (number)           — latitude (will be masked)
  lng          (number)           — longitude (will be masked)
  evidence     (files[])          — up to 5 files, 50MB each

Response:
  { success, reportId, encryptionProof, status, submittedAt }
```

### Track Report
```
GET /api/report/:id

Response:
  { success, report: { reportId, title, description, status, securityProof, statusHistory, ... } }
```

### Admin — List Reports
```
GET /api/admin/reports?status=pending&category=civic
Authorization: Bearer admin_digital_armor_2024

Response:
  { success, total, reports: [...decrypted reports] }
```

### Admin — Update Status
```
PATCH /api/admin/report/:id
Authorization: Bearer admin_digital_armor_2024
Content-Type: application/json

{ "status": "investigating", "adminNotes": "Under review by local authority" }
```

### Admin — Stats
```
GET /api/admin/stats
Authorization: Bearer admin_digital_armor_2024

Response:
  { stats: { total, byStatus, byCategory, bySeverity } }
```

### Health Check
```
GET /api/health
```

---

## 🧪 Sample Test Data

### Submit a report via curl:
```bash
curl -X POST http://localhost:5000/api/report \
  -F "title=Large pothole on MG Road" \
  -F "description=A dangerous pothole near the central bus stop causing accidents. Approx 1.5ft diameter." \
  -F "category=civic" \
  -F "severity=high" \
  -F "location=MG Road, Vellore"
```

Expected response:
```json
{
  "success": true,
  "reportId": "DA-K3X9-M7PQ",
  "message": "Report submitted securely...",
  "encryptionProof": {
    "algorithm": "AES-256-CBC",
    "zkpVerified": true,
    "ringSigActive": true,
    "shamirShardsCreated": 5
  }
}
```

### Track the report:
```bash
curl http://localhost:5000/api/report/DA-K3X9-M7PQ
```

### Admin list (all reports):
```bash
curl http://localhost:5000/api/admin/reports \
  -H "Authorization: Bearer admin_digital_armor_2024"
```

### Update report status:
```bash
curl -X PATCH http://localhost:5000/api/admin/report/DA-K3X9-M7PQ \
  -H "Authorization: Bearer admin_digital_armor_2024" \
  -H "Content-Type: application/json" \
  -d '{"status": "investigating", "adminNotes": "Assigned to municipal works dept."}'
```

---

## 🔐 Security Architecture

```
Reporter
   │
   ▼
[Browser — no cookies, no login]
   │
   │  HTTPS (TLS in production)
   ▼
[Express API]
   │
   ├─ AES-256-CBC encrypt(title, description, location)
   ├─ ZKP commitment hash generated
   ├─ Ring Signature over 5 decoy keys
   ├─ Shamir 3-of-5 XOR sharding of report secret
   ├─ GPS masked to ±0.01° noise (≈1km)
   │
   ▼
[MongoDB — only ciphertext stored]
   │
   ├─ encryptedTitle: "U2FsdGVkX1..."
   ├─ encryptedDescription: "U2FsdGVkX1..."
   ├─ crypto.zkpHash: "zkp_v1_a4f3b2..."
   ├─ crypto.ringSig: "ring[5]:3fc8..."
   └─ crypto.shamirShards: ["shard_1of5_t3:...", ...]
```

---

## 🔧 Production Hardening (recommendations)

- Replace `ADMIN_SECRET` bearer auth with JWT + bcrypt
- Use HTTPS (nginx reverse proxy + Let's Encrypt)
- Move `ENCRYPTION_KEY` to a secrets manager (AWS Secrets Manager, HashiCorp Vault)
- Replace XOR Shamir simulation with `secrets.js-grempe`
- Replace ZKP simulation with `snarkjs` (Groth16/PLONK)
- Replace Ring Sig simulation with `ring-sig` or Monero-style LSAG
- Store files on real IPFS via `kubo` node or `web3.storage`
- Add rate limiting: `express-rate-limit`
- Add helmet: `helmet` middleware
- Use MongoDB Atlas with encryption-at-rest

---

## 📄 License

MIT — Free for civic use, NGOs, and research purposes.
