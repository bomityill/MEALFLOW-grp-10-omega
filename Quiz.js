const months = [
  "January", "February", "March", "April", "May", "June",
  "July", "August", "September", "October", "November", "December",
];

function getMonthName(month) {
  if (!Number.isInteger(month) || month < 1 || month > months.length) {
    return "Invalid Month";
  }

  return months[month - 1];
}

module.exports = getMonthName;
