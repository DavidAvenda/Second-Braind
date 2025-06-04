import "./Pricing_1.scss"
import PriceComponent from "./../../ui/Price/PriceComponent"
import { useTranslation } from "react-i18next"
import { Link} from "react-router-dom"

const Pricing = () => {
  const { t } = useTranslation()

  return (
    <section className="pricing-section" id="prices" aria-labelledby="pricing-heading">
      <h2 className="pricing-heading" id="pricing-heading">{t("pricing.title")}</h2>
      <p className="pricing-subheading">{t("pricing.subtitle")}</p>

      <section className="pricing-cards" role="list">
        <div className="pricing-card" role="listitem">
          <h3 className="pricing-title">{t("pricing.free.title")}</h3>
          <p className="pricing-price"><PriceComponent baseAmount={0} /></p>
          <ul className="pricing-features">
            <li className="pricing-feature">{t("pricing.free.features.0")}</li>
            <li className="pricing-feature">{t("pricing.free.features.1")}</li>
            <li className="pricing-feature">{t("pricing.free.features.2")}</li>
            <li className="pricing-feature">{t("pricing.free.features.3")}</li>
          </ul>
          <Link to="pay" className="pricing-button">{t("pricing.free.button")}</Link>
        </div>

        <div className="pricing-card pricing-card--pro" role="listitem">
          <h3 className="pricing-title">{t("pricing.pro.title")}</h3>
          <p className="pricing-price"><PriceComponent baseAmount={8} /></p>
          <ul className="pricing-features">
            <li className="pricing-feature">{t("pricing.pro.features.0")}</li>
            <li className="pricing-feature">{t("pricing.pro.features.1")}</li>
            <li className="pricing-feature">{t("pricing.pro.features.2")}</li>
            <li className="pricing-feature">{t("pricing.pro.features.3")}</li>
          </ul>
          <Link to="pay" className="pricing-button pricing-button--pro">{t("pricing.pro.button")}</Link>
        </div>

        <div className="pricing-card pricing-card--team" role="listitem">
          <h3 className="pricing-title">{t("pricing.team.title")}</h3>
          <p className="pricing-price"><PriceComponent baseAmount={24} /> </p>
          <ul className="pricing-features">
            <li className="pricing-feature">{t("pricing.team.features.0")}</li>
            <li className="pricing-feature">{t("pricing.team.features.1")}</li>
            <li className="pricing-feature">{t("pricing.team.features.2")}</li>
            <li className="pricing-feature">{t("pricing.team.features.3")}</li>
          </ul>
          <Link to="pay" className="pricing-button pricing-button--team">{t("pricing.team.button")}</Link>
        </div>
      </section>
    </section>
  )
}

export default Pricing
