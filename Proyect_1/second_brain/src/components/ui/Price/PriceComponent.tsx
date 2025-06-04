import { useTranslation } from "react-i18next";
import { getCurrencyByLocale } from "./../../../utils/getCurrencyByLocale";
type Props = {
  baseAmount: number; 
};
const conversionRates: Record<string, number> = {
  USD: 1,
  EUR: 0.93,
  MXN: 17,
  COP: 3900,
  RUB: 91,
};



const PriceComponent = ({ baseAmount }: Props) => {
  const { i18n, t } = useTranslation();
  const currency = getCurrencyByLocale(i18n.language);
  const rate = conversionRates[currency] ?? 1;
  const convertedAmount = Number(baseAmount) * rate;
  const formattedNumber = new Intl.NumberFormat(i18n.language, {
    style: "currency",
    currency: currency,
  }).format(convertedAmount);
  return (
    <span>
      {currency} {formattedNumber} / {t("pricing.perMonth")}
    </span>
  );
};
export default PriceComponent;