# Vendor CSV Import Guide

## Overview
The Vendor Import feature allows you to bulk import wedding vendors into your Kamba Weddings platform using CSV files. This is much faster than manually adding vendors one by one.

## Accessing the Import Tool

Navigate to: **Admin Panel → Vendors → Import from CSV**

Or directly at: `/admin/vendors/seed`

## CSV File Format

Your CSV file must include the following columns (in this exact order):

```csv
businessName,category,services,address,website,description,status
```

### Column Descriptions

| Column | Required | Description | Example |
|--------|----------|-------------|---------|
| **businessName** | Yes | Business or vendor name | `Southern Sun Ridgeway` |
| **category** | Yes | Vendor category (see options below) | `Venue & Reception` |
| **services** | No | Services offered (pipe-separated) | `Venue \| Reception Hall \| Catering` |
| **address** | No | Business location | `Lusaka` |
| **website** | No | Website URL | `https://southernsun.com` |
| **description** | No | Brief description | `Elegant hotel venue perfect for weddings` |
| **status** | No | Vendor status (defaults to "active") | `active` |

### Valid Category Options

The system accepts these category values (case-insensitive):

- **Venue & Reception** / Venue
- **Bridal Attire & Beauty** / Bridal / Beauty / Makeup
- **Photography & Videography** / Photography / Videography
- **Catering & Bar** / Catering
- **Flowers & Decorations** / Flowers / Decorations
- **Music & Entertainment** / Music / Entertainment
- **Transportation** / Transport
- **Invitations & Stationery** / Invitations / Stationery
- **Wedding Rings** / Rings / Jewelry
- **Honeymoon**
- **Miscellaneous** / Other

### Services Format

Multiple services should be separated by pipes (`|`) or semicolons (`;`):

```csv
Wedding Photography | Videography | Drone Coverage
```

### Status Options

- `active` - Vendor is active and visible
- `pending` - Awaiting approval
- `suspended` - Temporarily disabled
- `rejected` - Rejected vendor

If not specified, defaults to `active`.

## Sample CSV File

Download the template from the import page or use this example:

```csv
businessName,category,services,address,website,description,status
Southern Sun Ridgeway,Venue & Reception,Venue | Reception Hall,Lusaka,https://southernsun.com,Elegant hotel venue perfect for weddings,active
D&D Clothing,Bridal Attire & Beauty,Bridal Gowns | Custom Design,Lusaka,https://danddclothing.com,Premium bridal gowns and custom attire,active
Alex M. Ng'andu Photography,Photography & Videography,Wedding Photography | Portraits,Lusaka,,Professional wedding photographer,active
Classic Cuisine Caterers,Catering & Bar,Wedding Catering | Fine Dining,Lusaka,,Classic catering with international menus,active
```

## Import Process

### Step 1: Prepare Your CSV
1. Download the CSV template from the import page
2. Fill in your vendor data following the format
3. Save as a `.csv` file

### Step 2: Upload & Preview
1. Click "Choose CSV File" button
2. Select your prepared CSV file
3. Review the parsed data in the preview table
4. Check for any errors or missing data

### Step 3: Import to Firestore
1. Click "Import X Vendors to Firestore" button
2. Wait for the import to complete
3. Review the success/error summary

### Step 4: Verify & Edit
1. Navigate to **Admin → Vendor Management**
2. Verify imported vendors
3. Add missing details (contact info, pricing, payment info)

## Tips for Success

✅ **DO:**
- Use the provided template as a starting point
- Validate your CSV before importing (check for missing commas, quotes)
- Start with a small batch (10-20 vendors) to test
- Review the preview carefully before importing
- Add contact info and pricing after import

❌ **DON'T:**
- Don't use commas within fields (use pipes for separating services)
- Don't include the header row multiple times
- Don't leave businessName or category empty
- Don't import duplicate vendors (check existing vendors first)

## Common Issues & Solutions

### Issue: "CSV parsing error"
**Solution:** Check that:
- Your file is saved as `.csv` format
- You have the correct column headers
- There are no extra commas or line breaks within fields
- Text with commas is properly quoted

### Issue: "Failed to add vendor"
**Solution:**
- Check that businessName is not empty
- Verify category matches valid options
- Ensure Firestore permissions are correct

### Issue: Some vendors imported, others failed
**Solution:**
- Check the error log in the results
- Fix problematic rows in your CSV
- Re-import only the failed vendors

## After Import

Once vendors are imported:

1. **Review** - Check all vendors in Vendor Management
2. **Edit** - Add missing contact information, pricing, payment details
3. **Approve** - Change status from "pending" to "active" if needed
4. **Assign** - Link vendors to wedding projects
5. **Monitor** - Track vendor bookings and payments

## Bulk Operations

For large vendor lists:
- Break into batches of 50-100 vendors
- Import one category at a time
- Monitor Firebase usage quotas
- Use the preview feature to catch errors early

## Support

For issues or questions:
- Check this guide first
- Review Firebase console for database errors
- Contact Kamba Weddings support
- Report bugs via GitHub issues

## Technical Notes

- Imported vendors get timestamps (createdAt, updatedAt)
- Payment info structure is initialized with default values
- Category names are normalized (case-insensitive mapping)
- Services arrays are automatically parsed from pipe-separated strings
- Firestore collection: `vendors`
- No duplicate detection (manual check required)

---

**Last Updated:** 2025-01-10
