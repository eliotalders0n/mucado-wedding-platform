export const computeProjection = ({
  price,
  startBookings,
  growth,
  margin,
  upsell,
  horizon,
  boostMonth,
  boostMag,
  seasonality,
  marketingBudget,
  operatingCosts,
  marketVolatility,
  region,
  useHistoricalData,
}) => {
  const months = horizon * 12;
  let bookings = startBookings;
  const rows = [];
  let totalRevenue = 0;
  let totalNet = 0;
  let totalOperatingCosts = 0;
  let totalMarketingCosts = 0;
  const monthlyGrowth = growth / 100;
  const marginPercent = margin / 100;
  const boostMagPercent = boostMag / 100;
  const monthlyMarketingCost = marketingBudget;
  const monthlyOperatingCost = operatingCosts;

  for (let m = 1; m <= months; m++) {
    let thisBookings = bookings;

    // Apply seasonality based on historical data (peak: Sep-Dec, secondary: Mar-Apr)
    let seasonalMultiplier = 1;
    if (seasonality > 0) {
      const monthInYear = ((m - 1) % 12) + 1;
      if (useHistoricalData) {
        // Historical data: Sep-Dec peak, Mar-Apr secondary
        if ([9, 10, 11, 12].includes(monthInYear)) {
          seasonalMultiplier = 1 + seasonality / 100; // Primary peak
        } else if ([3, 4].includes(monthInYear)) {
          seasonalMultiplier = 1 + (seasonality * 0.6) / 100; // Secondary peak
        } else if ([1, 2, 6, 7, 8].includes(monthInYear)) {
          seasonalMultiplier = 1 - seasonality / 200; // Lower months
        }
      } else {
        // Original assumption: Apr-Jun, Oct-Dec
        if ([4, 5, 6, 10, 11, 12].includes(monthInYear)) {
          seasonalMultiplier = 1 + seasonality / 100;
        } else if ([1, 2, 7, 8].includes(monthInYear)) {
          seasonalMultiplier = 1 - seasonality / 200;
        }
      }
    }

    thisBookings = Math.round(thisBookings * seasonalMultiplier);

    // Apply marketing boost
    if (boostMonth > 0 && m === boostMonth) {
      thisBookings = Math.round(thisBookings * (1 + boostMagPercent));
    }

    // Apply market volatility (economic disruptions, COVID-like events)
    if (marketVolatility > 0) {
      const volatilityImpact = Math.random() * (marketVolatility / 100);
      const isNegativeEvent = Math.random() < 0.3; // 30% chance of negative event
      thisBookings = Math.round(
        thisBookings *
          (isNegativeEvent
            ? 1 - volatilityImpact
            : 1 + volatilityImpact * 0.5)
      );
    }

    // Apply regional pricing adjustments
    let regionalPriceMultiplier = 1;
    if (region === "coastal") {
      regionalPriceMultiplier = 1.3; // 30% higher for coastal regions
    } else if (region === "premium") {
      regionalPriceMultiplier = 1.5; // 50% higher for premium markets
    }

    const adjustedPrice = price * regionalPriceMultiplier;
    const revenue = thisBookings * adjustedPrice;
    const upsellRevenue = thisBookings * upsell * regionalPriceMultiplier;
    const gross = revenue + upsellRevenue;
    const grossMargin = gross * marginPercent;
    const net = grossMargin - monthlyOperatingCost - monthlyMarketingCost;

    // Calculate additional metrics
    const avgRevenuePerWedding = thisBookings > 0 ? gross / thisBookings : 0;
    const costPerAcquisition =
      thisBookings > 0 ? monthlyMarketingCost / thisBookings : 0;
    const profitMargin = gross > 0 ? (net / gross) * 100 : 0;

    rows.push({
      month: m,
      bookings: thisBookings,
      revenue,
      upsellRevenue,
      gross,
      grossMargin,
      marketingCost: monthlyMarketingCost,
      operatingCost: monthlyOperatingCost,
      net,
      avgRevenuePerWedding,
      costPerAcquisition,
      profitMargin,
      cumulativeNet: 0, // Will be calculated after
    });

    totalRevenue += gross;
    totalNet += net;
    totalOperatingCosts += monthlyOperatingCost;
    totalMarketingCosts += monthlyMarketingCost;

    // Historical trend adjustment: declining market (-2.8% annually from data)
    let trendAdjustment = monthlyGrowth;
    if (useHistoricalData) {
      const historicalDecline = -0.028 / 12; // -2.8% annually = -0.23% monthly
      trendAdjustment = Math.max(-0.05, monthlyGrowth + historicalDecline); // Cap decline at -5% monthly
    }

    bookings = Math.max(0, bookings * (1 + trendAdjustment));
  }

  // Calculate cumulative net
  let cumulativeNet = 0;
  rows.forEach((row) => {
    cumulativeNet += row.net;
    row.cumulativeNet = cumulativeNet;
  });

  // Calculate summary metrics
  const totalBookings = rows.reduce((sum, row) => sum + row.bookings, 0);
  const avgBookingsPerMonth = totalBookings / months;
  const avgRevenuePerMonth = totalRevenue / months;
  const totalCosts = totalOperatingCosts + totalMarketingCosts;
  const netProfitMargin =
    totalRevenue > 0 ? (totalNet / totalRevenue) * 100 : 0;
  const breakEvenMonth = rows.findIndex((row) => row.cumulativeNet > 0) + 1;
  const roi =
    totalMarketingCosts > 0
      ? ((totalNet - totalMarketingCosts) / totalMarketingCosts) * 100
      : 0;

  return {
    rows,
    totalRevenue,
    totalNet,
    totalBookings,
    totalOperatingCosts,
    totalMarketingCosts,
    totalCosts,
    avgBookingsPerMonth,
    avgRevenuePerMonth,
    netProfitMargin,
    breakEvenMonth: breakEvenMonth > 0 ? breakEvenMonth : null,
    roi,
  };
};
