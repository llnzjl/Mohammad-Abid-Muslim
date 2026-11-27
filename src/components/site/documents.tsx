import { getDocumentGroups } from "@/data/documents";
import { DocumentGallery } from "./document-gallery";

export function Documents() {
  return <DocumentGallery groups={getDocumentGroups()} />;
}
