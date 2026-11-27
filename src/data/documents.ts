import "server-only";
import { existsSync } from "node:fs";
import path from "node:path";

const groups = [
  { title: "Certificates and education", documents: [
    { title: "IOM Certificate", file: "iom-certificate.pdf", description: "An IOM certificate included among Mohammad's professional records." },
    { title: "PSEA Certificate (100707)", file: "psea-certificate-100707.pdf", description: "Training certificate on the prevention of sexual exploitation and abuse (PSEA)." },
    { title: "PSEA Certificate (095210)", file: "psea-certificate-095210.pdf", description: "A second PSEA training certificate included in Mohammad's records." },
    { title: "English Language Certificate", file: "english-language-certificate.pdf", description: "Certificate documenting Mohammad's English language studies." },
    { title: "High School Certificate", file: "high-school-certificate.pdf", description: "High school certificate documenting Mohammad's secondary education." },
    { title: "University Transcript", file: "university-transcript.pdf", description: "Academic transcript for Mohammad's university studies in economics." },
  ] },
  { title: "Employment and references", documents: [
    { title: "Job Letter (100650)", file: "job-letter-100650.pdf", description: "A letter documenting one of Mohammad's employment records." },
    { title: "Job Letter (105936)", file: "job-letter-105936.pdf", description: "A separate employment letter included in Mohammad's work records." },
    { title: "Supervisor References", file: "supervisor-references.docx", description: "Reference details for Mohammad's current and former direct supervisors." },
  ] },
  { title: "Identity and administrative records", documents: [
    { title: "Licence", file: "licence.pdf", description: "A copy of Mohammad's licence, included with his administrative records." },
    { title: "TIN Document", file: "tin-document.pdf", description: "Taxpayer identification number documentation." },
    { title: "National ID", file: "national-id.pdf", description: "A copy of Mohammad's national identity document." },
    { title: "Passport", file: "passport.pdf", description: "A copy of Mohammad's passport." },
  ] },
];

export function getDocumentGroups() {
  const directory = path.join(process.cwd(), "public", "documents");
  return groups.map(({ title, documents }) => ({
    title,
    documents: documents.map((document) => {
      const available = existsSync(path.join(directory, document.file));
      const preview = document.file.replace(/\.(pdf|docx)$/, (_, extension) =>
        extension === "pdf" ? ".jpg" : ".html",
      );
      const thumbnail = document.file.replace(/\.pdf$/, ".jpg");
      const publicThumbnail = thumbnail !== document.file &&
        existsSync(path.join(process.cwd(), "public", "document-thumbnails", thumbnail));
      return {
        ...document,
        thumbnail: publicThumbnail ? thumbnail : undefined,
        available,
        preview: available && existsSync(path.join(directory, preview)) ? preview : undefined,
      };
    }),
  }));
}
