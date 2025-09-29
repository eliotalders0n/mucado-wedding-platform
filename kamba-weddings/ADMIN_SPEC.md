# Kamba Weddings – Admin Console Specification

## 1. Overview
The Admin Console is the control hub for managing the **Kamba Weddings** platform. It allows administrators to oversee couples, vendors, weddings, finances, guest interactions, and system configurations.

---

## 2. Entry Point

**Admin Login**
- Inputs: `email`, `password`.
- Authentication: Firebase Authentication (Admin role required).
- Output: Admin session with secure token.
- Redirects to **Dashboard**.

---

## 3. Dashboard
**Purpose:** Provide an at-a-glance overview.  

- **Inputs:**
  - Data from Firestore (users, weddings, vendors, transactions).
- **Outputs:**
  - Active weddings count.  
  - Total registered users (couples, guests).  
  - Vendor stats (active, pending approval).  
  - Revenue summary (total & per month).  
- **Actions:**
  - Navigation to detail modules via sidebar.  

---

## 4. User Management

### 4.1 Couples
- **Data Flow:**
  - Fetch couples from `users` collection (role = "couple").
  - Fetch related wedding project from `weddings` collection.
- **Admin Actions:**
  - View couple profile (contact, wedding date, progress).
  - Reset password / deactivate account.
  - Upgrade plan (basic → premium).

### 4.2 Guests
- **Data Flow:**
  - Guests linked to weddings via `weddingId`.
- **Admin Actions:**
  - View guest list per wedding.
  - Remove guests if abusive/spam flagged.

---

## 5. Vendor Management
- **Data Flow:**
  - Vendors stored in `vendors` collection.
  - Linked to services (gowns, makeup, venues, etc.).
- **Admin Actions:**
  - Approve/reject new vendor applications.
  - Edit vendor profile (contact, pricing, service categories).
  - Monitor performance (bookings, reviews).
  - Suspend/ban vendor if needed.

---

## 6. Wedding Projects Management
- **Data Flow:**
  - Weddings stored in `weddings` collection.
  - Linked to couple account (`ownerId`).
  - Linked to vendors booked (`vendorIds`).
- **Admin Actions:**
  - View all weddings in progress:
    - Date, venue, budget, tasks, guest count.
  - Monitor checklist completion (%).
  - Reassign vendors if unavailable.
  - Provide manual admin notes.

---

## 7. Content Management
- **Albums & Media**
  - **Data Flow:** Albums stored in `albums` collection, linked to `weddingId`.
  - **Admin Actions:**
    - Approve uploaded images.
    - Remove inappropriate content.
    - Curate highlight albums.

- **Checklists & Templates**
  - Stored in `templates` collection.
  - Admin can add/edit checklist templates.
  - Admin can update budget templates.

- **Help Center (FAQs)**
  - Admin creates support guides.
  - Stored in `content/faqs`.

---

## 8. Finance & Transactions
- **Data Flow:**
  - Transactions stored in `payments` collection.
  - Linked to couples (payer) and vendors (payee).
- **Admin Actions:**
  - View all transactions (search/filter).
  - Track vendor payouts (commission-based).
  - Refund/adjust transactions.
  - Generate revenue reports.

---

## 9. QR & Guest Experience
- **Data Flow:**
  - Each wedding has a `qrAccessCode` generated.
  - QR links redirect to guest portal.
  - Guest interactions logged (`qrScans` collection).
- **Admin Actions:**
  - Enable/disable QR access.
  - View scan analytics per event.
  - Customize global QR landing templates.

---

## 10. Settings & Roles
- **Data Flow:**
  - Admin users stored in `admins` collection.
  - Roles: `superAdmin`, `moderator`, `support`.
- **Admin Actions:**
  - Add/remove admin accounts.
  - Assign roles (permissions).
  - Toggle feature flags (beta features).
  - Update Firebase/API keys (advanced).

---

## 11. Data Flow Summary

```
[Admin Login] → Auth (Firebase) → [Dashboard]

[Dashboard] → Reads from Firestore:
   - users (couples, guests)
   - vendors
   - weddings
   - payments
   - albums
   - templates
   - qrScans
   - admins

Modules:
- Users → couples, guests
- Vendors → applications, services
- Weddings → projects, tasks
- Finance → payments, payouts
- Content → albums, checklists, faqs
- QR/Guest → scans, access codes
- Settings → admins, roles, configs

All CRUD operations logged for audit.
```

---

## 12. Future Enhancements
- **AI Insights:** Suggest popular vendors, estimate budgets.
- **Chat Support:** Direct vendor ↔ couple ↔ admin messaging.
- **White-Labeling:** Allow partner brands to use the system.
