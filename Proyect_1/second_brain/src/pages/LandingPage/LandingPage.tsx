import "./LandingPage.scss";
import Button from "../../components/ui/Button/Button";
import Navbar from "./../../components/structure/Navbar/Navbar";
import ImageBrain from "./../../assets/images/Brain.png";
import Footer from "./../../components/structure/Footer/Footer";
import ContactForm from "../../components/sections/ContactForm/ContactForm";
import fond_contact from "./../../assets/images/fond_contact.jpg";
import Pricing from "../../components/sections/Pricing_1/Pricing_1";
import { useTranslation } from "react-i18next";

const LandingPage = () => {
  const { t } = useTranslation();

  return (
    <>
      <Navbar />
      <main >
        <section className="section section--home" id="home">
          <div className="divisions">
            <h1 className="title">{t("home.title")}</h1>
            <h2 className="subtitle_home">{t("home.subtitle")}</h2>
            <Button to="login">{t("home.button")}</Button>
          </div>
          <div className="divisions">
          <img
            src={ImageBrain}
            className="section--home--components    brain-image"
            alt="Brain Illustration"
          />
          </div>
        </section>

        <section className="section  section--about" id="about-us">
          <div className="divisions">
            <h1 className="title">{t("abuotus.title")}</h1>
            <p className="paragraph_about">{t("abuotus.paragraph1")}</p>
          </div>
          <div className="divisions">
            <h2 className="subtitle_about">{t("abuotus.subtitle")}</h2>
            <ul className="list_about">
              <li className="list_about_line">
                {" "}
                <span className=" Arrow_list">→</span>
                {t("abuotus.listaboutwhy.0")}
              </li>
              <li className="list_about_line">
                {" "}
                <span className=" Arrow_list">→</span>{" "}
                {t("abuotus.listaboutwhy.1")}
              </li>
              <li className="list_about_line">
                {" "}
                <span className=" Arrow_list">→</span>
                {t("abuotus.listaboutwhy.2")}
              </li>
            </ul>
          </div>
        </section>

        <section id="prices" className="section section--pricing">
        <Pricing />
        </section>
        <section id="contact-us" className="section section--contact" >
          <img
            src={fond_contact}
            alt="Fond-image-brain"
            className="image_fond_contact"
          />

          <ContactForm />
        </section>
      </main>
      <Footer />
    </>
  );
};

export default LandingPage;
