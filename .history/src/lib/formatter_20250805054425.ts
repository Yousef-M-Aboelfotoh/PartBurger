export const formatCurrency = (number: number) => {
  const CURRENCY_FORMATTER = new Intl.NumberFormat("ar-US", {
    currency: "SAR",
    style: "currency",
  });
};
