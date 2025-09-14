import { useState } from 'react';
import { Box, Heading, Input, Button, VStack, Progress, Text, SimpleGrid, Image, AspectRatio, Alert, AlertIcon, useToast, Select, Textarea } from '@chakra-ui/react';
import { useParams } from 'react-router-dom';
import { getStorage, ref, uploadBytesResumable, getDownloadURL } from 'firebase/storage';
import { useGuestAuth } from '../../contexts/GuestAuthContext';
import { addPhoto } from '../../firebase/firestore';

export default function Uploads() {
  const { weddingId } = useParams();
  const [files, setFiles] = useState([]);
  const [uploadProgress, setUploadProgress] = useState(0);
  const [isUploading, setIsUploading] = useState(false);
  const [category, setCategory] = useState('other');
  const [caption, setCaption] = useState('');
  const { guest } = useGuestAuth();
  const toast = useToast();

  const categories = [
    { value: 'engagement', label: 'Engagement' },
    { value: 'chilanga_mulilo', label: 'Chilanga Mulilo' },
    { value: 'reception', label: 'Reception' },
    { value: 'final_day', label: 'Final Day' },
    { value: 'other', label: 'Other Moments' }
  ];

  const handleFileChange = (e) => {
    setFiles([...e.target.files]);
  };

  const handleUpload = async () => {
    if (files.length === 0) return;
    if (!weddingId) {
      toast({
        title: 'Error',
        description: 'Wedding ID not found',
        status: 'error',
        duration: 3000,
      });
      return;
    }

    setIsUploading(true);
    const storage = getStorage();
    let successCount = 0;
    let failCount = 0;

    try {
      for (let i = 0; i < files.length; i++) {
        const file = files[i];
        const timestamp = Date.now();
        const fileName = `${timestamp}_${file.name.replace(/[^a-zA-Z0-9.]/g, '_')}`;
        const storagePath = `weddings/${weddingId}/photos/${guest?.id || 'anonymous'}/${fileName}`;
        const storageRef = ref(storage, storagePath);

        try {
          const uploadTask = uploadBytesResumable(storageRef, file);

          await new Promise((resolve, reject) => {
            uploadTask.on('state_changed',
              (snapshot) => {
                const progress = ((i * 100) + (snapshot.bytesTransferred / snapshot.totalBytes) * 100) / files.length;
                setUploadProgress(progress);
              },
              (error) => {
                console.error('Upload failed:', error);
                reject(error);
              },
              async () => {
                try {
                  // Get the download URL
                  const downloadURL = await getDownloadURL(uploadTask.snapshot.ref);

                  // Save photo metadata to Firestore
                  await addPhoto(weddingId, {
                    storagePath,
                    downloadURL,
                    fileName: file.name,
                    category,
                    caption: caption.trim() || null,
                    uploadedBy: guest?.name || guest?.id || 'Anonymous Guest',
                    guestId: guest?.id || null,
                    fileSize: file.size,
                    contentType: file.type
                  });

                  successCount++;
                  resolve();
                } catch (error) {
                  console.error('Error saving photo metadata:', error);
                  failCount++;
                  reject(error);
                }
              }
            );
          });
        } catch (error) {
          console.error('Error uploading file:', file.name, error);
          failCount++;
        }
      }

      // Show success/error messages
      if (successCount > 0) {
        toast({
          title: 'Upload Successful!',
          description: `${successCount} photo${successCount > 1 ? 's' : ''} uploaded successfully`,
          status: 'success',
          duration: 5000,
        });
      }

      if (failCount > 0) {
        toast({
          title: 'Some uploads failed',
          description: `${failCount} photo${failCount > 1 ? 's' : ''} failed to upload`,
          status: 'warning',
          duration: 5000,
        });
      }

      // Reset form
      setFiles([]);
      setCaption('');
      setUploadProgress(0);

    } catch (error) {
      console.error('Upload process error:', error);
      toast({
        title: 'Upload Failed',
        description: 'There was an error uploading your photos. Please try again.',
        status: 'error',
        duration: 5000,
      });
    } finally {
      setIsUploading(false);
    }
  };

  if (!weddingId) {
    return (
      <Box>
        <Alert status="error">
          <AlertIcon />
          Wedding not found. Please check your link and try again.
        </Alert>
      </Box>
    );
  }

  return (
    <Box px={{ base: 2, md: 4 }}>
      <Heading mb={{ base: 4, md: 6 }} size={{ base: 'lg', md: 'xl' }}>Upload Photos & Videos</Heading>
      <VStack spacing={{ base: 4, md: 6 }} align="stretch">
        <VStack spacing={{ base: 3, md: 4 }} align="stretch">
          <Box>
            <Text mb={2} fontWeight="semibold">
              Category
            </Text>
            <Select value={category} onChange={(e) => setCategory(e.target.value)}>
              {categories.map((cat) => (
                <option key={cat.value} value={cat.value}>
                  {cat.label}
                </option>
              ))}
            </Select>
          </Box>

          <Box>
            <Text mb={2} fontWeight="semibold">
              Caption (Optional)
            </Text>
            <Textarea
              value={caption}
              onChange={(e) => setCaption(e.target.value)}
              placeholder="Add a caption to your photos..."
              rows={3}
            />
          </Box>
        </VStack>

        <Box borderWidth="2px" borderStyle="dashed" rounded="md" p={{ base: 4, md: 6 }} textAlign="center">
          <Input
            type="file"
            multiple
            accept="image/*,video/*"
            onChange={handleFileChange}
            p={2}
            h="auto"
          />
          <Text mt={2} fontSize="sm" color="gray.500">
            Select multiple photos or videos to upload
          </Text>
        </Box>

        {files.length > 0 && (
            <VStack align="stretch">
                <Text fontWeight="bold">Selected files:</Text>
                <SimpleGrid columns={{ base: 2, md: 4 }} spacing={4}>
                    {files.map((file, i) => (
                        <AspectRatio ratio={1} key={i}>
                            <Image src={URL.createObjectURL(file)} objectFit="cover" rounded="md" />
                        </AspectRatio>
                    ))}
                </SimpleGrid>
            </VStack>
        )}

        {isUploading && (
            <Progress value={uploadProgress} size="lg" colorScheme="gold" />
        )}

        <Button
          colorScheme="gold"
          size="lg"
          onClick={handleUpload}
          isDisabled={files.length === 0 || isUploading}
          isLoading={isUploading}
          loadingText={`Uploading... ${Math.round(uploadProgress)}%`}
        >
          {isUploading ? `Uploading ${files.length} file${files.length > 1 ? 's' : ''}...` : `Upload ${files.length} Photo${files.length > 1 ? 's' : ''}`}
        </Button>

        {files.length > 0 && !isUploading && (
          <Alert status="info">
            <AlertIcon />
            <Box>
              <Text fontWeight="semibold">
                Ready to upload {files.length} file{files.length > 1 ? 's' : ''}
              </Text>
              <Text fontSize="sm">
                Category: {categories.find(c => c.value === category)?.label}
                {caption && ` • Caption: "${caption}"`}
              </Text>
            </Box>
          </Alert>
        )}
      </VStack>
    </Box>
  );
}