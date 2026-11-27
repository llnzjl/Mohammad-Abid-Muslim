import { getDocumentGroups } from "@/data/documents";
import { DocumentGallery } from "./document-gallery";

export function Documents() {
  const groups = getDocumentGroups();
  return groups.length ? <DocumentGallery groups={groups} /> : null;
}
