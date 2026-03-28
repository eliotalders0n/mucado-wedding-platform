import React, { useState, useEffect, useRef } from "react";
import {
  Box,
  Container,
  Heading,
  VStack,
  Tabs,
  TabList,
  TabPanels,
  Tab,
  TabPanel,
  FormControl,
  FormLabel,
  Input,
  Textarea,
  Select,
  Button,
  SimpleGrid,
  InputGroup,
  InputLeftAddon,
  Wrap,
  WrapItem,
  Tag,
  TagLabel,
  TagCloseButton,
  IconButton,
  HStack,
  Text,
  useToast,
  NumberInput,
  NumberInputField,
  NumberInputStepper,
  NumberIncrementStepper,
  NumberDecrementStepper,
  Card,
  CardBody,
  CardHeader,
  Spinner,
  Flex,
  Icon,
  Divider,
  Stack,
  Image,
  Progress,
  AspectRatio,
  Switch,
  Badge,
  Alert,
  AlertIcon,
} from "@chakra-ui/react";
import { AddIcon, DeleteIcon, StarIcon, EditIcon, ViewIcon, ExternalLinkIcon } from "@chakra-ui/icons";
import { useAuth } from "../../contexts/AuthContext";
import {
  getPlannerProfile,
  updateUserProfile,
} from "../../firebase/onboardingFirestore";
import { updatePlannerRatingStats } from "../../firebase/plannerDirectoryFirestore";
import { doc, getDoc, setDoc, serverTimestamp } from "firebase/firestore";
import { db, storage } from "../../firebase/config";
import {
  ref,
  uploadBytesResumable,
  getDownloadURL,
  deleteObject,
} from "firebase/storage";

const PlannerProfile = () => {
  const { currentUser } = useAuth();
  const toast = useToast();
  const [isLoading, setIsLoading] = useState(true);
  const [isSaving, setIsSaving] = useState(false);

  // State for all planner data
  const [profile, setProfile] = useState({
    bio: "",
    location: "",
    preferredContactMethod: "email",
  });
  const [business, setBusiness] = useState({
    name: "",
    tagline: "",
    email: "",
    phone: "",
    whatsapp: "",
    website: "",
    bio: "",
    yearsInBusiness: "",
    address: { city: "", region: "" },
  });
  const [services, setServices] = useState({
    packages: [],
    specialties: [],
    regions: [],
    averageBudgetRange: { min: "", max: "" },
  });
  const [portfolio, setPortfolio] = useState({
    testimonials: [],
    weddingsCompleted: 0,
    photos: [],
  });

  // State for new entries
  const [newPackage, setNewPackage] = useState({
    name: "",
    description: "",
    price: "",
    priceType: "fixed",
    features: "",
  });
  const [newTestimonial, setNewTestimonial] = useState({
    clientName: "",
    content: "",
    rating: 5,
    weddingDate: "",
  });
  const [newSpecialty, setNewSpecialty] = useState("");
  const [newRegion, setNewRegion] = useState("");
  const [uploadProgress, setUploadProgress] = useState(null);
  const [photoUrls, setPhotoUrls] = useState({});
  const fileInputRef = useRef(null);
  const [isPublic, setIsPublic] = useState(false);

  useEffect(() => {
    const fetchPlannerData = async () => {
      if (!currentUser) return;
      setIsLoading(true);
      try {
        const plannerProfileData = await getPlannerProfile(currentUser.uid);
        const userDocRef = doc(db, "users", currentUser.uid);
        const userDoc = await getDoc(userDocRef);

        if (userDoc.exists() && userDoc.data().profile) {
          setProfile(userDoc.data().profile);
        }

        if (plannerProfileData) {
          if (plannerProfileData.business) {
            setBusiness((prev) => ({
              ...prev,
              ...plannerProfileData.business,
              address: {
                ...prev.address,
                ...(plannerProfileData.business.address || {}),
              },
            }));
          }
          if (plannerProfileData.services) {
            setServices((prev) => ({
              ...prev,
              ...plannerProfileData.services,
              averageBudgetRange: {
                ...prev.averageBudgetRange,
                ...(plannerProfileData.services.averageBudgetRange || {}),
              },
            }));
          }
          if (plannerProfileData.portfolio) {
            setPortfolio((prev) => ({
              ...prev,
              ...plannerProfileData.portfolio,
            }));
          }
          // Load publish status
          setIsPublic(plannerProfileData.isPublic || false);
        }
      } catch (error) {
        toast({
          title: "Error fetching profile data.",
          description: error.message,
          status: "error",
          duration: 5000,
          isClosable: true,
        });
      } finally {
        setIsLoading(false);
      }
    };

    fetchPlannerData();
  }, [currentUser, toast]);

  const handleSave = async () => {
    setIsSaving(true);
    try {
      await updateUserProfile(currentUser.uid, profile);

      const profileRef = doc(db, "plannerProfiles", currentUser.uid);
      const existingDoc = await getDoc(profileRef);

      const plannerData = {
        userId: currentUser.uid,
        business: { ...business },
        services: {
          packages: services.packages || [],
          specialties: services.specialties || [],
          regions: services.regions || [],
          averageBudgetRange: {
            min: services.averageBudgetRange?.min || "",
            max: services.averageBudgetRange?.max || "",
          },
        },
        portfolio: {
          testimonials: portfolio.testimonials || [],
          weddingsCompleted: portfolio.weddingsCompleted || 0,
          photos: portfolio.photos || [],
        },
        isPublic,
        updatedAt: serverTimestamp(),
      };

      if (!existingDoc.exists()) {
        plannerData.createdAt = serverTimestamp();
        plannerData.publishedAt = isPublic ? serverTimestamp() : null;
        plannerData.averageRating = 0;
        plannerData.totalReviews = 0;
        plannerData.stats = {
          profileViews: 0,
          inquiries: 0,
          lastActive: serverTimestamp(),
        };
      } else if (isPublic && !existingDoc.data().isPublic) {
        // First time publishing
        plannerData.publishedAt = serverTimestamp();
      }

      await setDoc(profileRef, plannerData);

      // Recompute average rating from testimonials
      await updatePlannerRatingStats(currentUser.uid);

      toast({
        title: "Profile saved successfully!",
        status: "success",
        duration: 3000,
        isClosable: true,
      });
    } catch (error) {
      console.error("Error saving planner profile:", error);
      toast({
        title: "Error saving profile.",
        description: error.message,
        status: "error",
        duration: 5000,
        isClosable: true,
      });
    } finally {
      setIsSaving(false);
    }
  };

  // Generic change handlers
  const handleProfileChange = (e) =>
    setProfile({ ...profile, [e.target.name]: e.target.value });
  const handleBusinessChange = (e) => {
    const { name, value } = e.target;
    if (name.includes(".")) {
      const [parent, child] = name.split(".");
      setBusiness({
        ...business,
        [parent]: { ...business[parent], [child]: value },
      });
    } else {
      setBusiness({ ...business, [name]: value });
    }
  };

  // Load download URLs for portfolio photos
  useEffect(() => {
    const loadPhotoUrls = async () => {
      const urls = {};
      for (const photo of portfolio.photos) {
        if (photo.downloadURL) {
          urls[photo.id] = photo.downloadURL;
        } else if (photo.storagePath) {
          try {
            const url = await getDownloadURL(ref(storage, photo.storagePath));
            urls[photo.id] = url;
          } catch (err) {
            console.error("Error loading photo URL:", err);
          }
        }
      }
      setPhotoUrls(urls);
    };
    if (portfolio.photos.length > 0) {
      loadPhotoUrls();
    }
  }, [portfolio.photos]);

  const handlePhotoUpload = async (e) => {
    const files = Array.from(e.target.files);
    if (!files.length) return;

    for (const file of files) {
      if (!file.type.startsWith("image/")) {
        toast({
          title: "Only image files are allowed.",
          status: "warning",
          duration: 3000,
        });
        continue;
      }
      if (file.size > 5 * 1024 * 1024) {
        toast({
          title: `${file.name} exceeds 5MB limit.`,
          status: "warning",
          duration: 3000,
        });
        continue;
      }

      const photoId = `photo_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`;
      const storagePath = `plannerProfiles/${currentUser.uid}/portfolio/${photoId}_${file.name}`;
      const storageRef = ref(storage, storagePath);

      try {
        setUploadProgress(0);
        const uploadTask = uploadBytesResumable(storageRef, file);

        await new Promise((resolve, reject) => {
          uploadTask.on(
            "state_changed",
            (snapshot) => {
              const progress = Math.round(
                (snapshot.bytesTransferred / snapshot.totalBytes) * 100,
              );
              setUploadProgress(progress);
            },
            (error) => {
              console.error("Upload error:", error);
              reject(error);
            },
            async () => {
              const downloadURL = await getDownloadURL(uploadTask.snapshot.ref);
              const newPhoto = {
                id: photoId,
                storagePath,
                downloadURL,
                fileName: file.name,
                contentType: file.type,
                fileSize: file.size,
                uploadedAt: new Date().toISOString(),
              };
              setPortfolio((prev) => ({
                ...prev,
                photos: [...prev.photos, newPhoto],
              }));
              setPhotoUrls((prev) => ({ ...prev, [photoId]: downloadURL }));
              resolve();
            },
          );
        });
      } catch (error) {
        toast({
          title: "Upload failed.",
          description: error.message,
          status: "error",
          duration: 5000,
        });
      } finally {
        setUploadProgress(null);
      }
    }

    toast({
      title: 'Photos uploaded. Click "Save Changes" to persist.',
      status: "info",
      duration: 4000,
    });
    if (fileInputRef.current) fileInputRef.current.value = "";
  };

  const handleDeletePhoto = async (photo) => {
    try {
      if (photo.storagePath) {
        await deleteObject(ref(storage, photo.storagePath));
      }
      setPortfolio((prev) => ({
        ...prev,
        photos: prev.photos.filter((p) => p.id !== photo.id),
      }));
      setPhotoUrls((prev) => {
        const updated = { ...prev };
        delete updated[photo.id];
        return updated;
      });
      toast({
        title: 'Photo removed. Click "Save Changes" to persist.',
        status: "info",
        duration: 3000,
      });
    } catch (error) {
      console.error("Error deleting photo:", error);
      toast({
        title: "Error removing photo.",
        description: error.message,
        status: "error",
        duration: 5000,
      });
    }
  };

  if (isLoading) {
    return (
      <Container maxW="7xl" py={8}>
        <Flex justify="center" align="center" minH="300px">
          <VStack spacing={4}>
            <Spinner size="xl" color="gold.500" thickness="3px" />
            <Text color="gray.600">Loading profile...</Text>
          </VStack>
        </Flex>
      </Container>
    );
  }

  return (
    <Container maxW="7xl" py={8}>
      <Stack spacing={8}>
        <Stack
          direction={{ base: "column", md: "row" }}
          justifyContent="space-between"
          align={{ base: "stretch", md: "center" }}
          spacing={4}
        >
          <Box minW={0}>
            <Heading size="lg" color="brand.500">
              Planner Profile
            </Heading>
            <Text color="gray.600">
              Manage your business information and portfolio
            </Text>
          </Box>
          <Button
            colorScheme="brand"
            onClick={handleSave}
            isLoading={isSaving}
            loadingText="Saving..."
            leftIcon={<EditIcon />}
            w={{ base: "full", md: "auto" }}
          >
            Save Changes
          </Button>
        </Stack>

        {/* Publish Status Card */}
        <Card shadow="lg" variant="outline" bg={isPublic ? "green.50" : "gray.50"}>
          <CardBody>
            <Stack
              direction={{ base: "column", lg: "row" }}
              justify="space-between"
              align={{ base: "stretch", lg: "center" }}
              spacing={4}
            >
              <Box minW={0}>
                <Stack
                  direction={{ base: "column", sm: "row" }}
                  spacing={{ base: 2, sm: 3 }}
                  align={{ base: "flex-start", sm: "center" }}
                  mb={1}
                >
                  <Heading size="sm" color={isPublic ? "green.700" : "gray.700"}>
                    Profile Visibility
                  </Heading>
                  <Badge colorScheme={isPublic ? "green" : "gray"}>
                    {isPublic ? "Published" : "Draft"}
                  </Badge>
                </Stack>
                <Text fontSize="sm" color="gray.600">
                  {isPublic
                    ? "Your profile is visible in the public planner directory"
                    : "Your profile is hidden from the public directory"}
                </Text>
              </Box>

              <Stack
                direction={{ base: "column", md: "row" }}
                spacing={3}
                align={{ base: "stretch", md: "center" }}
                w={{ base: "full", lg: "auto" }}
              >
                {isPublic && (
                  <Button
                    as="a"
                    href={`/planners/${currentUser?.uid}`}
                    target="_blank"
                    size="sm"
                    variant="outline"
                    colorScheme="green"
                    leftIcon={<ExternalLinkIcon />}
                    w={{ base: "full", md: "auto" }}
                  >
                    View Public Profile
                  </Button>
                )}
                <FormControl
                  display="flex"
                  alignItems="center"
                  justifyContent={{ base: "space-between", md: "flex-start" }}
                  w={{ base: "full", md: "auto" }}
                >
                  <FormLabel htmlFor="publish-toggle" mb="0" mr={3} fontWeight="semibold">
                    {isPublic ? "Published" : "Publish"}
                  </FormLabel>
                  <Switch
                    id="publish-toggle"
                    colorScheme="green"
                    size="lg"
                    isChecked={isPublic}
                    onChange={(e) => setIsPublic(e.target.checked)}
                  />
                </FormControl>
              </Stack>
            </Stack>
            {!isPublic && (
              <Alert status="info" mt={4} borderRadius="md">
                <AlertIcon />
                Toggle the switch and save to make your profile visible to potential clients
              </Alert>
            )}
          </CardBody>
        </Card>

        <Tabs isLazy colorScheme="brand">
          <TabList>
            <Tab _selected={{ color: "brand.500", borderColor: "brand.500" }}>
              Profile
            </Tab>
            <Tab _selected={{ color: "brand.500", borderColor: "brand.500" }}>
              Business
            </Tab>
            <Tab _selected={{ color: "brand.500", borderColor: "brand.500" }}>
              Services
            </Tab>
            <Tab _selected={{ color: "brand.500", borderColor: "brand.500" }}>
              Portfolio
            </Tab>
          </TabList>

          <TabPanels>
            {/* Profile Tab */}
            <TabPanel px={0}>
              <Card shadow="lg" variant="outline">
                <CardHeader>
                  <Heading size="md" color="elegant.700">
                    Profile Basics
                  </Heading>
                </CardHeader>
                <CardBody pt={0}>
                  <VStack spacing={4}>
                    <FormControl>
                      <FormLabel fontWeight="semibold">Short Bio</FormLabel>
                      <Textarea
                        name="bio"
                        value={profile.bio}
                        onChange={handleProfileChange}
                        rows={6}
                        placeholder="A brief introduction..."
                        bg="white"
                      />
                    </FormControl>
                    <FormControl>
                      <FormLabel fontWeight="semibold">Location</FormLabel>
                      <Input
                        name="location"
                        value={profile.location}
                        onChange={handleProfileChange}
                        placeholder="e.g., Lusaka, Zambia"
                        bg="white"
                      />
                    </FormControl>
                    <FormControl>
                      <FormLabel fontWeight="semibold">
                        Preferred Contact Method
                      </FormLabel>
                      <Select
                        name="preferredContactMethod"
                        value={profile.preferredContactMethod}
                        onChange={handleProfileChange}
                        bg="white"
                      >
                        <option value="email">Email</option>
                        <option value="phone">Phone</option>
                        <option value="whatsapp">WhatsApp</option>
                      </Select>
                    </FormControl>
                  </VStack>
                </CardBody>
              </Card>
            </TabPanel>

            {/* Business Tab */}
            <TabPanel px={0}>
              <Card shadow="lg" variant="outline">
                <CardHeader>
                  <Heading size="md" color="elegant.700">
                    Business Information
                  </Heading>
                </CardHeader>
                <CardBody pt={0}>
                  <VStack spacing={4}>
                    <SimpleGrid
                      columns={{ base: 1, md: 2 }}
                      spacing={4}
                      w="full"
                    >
                      <FormControl>
                        <FormLabel fontWeight="semibold">
                          Business Name
                        </FormLabel>
                        <Input
                          name="name"
                          value={business.name}
                          onChange={handleBusinessChange}
                          placeholder="Your business name"
                          bg="white"
                        />
                      </FormControl>
                      <FormControl>
                        <FormLabel fontWeight="semibold">Tagline</FormLabel>
                        <Input
                          name="tagline"
                          value={business.tagline}
                          onChange={handleBusinessChange}
                          placeholder="Your business tagline"
                          bg="white"
                        />
                      </FormControl>
                    </SimpleGrid>
                    <FormControl>
                      <FormLabel fontWeight="semibold">Business Bio</FormLabel>
                      <Textarea
                        name="bio"
                        value={business.bio}
                        onChange={handleBusinessChange}
                        placeholder="Describe your business"
                        bg="white"
                      />
                    </FormControl>

                    <Divider />

                    <SimpleGrid
                      columns={{ base: 1, md: 2 }}
                      spacing={4}
                      w="full"
                    >
                      <FormControl>
                        <FormLabel fontWeight="semibold">
                          Business Email
                        </FormLabel>
                        <Input
                          name="email"
                          type="email"
                          value={business.email}
                          onChange={handleBusinessChange}
                          placeholder="contact@yourbusiness.com"
                          bg="white"
                        />
                      </FormControl>
                      <FormControl>
                        <FormLabel fontWeight="semibold">
                          Phone Number
                        </FormLabel>
                        <InputGroup>
                          <InputLeftAddon>+260</InputLeftAddon>
                          <Input
                            name="phone"
                            value={business.phone}
                            onChange={handleBusinessChange}
                            placeholder="97XXXXXXX"
                            bg="white"
                          />
                        </InputGroup>
                      </FormControl>
                      <FormControl>
                        <FormLabel fontWeight="semibold">WhatsApp</FormLabel>
                        <InputGroup>
                          <InputLeftAddon>+260</InputLeftAddon>
                          <Input
                            name="whatsapp"
                            value={business.whatsapp}
                            onChange={handleBusinessChange}
                            placeholder="97XXXXXXX"
                            bg="white"
                          />
                        </InputGroup>
                      </FormControl>
                      <FormControl>
                        <FormLabel fontWeight="semibold">Website</FormLabel>
                        <Input
                          name="website"
                          value={business.website}
                          onChange={handleBusinessChange}
                          placeholder="https://yourbusiness.com"
                          bg="white"
                        />
                      </FormControl>
                      <FormControl>
                        <FormLabel fontWeight="semibold">
                          Years in Business
                        </FormLabel>
                        <Input
                          name="yearsInBusiness"
                          value={business.yearsInBusiness}
                          onChange={handleBusinessChange}
                          placeholder="e.g., 5"
                          bg="white"
                        />
                      </FormControl>
                    </SimpleGrid>

                    <Divider />

                    <SimpleGrid
                      columns={{ base: 1, md: 2 }}
                      spacing={4}
                      w="full"
                    >
                      <FormControl>
                        <FormLabel fontWeight="semibold">City</FormLabel>
                        <Input
                          name="address.city"
                          value={business.address.city}
                          onChange={handleBusinessChange}
                          placeholder="e.g., Lusaka"
                          bg="white"
                        />
                      </FormControl>
                      <FormControl>
                        <FormLabel fontWeight="semibold">Region</FormLabel>
                        <Input
                          name="address.region"
                          value={business.address.region}
                          onChange={handleBusinessChange}
                          placeholder="e.g., Lusaka Province"
                          bg="white"
                        />
                      </FormControl>
                    </SimpleGrid>
                  </VStack>
                </CardBody>
              </Card>
            </TabPanel>

            {/* Services Tab */}
            <TabPanel px={0}>
              <VStack spacing={6} align="stretch">
                {/* Service Packages */}
                <Card shadow="lg" variant="outline">
                  <CardHeader>
                    <Heading size="md" color="elegant.700">
                      Service Packages
                    </Heading>
                  </CardHeader>
                  <CardBody pt={0}>
                    <VStack spacing={3} align="stretch">
                      {services.packages.map((pkg, index) => (
                        <Card key={index} variant="outline" size="sm">
                          <CardBody>
                            <HStack justifyContent="space-between">
                              <VStack align="start" spacing={0}>
                                <Text fontWeight="semibold">{pkg.name}</Text>
                                <Text fontSize="sm" color="gold.600">
                                  K{pkg.price}
                                </Text>
                              </VStack>
                              <IconButton
                                icon={<DeleteIcon />}
                                size="sm"
                                colorScheme="red"
                                variant="ghost"
                                onClick={() =>
                                  setServices({
                                    ...services,
                                    packages: services.packages.filter(
                                      (_, i) => i !== index,
                                    ),
                                  })
                                }
                                aria-label="Remove package"
                              />
                            </HStack>
                          </CardBody>
                        </Card>
                      ))}
                      <Card variant="outline" bg="elegant.50">
                        <CardBody>
                          <VStack spacing={3}>
                            <SimpleGrid
                              columns={{ base: 1, md: 2 }}
                              spacing={3}
                              w="full"
                            >
                              <Input
                                placeholder="Package Name"
                                value={newPackage.name}
                                onChange={(e) =>
                                  setNewPackage({
                                    ...newPackage,
                                    name: e.target.value,
                                  })
                                }
                                bg="white"
                              />
                              <Input
                                placeholder="Price"
                                value={newPackage.price}
                                onChange={(e) =>
                                  setNewPackage({
                                    ...newPackage,
                                    price: e.target.value,
                                  })
                                }
                                bg="white"
                              />
                            </SimpleGrid>
                            <Textarea
                              placeholder="Package Description"
                              value={newPackage.description}
                              onChange={(e) =>
                                setNewPackage({
                                  ...newPackage,
                                  description: e.target.value,
                                })
                              }
                              bg="white"
                            />
                            <Input
                              placeholder="Features (comma-separated)"
                              value={newPackage.features}
                              onChange={(e) =>
                                setNewPackage({
                                  ...newPackage,
                                  features: e.target.value,
                                })
                              }
                              bg="white"
                            />
                            <Button
                              leftIcon={<AddIcon />}
                              size="sm"
                              colorScheme="gold"
                              variant="outline"
                              onClick={() => {
                                if (!newPackage.name) return;
                                setServices({
                                  ...services,
                                  packages: [...services.packages, newPackage],
                                });
                                setNewPackage({
                                  name: "",
                                  description: "",
                                  price: "",
                                  priceType: "fixed",
                                  features: "",
                                });
                              }}
                            >
                              Add Package
                            </Button>
                          </VStack>
                        </CardBody>
                      </Card>
                    </VStack>
                  </CardBody>
                </Card>

                {/* Specialties */}
                <Card shadow="lg" variant="outline">
                  <CardHeader>
                    <Heading size="md" color="elegant.700">
                      Specialties
                    </Heading>
                  </CardHeader>
                  <CardBody pt={0}>
                    <VStack spacing={3} align="stretch">
                      <Wrap>
                        {services.specialties.map((specialty, index) => (
                          <WrapItem key={index}>
                            <Tag size="lg" variant="solid" colorScheme="gold">
                              <TagLabel>{specialty}</TagLabel>
                              <TagCloseButton
                                onClick={() =>
                                  setServices({
                                    ...services,
                                    specialties: services.specialties.filter(
                                      (s) => s !== specialty,
                                    ),
                                  })
                                }
                              />
                            </Tag>
                          </WrapItem>
                        ))}
                      </Wrap>
                      <HStack>
                        <Input
                          placeholder="Add a specialty..."
                          value={newSpecialty}
                          onChange={(e) => setNewSpecialty(e.target.value)}
                          bg="white"
                          onKeyDown={(e) => {
                            if (e.key === "Enter" && newSpecialty.trim()) {
                              setServices({
                                ...services,
                                specialties: [
                                  ...services.specialties,
                                  newSpecialty.trim(),
                                ],
                              });
                              setNewSpecialty("");
                            }
                          }}
                        />
                        <Button
                          leftIcon={<AddIcon />}
                          size="sm"
                          colorScheme="gold"
                          variant="outline"
                          onClick={() => {
                            if (!newSpecialty.trim()) return;
                            setServices({
                              ...services,
                              specialties: [
                                ...services.specialties,
                                newSpecialty.trim(),
                              ],
                            });
                            setNewSpecialty("");
                          }}
                        >
                          Add
                        </Button>
                      </HStack>
                    </VStack>
                  </CardBody>
                </Card>

                {/* Service Regions */}
                <Card shadow="lg" variant="outline">
                  <CardHeader>
                    <Heading size="md" color="elegant.700">
                      Service Regions
                    </Heading>
                  </CardHeader>
                  <CardBody pt={0}>
                    <VStack spacing={3} align="stretch">
                      <Wrap>
                        {services.regions.map((region, index) => (
                          <WrapItem key={index}>
                            <Tag size="lg" variant="solid" colorScheme="brand">
                              <TagLabel>{region}</TagLabel>
                              <TagCloseButton
                                onClick={() =>
                                  setServices({
                                    ...services,
                                    regions: services.regions.filter(
                                      (r) => r !== region,
                                    ),
                                  })
                                }
                              />
                            </Tag>
                          </WrapItem>
                        ))}
                      </Wrap>
                      <HStack>
                        <Input
                          placeholder="Add a region..."
                          value={newRegion}
                          onChange={(e) => setNewRegion(e.target.value)}
                          bg="white"
                          onKeyDown={(e) => {
                            if (e.key === "Enter" && newRegion.trim()) {
                              setServices({
                                ...services,
                                regions: [
                                  ...services.regions,
                                  newRegion.trim(),
                                ],
                              });
                              setNewRegion("");
                            }
                          }}
                        />
                        <Button
                          leftIcon={<AddIcon />}
                          size="sm"
                          colorScheme="brand"
                          variant="outline"
                          onClick={() => {
                            if (!newRegion.trim()) return;
                            setServices({
                              ...services,
                              regions: [...services.regions, newRegion.trim()],
                            });
                            setNewRegion("");
                          }}
                        >
                          Add
                        </Button>
                      </HStack>
                    </VStack>
                  </CardBody>
                </Card>

                {/* Budget Range */}
                <Card shadow="lg" variant="outline">
                  <CardHeader>
                    <Heading size="md" color="elegant.700">
                      Typical Budget Range (ZMW)
                    </Heading>
                  </CardHeader>
                  <CardBody pt={0}>
                    <SimpleGrid columns={{ base: 1, md: 2 }} spacing={4}>
                      <FormControl>
                        <FormLabel fontWeight="semibold" fontSize="sm">
                          Minimum
                        </FormLabel>
                        <Input
                          value={services.averageBudgetRange.min}
                          onChange={(e) =>
                            setServices({
                              ...services,
                              averageBudgetRange: {
                                ...services.averageBudgetRange,
                                min: e.target.value,
                              },
                            })
                          }
                          placeholder="10,000"
                          type="number"
                          bg="white"
                        />
                      </FormControl>
                      <FormControl>
                        <FormLabel fontWeight="semibold" fontSize="sm">
                          Maximum
                        </FormLabel>
                        <Input
                          value={services.averageBudgetRange.max}
                          onChange={(e) =>
                            setServices({
                              ...services,
                              averageBudgetRange: {
                                ...services.averageBudgetRange,
                                max: e.target.value,
                              },
                            })
                          }
                          placeholder="100,000"
                          type="number"
                          bg="white"
                        />
                      </FormControl>
                    </SimpleGrid>
                  </CardBody>
                </Card>
              </VStack>
            </TabPanel>

            {/* Portfolio Tab */}
            <TabPanel px={0}>
              <VStack spacing={6} align="stretch">
                {/* Weddings Completed */}
                <Card shadow="lg" variant="outline">
                  <CardHeader>
                    <Heading size="md" color="elegant.700">
                      Weddings Completed
                    </Heading>
                  </CardHeader>
                  <CardBody pt={0}>
                    <FormControl maxW="200px">
                      <NumberInput
                        value={portfolio.weddingsCompleted}
                        min={0}
                        onChange={(value) =>
                          setPortfolio({
                            ...portfolio,
                            weddingsCompleted: value,
                          })
                        }
                      >
                        <NumberInputField bg="white" />
                        <NumberInputStepper>
                          <NumberIncrementStepper />
                          <NumberDecrementStepper />
                        </NumberInputStepper>
                      </NumberInput>
                    </FormControl>
                  </CardBody>
                </Card>

                {/* Testimonials */}
                <Card shadow="lg" variant="outline">
                  <CardHeader>
                    <Heading size="md" color="elegant.700">
                      Client Testimonials
                    </Heading>
                  </CardHeader>
                  <CardBody pt={0}>
                    <VStack spacing={3} align="stretch">
                      {portfolio.testimonials.map((testimonial, index) => (
                        <Card key={index} variant="outline" size="sm">
                          <CardBody>
                            <HStack
                              justifyContent="space-between"
                              align="start"
                            >
                              <VStack align="start" spacing={1}>
                                <Text fontWeight="semibold" color="brand.600">
                                  {testimonial.clientName}
                                </Text>
                                <Text
                                  fontSize="sm"
                                  color="gray.600"
                                  fontStyle="italic"
                                >
                                  "{testimonial.content}"
                                </Text>
                                <HStack spacing={1}>
                                  {Array(5)
                                    .fill("")
                                    .map((_, i) => (
                                      <StarIcon
                                        key={i}
                                        boxSize={3}
                                        color={
                                          i < testimonial.rating
                                            ? "gold.500"
                                            : "gray.300"
                                        }
                                      />
                                    ))}
                                </HStack>
                                {testimonial.weddingDate && (
                                  <Text fontSize="xs" color="gray.500">
                                    Wedding:{" "}
                                    {new Date(
                                      testimonial.weddingDate,
                                    ).toLocaleDateString("en-US", {
                                      year: "numeric",
                                      month: "long",
                                      day: "numeric",
                                    })}
                                  </Text>
                                )}
                              </VStack>
                              <IconButton
                                icon={<DeleteIcon />}
                                size="sm"
                                colorScheme="red"
                                variant="ghost"
                                onClick={() =>
                                  setPortfolio({
                                    ...portfolio,
                                    testimonials: portfolio.testimonials.filter(
                                      (_, i) => i !== index,
                                    ),
                                  })
                                }
                                aria-label="Remove testimonial"
                              />
                            </HStack>
                          </CardBody>
                        </Card>
                      ))}
                      <Card variant="outline" bg="elegant.50">
                        <CardBody>
                          <VStack spacing={3}>
                            <SimpleGrid
                              columns={{ base: 1, md: 2 }}
                              spacing={3}
                              w="full"
                            >
                              <Input
                                placeholder="Client Name"
                                value={newTestimonial.clientName}
                                onChange={(e) =>
                                  setNewTestimonial({
                                    ...newTestimonial,
                                    clientName: e.target.value,
                                  })
                                }
                                bg="white"
                              />
                              <Input
                                type="date"
                                placeholder="Wedding Date"
                                value={newTestimonial.weddingDate}
                                onChange={(e) =>
                                  setNewTestimonial({
                                    ...newTestimonial,
                                    weddingDate: e.target.value,
                                  })
                                }
                                bg="white"
                              />
                            </SimpleGrid>
                            <Textarea
                              placeholder="Testimonial"
                              value={newTestimonial.content}
                              onChange={(e) =>
                                setNewTestimonial({
                                  ...newTestimonial,
                                  content: e.target.value,
                                })
                              }
                              bg="white"
                            />
                            <HStack>
                              {[1, 2, 3, 4, 5].map((star) => (
                                <IconButton
                                  key={star}
                                  icon={<StarIcon />}
                                  size="sm"
                                  variant={
                                    star <= newTestimonial.rating
                                      ? "solid"
                                      : "ghost"
                                  }
                                  colorScheme="gold"
                                  onClick={() =>
                                    setNewTestimonial({
                                      ...newTestimonial,
                                      rating: star,
                                    })
                                  }
                                  aria-label={`${star} stars`}
                                />
                              ))}
                            </HStack>
                            <Button
                              leftIcon={<AddIcon />}
                              size="sm"
                              colorScheme="gold"
                              variant="outline"
                              onClick={() => {
                                if (!newTestimonial.clientName) return;
                                setPortfolio({
                                  ...portfolio,
                                  testimonials: [
                                    ...portfolio.testimonials,
                                    newTestimonial,
                                  ],
                                });
                                setNewTestimonial({
                                  clientName: "",
                                  content: "",
                                  rating: 5,
                                  weddingDate: "",
                                });
                              }}
                            >
                              Add Testimonial
                            </Button>
                          </VStack>
                        </CardBody>
                      </Card>
                    </VStack>
                  </CardBody>
                </Card>

                {/* Photos */}
                <Card shadow="lg" variant="outline">
                  <CardHeader>
                    <HStack justify="space-between" align="center">
                      <Heading size="md" color="elegant.700">
                        Portfolio Photos
                      </Heading>
                      <Text fontSize="sm" color="gray.500">
                        {portfolio.photos.length} photo
                        {portfolio.photos.length !== 1 ? "s" : ""}
                      </Text>
                    </HStack>
                  </CardHeader>
                  <CardBody pt={0}>
                    <VStack spacing={4} align="stretch">
                      {/* Photo Grid */}
                      {portfolio.photos.length > 0 && (
                        <SimpleGrid
                          columns={{ base: 2, md: 3, lg: 4 }}
                          spacing={4}
                        >
                          {portfolio.photos.map((photo) => (
                            <Box
                              key={photo.id}
                              position="relative"
                              borderRadius="xl"
                              overflow="hidden"
                              borderWidth="1px"
                              borderColor="elegant.200"
                            >
                              <AspectRatio ratio={1}>
                                <Image
                                  src={photoUrls[photo.id]}
                                  alt={photo.fileName}
                                  objectFit="cover"
                                  fallback={
                                    <Flex
                                      bg="elegant.100"
                                      align="center"
                                      justify="center"
                                    >
                                      <Spinner size="sm" color="gold.500" />
                                    </Flex>
                                  }
                                />
                              </AspectRatio>
                              <IconButton
                                icon={<DeleteIcon />}
                                size="xs"
                                colorScheme="red"
                                position="absolute"
                                top={1}
                                right={1}
                                borderRadius="full"
                                onClick={() => handleDeletePhoto(photo)}
                                aria-label="Remove photo"
                              />
                              <Text
                                fontSize="xs"
                                color="gray.500"
                                p={1}
                                noOfLines={1}
                              >
                                {photo.fileName}
                              </Text>
                            </Box>
                          ))}
                        </SimpleGrid>
                      )}

                      {/* Upload Progress */}
                      {uploadProgress !== null && (
                        <Box>
                          <Text fontSize="sm" color="gray.600" mb={1}>
                            Uploading... {uploadProgress}%
                          </Text>
                          <Progress
                            value={uploadProgress}
                            size="sm"
                            colorScheme="gold"
                            borderRadius="full"
                          />
                        </Box>
                      )}

                      {/* Upload Area */}
                      <Input
                        ref={fileInputRef}
                        type="file"
                        accept="image/*"
                        multiple
                        display="none"
                        onChange={handlePhotoUpload}
                      />
                      <Box
                        p={8}
                        borderWidth={2}
                        borderStyle="dashed"
                        borderColor="elegant.300"
                        borderRadius="xl"
                        textAlign="center"
                        cursor="pointer"
                        _hover={{ borderColor: "gold.400", bg: "gold.50" }}
                        transition="all 0.2s"
                        onClick={() => fileInputRef.current?.click()}
                      >
                        <Icon
                          as={AddIcon}
                          boxSize={6}
                          color="gold.500"
                          mb={2}
                        />
                        <Text color="gray.600" fontWeight="medium">
                          Click to upload photos
                        </Text>
                        <Text fontSize="xs" color="gray.400" mt={1}>
                          JPG, PNG up to 5MB each
                        </Text>
                      </Box>
                    </VStack>
                  </CardBody>
                </Card>
              </VStack>
            </TabPanel>
          </TabPanels>
        </Tabs>
      </Stack>
    </Container>
  );
};

export default PlannerProfile;
