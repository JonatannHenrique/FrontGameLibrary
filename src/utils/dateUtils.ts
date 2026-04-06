const MONTH_NAMES = [
  'January',
  'February',
  'March',
  'April',
  'May',
  'June',
  'July',
  'August',
  'September',
  'October',
  'November',
  'December',
];

const parseDateOnly = (dateString: string) => {
  if (!dateString) {
    return null;
  }

  const normalized = dateString.split('T')[0];
  const parts = normalized.split('-');

  if (parts.length !== 3) {
    return null;
  }

  const [year, month, day] = parts;

  if (!/^[0-9]{4}$/.test(year) || !/^[0-9]{2}$/.test(month) || !/^[0-9]{2}$/.test(day)) {
    return null;
  }

  return {
    year,
    month,
    day,
    monthIndex: Number(month) - 1,
  };
};

export const formatDateOnly = (dateString: string): string => {
  const parsed = parseDateOnly(dateString);
  if (!parsed) {
    return dateString;
  }

  const { year, month, day, monthIndex } = parsed;

  if (monthIndex < 0 || monthIndex > 11) {
    return dateString;
  }

  return `${day}/${month}/${year}`;
};

export const formatDateOnlyLong = (dateString: string): string => {
  const parsed = parseDateOnly(dateString);
  if (!parsed) {
    return dateString;
  }

  const { year, day, monthIndex } = parsed;

  if (monthIndex < 0 || monthIndex > 11) {
    return dateString;
  }

  return `${MONTH_NAMES[monthIndex]} ${Number(day)}, ${year}`;
};
