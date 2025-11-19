export const formatNum = (x) => {
  return new Intl.NumberFormat("en-ZM", {
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(Math.round(x));
};

export const formatCurrency = (x) => {
  return `ZMW ${formatNum(x)}`;
};

export const formatPercent = (x) => {
  return `${x.toFixed(1)}%`;
};
