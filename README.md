# 🌱 CULTIV8 – Farmer Connect Platform

Cultiv8 empowers farmers with real-time crop price insights, transparent buyer access, and a simple marketplace to reduce middlemen influence and improve income outcomes.

## 🚀 Description
Cultiv8 is a Farmer–Buyer marketplace MVP where :
- Farmers can list crops with images, quantity, and expected price.
- Buyers can browse listings and connect with farmers.
- The system provides real-time or mocked mandi prices for transparent price discovery.
 
---

## 📂 Folder Structure
- **frontend/** — React + Vite application (UI)
- **backend/** — Node.js + Express API service
- **database/** — MongoDB
- **docs/** — PRDs, workflows, and API contracts
- **scripts/** — Utility/automation scripts

---

## ✅ Current Features
- Farmer crop listing (name, quantity, price, images)
- Buyer listing discovery
- Mocked mandi/market price service
- Supabase-based authentication + schema
- Basic marketplace workflows

---

## 📘 Documentation Inside `docs/`
- API Contracts  
- Product Requirement Document (PRD)  
- Trust & Verification Contract  
- AgriTech Operational Workflow (future phase reference)

---

## 🛠 Tech Stack
**Frontend:** React (Vite), TailwindCSS  
**Backend:** Node.js, Express  
**Database:** MongoDB  


---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------

# AgriTech Micro-Execution Workflow — Operational Overview

The AgriTech Micro-Execution Workflow defines how agricultural produce moves from farmer → buyer → payment, ensuring:

- **Traceability/**
- **Quality Assurance/**
- **Transparent Pricing/**
- **Minimal Disputes/**

The workflow is divided into seven key operational stages:

- **Pre-Dispatch (Cleaning & Lot Creation)/**
- **Sampling & Pre-Shipment Quality Check/**
- **Buyer Offer, Contract & Escrow/**
- **Transport Booking & Loading/**
- **In-Transit Tracking/**
- **Final QC, Delivery & Escrow Release/**
- **Payments & Invoicing/**

---

# 🔹 Step A — Pre-Dispatch: Cleaning, Packing & Lot Creation

**Actors:** Farmer / FPO Staff / Aggregator

### Activities
- **Clean and grade produce/**
- **Pack in 50 kg labeled bags (Lot ID, farmer name, weight, bag number)/**
- **Create a digital lot with crop details, weight, photos, and location/**
- **Upload evidence (bag weight sheet, timestamped farmer selfie)/**
- **Validate weighing scale calibration/**

### System Event
- **LotCreated(lot_id, photos[], total_qty, declared_moisture)/**

### Fallback
- **If a calibrated scale is unavailable → mark lot as weigh_pending/**

---

# 🔹 Step B — Sampling & Pre-Shipment Quality Check

**Actor:** QC Agent

### Activities
- **Draw samples as per SOP/**
- **Test moisture, foreign matter, and damaged grain/**
- **Record testing device serial number/**
- **Upload QC report with photos/**

### System Event
- **QCSubmitted(lot_id, moisture, fm, damaged, qcid, photos[])/**

### Fallback
- **Excess moisture triggers re-pricing or rejection/**

---

# 🔹 Step C — Buyer Offer, Contract & Escrow

**Actors:** Buyer, Deal Desk

### Activities
- **Buyer reviews lot and QC details/**
- **System generates a bilingual contract/**
- **Buyer funds escrow account/**
- **Farmer is notified once escrow is funded/**

### System Events
- **OfferAccepted → ContractCreated → EscrowCreated/**

### Fallback
- **If escrow is not funded within deadline → contract auto-expires/**

---

# 🔹 Step D — Transport Booking & Loading

**Actors:** Logistics Team / Transporter

### Activities
- **Assign vehicle based on quantity/**
- **Generate Load Manifest (lot, bags, weights, driver info)/**
- **Capture loading photos, driver selfie, and signatures/**
- **Start GPS tracking with ETA/**

### System Events
- **JobCreated → JobPickedUp/**

### Fallback
- **Vehicle no-show triggers alerts + SLA penalties/**

---

# 🔹 Step E — In-Transit Tracking & Exception Handling

**Actors:** Driver, Logistics Ops

### Activities
- **Live GPS tracking/**
- **Status updates: Departed → On-Route → Arriving → Delivered/**
- **Incident reporting with photos/**

### System Event
- **JobUpdate(job_id, status, lat, long, photo)/**

### Fallback
- **Major incidents trigger insurance + escalation workflows/**

---

# 🔹 Step F — Final QC, Delivery & Escrow Release

**Actors:** Buyer QC / Hub QC

### Activities
- **Conduct final quality check/**
- **Compare with pre-shipment QC/**
- **Approve, dispute, or renegotiate/**
- **Upload electronic Proof of Delivery (ePOD)/**

### System Events
- **DeliveryConfirmed → EscrowReleaseRequested → JobClosed/**

### Fallback
- **Buyer inaction beyond dispute window → auto-review or auto-release/**

---

# 🔹 Step G — Payments & Invoicing

**Actors:** Finance Team, Escrow Provider

### Activities
- **Release payment to farmer via IMPS/NEFT/**
- **Generate GST invoice and payment receipt/**
- **Reconcile UTR and update ledger/**

### System Events
- **PayoutCompleted → InvoiceIssued/**

### Fallback
- **Failed payouts → retry or manual resolution flow/**

---

# 📘 Purpose of This  Document   

This workflow is included to:

- **Communicate real-world operational intent/**
- **Serve as blueprint for future phases/**
- **Align product with actual AgriTech procurement practices/**

> **Note:**  
> No backend, frontend, or automation for these steps exists in the current project.  
> This is a future-implementation reference document.

