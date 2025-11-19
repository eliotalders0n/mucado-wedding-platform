import React from "react";
import {
  Card,
  CardHeader,
  CardBody,
  VStack,
  HStack,
  Heading,
  FormControl,
  FormLabel,
  NumberInput,
  NumberInputField,
  Select,
  Button,
  Text,
  Divider,
  Switch,
  Slider,
  SliderTrack,
  SliderFilledTrack,
  SliderThumb,
  SliderMark,
  Tabs,
  TabList,
  TabPanels,
  Tab,
  TabPanel,
  Tooltip,
} from "@chakra-ui/react";
import { RepeatIcon, DownloadIcon, InfoIcon } from "@chakra-ui/icons";

const ModelInputsCard = ({
  inputs,
  onInputChange,
  showAdvanced,
  onToggleAdvanced,
  onReset,
  onDownloadCSV,
}) => {
  const {
    price,
    startBookings,
    margin,
    upsell,
    growth,
    horizon,
    boostMonth,
    boostMag,
    seasonality,
    marketingBudget,
    operatingCosts,
    marketVolatility,
    region,
    useHistoricalData,
  } = inputs;

  return (
    <Card w="full">
      <CardHeader>
        <HStack justify="space-between">
          <Heading size="md">Model Inputs</Heading>
          <HStack>
            <Text fontSize="sm">Advanced</Text>
            <Switch
              isChecked={showAdvanced}
              onChange={(e) => onToggleAdvanced(e.target.checked)}
              colorScheme="yellow"
            />
          </HStack>
        </HStack>
      </CardHeader>
      <CardBody>
        <Tabs variant="soft-rounded" colorScheme="yellow">
          <TabList mb={4}>
            <Tab fontSize="sm">Basic</Tab>
            <Tab fontSize="sm">Growth</Tab>
            {showAdvanced && <Tab fontSize="sm">Advanced</Tab>}
          </TabList>

          <TabPanels>
            <TabPanel p={0}>
              <VStack spacing={4}>
                <FormControl>
                  <FormLabel fontWeight="600" fontSize="sm">
                    <HStack>
                      <Text>Price per wedding (ZMW)</Text>
                      <Tooltip label="Base fee charged to couples">
                        <InfoIcon boxSize={3} color="gray.400" />
                      </Tooltip>
                    </HStack>
                  </FormLabel>
                  <NumberInput
                    value={price}
                    onChange={(_, value) => onInputChange("price", value || 0)}
                    min={0}
                  >
                    <NumberInputField />
                  </NumberInput>
                </FormControl>

                <FormControl>
                  <FormLabel fontWeight="600" fontSize="sm">
                    Starting bookings / month
                  </FormLabel>
                  <NumberInput
                    value={startBookings}
                    onChange={(_, value) =>
                      onInputChange("startBookings", value || 0)
                    }
                    min={0}
                  >
                    <NumberInputField />
                  </NumberInput>
                </FormControl>

                <FormControl>
                  <FormLabel fontWeight="600" fontSize="sm">
                    Gross margin (%)
                  </FormLabel>
                  <Slider
                    value={margin}
                    onChange={(value) => onInputChange("margin", value)}
                    min={0}
                    max={100}
                    step={5}
                    colorScheme="yellow"
                  >
                    <SliderMark value={0} fontSize="xs" mt={1}>
                      0%
                    </SliderMark>
                    <SliderMark value={50} fontSize="xs" mt={1} ml={-2}>
                      50%
                    </SliderMark>
                    <SliderMark value={100} fontSize="xs" mt={1} ml={-4}>
                      100%
                    </SliderMark>
                    <SliderMark
                      value={margin}
                      textAlign="center"
                      bg="yellow.500"
                      color="white"
                      mt="-10"
                      ml="-5"
                      w="10"
                      fontSize="sm"
                      borderRadius="md"
                    >
                      {margin}%
                    </SliderMark>
                    <SliderTrack>
                      <SliderFilledTrack bg="yellow.400" />
                    </SliderTrack>
                    <SliderThumb />
                  </Slider>
                </FormControl>

                <FormControl>
                  <FormLabel fontWeight="600" fontSize="sm">
                    Premium upsell per wedding (ZMW)
                  </FormLabel>
                  <NumberInput
                    value={upsell}
                    onChange={(_, value) => onInputChange("upsell", value || 0)}
                    min={0}
                  >
                    <NumberInputField />
                  </NumberInput>
                </FormControl>
              </VStack>
            </TabPanel>

            <TabPanel p={0}>
              <VStack spacing={4}>
                <FormControl>
                  <FormLabel fontWeight="600" fontSize="sm">
                    Monthly growth (%)
                  </FormLabel>
                  <NumberInput
                    value={growth}
                    onChange={(_, value) => onInputChange("growth", value || 0)}
                    step={0.1}
                  >
                    <NumberInputField />
                  </NumberInput>
                  <Text fontSize="xs" color="gray.600">
                    Expected growth rate month-over-month
                  </Text>
                </FormControl>

                <FormControl>
                  <FormLabel fontWeight="600" fontSize="sm">
                    Projection horizon
                  </FormLabel>
                  <Select
                    value={horizon}
                    onChange={(e) =>
                      onInputChange("horizon", Number(e.target.value))
                    }
                  >
                    <option value={1}>1 year</option>
                    <option value={2}>2 years</option>
                    <option value={3}>3 years</option>
                    <option value={5}>5 years</option>
                  </Select>
                </FormControl>

                <FormControl>
                  <FormLabel fontWeight="600" fontSize="sm">
                    Marketing boost month
                  </FormLabel>
                  <NumberInput
                    value={boostMonth}
                    onChange={(_, value) =>
                      onInputChange("boostMonth", value || 0)
                    }
                    min={0}
                    max={horizon * 12}
                  >
                    <NumberInputField />
                  </NumberInput>
                  <Text fontSize="xs" color="gray.600">
                    Month for special marketing campaign (0 = none)
                  </Text>
                </FormControl>

                <FormControl>
                  <FormLabel fontWeight="600" fontSize="sm">
                    Boost magnitude (%)
                  </FormLabel>
                  <NumberInput
                    value={boostMag}
                    onChange={(_, value) =>
                      onInputChange("boostMag", value || 0)
                    }
                  >
                    <NumberInputField />
                  </NumberInput>
                </FormControl>
              </VStack>
            </TabPanel>

            {showAdvanced && (
              <TabPanel p={0}>
                <VStack spacing={4}>
                  <FormControl>
                    <FormLabel fontWeight="600" fontSize="sm">
                      <HStack>
                        <Text>Use Historical Data</Text>
                        <Tooltip label="Apply real wedding industry trends from 2014-2023">
                          <InfoIcon boxSize={3} color="gray.400" />
                        </Tooltip>
                      </HStack>
                    </FormLabel>
                    <Switch
                      isChecked={useHistoricalData}
                      onChange={(e) =>
                        onInputChange("useHistoricalData", e.target.checked)
                      }
                      colorScheme="blue"
                    />
                    <Text fontSize="xs" color="gray.600">
                      Enables declining market trends, accurate seasonality
                    </Text>
                  </FormControl>

                  <FormControl>
                    <FormLabel fontWeight="600" fontSize="sm">
                      Seasonality impact (%)
                    </FormLabel>
                    <NumberInput
                      value={seasonality}
                      onChange={(_, value) =>
                        onInputChange("seasonality", value || 0)
                      }
                      min={0}
                      max={50}
                    >
                      <NumberInputField />
                    </NumberInput>
                    <Text fontSize="xs" color="gray.600">
                      {useHistoricalData
                        ? "Peak: Sep-Dec (25%), Secondary: Mar-Apr"
                        : "Original assumption: Apr-Jun, Oct-Dec"}
                    </Text>
                  </FormControl>

                  <FormControl>
                    <FormLabel fontWeight="600" fontSize="sm">
                      Market Volatility (%)
                    </FormLabel>
                    <NumberInput
                      value={marketVolatility}
                      onChange={(_, value) =>
                        onInputChange("marketVolatility", value || 0)
                      }
                      min={0}
                      max={50}
                    >
                      <NumberInputField />
                    </NumberInput>
                    <Text fontSize="xs" color="gray.600">
                      Economic disruptions, pandemic-like events
                    </Text>
                  </FormControl>

                  <FormControl>
                    <FormLabel fontWeight="600" fontSize="sm">
                      Regional Market
                    </FormLabel>
                    <Select
                      value={region}
                      onChange={(e) => onInputChange("region", e.target.value)}
                    >
                      <option value="inland">
                        Lusaka (Inland) (ZMW200k-ZMW300k avg)
                      </option>
                      <option value="coastal">
                        Siavonga (Coastal) (+30% premium)
                      </option>
                      <option value="premium">
                        Livingstone (Premium) (+50%)
                      </option>
                    </Select>
                    <Text fontSize="xs" color="gray.600">
                      Based on 2024 South African wedding cost data
                    </Text>
                  </FormControl>

                  <FormControl>
                    <FormLabel fontWeight="600" fontSize="sm">
                      Monthly marketing budget (ZMW)
                    </FormLabel>
                    <NumberInput
                      value={marketingBudget}
                      onChange={(_, value) =>
                        onInputChange("marketingBudget", value || 0)
                      }
                      min={0}
                    >
                      <NumberInputField />
                    </NumberInput>
                  </FormControl>

                  <FormControl>
                    <FormLabel fontWeight="600" fontSize="sm">
                      Monthly operating costs (ZMW)
                    </FormLabel>
                    <NumberInput
                      value={operatingCosts}
                      onChange={(_, value) =>
                        onInputChange("operatingCosts", value || 0)
                      }
                      min={0}
                    >
                      <NumberInputField />
                    </NumberInput>
                    <Text fontSize="xs" color="gray.600">
                      Rent, salaries, utilities, etc.
                    </Text>
                  </FormControl>
                </VStack>
              </TabPanel>
            )}
          </TabPanels>
        </Tabs>

        <Divider my={4} />

        <HStack spacing={2}>
          <Button
            variant="outline"
            size="sm"
            onClick={onReset}
            leftIcon={<RepeatIcon />}
            flex={1}
          >
            Reset
          </Button>
          <Button
            colorScheme="blue"
            size="sm"
            onClick={onDownloadCSV}
            leftIcon={<DownloadIcon />}
            flex={1}
          >
            Export
          </Button>
        </HStack>
      </CardBody>
    </Card>
  );
};

export default ModelInputsCard;
