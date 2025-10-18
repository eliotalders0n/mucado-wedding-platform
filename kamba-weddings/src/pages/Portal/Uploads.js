import { useState, useRef, useEffect } from "react";
import {
  Box,
  Button,
  VStack,
  HStack,
  Progress,
  Text,
  useToast,
  Select,
  Textarea,
  Image,
  IconButton,
  Modal,
  ModalOverlay,
  ModalContent,
  ModalBody,
  ModalCloseButton,
  useDisclosure,
  Flex,
  Card,
  CardBody,
  Badge,
  Alert,
  AlertIcon,
  Container,
  Heading,
} from "@chakra-ui/react";
import { useParams, useNavigate } from "react-router-dom";
import {
  getStorage,
  ref,
  uploadBytesResumable,
  getDownloadURL,
} from "firebase/storage";
import { doc, getDoc } from "firebase/firestore";
import { db } from "../../firebase/config";
import { useGuestAuth } from "../../contexts/GuestAuthContext";
import { addPhoto } from "../../firebase/firestore";
import {
  AddIcon,
  ViewIcon,
  DeleteIcon,
  AtSignIcon,
  LockIcon,
} from "@chakra-ui/icons";

export default function Uploads() {
  const { weddingId } = useParams();
  const navigate = useNavigate();
  const [selectedImages, setSelectedImages] = useState([]);
  const [uploadProgress, setUploadProgress] = useState(0);
  const [isUploading, setIsUploading] = useState(false);
  const [category, setCategory] = useState("other");
  const [caption, setCaption] = useState("");
  const [previewImage, setPreviewImage] = useState(null);
  const [weddingSettings, setWeddingSettings] = useState(null);
  const [loadingSettings, setLoadingSettings] = useState(true);
  const { guest } = useGuestAuth();
  const toast = useToast();
  const { isOpen, onOpen, onClose } = useDisclosure();
  const fileInputRef = useRef();
  const cameraInputRef = useRef();

  useEffect(() => {
    const loadWeddingSettings = async () => {
      if (!weddingId) return;

      try {
        const weddingRef = doc(db, "weddings", weddingId);
        const weddingSnap = await getDoc(weddingRef);

        if (weddingSnap.exists()) {
          setWeddingSettings(weddingSnap.data());
        }
      } catch (error) {
        console.error("Error loading wedding settings:", error);
      } finally {
        setLoadingSettings(false);
      }
    };

    loadWeddingSettings();
  }, [weddingId, db]);

  const categories = [
    { value: "engagement", label: "💍 Engagement", emoji: "💍" },
    { value: "chilanga_mulilo", label: "🔥 Chilanga Mulilo", emoji: "🔥" },
    { value: "reception", label: "🎉 Reception", emoji: "🎉" },
    { value: "final_day", label: "👰 Final Day", emoji: "👰" },
    { value: "other", label: "✨ Other Moments", emoji: "✨" },
  ];

  const handleCameraCapture = () => {
    cameraInputRef.current?.click();
  };

  const processFiles = (files) => {
    const fileArray = Array.from(files);
    const imageFiles = fileArray.filter(
      (file) => file.type.startsWith("image/") || file.type.startsWith("video/")
    );

    const newImages = imageFiles.map((file, index) => ({
      id: Date.now() + index,
      file,
      preview: URL.createObjectURL(file),
      type: file.type.startsWith("video/") ? "video" : "image",
    }));

    setSelectedImages((prev) => [...prev, ...newImages]);
  };

  const handleFileChange = (e) => {
    if (e.target.files && e.target.files.length > 0) {
      processFiles(e.target.files);
    }
  };

  const removeImage = (id) => {
    setSelectedImages((prev) => {
      const updated = prev.filter((img) => img.id !== id);
      const toRemove = prev.find((img) => img.id === id);
      if (toRemove) {
        URL.revokeObjectURL(toRemove.preview);
      }
      return updated;
    });
  };

  const openPreview = (image) => {
    setPreviewImage(image);
    onOpen();
  };

  const handleUpload = async () => {
    if (selectedImages.length === 0) return;
    if (!weddingId) {
      toast({
        title: "❌ Error",
        description: "Wedding ID not found",
        status: "error",
        duration: 3000,
      });
      return;
    }

    setIsUploading(true);
    const storage = getStorage();
    let successCount = 0;
    let failCount = 0;

    try {
      for (let i = 0; i < selectedImages.length; i++) {
        const imageData = selectedImages[i];
        const file = imageData.file;
        const timestamp = Date.now();
        const fileName = `${timestamp}_${file.name.replace(
          /[^a-zA-Z0-9.]/g,
          "_"
        )}`;

        // Generate a consistent guest identifier for storage path
        // Priority: 1. invitationId (when available), 2. guest.id, 3. access code format, 4. anonymous
        const guestIdentifier =
          guest?.invitationId ||
          guest?.id ||
          (guest?.accessMethod === "accessCode"
            ? `access_${weddingId}_${
                guest?.name?.replace(/\s+/g, "_").toLowerCase() || "guest"
              }`
            : null) ||
          "anonymous";

        const storagePath = `weddings/${weddingId}/photos/${guestIdentifier}/${fileName}`;
        const storageRef = ref(storage, storagePath);

        try {
          const uploadTask = uploadBytesResumable(storageRef, file);

          await new Promise((resolve, reject) => {
            uploadTask.on(
              "state_changed",
              (snapshot) => {
                const progress =
                  (i * 100 +
                    (snapshot.bytesTransferred / snapshot.totalBytes) * 100) /
                  selectedImages.length;
                setUploadProgress(progress);
              },
              (error) => {
                console.error("Upload failed:", error);
                reject(error);
              },
              async () => {
                try {
                  const downloadURL = await getDownloadURL(
                    uploadTask.snapshot.ref
                  );

                  await addPhoto(weddingId, {
                    storagePath,
                    downloadURL,
                    fileName: file.name,
                    category,
                    caption: caption.trim() || null,
                    uploadedBy: guest?.name || "Anonymous Guest",
                    guestId: guestIdentifier,
                    guestType: guest?.accessMethod || "invitation",
                    fileSize: file.size,
                    contentType: file.type,
                    type: imageData.type,
                  });

                  successCount++;
                  resolve();
                } catch (error) {
                  console.error("Error saving photo metadata:", error);
                  failCount++;
                  reject(error);
                }
              }
            );
          });
        } catch (error) {
          console.error("Error uploading file:", file.name, error);
          failCount++;
        }
      }

      if (successCount > 0) {
        toast({
          title: "🎉 Memories Added!",
          description: `${successCount} ${
            selectedImages.length > 1 ? "memories" : "memory"
          } added to the gallery successfully!`,
          status: "success",
          duration: 3000,
        });

        // Navigate to gallery after successful upload
        setTimeout(() => {
          navigate(`/portal/${weddingId}/gallery`);
        }, 1500);
      }

      if (failCount > 0) {
        toast({
          title: "⚠️ Some uploads failed",
          description: `${failCount} ${
            failCount > 1 ? "items" : "item"
          } failed to upload`,
          status: "warning",
          duration: 5000,
        });
      }

      // Clean up and reset
      selectedImages.forEach((img) => URL.revokeObjectURL(img.preview));
      setSelectedImages([]);
      setCaption("");
      setUploadProgress(0);
    } catch (error) {
      console.error("Upload process error:", error);
      toast({
        title: "❌ Upload Failed",
        description: "Something went wrong. Please try again!",
        status: "error",
        duration: 5000,
      });
    } finally {
      setIsUploading(false);
    }
  };

  if (!weddingId) {
    return (
      <Container maxW="md" py={8}>
        <Alert status="error" borderRadius="xl">
          <AlertIcon />
          Wedding not found. Please check your link and try again.
        </Alert>
      </Container>
    );
  }

  if (loadingSettings) {
    return (
      <Container maxW="md" py={8}>
        <VStack spacing={4}>
          <Text>Loading...</Text>
        </VStack>
      </Container>
    );
  }

  if (weddingSettings && weddingSettings.allowPhotoUploads === false) {
    return (
      <Container maxW="md" py={8}>
        <VStack spacing={6} textAlign="center">
          <LockIcon boxSize={16} color="gray.400" />
          <Heading size="lg" color="gray.600">
            Photo Uploads Disabled
          </Heading>
          <Text color="gray.500" maxW="400px" lineHeight="1.6">
            Photo uploads have been disabled for this wedding portal. Please
            contact the couple if you believe this is an error.
          </Text>
          <Alert status="info" borderRadius="xl">
            <AlertIcon />
            <Box>
              <Text fontWeight="semibold">Alternative Options</Text>
              <Text fontSize="sm">
                You can still view the gallery and timeline to see shared
                memories from this celebration.
              </Text>
            </Box>
          </Alert>
        </VStack>
      </Container>
    );
  }

  return (
    <Container maxW="md" p={0} minH="50vh">
      {/* Header */}
      <Box
        bg="white"
        borderBottom="1px"
        borderColor="gray.100"
        px={4}
        py={3}
        position="sticky"
        top={0}
        zIndex={10}
      >
        <Text fontSize="lg" fontWeight="bold" textAlign="center">
          Share Your Memories ✨
        </Text>
      </Box>

      <VStack spacing={0} align="stretch">
        {/* Camera Actions */}
        <Box p={4} bg="white">
          <VStack spacing={3}>
            <HStack spacing={3} w="full">
              {/* Camera Capture Button */}
              <Button
                flex={1}
                size="lg"
                colorScheme="brand"
                onClick={handleCameraCapture}
                leftIcon={<AddIcon />}
                borderRadius="full"
                boxShadow="lg"
                _hover={{ transform: "translateY(-2px)", boxShadow: "xl" }}
                transition="all 0.2s"
              >
                Take Photo
              </Button>
            </HStack>

            {/* Hidden file inputs */}
            <input
              ref={cameraInputRef}
              type="file"
              accept="image/*,video/*"
              capture="environment"
              multiple
              onChange={handleFileChange}
              style={{ display: "none" }}
            />
            <input
              ref={fileInputRef}
              type="file"
              accept="image/*,video/*"
              multiple
              onChange={handleFileChange}
              style={{ display: "none" }}
            />
          </VStack>
        </Box>

        {/* Selected Images Preview */}
        {selectedImages.length > 0 && (
          <Box p={4} bg="gray.50">
            <Text fontSize="sm" color="gray.600" mb={3} textAlign="center">
              {selectedImages.length}{" "}
              {selectedImages.length === 1 ? "photo" : "photos"} selected
            </Text>

            <Flex
              gap={2}
              overflowX="auto"
              pb={2}
              sx={{
                "&::-webkit-scrollbar": { height: "4px" },
                "&::-webkit-scrollbar-track": { bg: "gray.100" },
                "&::-webkit-scrollbar-thumb": {
                  bg: "gray.300",
                  borderRadius: "full",
                },
              }}
            >
              {selectedImages.map((image) => (
                <Box key={image.id} position="relative" flexShrink={0}>
                  <Box
                    w="85vw"
                    h="50vh"
                    borderRadius="lg"
                    overflow="hidden"
                    border="2px"
                    borderColor="white"
                    boxShadow="md"
                    cursor="pointer"
                    onClick={() => openPreview(image)}
                    _hover={{ transform: "scale(1.05)" }}
                    transition="transform 0.2s"
                  >
                    {image.type === "video" ? (
                      <Box
                        w="full"
                        h="full"
                        bg="gray.800"
                        display="flex"
                        alignItems="center"
                        justifyContent="center"
                        color="white"
                        fontSize="xs"
                      >
                        🎬 VIDEO
                      </Box>
                    ) : (
                      <Image
                        src={image.preview}
                        alt="Preview"
                        w="full"
                        h="full"
                        objectFit="cover"
                      />
                    )}
                  </Box>
                  <IconButton
                    icon={<DeleteIcon />}
                    size="sm"
                    colorScheme="red"
                    position="absolute"
                    top="6px"
                    right="-6px"
                    borderRadius="full"
                    onClick={() => removeImage(image.id)}
                    boxShadow="md"
                  />
                </Box>
              ))}
            </Flex>
          </Box>
        )}

        {/* Upload Form */}
        {selectedImages.length > 0 && (
          <Box p={4} bg="white">
            <VStack spacing={4}>
              {/* Category Selection */}
              <Box w="full">
                <Text
                  fontSize="sm"
                  fontWeight="semibold"
                  mb={2}
                  color="gray.700"
                >
                  Category
                </Text>
                <Select
                  value={category}
                  onChange={(e) => setCategory(e.target.value)}
                  borderRadius="xl"
                  border="2px"
                  borderColor="gray.200"
                  _focus={{ borderColor: "brand.500", boxShadow: "none" }}
                >
                  {categories.map((cat) => (
                    <option key={cat.value} value={cat.value}>
                      {cat.label}
                    </option>
                  ))}
                </Select>
              </Box>

              {/* Caption */}
              <Box w="full">
                <Text
                  fontSize="sm"
                  fontWeight="semibold"
                  mb={2}
                  color="gray.700"
                >
                  Caption (Optional)
                </Text>
                <Textarea
                  value={caption}
                  onChange={(e) => setCaption(e.target.value)}
                  placeholder="Share the story behind these moments..."
                  rows={3}
                  borderRadius="xl"
                  border="2px"
                  borderColor="gray.200"
                  _focus={{ borderColor: "brand.500", boxShadow: "none" }}
                  resize="none"
                />
                <Text fontSize="xs" color="gray.500" mt={1} textAlign="right">
                  {caption.length}/200
                </Text>
              </Box>

              {/* Upload Progress */}
              {isUploading && (
                <Box w="full">
                  <HStack justify="space-between" mb={2}>
                    <Text fontSize="sm" color="brand.600" fontWeight="semibold">
                      Uploading your memories...
                    </Text>
                    <Text fontSize="sm" color="brand.600" fontWeight="bold">
                      {Math.round(uploadProgress)}%
                    </Text>
                  </HStack>
                  <Progress
                    value={uploadProgress}
                    size="lg"
                    colorScheme="brand"
                    borderRadius="full"
                    bg="gray.100"
                  />
                </Box>
              )}

              {/* Upload Button */}
              <Button
                w="full"
                size="lg"
                colorScheme="brand"
                onClick={handleUpload}
                isDisabled={isUploading}
                isLoading={isUploading}
                loadingText={`Sharing ${selectedImages.length} ${
                  selectedImages.length === 1 ? "memory" : "memories"
                }...`}
                borderRadius="full"
                boxShadow="lg"
                _hover={{ transform: "translateY(-2px)", boxShadow: "xl" }}
                transition="all 0.2s"
                leftIcon={<AtSignIcon />}
              >
                {isUploading
                  ? `Sharing ${selectedImages.length} ${
                      selectedImages.length === 1 ? "memory" : "memories"
                    }...`
                  : `Share ${selectedImages.length} ${
                      selectedImages.length === 1 ? "Memory" : "Memories"
                    }`}
              </Button>

              {/* Upload Info */}
              <Card w="full" variant="filled" bg="blue.50" borderRadius="xl">
                <CardBody p={3}>
                  <HStack spacing={2}>
                    <Badge
                      colorScheme="blue"
                      variant="solid"
                      borderRadius="full"
                    >
                      {categories.find((c) => c.value === category)?.emoji}
                    </Badge>
                    <Text fontSize="sm" color="blue.700">
                      <Text as="span" fontWeight="semibold">
                        {categories
                          .find((c) => c.value === category)
                          ?.label.replace(/^[^\s]+\s/, "")}
                      </Text>
                      {caption && (
                        <Text as="span" ml={2}>
                          • "{caption.slice(0, 30)}
                          {caption.length > 30 ? "..." : ""}"
                        </Text>
                      )}
                    </Text>
                  </HStack>
                </CardBody>
              </Card>
            </VStack>
          </Box>
        )}

        {/* Empty State */}
        {selectedImages.length === 0 && (
          <Box p={8} textAlign="center" color="gray.500">
            <Text fontSize="4xl" mb={4}>
              📸
            </Text>
            <Text fontSize="lg" fontWeight="semibold" mb={2}>
              Capture the Moment
            </Text>
            <Text fontSize="sm" maxW="250px" mx="auto" lineHeight="1.6">
              Take photos with your camera to share special memories from this
              celebration
            </Text>
          </Box>
        )}
      </VStack>

      {/* Preview Modal */}
      <Modal isOpen={isOpen} onClose={onClose} size="full">
        <ModalOverlay bg="blackAlpha.900" />
        <ModalContent bg="black" m={0}>
          <ModalCloseButton color="white" size="lg" zIndex={2} />
          <ModalBody
            p={0}
            display="flex"
            alignItems="center"
            justifyContent="center"
          >
            {previewImage && (
              <Box
                maxW="100vw"
                maxH="100vh"
                display="flex"
                alignItems="center"
                justifyContent="center"
              >
                {previewImage.type === "video" ? (
                  <video
                    controls
                    style={{
                      maxWidth: "100%",
                      maxHeight: "100%",
                      objectFit: "contain",
                    }}
                  >
                    <source
                      src={previewImage.preview}
                      type={previewImage.file.type}
                    />
                  </video>
                ) : (
                  <Image
                    src={previewImage.preview}
                    alt="Preview"
                    maxW="100%"
                    maxH="100%"
                    objectFit="contain"
                  />
                )}
              </Box>
            )}
          </ModalBody>
        </ModalContent>
      </Modal>
    </Container>
  );
}
