import { useState } from "react";
import { useToast } from "@chakra-ui/react";

export function useExcelImport(addGuestToFirestore, updateGuestInFirestore, existingGuests = [], createGuestInvitation = null, loadData = null) {
  const [isImporting, setIsImporting] = useState(false);
  const [importPreview, setImportPreview] = useState([]);
  const [showPreview, setShowPreview] = useState(false);
  const [duplicateHandling, setDuplicateHandling] = useState("skip"); // "skip" or "overwrite"
  const [duplicates, setDuplicates] = useState([]);
  const [importProgress, setImportProgress] = useState({ current: 0, total: 0 });
  const toast = useToast();

  // Excel template structure
  const excelTemplate = [
    {
      name: "John Smith",
      email: "john@example.com",
      phone: "+260971234567",
      address: "123 Main St, Lusaka",
      rsvpStatus: "pending",
      guestType: "adult",
      plusOne: "FALSE",
      plusOneName: "",
      plusOneEmail: "",
      plusOnePhone: "",
      plusOneDiet: "none",
      plusOneNotes: "",
      dietaryRestrictions: "vegetarian",
      notes: "VIP guest",
      tableAssignment: "Table 1",
    },
    {
      name: "Sarah Johnson",
      email: "sarah@example.com",
      phone: "+260977654321",
      address: "456 Oak Ave, Ndola",
      rsvpStatus: "pending",
      guestType: "adult",
      plusOne: "TRUE",
      plusOneName: "Mike Johnson",
      plusOneEmail: "mike@example.com",
      plusOnePhone: "+260978888888",
      plusOneDiet: "gluten-free",
      plusOneNotes: "Allergic to nuts",
      dietaryRestrictions: "none",
      notes: "College friend",
      tableAssignment: "Table 2",
    }
  ];

  // Download Excel template
  const downloadExcelTemplate = () => {
    const headers = [
      "name",
      "email",
      "phone",
      "address",
      "rsvpStatus",
      "guestType",
      "plusOne",
      "plusOneName",
      "plusOneEmail",
      "plusOnePhone",
      "plusOneDiet",
      "plusOneNotes",
      "dietaryRestrictions",
      "notes",
      "tableAssignment"
    ];

    // Create CSV content (Excel can open CSV files)
    let csvContent = headers.join(",") + "\n";

    // Add template rows
    excelTemplate.forEach(row => {
      const values = headers.map(header => {
        const value = row[header] || "";
        // Escape quotes and wrap in quotes if contains comma
        return value.includes(",") ? `"${value.replace(/"/g, '""')}"` : value;
      });
      csvContent += values.join(",") + "\n";
    });

    // Add additional instructions as comments
    csvContent += "\n# INSTRUCTIONS:\n";
    csvContent += "# - Fill in guest details in the rows above\n";
    csvContent += "# - rsvpStatus: pending, attending, declined\n";
    csvContent += "# - guestType: adult, child, infant\n";
    csvContent += "# - plusOne: TRUE or FALSE\n";
    csvContent += "# - dietaryRestrictions: none, vegetarian, vegan, gluten-free, halal, kosher, other\n";
    csvContent += "# - Delete these instruction rows before importing\n";

    // Create download
    const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" });
    const link = document.createElement("a");
    const url = URL.createObjectURL(blob);
    link.setAttribute("href", url);
    link.setAttribute("download", "guest_list_template.csv");
    link.style.visibility = "hidden";
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);

    toast({
      title: "Template downloaded",
      description: "Fill in the template and upload it to import guests",
      status: "success",
      duration: 4000,
      isClosable: true,
    });
  };

  // Proper CSV parser that handles quoted fields with commas
  const parseCSVLine = (line) => {
    const values = [];
    let current = '';
    let inQuotes = false;

    for (let i = 0; i < line.length; i++) {
      const char = line[i];
      const nextChar = line[i + 1];

      if (char === '"') {
        if (inQuotes && nextChar === '"') {
          // Escaped quote
          current += '"';
          i++; // Skip next quote
        } else {
          // Toggle quote state
          inQuotes = !inQuotes;
        }
      } else if (char === ',' && !inQuotes) {
        // Field separator
        values.push(current.trim());
        current = '';
      } else {
        current += char;
      }
    }

    // Add the last field
    values.push(current.trim());

    return values;
  };

  // Parse CSV/Excel file
  const parseCSV = (text) => {
    const lines = text.split("\n").filter(line => line.trim() && !line.startsWith("#"));
    if (lines.length < 2) {
      throw new Error("File must contain headers and at least one data row");
    }

    const headers = parseCSVLine(lines[0]).map(h => h.replace(/"/g, ""));
    const requiredHeaders = ["name", "email", "phone"];

    const missingHeaders = requiredHeaders.filter(h => !headers.includes(h));
    if (missingHeaders.length > 0) {
      throw new Error(`Missing required columns: ${missingHeaders.join(", ")}`);
    }

    const guests = [];
    for (let i = 1; i < lines.length; i++) {
      const values = parseCSVLine(lines[i]).map(v => v.replace(/^"|"$/g, "")); // Remove surrounding quotes
      const guest = {};

      headers.forEach((header, index) => {
        guest[header] = values[index] || "";
      });

      // Validate and transform data
      const transformedGuest = {
        name: guest.name || "",
        email: guest.email || "",
        phone: guest.phone || "",
        address: guest.address || "",
        rsvpStatus: ["pending", "attending", "declined"].includes(guest.rsvpStatus?.toLowerCase())
          ? guest.rsvpStatus.toLowerCase() : "pending",
        guestType: ["adult", "child", "infant"].includes(guest.guestType?.toLowerCase())
          ? guest.guestType.toLowerCase() : "adult",
        plusOne: guest.plusOne === "TRUE" || guest.plusOne === "True" || guest.plusOne === "true" || guest.plusOne === "1",
        plusOneDetails: {
          name: guest.plusOneName || "",
          email: guest.plusOneEmail || "",
          phone: guest.plusOnePhone || "",
          dietaryRestrictions: ["none", "vegetarian", "vegan", "gluten-free", "halal", "kosher", "other"].includes(guest.plusOneDiet?.toLowerCase())
            ? guest.plusOneDiet.toLowerCase() : "none",
          notes: guest.plusOneNotes || "",
        },
        dietaryRestrictions: ["none", "vegetarian", "vegan", "gluten-free", "halal", "kosher", "other"].includes(guest.dietaryRestrictions?.toLowerCase())
          ? guest.dietaryRestrictions.toLowerCase() : "none",
        notes: guest.notes || "",
        invitedDate: new Date().toISOString().split("T")[0],
        rsvpDate: "",
        tableAssignment: guest.tableAssignment || "",
      };

      // Skip empty rows
      if (transformedGuest.name.trim()) {
        guests.push(transformedGuest);
      }
    }

    return guests;
  };

  const normalizeVCardValue = (value = "") =>
    value
      .replace(/\\n/g, " ")
      .replace(/\\,/g, ",")
      .replace(/\\;/g, ";")
      .trim();

  const unfoldVCardLines = (text) => {
    const normalized = text.replace(/\r\n/g, "\n").replace(/\r/g, "\n");
    return normalized.split("\n").reduce((lines, line) => {
      if ((line.startsWith(" ") || line.startsWith("\t")) && lines.length > 0) {
        lines[lines.length - 1] += line.slice(1);
      } else {
        lines.push(line);
      }
      return lines;
    }, []);
  };

  const getVCardFieldName = (line = "") => line.split(":", 1)[0].split(";", 1)[0].toUpperCase();

  const getVCardFieldValue = (line = "") => {
    const separatorIndex = line.indexOf(":");
    if (separatorIndex === -1) return "";
    return normalizeVCardValue(line.slice(separatorIndex + 1));
  };

  const parseVCard = (text) => {
    const lines = unfoldVCardLines(text);
    const contacts = [];
    let currentContact = null;

    lines.forEach((line) => {
      const fieldName = getVCardFieldName(line);

      if (fieldName === "BEGIN" && getVCardFieldValue(line).toUpperCase() === "VCARD") {
        currentContact = { name: "", email: "", phone: "" };
        return;
      }

      if (fieldName === "END" && getVCardFieldValue(line).toUpperCase() === "VCARD") {
        if (currentContact?.name || currentContact?.email || currentContact?.phone) {
          contacts.push(currentContact);
        }
        currentContact = null;
        return;
      }

      if (!currentContact) return;

      if (fieldName === "FN" && !currentContact.name) {
        currentContact.name = getVCardFieldValue(line);
      }

      if (fieldName === "N" && !currentContact.name) {
        const [familyName, givenName, additionalName] = getVCardFieldValue(line).split(";");
        currentContact.name = [givenName, additionalName, familyName]
          .filter(Boolean)
          .join(" ")
          .trim();
      }

      if (fieldName === "TEL" && !currentContact.phone) {
        currentContact.phone = getVCardFieldValue(line);
      }

      if (fieldName === "EMAIL" && !currentContact.email) {
        currentContact.email = getVCardFieldValue(line);
      }
    });

    const guests = contacts
      .map((contact) => ({
        name: contact.name || contact.phone || contact.email || "",
        email: contact.email || "",
        phone: contact.phone || "",
        address: "",
        rsvpStatus: "pending",
        guestType: "adult",
        plusOne: false,
        plusOneDetails: {
          name: "",
          email: "",
          phone: "",
          dietaryRestrictions: "none",
          notes: "",
        },
        dietaryRestrictions: "none",
        notes: "Imported from phonebook",
        invitedDate: new Date().toISOString().split("T")[0],
        rsvpDate: "",
        tableAssignment: "",
      }))
      .filter((guest) => guest.name.trim());

    if (guests.length === 0) {
      throw new Error("No valid contacts found in the vCard file");
    }

    return guests;
  };

  const normalizePhonebookContact = (contact) => ({
    name: Array.isArray(contact.name) ? contact.name[0] || "" : contact.name || "",
    email: Array.isArray(contact.email) ? contact.email[0] || "" : contact.email || "",
    phone: Array.isArray(contact.tel) ? contact.tel[0] || "" : contact.tel || "",
    address: "",
    rsvpStatus: "pending",
    guestType: "adult",
    plusOne: false,
    plusOneDetails: {
      name: "",
      email: "",
      phone: "",
      dietaryRestrictions: "none",
      notes: "",
    },
    dietaryRestrictions: "none",
    notes: "Imported from phonebook",
    invitedDate: new Date().toISOString().split("T")[0],
    rsvpDate: "",
    tableAssignment: "",
  });

  // Detect duplicates by phone number
  const detectDuplicates = (parsedGuests) => {
    const duplicateList = [];
    const guestsWithDuplicateInfo = parsedGuests.map((guest) => {
      // Find existing guest by phone number
      const existingGuest = existingGuests.find(
        (eg) => eg.phone && guest.phone &&
        eg.phone.replace(/\s+/g, '') === guest.phone.replace(/\s+/g, '')
      );

      if (existingGuest) {
        duplicateList.push({
          imported: guest,
          existing: existingGuest,
        });
        return {
          ...guest,
          isDuplicate: true,
          existingGuestId: existingGuest.id,
        };
      }

      return {
        ...guest,
        isDuplicate: false,
      };
    });

    return { guestsWithDuplicateInfo, duplicateList };
  };

  const previewImport = (parsedGuests, sourceLabel = "file") => {
    if (parsedGuests.length === 0) {
      throw new Error("No valid guest data found");
    }

    // Detect duplicates
    const { guestsWithDuplicateInfo, duplicateList } = detectDuplicates(parsedGuests);

    setImportPreview(guestsWithDuplicateInfo);
    setDuplicates(duplicateList);
    setShowPreview(true);

    const duplicateCount = duplicateList.length;
    const newCount = parsedGuests.length - duplicateCount;

    toast({
      title: "Guests ready to import",
      description: `Found ${parsedGuests.length} guests from ${sourceLabel} (${newCount} new, ${duplicateCount} duplicates). Review and confirm import.`,
      status: duplicateCount > 0 ? "info" : "success",
      duration: 5000,
      isClosable: true,
    });
  };

  // Handle file upload
  const handleFileUpload = (file) => {
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (e) => {
      try {
        const text = e.target.result;
        const parsedGuests = parseCSV(text);

        previewImport(parsedGuests, "Excel/CSV");

      } catch (error) {
        toast({
          title: "Import error",
          description: error.message,
          status: "error",
          duration: 5000,
          isClosable: true,
        });
      }
    };

    reader.onerror = () => {
      toast({
        title: "File read error",
        description: "Could not read the uploaded file",
        status: "error",
        duration: 3000,
        isClosable: true,
      });
    };

    reader.readAsText(file);
  };

  const handleVCardUpload = (file) => {
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (e) => {
      try {
        const parsedGuests = parseVCard(e.target.result);
        previewImport(parsedGuests, "phonebook");
      } catch (error) {
        toast({
          title: "Contact import error",
          description: error.message,
          status: "error",
          duration: 5000,
          isClosable: true,
        });
      }
    };

    reader.onerror = () => {
      toast({
        title: "File read error",
        description: "Could not read the selected contacts file",
        status: "error",
        duration: 3000,
        isClosable: true,
      });
    };

    reader.readAsText(file);
  };

  const importFromPhonebook = async (fallbackToFilePicker) => {
    const supportsContactPicker =
      typeof navigator !== "undefined" &&
      navigator.contacts &&
      typeof navigator.contacts.select === "function";

    if (!supportsContactPicker) {
      toast({
        title: "Select a contacts file",
        description: "Direct phonebook access is not available in this browser. Import a vCard (.vcf) exported from your contacts instead.",
        status: "info",
        duration: 6000,
        isClosable: true,
      });
      fallbackToFilePicker?.();
      return;
    }

    try {
      const supportedProperties = typeof navigator.contacts.getProperties === "function"
        ? await navigator.contacts.getProperties()
        : ["name", "tel", "email"];
      const properties = ["name", "tel", "email"].filter((property) =>
        supportedProperties.includes(property)
      );

      if (properties.length === 0) {
        throw new Error("This browser does not expose contact name, phone, or email fields.");
      }

      const contacts = await navigator.contacts.select(properties, { multiple: true });
      const parsedGuests = contacts
        .map(normalizePhonebookContact)
        .filter((guest) => guest.name.trim() || guest.phone.trim() || guest.email.trim())
        .map((guest) => ({
          ...guest,
          name: guest.name || guest.phone || guest.email,
        }));

      previewImport(parsedGuests, "phonebook");
    } catch (error) {
      if (error?.name === "AbortError" || error?.name === "NotAllowedError") {
        return;
      }

      toast({
        title: "Phonebook import unavailable",
        description: error.message || "Try importing a vCard (.vcf) file instead.",
        status: "error",
        duration: 5000,
        isClosable: true,
      });
    }
  };

  // Confirm and import guests
  const confirmImport = async () => {
    if (importPreview.length === 0) return;

    setIsImporting(true);
    setImportProgress({ current: 0, total: importPreview.length });

    let addedCount = 0;
    let updatedCount = 0;
    let skippedCount = 0;
    let errorCount = 0;

    try {
      for (let i = 0; i < importPreview.length; i++) {
        const guest = importPreview[i];
        try {
          if (guest.isDuplicate) {
            if (duplicateHandling === "overwrite") {
              // Update existing guest
              const { isDuplicate, existingGuestId, ...guestData } = guest;
              // Don't show toast or reload data for each guest
              await updateGuestInFirestore(existingGuestId, guestData, { showToast: false, reloadData: false });

              // Create invitation if it doesn't exist and createGuestInvitation is available
              if (createGuestInvitation) {
                try {
                  // Check if guest already has an invitation by looking at existing guest
                  const existingGuest = existingGuests.find(g => g.id === existingGuestId);
                  if (!existingGuest?.invitationId) {
                    await createGuestInvitation(existingGuestId, false);
                  }
                } catch (invError) {
                  console.error(`Error creating invitation for updated guest ${guest.name}:`, invError);
                }
              }

              updatedCount++;
            } else {
              // Skip duplicate
              skippedCount++;
            }
          } else {
            // Add new guest (invitation is automatically created by Firebase)
            const { isDuplicate, ...guestData } = guest;
            // Don't show toast or reload data for each guest
            await addGuestToFirestore(guestData, { showToast: false, reloadData: false });
            addedCount++;
          }
        } catch (error) {
          console.error(`Error importing ${guest.name}:`, error);
          errorCount++;
        }

        // Update progress
        setImportProgress({ current: i + 1, total: importPreview.length });
      }

      // Reload all data once at the end
      if (loadData && (addedCount > 0 || updatedCount > 0)) {
        await loadData();
      }

      // Build success message
      let description = [];
      if (addedCount > 0) description.push(`${addedCount} added`);
      if (updatedCount > 0) description.push(`${updatedCount} updated`);
      if (skippedCount > 0) description.push(`${skippedCount} skipped`);
      if (errorCount > 0) description.push(`${errorCount} failed`);

      toast({
        title: "Import completed",
        description: description.join(", "),
        status: errorCount === importPreview.length ? "error" : "success",
        duration: 5000,
        isClosable: true,
      });

      // Clear preview
      setImportPreview([]);
      setDuplicates([]);
      setShowPreview(false);
      setImportProgress({ current: 0, total: 0 });

    } catch (error) {
      toast({
        title: "Import failed",
        description: error.message,
        status: "error",
        duration: 5000,
        isClosable: true,
      });
      setImportProgress({ current: 0, total: 0 });
    } finally {
      setIsImporting(false);
    }
  };

  // Cancel import
  const cancelImport = () => {
    setImportPreview([]);
    setDuplicates([]);
    setShowPreview(false);
  };

  return {
    isImporting,
    importPreview,
    showPreview,
    duplicateHandling,
    setDuplicateHandling,
    duplicates,
    importProgress,
    downloadExcelTemplate,
    handleFileUpload,
    handleVCardUpload,
    importFromPhonebook,
    confirmImport,
    cancelImport,
  };
}
