import { collection, addDoc, Timestamp } from "firebase/firestore";
import { db } from "../firebase/config";

/**
 * Dynamic vendor seeding utility
 * Supports CSV import and programmatic data seeding
 */

/**
 * Parse CSV text into vendor objects
 * Expected CSV format:
 * businessName,category,services,address,phone,email,website,description,status
 * OR (basic format):
 * businessName,category,services,address,website,description,status
 */
export const parseCSV = (csvText) => {
  try {
    const lines = csvText.trim().split("\n");
    const headers = lines[0].split(",").map((h) => h.trim());

    const vendors = [];
    for (let i = 1; i < lines.length; i++) {
      const line = lines[i].trim();
      if (!line) continue;

      // Handle CSV parsing with proper quote handling
      const values = [];
      let currentValue = "";
      let insideQuotes = false;

      for (let char of line) {
        if (char === '"') {
          insideQuotes = !insideQuotes;
        } else if (char === "," && !insideQuotes) {
          values.push(currentValue.trim());
          currentValue = "";
        } else {
          currentValue += char;
        }
      }
      values.push(currentValue.trim());

      const vendor = {};
      headers.forEach((header, index) => {
        vendor[header] = values[index] || "";
      });

      // Parse services (comma-separated or pipe-separated)
      if (vendor.services) {
        vendor.services = vendor.services
          .split(/[|;]/)
          .map((s) => s.trim())
          .filter((s) => s);
      } else {
        vendor.services = [];
      }

      // Set default status if not provided
      if (!vendor.status) {
        vendor.status = "active";
      }

      vendors.push(vendor);
    }

    return { success: true, vendors, count: vendors.length };
  } catch (error) {
    return {
      success: false,
      error: `CSV parsing error: ${error.message}`,
    };
  }
};

/**
 * Map category name to internal category code
 */
const mapCategory = (categoryName) => {
  const categoryMap = {
    "venue & reception": "venue",
    venue: "venue",
    "bridal attire & beauty": "bridal",
    "bridal attire": "bridal",
    bridal: "bridal",
    beauty: "makeup",
    makeup: "makeup",
    "makeup & beauty": "makeup",
    "photography & videography": "photography",
    photography: "photography",
    videography: "photography",
    "catering & bar": "catering",
    catering: "catering",
    "flowers & decorations": "flowers",
    flowers: "flowers",
    decorations: "decoration",
    decoration: "decoration",
    "music & entertainment": "music",
    music: "music",
    entertainment: "music",
    transportation: "transport",
    transport: "transport",
    "invitations & stationery": "other",
    invitations: "other",
    stationery: "other",
    "wedding rings": "other",
    rings: "other",
    jewelry: "other",
    honeymoon: "other",
    miscellaneous: "other",
    other: "other",
  };

  return categoryMap[categoryName.toLowerCase()] || "other";
};

/**
 * Seeds vendors from parsed data array
 */
export const seedVendorsFromData = async (vendorData) => {
  try {
    console.log("Starting vendor seeding...");
    const vendorsRef = collection(db, "vendors");
    let successCount = 0;
    let errorCount = 0;
    const errors = [];

    for (const vendor of vendorData) {
      try {
        const vendorDoc = {
          name: vendor.contactName || vendor.name || "",
          businessName: vendor.businessName || "",
          email: vendor.email || "",
          phone: vendor.phone || "",
          category: mapCategory(vendor.category || "other"),
          description: vendor.description || "",
          services: Array.isArray(vendor.services)
            ? vendor.services
            : [vendor.services].filter(Boolean),
          website: vendor.website || "",
          address: vendor.address || "",
          pricing: vendor.pricing || "",
          status: vendor.status || "active",
          paymentInfo: {
            preferredMethod: "cash",
            bankName: "",
            accountNumber: "",
            accountName: "",
            branchCode: "",
            mobileMoneyNumber: "",
            mobileMoneyProvider: "",
            paymentNotes: "",
          },
          createdAt: Timestamp.now(),
          updatedAt: Timestamp.now(),
        };

        await addDoc(vendorsRef, vendorDoc);
        successCount++;
        console.log(`✓ Added: ${vendorDoc.businessName}`);
      } catch (error) {
        errorCount++;
        const errorMsg = `Failed to add ${vendor.businessName}: ${error.message}`;
        console.error(`✗ ${errorMsg}`);
        errors.push(errorMsg);
      }
    }

    console.log("\n=== Seeding Complete ===");
    console.log(`✓ Successfully added: ${successCount} vendors`);
    console.log(`✗ Failed: ${errorCount} vendors`);
    console.log(`Total: ${vendorData.length} vendors`);

    return {
      success: true,
      successCount,
      errorCount,
      total: vendorData.length,
      errors: errors.length > 0 ? errors : null,
    };
  } catch (error) {
    console.error("Error seeding vendors:", error);
    return {
      success: false,
      error: error.message,
    };
  }
};
