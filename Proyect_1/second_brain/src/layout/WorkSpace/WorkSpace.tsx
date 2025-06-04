import { useDocumentStore } from '../../store/documentStore';
import Sidebar from './../../components/structure/Sidebar/Sidebar';
import ContentArea from "./../../components/sections/WorkSpace/ContentArea/ContentArea";
import './WorkSpace.scss';


export default function WorkSpace() {

  const selectedDocumentId = useDocumentStore((state) => state.selectedDocumentId);
  const documents = useDocumentStore((state) => state.documents);
  const selectedDocument = documents.find(doc => doc.id === selectedDocumentId);

  return (
    <div className="workspace-container"> 
      <Sidebar /> 
      <main className="workspace-content-area"> 
        <ContentArea selectedDocument={selectedDocument} />
      </main>
    </div>
  );
}