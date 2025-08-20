export const formatCurrency = (number: number) => {
  const CURRENCY_FORMATTER = new Intl.NumberFormat("ar-SA", {
    currency: "SAR",
    style: "currency",
  });
  return CURRENCY_FORMATTER.format(number);
};
