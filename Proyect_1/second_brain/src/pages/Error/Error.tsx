import Button from "../../components/ui/Button/Button";
import Footer from "./../../components/structure/Footer/Footer";
import Navbar from "./../../components/structure/Navbar/Navbar";
import "./Error.scss";
import { useTranslation } from "react-i18next";

export default function Error() {
  const { t } = useTranslation();
  return (
    <>
      <Navbar />
      <div className="error-page">
        <h1>404</h1>
        <h2>{t("errorpage.subtitle")}</h2>
        <p>{t("errorpage.message")}.</p>
        <Button to="/" > {t("errorpage.buttongohome")}</Button>
      </div>
    <Footer/>

    </>
  );
}