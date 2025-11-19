import {
  HStack,
  Button,
  Menu,
  MenuButton,
  MenuList,
  MenuItem,
  Input,
} from "@chakra-ui/react";
import {
  AddIcon,
  ChevronDownIcon,
  AttachmentIcon,
  DownloadIcon,
} from "@chakra-ui/icons";

export default function ActionButtons({
  fileInputRef,
  onDownloadTemplate,
  onAddGuest,
  onFileInputChange,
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
    </HStack>
  );
}
