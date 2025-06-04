import React, { useState } from "react";
import LanguageSelector from "../../ui/LanguageSelector/LanguageSelector"; 
import Logo_Second_Brain from "../../ui/Logo_Second_Brain/Logo_Second_Brain"; 
import "./Sidebar.scss";
import { useTranslation } from "react-i18next";
import { User, Home, FileText, LogOut, Trash2, Menu as MenuIcon, X as XIcon } from "lucide-react";
import { useDocumentStore } from "../../../store/documentStore"; 
import { Link as RouterLink, useNavigate } from "react-router-dom";



export default function Sidebar() {
  const { t } = useTranslation();
  const navigate = useNavigate();

  const documents = useDocumentStore((state) => state.documents);
  const selectedDocumentId = useDocumentStore((state) => state.selectedDocumentId);
  const addDocument = useDocumentStore((state) => state.addDocument);
  const selectDocument = useDocumentStore((state) => state.selectDocument);
  const deleteDocument = useDocumentStore((state) => state.deleteDocument);

  const [isMobilePanelVisible, setIsMobilePanelVisible] = useState(false);

  const toggleMobilePanel = () => {
    setIsMobilePanelVisible(!isMobilePanelVisible);
  };

  const closeMobilePanelIfNeeded = () => {
    if (isMobilePanelVisible) {
      setIsMobilePanelVisible(false);
    }
  };

  const handleAddNewDocument = () => {
    const newDoc = addDocument(t("sidebar.newDocumentTitle"));
    selectDocument(newDoc.id);
    navigate('../workspace'); 
    closeMobilePanelIfNeeded();
  };


    const handleHomeLinkClick = () => {
    selectDocument(null); 
    closeMobilePanelIfNeeded();
  };

  const handleSelectDocument = (documentId: string) => {
    selectDocument(documentId);
    navigate('../workspace'); 
    closeMobilePanelIfNeeded();
  };

  const handleDeleteDocument = (
    e: React.MouseEvent<HTMLButtonElement>,
    documentId: string,
    documentTitle: string
  ) => {
    e.stopPropagation();
    if (
      window.confirm(
        `${t("sidebar.alertdelete")} "${
          documentTitle || t("sidebar.withouttitle")
        }"?`
      )
    ) {
      deleteDocument(documentId);
    }
  };

  const handleLogout = () => {
    closeMobilePanelIfNeeded();
    navigate('../login'); 
  };

  return (
    <>
      <button
        className="sidebar__mobile-toggle-button"
        onClick={toggleMobilePanel}
        aria-label={isMobilePanelVisible ? t("sidebar.ariaClose", "Cerrar barra lateral") : t("sidebar.ariaOpen", "Abrir barra lateral")}
        aria-expanded={isMobilePanelVisible}
        aria-controls="workspace-sidebar-panel"
      >
        {isMobilePanelVisible ? <XIcon size={28} /> : <MenuIcon size={28} />}
      </button>

      <aside
        id="workspace-sidebar-panel"
        className={`workspace-sidebar ${isMobilePanelVisible ? "workspace-sidebar--mobile-open" : ""}`}
      >
        <Logo_Second_Brain />
        <section className="workspace-sidebar__header">
          <RouterLink to="../workspace" className="workspace-sidebar__header__item" onClick={handleHomeLinkClick}>
            <Home size={24} aria-hidden="true" />
            <span>{t("sidebar.home")}</span>
          </RouterLink>
          <RouterLink to="../account" className="workspace-sidebar__header__item" onClick={closeMobilePanelIfNeeded}>
            <User size={24} aria-hidden="true" />
            <span>{t("sidebar.acoount")}</span>
          </RouterLink>
          <RouterLink to="#" className="workspace-sidebar__header__item" onClick={handleLogout}>
            <LogOut size={24} aria-hidden="true" />
            <span>{t("sidebar.logout")}</span>
          </RouterLink>
          <LanguageSelector />
        </section>
        <section className="workspace-sidebar__documents-header">
          <h2 className="workspace-sidebar__documents-title">
            {t("sidebar.documents")}
          </h2>
          <button
            className="workspace-sidebar__add-button"
            onClick={handleAddNewDocument}
            title={t("sidebar.creatnewdocument")}
          >
            +
          </button>
        </section>
        <ul className="workspace-sidebar__list">
          {documents.length === 0 && (
            <li className="workspace-sidebar__empty-message">
              {t("sidebar.nodocuments")}
            </li>
          )}
          {documents.map((doc) => (
            <li
              key={doc.id}
              className={`workspace-sidebar__list-item ${
                doc.id === selectedDocumentId
                  ? "workspace-sidebar__list-item--selected"
                  : ""
              }`}
              onClick={() => handleSelectDocument(doc.id)}
              title={doc.title || t("sidebar.withouttitle")}
            >
              <FileText
                size={18}
                className="workspace-sidebar__list-item-icon"
                aria-hidden="true"
              />
              <span className="workspace-sidebar__list-item-text">
                {doc.title || t("sidebar.withouttitle")}
              </span>
              <button
                className="workspace-sidebar__list-item-delete-button"
                onClick={(e) => handleDeleteDocument(e, doc.id, doc.title)}
                aria-label={`${t("sidebar.delete")} ${doc.title || t("sidebar.withouttitle")}`}
                title={`${t("sidebar.delete")} "${
                  doc.title || t("sidebar.withouttitle")
                }"`}
              >
                <Trash2 size={16} aria-hidden="true"/>
              </button>
            </li>
          ))}
        </ul>
      </aside>
    </>
  );
}