import { useState } from "react";
import {
  CheckCircle,
  Loader2,
  ShieldCheck,
  CheckSquare,
  ShoppingCart,
  Tag,
  AlertCircle,
} from "lucide-react";
import { useTranslation } from "react-i18next";
import { useNavigate } from "react-router-dom";
import PriceComponent from "../../components/ui/Price/PriceComponent";
import "./Pay.scss";

const plans = [
  { id: "free", price: 0 },
  { id: "pro", price: 8 },
  { id: "team", price: 24 },
];

export default function Pay() {
  const { t } = useTranslation();
  const navigate = useNavigate();

  const [selectedPlan, setSelectedPlan] = useState("pro");
  const [form, setForm] = useState({
    fullName: "",
    email: "",
    cardNumber: "",
    expiry: "",
    cvc: "",
  });
  const [errors, setErrors] = useState<{ [key: string]: string }>({});
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  const currentPlanDetails = plans.find((p) => p.id === selectedPlan);

  const validate = () => {
    const newErrors: { [key: string]: string } = {};
    if (!form.fullName.trim()) newErrors.fullName = t("pay.errors.fullName");
    if (!/\S+@\S+\.\S+/.test(form.email))
      newErrors.email = t("pay.errors.email");
    if (!/^\d{16}$/.test(form.cardNumber))
      newErrors.cardNumber = t("pay.errors.cardNumber");
    if (!/^\d{2}\/\d{2}$/.test(form.expiry))
      newErrors.expiry = t("pay.errors.expiry");
    if (!/^\d{3,4}$/.test(form.cvc)) newErrors.cvc = t("pay.errors.cvc");
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    if (errors[name]) {
      setErrors((prevErrors) => ({ ...prevErrors, [name]: "" }));
    }
    if (name === "cardNumber") {
      const cleanedValue = value.replace(/\D/g, "");
      const truncatedValue = cleanedValue.slice(0, 16);
      setForm((prevForm) => ({ ...prevForm, cardNumber: truncatedValue }));
    } else if (name === "cvc") {
      const cleanedValue = value.replace(/\D/g, "");
      const truncatedValue = cleanedValue.slice(0, 4);
      setForm((prevForm) => ({ ...prevForm, cvc: truncatedValue }));
    } else if (name === "expiry") {
      let cleaned = value.replace(/\D/g, "").slice(0, 4);
      if (cleaned.length >= 3) {
        cleaned = cleaned.slice(0, 2) + "/" + cleaned.slice(2);
      }
      setForm((prevForm) => ({ ...prevForm, expiry: cleaned }));
    } else {
      setForm((prevForm) => ({ ...prevForm, [name]: value }));
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setSuccess(true);
    }, 2000);
    setTimeout(() => navigate("../workspace"), 5000);
  };

  return (
    <div className="pay-page-wrapper">
      <div className="payment-container-card">
        <h1 className="text-main-title">{t("pay.title")}</h1>

        {currentPlanDetails && (
          <section className="order-summary-block">
            <div className="order-summary-header">
              <ShoppingCart
                size={22}
                className="icon-general icon-order-summary"
              />
              <h2 className="text-section-title">
                {t("pay.orderSummary.title",)}
              </h2>
            </div>
            <div className="order-summary-content">
              <div className="order-summary-item">
                <span className="text-body-strong order-summary-item-label">
                  {t(`pay.plans.${selectedPlan}.title`)} -{" "}
                  {t("pay.orderSummary.plan")}
                </span>
                <span className="text-body-strong order-summary-price">
                  <PriceComponent baseAmount={currentPlanDetails.price} />
                </span>
              </div>
              <div className="order-summary-divider"></div>
              <div className="order-summary-total">
                <span className="text-large-strong order-summary-total-label">
                  {t("pay.orderSummary.total")}
                </span>
                <span className="text-large-strong order-summary-total-price">
                  <PriceComponent baseAmount={currentPlanDetails.price} />
                </span>
              </div>
            </div>
          </section>
        )}

        <section className="plan-selection-block">
          <h2 className="text-section-title">
            {t("pay.selectPlanSubtitle")}
          </h2>
          <div className="plan-options-layout-grid">
            {plans.map((plan) => {
              const features = t(`pay.plans.${plan.id}.features`, {
                returnObjects: true,
              }) as string[];
              const isRecommended = plan.id === "pro";

              return (
                <div
                  key={plan.id}
                  className={`plan-option-card ${
                    selectedPlan === plan.id ? "is-selected" : ""
                  } ${isRecommended ? "is-recommended" : ""}`}
                  onClick={() => setSelectedPlan(plan.id)}
                  role="button"
                  tabIndex={0}
                  aria-pressed={selectedPlan === plan.id}
                >
                  {isRecommended && (
                    <div className="plan-option-recommended-badge">
                      <Tag size={14} className="icon-general icon-tag-badge" />
                      <span className="badge-text">
                        {t("pay.plans.recommended")}
                      </span>
                    </div>
                  )}
                  <div className="plan-option-header">
                    <span className="text-large-strong plan-option-name">
                      {t(`pay.plans.${plan.id}.title`)}
                    </span>
                    <span className="text-large-strong plan-option-price">
                      <PriceComponent baseAmount={plan.price} />
                    </span>
                  </div>
                  <ul className="plan-option-features-list">
                    {features.map((feature, index) => (
                      <li key={index} className="feature-item">
                        <CheckSquare
                          size={18}
                          className="icon-general icon-feature-check"
                        />
                        <span className="text-body feature-item-text">
                          {feature}
                        </span>
                      </li>
                    ))}
                  </ul>
                  <div className="plan-option-select-indicator">
                    {selectedPlan === plan.id && (
                      <CheckCircle
                        size={20}
                        className="icon-general icon-selected-plan-check"
                      />
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        <section className="security-info-block">
          <div className="security-info-content">
            <ShieldCheck
              size={24}
              className="icon-general icon-shield-secure"
            />
            <p className="text-body-small security-info-text">
              {t("pay.securityMessage")}
            </p>
          </div>
          <div className="payment-methods-gallery">
            <span className="payment-method-logo-placeholder">VISA</span>
            <span className="payment-method-logo-placeholder">MasterCard</span>
            <span className="payment-method-logo-placeholder">Amex</span>
          </div>
        </section>

        {!success ? (
          <form
            className="payment-details-form"
            onSubmit={handleSubmit}
            noValidate
          >
            <h2 className="text-section-title">
              {t("pay.paymentDetailsSubtitle")}
            </h2>

            <div className="form-input-group">
              <div className="form-field-container">
                <input
                  id="fullName"
                  name="fullName"
                  className="input-field"
                  placeholder=" "
                  value={form.fullName}
                  onChange={handleChange}
                  aria-invalid={!!errors.fullName}
                />
                <label htmlFor="fullName" className="input-label-floating">
                  {t("pay.form.fullName")}
                </label>
                {errors.fullName && (
                  <div className="error-message-container">
                    <AlertCircle
                      size={14}
                      className="icon-general icon-error"
                    />
                    <span className="error-message-text">
                      {errors.fullName}
                    </span>
                  </div>
                )}
              </div>
              <div className="form-field-container">
                <input
                  type="email"
                  id="email"
                  name="email"
                  className="input-field"
                  placeholder=" "
                  value={form.email}
                  onChange={handleChange}
                  aria-invalid={!!errors.email}
                />
                <label htmlFor="email" className="input-label-floating">
                  {t("pay.form.email")}
                </label>
                {errors.email && (
                  <div className="error-message-container">
                    <AlertCircle
                      size={14}
                      className="icon-general icon-error"
                    />
                    <span className="error-message-text">{errors.email}</span>
                  </div>
                )}
              </div>
            </div>

            <div className="form-input-group">
              <div className="form-field-container">
                <input
                  id="cardNumber"
                  name="cardNumber"
                  className="input-field"
                  placeholder=" "
                  value={form.cardNumber}
                  onChange={handleChange}
                  inputMode="numeric"
                  aria-invalid={!!errors.cardNumber}
                  maxLength={16}
                />
                <label htmlFor="cardNumber" className="input-label-floating">
                  {t("pay.form.cardNumber")}
                </label>
                {errors.cardNumber && (
                  <div className="error-message-container">
                    <AlertCircle
                      size={14}
                      className="icon-general icon-error"
                    />
                    <span className="error-message-text">
                      {errors.cardNumber}
                    </span>
                  </div>
                )}
              </div>
            </div>

            <div className="form-input-group is-row">
              <div className="form-field-container">
                <input
                  id="expiry"
                  name="expiry"
                  className="input-field"
                  placeholder=" "
                  value={form.expiry}
                  onChange={handleChange}
                  inputMode="numeric"
                  aria-invalid={!!errors.expiry}
                  maxLength={5}
                />
                <label htmlFor="expiry" className="input-label-floating">
                  {t("pay.form.expiry")}
                </label>
                {errors.expiry && !errors.cvc && (
                  <div className="error-message-container is-inline">
                    <AlertCircle
                      size={14}
                      className="icon-general icon-error"
                    />
                    <span className="error-message-text">{errors.expiry}</span>
                  </div>
                )}
              </div>
              <div className="form-field-container">
                <input
                  id="cvc"
                  name="cvc"
                  className="input-field"
                  placeholder=" "
                  value={form.cvc}
                  onChange={handleChange}
                  inputMode="numeric"
                  aria-invalid={!!errors.cvc}
                  maxLength={4}
                />
                <label htmlFor="cvc" className="input-label-floating">
                  {t("pay.form.cvc")}
                </label>
                {errors.cvc && !errors.expiry && (
                  <div className="error-message-container is-inline">
                    <AlertCircle
                      size={14}
                      className="icon-general icon-error"
                    />
                    <span className="error-message-text">{errors.cvc}</span>
                  </div>
                )}
              </div>
            </div>
            {errors.expiry &&
              errors.cvc && (
                <div className="error-message-container form-input-group-error-row">
                  <AlertCircle size={14} className="icon-general icon-error" />
                  <span className="error-message-text">
                    {t("pay.errors.expiryAndCvc")}
                  </span>
                </div>
              )}
            {((errors.expiry && !errors.cvc) ||
              (errors.cvc && !errors.expiry)) && (
              <div className="form-input-group-error-row is-placeholder">
              </div>
            )}

            <button
              type="submit"
              className="action-button is-primary is-full-width"
              disabled={loading}
            >
              {loading ? (
                <>
                  <Loader2 className="icon-general icon-loader is-spinning" />
                  {t("pay.processing")}
                </>
              ) : (
                <>{t("pay.submit")}</>
              )}
            </button>
          </form>
        ) : (
          <div className="payment-success-message-block">
            <CheckCircle
              size={60}
              className="icon-general icon-success-main-check"
            />
            <h2 className="text-main-title success-title">
              {t("pay.success.title")}
            </h2>
            <p className="text-body success-message">
              {t("pay.success.message")}
            </p>
            <button
              onClick={() => navigate("../workspace")}
              className="action-button is-secondary"
            >
              {t("pay.success.cta", { defaultValue: "Go to Workspace" })}
            </button>
          </div>
        )}
      </div>
    </div>
  );
}