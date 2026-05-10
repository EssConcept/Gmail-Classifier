# Gmail-Classifier v1.0

Chrome/Edge extension that automatically classifies your Gmail emails with colored category badges — directly in your inbox, with zero data leaving your browser.


<img width="1908" height="946" alt="F5932150-FC2D-47B4-93ED-C67D6B808923" src="https://github.com/user-attachments/assets/0f00531d-0ea9-465b-8bce-98f91d5d3016" />


---

## What it does

Gmail Classifier injects a small colored dot and category label next to every email in your inbox, so you know what kind of email it is before you even open it.

| Badge | Category | Description |
|-------|----------|-------------|
| 🔴 | **Urgent** | Emails requiring immediate attention |
| 🩷 | **Security** | Account alerts, password resets, 2FA codes |
| 🟣 | **Job Offer** | Recruiters, applications, interviews |
| 🟠 | **School** | University, exams, assignments |
| 🟡 | **Work** | Meetings, projects, code reviews |
| 🟢 | **Finance** | Invoices, payments, bank statements |
| 🔵 | **Shopping** | Orders, deliveries, tracking |
| 💚 | **Promo** | Newsletters, sales, discounts |
| ⚫ | **Personal** | Everything else |

---

## How it works

Classification runs in two stages:

1. **Sender-based match** — checks the sender's email domain against a curated whitelist (e.g. `accounts.google.com` → Security, `linkedin.com` → Job Offer). This is always accurate.
2. **Keyword-based match** — if the sender is unknown, scans the subject line and email preview for category-specific keywords as a fallback.

Everything runs **100% locally in your browser**. No data is sent to any server, no API calls, no tracking.

---

## Features

- ✅ One badge per email — no duplicates
- ✅ Sender domain whitelist for high-confidence classification
- ✅ Keyword fallback for unknown senders
- ✅ Popup UI with enable/disable toggle
- ✅ Reload button to refresh all badges
- ✅ Works on Chrome and Edge
- ✅ Zero backend required

---

## Installation (Developer Mode)

Since this extension is not yet published on the Chrome Web Store, you can load it manually:

1. Clone or download this repository
   ```bash
   git clone https://github.com/EssConcept/Gmail-Classifier.git
   ```

2. Open your browser and navigate to:
   - Chrome: `chrome://extensions`
   - Edge: `edge://extensions`

3. Enable **Developer mode** (toggle in the top right corner)

4. Click **Load unpacked** and select the `extension` folder

5. Open [Gmail](https://mail.google.com) — badges will appear automatically

---

## Project Structure

```
Gmail Classifier/
├── extension/
│   ├── content.js        # Core logic — DOM injection and classification
│   ├── manifest.json     # Extension configuration
│   ├── popup.html        # Popup UI
│   ├── popup.js          # Popup logic
│   └── icons/            # Extension icons
└── 
```

---

## Roadmap

This project is actively in development.

---

## Privacy

This extension reads email subject lines and sender addresses **locally in your browser** to classify emails. No data is collected, stored, or transmitted to any external server.

---

## Tech Stack

- **Extension:** Vanilla JavaScript, Chrome Manifest V3
- **Backend (future):** Python, FastAPI, Uvicorn
- **Compatibility:** Chrome, Edge

---

## Author

Built by [EssConcept](https://github.com/EssConcept).

> ⚠️ This project is a work in progress. Some features are still being developed and classification accuracy will improve over time.
