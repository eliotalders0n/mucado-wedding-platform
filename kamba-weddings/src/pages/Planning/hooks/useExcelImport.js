import { useState } from "react";
import { useToast } from "@chakra-ui/react";

export function useExcelImport(addGuestToFirestore) {
  const [isImporting, setIsImporting] = useState(false);
  const [importPreview, setImportPreview] = useState([]);
  const [showPreview, setShowPreview] = useState(false);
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
    csvContent += "# - rsvpStatus: pending, attending, declined, maybe\n";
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

  // Parse CSV/Excel file
  const parseCSV = (text) => {
    const lines = text.split("\n").filter(line => line.trim() && !line.startsWith("#"));
    if (lines.length < 2) {
      throw new Error("File must contain headers and at least one data row");
    }

    const headers = lines[0].split(",").map(h => h.trim().replace(/"/g, ""));
    const requiredHeaders = ["name", "email", "phone"];

    const missingHeaders = requiredHeaders.filter(h => !headers.includes(h));
    if (missingHeaders.length > 0) {
      throw new Error(`Missing required columns: ${missingHeaders.join(", ")}`);
    }

    const guests = [];
    for (let i = 1; i < lines.length; i++) {
      const values = lines[i].split(",").map(v => v.trim().replace(/"/g, ""));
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
        rsvpStatus: ["pending", "attending", "declined", "maybe"].includes(guest.rsvpStatus)
          ? guest.rsvpStatus : "pending",
        guestType: ["adult", "child", "infant"].includes(guest.guestType)
          ? guest.guestType : "adult",
        plusOne: guest.plusOne === "TRUE" || guest.plusOne === "true" || guest.plusOne === "1",
        plusOneDetails: {
          name: guest.plusOneName || "",
          email: guest.plusOneEmail || "",
          phone: guest.plusOnePhone || "",
          dietaryRestrictions: ["none", "vegetarian", "vegan", "gluten-free", "halal", "kosher", "other"].includes(guest.plusOneDiet)
            ? guest.plusOneDiet : "none",
          notes: guest.plusOneNotes || "",
        },
        dietaryRestrictions: ["none", "vegetarian", "vegan", "gluten-free", "halal", "kosher", "other"].includes(guest.dietaryRestrictions)
          ? guest.dietaryRestrictions : "none",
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

  // Handle file upload
  const handleFileUpload = (file) => {
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (e) => {
      try {
        const text = e.target.result;
        const parsedGuests = parseCSV(text);

        if (parsedGuests.length === 0) {
          throw new Error("No valid guest data found in file");
        }

        setImportPreview(parsedGuests);
        setShowPreview(true);

        toast({
          title: "File parsed successfully",
          description: `Found ${parsedGuests.length} guests. Review and confirm import.`,
          status: "success",
          duration: 3000,
          isClosable: true,
        });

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

  // Confirm and import guests
  const confirmImport = async () => {
    if (importPreview.length === 0) return;

    setIsImporting(true);
    let successCount = 0;
    let errorCount = 0;

    try {
      for (const guest of importPreview) {
        try {
          await addGuestToFirestore(guest);
          successCount++;
        } catch (error) {
          console.error(`Error importing ${guest.name}:`, error);
          errorCount++;
        }
      }

      toast({
        title: "Import completed",
        description: `${successCount} guests imported successfully${
          errorCount > 0 ? `, ${errorCount} failed` : ""
        }`,
        status: successCount > 0 ? "success" : "error",
        duration: 5000,
        isClosable: true,
      });

      // Clear preview
      setImportPreview([]);
      setShowPreview(false);

    } catch (error) {
      toast({
        title: "Import failed",
        description: error.message,
        status: "error",
        duration: 5000,
        isClosable: true,
      });
    } finally {
      setIsImporting(false);
    }
  };

  // Cancel import
  const cancelImport = () => {
    setImportPreview([]);
    setShowPreview(false);
  };

  return {
    isImporting,
    importPreview,
    showPreview,
    downloadExcelTemplate,
    handleFileUpload,
    confirmImport,
    cancelImport,
  };
}