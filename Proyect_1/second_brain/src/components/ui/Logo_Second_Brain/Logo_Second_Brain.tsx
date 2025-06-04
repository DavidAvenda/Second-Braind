import { Link } from "react-router-dom";
import Logo_Brain from "./../../../assets/images/Logo.png";
import "./Logo_Second_Brain.scss";
import i18n from "../../../i18n/i18n";

export default function Logo_Second_Brain() {
  return (
    <div className="logo-page">
      <Link to={`/${i18n.language}`} className="logo" aria-label="Second Brain Logo">
        <img
          src={Logo_Brain}
          alt="Second Brain Logo"
          className="logo_icon"
          aria-hidden="true"
        />
        <span className="logo_text" aria-label="Application Name">
          second brain
        </span>
      </Link>
    </div>
  );
}
