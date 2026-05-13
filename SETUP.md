# Quick Setup Guide

## Get the POC Running in 3 Steps

### Step 1: Install Node.js
If you don't have Node.js installed:
- Go to https://nodejs.org/
- Download the LTS (Long Term Support) version
- Install it (this also installs npm)

### Step 2: Install Dependencies
Open your terminal/command prompt and run:

```bash
cd nexorus-poc
npm install
```

This downloads all the React dependencies (it may take 1-2 minutes).

### Step 3: Start the Dev Server
In the same terminal, run:

```bash
npm start
```

Your browser should automatically open to `http://localhost:3000`

If it doesn't, manually go to: **http://localhost:3000**

---

## What You'll See

### Initial Load
The **Dashboard** tab shows a sample executive brief with:
- Sentiment metrics (62% positive)
- Commodity price analysis
- Operational problem regions
- Staff capacity data
- Narrative insights
- Action recommendations

### Try the Upload Feature
1. Click the **"Data Upload"** tab
2. Click **"Load Sample Data"** button (auto-fills forms)
3. Click **"🚀 Generate Executive Brief"** button
4. Go back to Dashboard to see your generated brief

---

## File Locations

The app is in: **`nexorus-poc/`**

Key files:
- Dashboard code: `nexorus-poc/src/components/Dashboard.js`
- Upload code: `nexorus-poc/src/components/DataUpload.js`
- Styling: `nexorus-poc/src/App.css`
- Sample data: `nexorus-poc/src/data/mockData.js`

---

## Stop the Server

Press **Ctrl+C** (or Cmd+C on Mac) in your terminal to stop the server.

---

## Common Issues

**Port 3000 already in use?**
```bash
npm start -- --port 3001
```

**Dependencies won't install?**
Try clearing cache:
```bash
npm cache clean --force
rm -rf node_modules package-lock.json
npm install
```

**Changes not showing?**
Refresh your browser (Ctrl+R or Cmd+R)

---

## Next: Show to Client

Once it's running:
1. Screenshot the Dashboard view
2. Demo the Data Upload feature
3. Ask: "Would you use this weekly? What would you change?"
4. Iterate based on feedback

---

**That's it!** You now have a working POC to validate with your client.
