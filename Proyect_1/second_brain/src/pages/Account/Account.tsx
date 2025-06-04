import { useTranslation } from 'react-i18next';
import Sidebar from '../../components/structure/Sidebar/Sidebar';
import './Account.scss';

export default function Account() {
  const { t } = useTranslation();

  return (
    <div className="page-layout-with-sidebar">
      <Sidebar />
      <main className="page-layout__main-content">
        <div className="account-page">
          <div className="account-page__card"> 
            <header className="account-page__header">
              <h1 className="account-page__title">
                {t('accountpage.title')}
              </h1>
            </header>

            <section className="account-page__form-section">
              <div className="account-page__profile-picture-wrapper"> 
                <img
                  src="https://media.gq.com.mx/photos/61463245a0d1cd648a4521d5/master/w_1600%2Cc_limit/persona%2520feliz.jpg" // Reemplazar con imagen real
                  alt={t('accountPage.profileAlt')}
                  className="account-page__profile-img"
                />
              </div>

              <div className="account-page__form-row">
                <label htmlFor="username" className="account-page__label">
                  {t('accountpage.username')}
                </label>
                <input className="account-page__input" type="text" id="username" value="johndoe" readOnly />
              </div>

              <div className="account-page__form-row">
                <label htmlFor="fullname" className="account-page__label">
                  {t('accountpage.fullName')}
                </label>
                <input className="account-page__input" type="text" id="fullname" value="John Doe" readOnly />
              </div>

              <div className="account-page__form-row">
                <label htmlFor="email" className="account-page__label">
                  {t('accountpage.email')}
                </label>
                <input className="account-page__input" type="email" id="email" value="johndoe@example.com" readOnly />
              </div>

              <div className="account-page__form-row">
                <label htmlFor="createdAt" className="account-page__label">
                  {t('accountpage.accountCreated')}
                </label>
                <input className="account-page__input" type="text" id="createdAt" value="2024-01-15" readOnly />
              </div>

              <div className="account-page__form-row">
                <label htmlFor="status" className="account-page__label">
                  {t('accountpage.status', 'Status')}
                </label>
                <input className="account-page__input" type="text" id="status" value="Active" readOnly />
              </div>
            </section>
          </div>
        </div>
      </main>
    </div>
  );
}