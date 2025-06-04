import { useTranslation } from 'react-i18next'
import { useNavigate, useLocation } from 'react-router-dom'
import i18n from "./../../../i18n/i18n"
import './LanguageSelector.scss'

const LanguageSelector = () => {
  const { i18n: i18next } = useTranslation()
  const navigate = useNavigate()
  const location = useLocation()

  const handleChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const selectedLang = e.target.value
    i18next.changeLanguage(selectedLang)

    const [, , ...rest] = location.pathname.split('/')

    const newPath = `/${selectedLang}/${rest.join('/')}`
    navigate(newPath)
  }

  return (
    <div className="language-selector">
      <select
        id="language-select"
        className="language-select"
        onChange={handleChange}
        value={i18n.language}
        aria-label="Select language"
      >
    <option value="en-US">🇺🇸 ENG</option>
    <option value="es-ES">🇪🇸 ESP</option>
    <option value="es-MX">🇲🇽 ESP</option>
    <option value="es-CO">🇨🇴 ESP</option>
    <option value="de-DE">🇩🇪 DEU</option> 
    <option value="fr-FR">🇫🇷 FRA</option> 
    <option value="ru-RU">🇷🇺 РУС</option>
      </select>
    </div>
  )
}

export default LanguageSelector
