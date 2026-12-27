# Sunrise Industries

> ISO 9001:2015 Certified Manufacturer & Exporter of Stainless Steel Nipples, Couplings, Flanges, and Precision CNC Turned Components.

Ahmedabad Works, Gujarat, India.

---

## Tech Stack
- **Framework**: React 18 with Vite
- **Routing**: React Router v6
- **Styling**: Vanilla CSS (Tailored Design System with Responsive Layouts)
- **Deployment**: Production-ready static build (`npm run build`)

---

## Getting Started

### 1. Install Dependencies
```bash
npm run install
# or
cd frontend && npm install
```

### 2. Start Development Server
```bash
npm run dev
# or
cd frontend && npm run dev
```

The application will start on `http://localhost:5173/`

### 3. Build for Production
```bash
npm run build
# or
cd frontend && npm run build
```
Build output is saved to `frontend/dist/`.

### 4. Tell Bing What Changed (after each deploy)
```bash
cd frontend && npm run indexnow   # in a Claude cloud session: NODE_USE_ENV_PROXY=1 npm run indexnow
```
Reads the live site, finds the pages whose words changed since the last run and sends them to Bing through IndexNow. Commit `frontend/scripts/indexnow-sent.json` afterwards. The 32-character `.txt` file in `frontend/public/` is the IndexNow key. It is public on purpose and must stay on the site.

---

## Features
- **Homepage**: Complete SS nipple engineering range, specs, CAD matrices, and direct RFQ dispatch form.
- **About Us**: Ahmedabad manufacturing infrastructure, machinery overview, quality policy, and certifications.
- **Market Area**: Clean Indian industrial hubs layout matching engineering standards with 10 dedicated Tamil Nadu city pages (Chennai, Coimbatore, Hosur, Tiruppur, Salem, Madurai, Tiruchirappalli, Erode, Thoothukudi, Namakkal).
- **SEO & Performance**: Responsive design, semantic tags, metadata for industrial search intent.
