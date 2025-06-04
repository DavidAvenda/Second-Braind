import React, {
  useState, 
} from "react";
import { useTranslation } from "react-i18next";
import "./RegisterForm.scss";
import logo_google from "./../../../assets/images/Logo_Google.png";
import Logo_Second_Brain from "../../ui/Logo_Second_Brain/Logo_Second_Brain";
import { useForm } from "../../../utils/useForm"; 
import { useNavigate } from "react-router-dom";

const initialData = {
  name: "",
  email: "",
  password: "",
  confirmPassword: "",
};

const validate = (values: typeof initialData, t: (key: string) => string) => {
  const errors: Partial<Record<keyof typeof initialData, string>> = {};

  if (!values.name.trim()) {
    errors.name = t("register.errors.requiredName");
  }

  if (!values.email.trim()) {
    errors.email = t("register.errors.requiredEmail");
  } else if (!/^[\w.%+-]+@[\w.-]+\.[A-Za-z]{2,}$/.test(values.email)) {
    errors.email = t("register.errors.invalidEmail");
  }

  if (!values.password.trim()) {
    errors.password = t("register.errors.requiredPassword");
  }

  if (!values.confirmPassword.trim()) {
    errors.confirmPassword = t("register.errors.requiredConfirmPassword");
  } else if (values.password !== values.confirmPassword) {
    errors.confirmPassword = t("register.errors.passwordsDontMatch");
  }

  return errors;
};

const RegisterForm: React.FC = () => {
  const { t } = useTranslation();
  const navigate = useNavigate();

  const [globalAlert, setGlobalAlert] = useState<string | null>(null);

  const onSubmit = (data: typeof initialData) => {
    console.log("Register submitted:", data);
    setGlobalAlert(t("register.successMessage"));
    resetForm();
    setTimeout(() => {
      navigate("../login");
    }, 2000);
  };

  const { formData, errors, handleChange, handleSubmit, resetForm } = useForm(
    initialData,
    (values) => validate(values, t),
    onSubmit
  );

  const handleInputChangeAndClearAlert = (
    e: React.ChangeEvent<HTMLInputElement>
  ) => {
    if (globalAlert) {
      setGlobalAlert(null);
    }
    handleChange(e); 
  };

  return (
    <form
      className="register-form"
      onSubmit={handleSubmit}
      aria-labelledby="register-title"
      noValidate
    >
      {globalAlert && (
        <div className="register-form__global-alert" role="status">
          {globalAlert}
        </div>
      )}

      <div className="register-form__header">
        <figure className="register-form__logo">
          <Logo_Second_Brain />
        </figure>
        <h1 id="register-title" className="register-form__title">
          {t("register.title")}
        </h1>
      </div>

      <div className="register-form__group">
        <label htmlFor="name" className="register-form__label">
          {t("register.nameLabel")}
        </label>
        <input
          id="name"
          name="name"
          type="text"
          className="register-form__input"
          value={formData.name}
          onChange={handleInputChangeAndClearAlert}
          placeholder={t("register.namePlaceholder")}
          required
          disabled={!!globalAlert}
        />
        {errors.name && (
          <p className="register-form__error" role="alert">
            {errors.name}
          </p>
        )}
      </div>

      <div className="register-form__group">
        <label htmlFor="email" className="register-form__label">
          {t("register.emailLabel")}
        </label>
        <input
          id="email"
          name="email"
          type="email"
          className="register-form__input"
          value={formData.email}
          onChange={handleInputChangeAndClearAlert} 
          placeholder={t("register.emailPlaceholder")}
          required
          disabled={!!globalAlert} 
        />
        {errors.email && (
          <p className="register-form__error" role="alert">
            {errors.email}
          </p>
        )}
      </div>

      <div className="register-form__group">
        <label htmlFor="password" className="register-form__label">
          {t("register.passwordLabel")}
        </label>
        <input
          id="password"
          name="password"
          type="password"
          className="register-form__input"
          value={formData.password}
          onChange={handleInputChangeAndClearAlert} 
          placeholder={t("register.passwordPlaceholder")}
          required
          disabled={!!globalAlert} 
        />
        {errors.password && (
          <p className="register-form__error" role="alert">
            {errors.password}
          </p>
        )}
      </div>

      <div className="register-form__group">
        <label htmlFor="confirmPassword" className="register-form__label">
          {t("register.confirmPasswordLabel")}
        </label>
        <input
          id="confirmPassword"
          name="confirmPassword"
          type="password"
          className="register-form__input"
          value={formData.confirmPassword}
          onChange={handleInputChangeAndClearAlert} 
          placeholder={t("register.confirmPasswordPlaceholder")}
          required
          disabled={!!globalAlert} 
        />
        {errors.confirmPassword && (
          <p className="register-form__error" role="alert">
            {errors.confirmPassword}
          </p>
        )}
      </div>

      <button
        type="submit"
        className="register-form__button"
        disabled={!!globalAlert}
      >
        {t("register.button")}
      </button>

      {!globalAlert && (
        <>
          <div className="register-form__separator">
            <span>{t("register.orSignUpWith")}</span>
          </div>
          <a href="#" className="register-form__google-btn">
            <img
              src={logo_google}
              alt="Google_logo"
              className="register-form__google-icon"
            />
            Google
          </a>
        </>
      )}
    </form>
  );
};

export default RegisterForm; 
