# Vendor Payout System Guide

## Overview

The Kamba Weddings platform now includes a comprehensive vendor payout system that automatically generates vendor payments from wedding budgets and tracks payment status throughout the entire lifecycle.

## System Architecture

### Database Structure

#### 1. **Wedding Budget Items** (`weddings/{weddingId}/budget/{budgetItemId}`)
```javascript
{
  vendor: "Kamba designs",           // Vendor name
  vendorId: "3H5mcmGZAowP3eg9NLve",  // Vendor ID reference
  actual: 10000,                     // Actual amount spent
  budgeted: 8000,                    // Budgeted amount
  item: "Kamba Bridal Package",      // Item description
  service: "Wedding Gowns",          // Service type
  category: "Bridal Attire & Beauty",// Budget category
  notes: "Dress, makeup, hair, nails styling",

  // Payout tracking fields (added automatically)
  paidStatus: "unpaid" | "pending" | "paid",
  payoutId: "payout_id_here",        // Reference to payout
  payoutCreatedAt: Timestamp,        // When payout was created
  paidAt: Timestamp,                 // When payment was confirmed
}
```

#### 2. **Vendor Payouts** (`vendor-payouts/{payoutId}`)
```javascript
{
  vendorId: "3H5mcmGZAowP3eg9NLve",
  vendorName: "Kamba designs",
  vendorEmail: "vendor@example.com",
  category: "bridal",
  amount: 10000,                     // Total amount to pay

  // Budget item tracking
  budgetItems: [                     // Detailed list of items
    {
      budgetItemId: "budget_item_id",
      weddingId: "wedding_id",
      item: "Kamba Bridal Package",
      service: "Wedding Gowns",
      amount: 10000,
      category: "Bridal Attire & Beauty"
    }
  ],
  budgetItemIds: ["id1", "id2"],     // Quick reference array

  // Payment tracking
  status: "pending" | "processing" | "completed",
  source: "budget",                  // Indicates budget-generated payout

  // Payment confirmation details
  paymentMethod: "cash" | "bank_transfer" | "mobile_money",
  paymentNotes: "Payment notes",
  receiptUrl: "https://...",         // Receipt file URL
  confirmedBy: "admin_user_id",
  processedAt: Timestamp,

  // Vendor payment information
  vendorPaymentInfo: {
    preferredMethod: "cash",
    bankName: "Zanaco",
    accountNumber: "1234567890",
    // ... other payment details
  },

  dueDate: Timestamp,
  createdAt: Timestamp,
  updatedAt: Timestamp
}
```

## Workflow

### 1. Budget Item Creation

When couples create budget items in their wedding planning:

1. They select a vendor from the vendor list
2. The system stores both `vendor` (name) and `vendorId` (reference)
3. They enter actual amounts spent
4. Budget item gets `paidStatus: "unpaid"` by default

**Location**: `src/pages/Planning/Budget/`

### 2. Generating Payouts

**Admin Interface**: `Finance Management → Generate Payouts`

#### Process:

1. **Aggregate Unpaid Items**
   ```javascript
   getAllBudgetItemsWithVendors()
   // Searches all weddings for budget items with vendorId

   getUnpaidBudgetsByVendor()
   // Groups unpaid items by vendor
   // Calculates totals per vendor
   ```

2. **Admin Selection**
   - View all vendors with unpaid budget items
   - See items grouped by vendor
   - Select/deselect specific items
   - View totals before generating

3. **Payout Creation**
   ```javascript
   generatePayoutFromBudget(vendorId, budgetItemIds, payoutData)
   ```

   This function:
   - Fetches vendor details from vendors collection
   - Calculates total amount from selected items
   - Creates payout record with all details
   - Marks budget items as `paidStatus: "pending"`
   - Links budget items to payout via `payoutId`

**File**: `src/pages/Admin/FinanceManagement/GeneratePayoutsModal.js`

### 3. Payment Confirmation

**Admin Interface**: `Finance Management → Vendor Payouts → Confirm Payment`

#### Process:

1. **View Payout Details**
   - Vendor information
   - Payment amount
   - Associated budget items (if budget-generated)
   - Vendor payment preferences

2. **Confirm Payment**
   - Select payment method (Cash, Bank Transfer, Mobile Money)
   - Add payment notes
   - Upload receipt (optional)
   - Confirm transaction

3. **Budget Update**
   ```javascript
   confirmVendorPayoutWithBudgetUpdate(payoutId, confirmationData)
   ```

   This function:
   - Updates payout status to "completed"
   - Records payment method and notes
   - Stores receipt URL
   - Updates all linked budget items:
     - `paidStatus: "paid"`
     - `paidAt: Timestamp`
   - Creates transaction record

**File**: `src/pages/Admin/FinanceManagement.js`

## Key Functions

### Backend (adminFirestore.js)

| Function | Purpose |
|----------|---------|
| `getAllBudgetItemsWithVendors()` | Get all budget items across all weddings with vendor info |
| `getUnpaidBudgetsByVendor()` | Group unpaid budget items by vendor with totals |
| `generatePayoutFromBudget()` | Create payout from selected budget items |
| `markBudgetItemsAsPaid()` | Update budget items when payment is confirmed |
| `confirmVendorPayoutWithBudgetUpdate()` | Confirm payout and update budget items |
| `updateVendorPaymentInfo()` | Update vendor payment preferences |
| `getVendorPaymentHistory()` | Get payment history for a vendor |

### Frontend Components

| Component | Purpose |
|-----------|---------|
| `GeneratePayoutsModal` | UI for selecting budget items and creating payouts |
| `VendorManagement/*` | Vendor management with payment info |
| `FinanceManagement` | Payout tracking and payment confirmation |

## Payment Methods

### 1. Cash (Primary Method)
- Select "Cash" as payment method
- Add confirmation notes
- Upload receipt photo (optional)
- System tracks payment date

### 2. Bank Transfer
- Vendor bank details displayed from profile
- Add transaction reference in notes
- Upload bank slip as receipt
- System records transfer details

### 3. Mobile Money
- Vendor mobile money details shown
- Add transaction ID in notes
- Upload confirmation SMS/receipt
- System tracks mobile payment

## Vendor Payment Information

Vendors can have payment preferences stored in their profile:

### Cash Payments
- Default method
- No additional info needed

### Bank Transfer
- Bank name (e.g., Zanaco, FNB, Stanbic)
- Branch code
- Account name
- Account number

### Mobile Money
- Provider (MTN, Airtel, Zamtel)
- Mobile money number
- Payment notes

**Management**: `Admin → Vendor Management → Edit Vendor → Payment Information`

## Payment Status Tracking

### Budget Item Statuses
- **unpaid**: Not yet included in any payout
- **pending**: Included in payout, awaiting payment
- **paid**: Payment confirmed and completed

### Payout Statuses
- **pending**: Created, awaiting payment
- **processing**: Payment in progress (optional)
- **completed**: Payment confirmed with receipt

## Reporting & Analytics

### Finance Dashboard Shows:
- Total pending payouts
- Total paid this month
- Outstanding vendor payments
- Payment history per vendor

### Vendor Dashboard Shows:
- Total earnings
- Payment history
- Pending payments
- Associated weddings

## Security & Audit Trail

### Tracked Information:
- Who confirmed payment (`confirmedBy`)
- When payout was created (`createdAt`)
- When payment was processed (`processedAt`)
- Payment method used
- Receipt URLs
- All status changes

### Access Control:
- Only admins can generate payouts
- Only admins can confirm payments
- Budget items link back to original weddings
- Full audit trail maintained

## Usage Example

### Scenario: Paying Kamba Designs for Bridal Services

1. **Couples create budgets**:
   - Wedding A: Kamba Bridal Package - ZMW 10,000
   - Wedding B: Makeup Services - ZMW 5,000
   - Wedding C: Hair Styling - ZMW 3,000

2. **Admin generates payout**:
   - Opens "Generate Payouts"
   - Sees "Kamba designs" with 3 items totaling ZMW 18,000
   - Selects all items
   - Clicks "Generate Payout"
   - System creates payout record

3. **Budget items update**:
   - All 3 items marked as `paidStatus: "pending"`
   - Linked to payout ID

4. **Admin confirms payment**:
   - Views payout details
   - Sees all 3 budget items listed
   - Selects payment method: "Cash"
   - Adds notes: "Paid via cash to John at office"
   - Uploads receipt photo
   - Confirms payment

5. **Final updates**:
   - Payout marked as "completed"
   - All 3 budget items marked as "paid"
   - Payment recorded with timestamp
   - Vendor payment history updated

## Best Practices

1. **Regular Payout Generation**
   - Generate payouts weekly or monthly
   - Keep vendors informed of payment schedules

2. **Receipt Management**
   - Always upload receipts for cash payments
   - Store bank slips for transfers
   - Keep mobile money confirmations

3. **Vendor Communication**
   - Notify vendors when payouts are created
   - Confirm payment methods before processing
   - Share payment confirmations

4. **Reconciliation**
   - Review unpaid budget items regularly
   - Verify amounts with vendors
   - Reconcile against wedding budgets

5. **Payment Notes**
   - Document who received payment
   - Note any special arrangements
   - Record transaction references

## Troubleshooting

### Issue: Budget items not appearing in payout generation

**Solution**:
- Ensure budget item has `vendorId` field
- Check that vendor exists in vendors collection
- Verify `paidStatus` is not already "paid"

### Issue: Cannot confirm payout

**Solution**:
- Verify payout status is "pending"
- Check admin permissions
- Ensure payment method is selected

### Issue: Budget items not marked as paid after confirmation

**Solution**:
- System uses `confirmVendorPayoutWithBudgetUpdate()`
- Check that payout has `source: "budget"`
- Verify `budgetItemIds` array is present

## Future Enhancements

- [ ] Automated vendor payment notifications
- [ ] Bulk payment processing
- [ ] Payment scheduling
- [ ] Vendor portal for payment tracking
- [ ] Integration with mobile money APIs
- [ ] Automated receipt generation
- [ ] Payment approval workflows
- [ ] Multi-currency support

## Support

For technical issues or questions:
- Check console logs for detailed error messages
- Verify Firestore security rules allow access
- Ensure admin user has proper permissions
- Review audit trail in database

---

**Last Updated**: October 2025
**Version**: 1.0.0
