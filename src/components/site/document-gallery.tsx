"use client";

import Image from "next/image";
import { useState } from "react";
import {
  HiArrowsPointingOut,
  HiOutlineArrowDownTray,
  HiOutlineDocumentText,
} from "react-icons/hi2";
import type { getDocumentGroups } from "@/data/documents";
import { Dialog } from "./dialog";

type DocumentGroups = ReturnType<typeof getDocumentGroups>;
type DocumentItem = DocumentGroups[number]["documents"][number];

const thumbnails = `${process.env.NEXT_PUBLIC_BASE_PATH ?? ""}/document-thumbnails`;
const root = `${process.env.NEXT_PUBLIC_BASE_PATH ?? ""}/documents`;

function OriginalLink({ item }: { item: DocumentItem }) {
  const isPdf = item.file.endsWith(".pdf");
  return (
    <a
      href={`${root}/${item.file}`}
      download={isPdf ? undefined : item.file}
      target={isPdf ? "_blank" : undefined}
      rel={isPdf ? "noreferrer" : undefined}
    >
      {isPdf ? "Open original PDF" : "Download Word file"}
      {!isPdf && <HiOutlineArrowDownTray aria-hidden="true" />}
    </a>
  );
}

export function DocumentGallery({ groups }: { groups: DocumentGroups }) {
  const [category, setCategory] = useState("All");
  const [selected, setSelected] = useState<DocumentItem | null>(null);
  const items = groups
    .filter(({ title }) => category === "All" || title === category)
    .flatMap(({ title, documents }) =>
      documents.map((document) => ({ ...document, category: title })),
    );

  return (
    <section id="documents" aria-labelledby="documents-heading">
      <h2 id="documents-heading">Documents</h2>
      <div className="filter-bar document-filters" role="group" aria-label="Filter documents">
        {["All", ...groups.map(({ title }) => title)].map((title) => (
          <button
            type="button"
            key={title}
            className={category === title ? "filter active" : "filter"}
            aria-pressed={category === title}
            onClick={() => setCategory(title)}
          >
            {title}
          </button>
        ))}
      </div>
      <ul className="certificate-grid document-grid">
        {items.map((item) => (
          <li key={item.file} className="certificate-wrap">
            <article className="certificate-card">
              {item.preview ? (
                <button
                  type="button"
                  className="certificate-image document-thumbnail"
                  aria-label={`Preview ${item.title}`}
                  onClick={() => setSelected(item)}
                >
                  {item.file.endsWith(".pdf") ? (
                    <Image
                      src={`${root}/${item.preview}`}
                      alt={`First page of ${item.title}`}
                      width={900}
                      height={1150}
                      sizes="(max-width: 700px) 90vw, (max-width: 1000px) 45vw, 33vw"
                    />
                  ) : (
                    <span className="document-file-tile" aria-hidden="true">
                      <HiOutlineDocumentText />
                      DOCX
                    </span>
                  )}
                  <span className="certificate-zoom">
                    <HiArrowsPointingOut aria-hidden="true" />
                  </span>
                </button>
              ) : (
                <div className="certificate-image document-thumbnail public-document-thumbnail">
                  {item.thumbnail ? (
                    <Image
                      src={`${thumbnails}/${item.thumbnail}`}
                      alt={`Header excerpt from ${item.title}`}
                      width={900}
                      height={250}
                      sizes="(max-width: 720px) 90vw, 33vw"
                    />
                  ) : (
                    <HiOutlineDocumentText aria-hidden="true" />
                  )}
                  <span>{item.title}</span>
                </div>
              )}
              <div className="certificate-body">
                <div className="certificate-meta">
                  <HiOutlineDocumentText aria-hidden="true" />
                  <span>{item.category}</span>
                  <span>{item.file.endsWith(".pdf") ? "PDF" : "DOCX"}</span>
                </div>
                <h3>{item.title}</h3>
                <p>{item.description}</p>
                <div className="certificate-links">
                  {item.preview && (
                    <button type="button" onClick={() => setSelected(item)}>
                      Preview
                    </button>
                  )}
                  {item.available ? (
                    <OriginalLink item={item} />
                  ) : (
                    <a href="#contact">Contact about this document</a>
                  )}
                </div>
              </div>
            </article>
          </li>
        ))}
      </ul>
      {selected?.preview && (
        <Dialog title={selected.title} onClose={() => setSelected(null)} wide className="document-dialog">
          <div className="certificate-full">
            {selected.file.endsWith(".pdf") ? (
              <Image
                src={`${root}/${selected.preview}`}
                alt={`First page of ${selected.title}`}
                width={900}
                height={1150}
                sizes="(max-width: 900px) 90vw, 850px"
              />
            ) : (
              <iframe
                className="document-text-preview"
                src={`${root}/${selected.preview}`}
                title={`${selected.title} text preview`}
                sandbox=""
              />
            )}
          </div>
          <div className="certificate-viewer-caption document-caption">
            <p>{selected.description}</p>
            <OriginalLink item={selected} />
          </div>
        </Dialog>
      )}
    </section>
  );
}
