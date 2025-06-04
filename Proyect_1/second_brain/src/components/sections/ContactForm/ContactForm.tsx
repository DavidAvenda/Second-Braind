import React from "react";
import Links from "./../../ui/Links/Links";
import "./ContactForm.scss";
import { useTranslation } from "react-i18next";
import { useForm } from "./../../../utils/useForm";

const initialData = {
  fullname: "",
  company: "",
  email: "",
  phone: "",
  reason: "",
  source: "",
  terms: false,
  message: "",
};

const ContactForm: React.FC = () => {
  const { t } = useTranslation();

  const validate = (values: typeof initialData) => {
    const errors: Partial<Record<keyof typeof initialData, string>> = {};

    if (!values.fullname.trim()) errors.fullname = t("contactForm.errors.fullname");
    if (!values.email.trim()) errors.email = t("contactForm.errors.email.required");
    else if (!/^[\w.%+-]+@[\w.-]+\.[A-Za-z]{2,}$/.test(values.email))
      errors.email = t("contactForm.errors.email.invalid");
    if (!values.reason) errors.reason = t("contactForm.errors.reason");
    if (!values.message.trim()) errors.message = t("contactForm.errors.message");
    if (!values.terms) errors.terms = t("contactForm.errors.terms");

    return errors;
  };

  const onSubmit = (data: typeof initialData) => {
    console.log("Form submitted:", data);
    alert(t("contactForm.errors.message.success"));
    resetForm();
  };

  const {
    formData,
    errors,
    handleChange,
    handleSubmit,
    resetForm,
  } = useForm(initialData, validate, onSubmit);

  const textFields: { key: keyof typeof initialData; type: string; required: boolean }[] = [
    { key: "fullname", type: "text", required: true },
    { key: "company", type: "text", required: false },
    { key: "email", type: "email", required: true },
    { key: "phone", type: "tel", required: false },
  ];

  return (
    <form
      className="second-brain-contact-form"
      onSubmit={handleSubmit}
      aria-labelledby="contact-form-title"
      noValidate
    >
      <h2 id="contact-form-title" className="second-brain-contact-form__title">
        {t("contactForm.title")}
      </h2>

      <div className="second-brain-contact-form__row">
        {textFields.slice(0, 2).map(({ key, type, required }) => (
          <div key={key} className="second-brain-contact-form__group">
            <label htmlFor={key} className="second-brain-contact-form__label">
              {t(`contactForm.fields.${key}`)} {required && "*"}
            </label>
            <input
              id={key}
              name={key}
              type={type}
              className="second-brain-contact-form__input"
              placeholder={t(`contactForm.placeholders.${key}`)}
              value={formData[key] as string}
              onChange={handleChange}
              required={required}
              aria-required={required}
              aria-describedby={`${key}-error`}
            />
            {errors[key] && (
              <p
                id={`${key}-error`}
                className="second-brain-contact-form__error"
                role="alert"
              >
                {errors[key]}
              </p>
            )}
          </div>
        ))}
      </div>

      <div className="second-brain-contact-form__row">
        {textFields.slice(2).map(({ key, type, required }) => (
          <div key={key} className="second-brain-contact-form__group">
            <label htmlFor={key} className="second-brain-contact-form__label">
              {t(`contactForm.fields.${key}`)} {required && "*"}
            </label>
            <input
              id={key}
              name={key}
              type={type}
              className="second-brain-contact-form__input"
              placeholder={t(`contactForm.placeholders.${key}`)}
              value={formData[key] as string}
              onChange={handleChange}
              required={required}
              aria-required={required}
              aria-describedby={`${key}-error`}
            />
            {errors[key] && (
              <p
                id={`${key}-error`}
                className="second-brain-contact-form__error"
                role="alert"
              >
                {errors[key]}
              </p>
            )}
          </div>
        ))}
      </div>

      <div className="second-brain-contact-form__group">
        <label htmlFor="reason" className="second-brain-contact-form__label">
          {t("contactForm.fields.reason")} *
        </label>
        <select
          id="reason"
          name="reason"
          className="second-brain-contact-form__select"
          value={formData.reason}
          onChange={handleChange}
          required
          aria-required="true"
          aria-describedby="reason-error"
        >
          <option value="" disabled>
            {t("contactForm.placeholders.selectReason")}
          </option>
          {["support", "sales", "feedback", "other"].map(value => (
            <option key={value} value={value}>
              {t(`contactForm.reasons.${value}`)}
            </option>
          ))}
        </select>
        {errors.reason && (
          <p id="reason-error" className="second-brain-contact-form__error" role="alert">
            {errors.reason}
          </p>
        )}
      </div>

      <div className="second-brain-contact-form__group">
        <fieldset className="second-brain-contact-form__fieldset">
          <legend className="second-brain-contact-form__legend">
            {t("contactForm.sourceLegend")}
          </legend>
          {["google", "friend", "social", "other"].map(source => (
            <div key={source} className="second-brain-contact-form__radio-group">
              <input
                id={`source-${source}`}
                type="radio"
                name="source"
                value={source}
                checked={formData.source === source}
                onChange={handleChange}
                className="second-brain-contact-form__input"
              />
              <label htmlFor={`source-${source}`} className="second-brain-contact-form__label">
                {t(`contactForm.sources.${source}`)}
              </label>
            </div>
          ))}
        </fieldset>
      </div>

      <div className="second-brain-contact-form__checkbox-group">
        <input
          id="terms"
          type="checkbox"
          name="terms"
          checked={formData.terms}
          onChange={handleChange}
          className="second-brain-contact-form__input"
          required
          aria-required="true"
          aria-describedby="terms-error"
        />
        <label htmlFor="terms" className="second-brain-contact-form__label">
          <Links href="#">{t("contactForm.fields.terms")}</Links>
        </label>
        {errors.terms && (
          <p id="terms-error" className="second-brain-contact-form__error" role="alert">
            {errors.terms}
          </p>
        )}
      </div>

      <div className="second-brain-contact-form__group">
        <label htmlFor="message" className="second-brain-contact-form__label">
          {t("contactForm.fields.message")} *
        </label>
        <textarea
          id="message"
          name="message"
          className="second-brain-contact-form__textarea"
          placeholder={t("contactForm.placeholders.message")}
          value={formData.message}
          onChange={handleChange}
          required
          aria-required="true"
          aria-describedby="message-error"
        />
        {errors.message && (
          <p id="message-error" className="second-brain-contact-form__error" role="alert">
            {errors.message}
          </p>
        )}
      </div>

      <button type="submit" className="second-brain-contact-form__button">
        {t("contactForm.send")}
      </button>
    </form>
  );
};

export default ContactForm;
