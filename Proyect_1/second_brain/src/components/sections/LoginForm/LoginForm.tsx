import React, { useState } from "react";
import { useTranslation } from "react-i18next";
import "./LoginForm.scss";
import Logo_Second_Brain from "../../ui/Logo_Second_Brain/Logo_Second_Brain";
import { useForm } from "../../../utils/useForm";
import { Link, useNavigate } from "react-router-dom";

const initialData = {
  email: "",
  password: "",
};

const validate = (values: typeof initialData, t: (key: string) => string) => {
  const errors: Partial<Record<keyof typeof initialData, string>> = {};

  if (!values.email.trim()) {
    errors.email = t("login.errors.requiredEmail");
  } else if (!/^[\w.%+-]+@[\w.-]+\.[A-Za-z]{2,}$/.test(values.email)) {
    errors.email = t("login.errors.invalidEmail");
  }

  if (!values.password.trim()) {
    errors.password = t("login.errors.requiredPassword");
  }

  return errors;
};

const LoginForm: React.FC = () => {
  const { t } = useTranslation();
  const navigate = useNavigate();

  const [alert, setAlert] = useState<{ type: "success" | "error"; message: string } | null>(null);

  const onSubmit = (data: typeof initialData) => {
    const validEmail = "test@example.com";
    const validPassword = "123456";

    if (data.email === validEmail && data.password === validPassword) {
      setAlert({ type: "success", message: t("login.success") });
      setTimeout(() => {
        resetForm();
        navigate("../workspace");
      }, 1500);
    } else {
      setAlert({ type: "error", message: t("login.invalidCredentials") });
    }
  };

  const { formData, errors, handleChange, handleSubmit, resetForm } = useForm(
    initialData,
    (values) => validate(values, t),
    onSubmit
  );

  return (
    <form className="login-form" onSubmit={handleSubmit} aria-labelledby="login-title" noValidate>
      {/* ALERTA */}
      {alert && (
        <div className={`login-form__alert login-form__alert--${alert.type}`} role="alert">
          {alert.message}
        </div>
      )}

      <div className="login-form__header">
        <figure className="login-form__logo">
          <Logo_Second_Brain />
        </figure>
        <h1 id="login-title" className="login-form__title">
          {t("login.title")}
        </h1>
      </div>

      <div className="login-form__group">
        <label htmlFor="email" className="login-form__label">
          {t("login.emailLabel")}
        </label>
        <input
          id="email"
          name="email"
          type="email"
          className="login-form__input"
          value={formData.email}
          onChange={handleChange}
          placeholder={t("login.emailPlaceholder")}
          required
        />
        {errors.email && (
          <p className="login-form__error" role="alert">
            {errors.email}
          </p>
        )}
      </div>

      <div className="login-form__group">
        <label htmlFor="password" className="login-form__label">
          {t("login.passwordLabel")}
        </label>
        <input
          id="password"
          name="password"
          type="password"
          className="login-form__input"
          value={formData.password}
          onChange={handleChange}
          placeholder={t("login.passwordPlaceholder")}
          required
        />
        {errors.password && (
          <p className="login-form__error" role="alert">
            {errors.password}
          </p>
        )}
      </div>

      <div className="login-form__forgot">
        <a href="/forgot-password" className="login-form__link">
          {t("login.forgotPassword")}
        </a>
      </div>

      <button type="submit" className="login-form__button">
        {t("login.button")}
      </button>

      <Link to="../register" className="login-form__newaccount">
        {t("login.newaccount")}
      </Link>
    </form>
  );
};

export { LoginForm };
