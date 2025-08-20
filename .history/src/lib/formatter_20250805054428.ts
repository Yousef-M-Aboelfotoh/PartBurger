export const formatCurrency = (number: number) => {
  const CURRENCY_FORMATTER = new Intl.NumberFormat("ar-sa", {
    currency: "SAR",
    style: "currency",
  });
};
