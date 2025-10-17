export const getPriorityColor = (priority) => {
  const colorMap = {
    high: 'red',
    medium: 'gold',
    low: 'green'
  };
  return colorMap[priority] || 'gray';
};
