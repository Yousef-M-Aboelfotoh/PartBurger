export const formatCurrency = (number: number) => {
  const CURRENCY_FORMATTER = new Intl.NumberFormat("en-SA", {
    currency: "SAR",
    style: "currency",
  });
  return CURRENCY_FORMATTER.format(number);
};
