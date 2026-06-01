import {
  HStack,
  Button,
  Menu,
  MenuButton,
  MenuList,
  MenuItem,
  MenuDivider,
  Input,
} from "@chakra-ui/react";
import {
  AddIcon,
  ChevronDownIcon,
  AttachmentIcon,
  DownloadIcon,
  PhoneIcon,
} from "@chakra-ui/icons";

export default function ActionButtons({
  fileInputRef,
  contactsFileInputRef,
  onDownloadTemplate,
  onAddGuest,
  onFileInputChange,
  onImportPhonebook,
  onContactFileInputChange,
}) {
  return (
    <HStack wrap="wrap" justify="flex-end" spacing={2}>
      <Button
        leftIcon={<DownloadIcon />}
        colorScheme="gold"
        variant="outline"
        onClick={onDownloadTemplate}
        size="sm"
      >
        Download Excel Template
      </Button>

      {/* Import/Export Menu */}
      <Menu>
        <MenuButton
          as={Button}
          rightIcon={<ChevronDownIcon />}
          leftIcon={<AttachmentIcon />}
          colorScheme="gold"
          variant="outline"
          size="sm"
        >
          Import/Export
        </MenuButton>
        <MenuList>
          <MenuItem icon={<PhoneIcon />} onClick={onImportPhonebook}>
            Import from Phonebook
          </MenuItem>
          <MenuItem onClick={() => contactsFileInputRef.current?.click()}>
            Import vCard (.vcf)
          </MenuItem>
          <MenuDivider />
          <MenuItem onClick={() => fileInputRef.current?.click()}>
            Import from Excel/CSV
          </MenuItem>
          <MenuItem onClick={() => {}}>Export as CSV</MenuItem>
        </MenuList>
      </Menu>

      <Button
        leftIcon={<AddIcon />}
        colorScheme="gold"
        onClick={onAddGuest}
        size="sm"
      >
        Add Guest
      </Button>

      {/* Hidden file input for Excel import */}
      <Input
        type="file"
        ref={fileInputRef}
        accept=".csv,.xlsx,.xls"
        onChange={onFileInputChange}
        display="none"
      />

      {/* Hidden file input for vCard contact import */}
      <Input
        type="file"
        ref={contactsFileInputRef}
        accept=".vcf,.vcard,text/vcard,text/x-vcard,text/directory"
        onChange={onContactFileInputChange}
        display="none"
      />
    </HStack>
  );
}
