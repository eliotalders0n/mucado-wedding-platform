export const formatCurrency = (amount) => {
  return `ZMW ${amount.toLocaleString()}`;
};

export const getStatusColor = (status) => {
  switch (status) {
    case "completed":
      return "green";
    case "pending":
      return "yellow";
    case "processing":
      return "blue";
    case "failed":
      return "red";
    default:
      return "gray";
  }
};
