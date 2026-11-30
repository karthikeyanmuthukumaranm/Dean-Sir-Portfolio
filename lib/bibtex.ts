import type { Publication } from "@/data/publications";

function sanitizeBibKey(pub: Publication): string {
  const firstAuthor = pub.authors.split(/[,&]/)[0].trim().replace(/[^a-zA-Z]/g, "");
  const year = pub.year ?? "nd";
  const firstWord = pub.title
    .split(/\s+/)
    .find((w) => w.length > 3)
    ?.replace(/[^a-zA-Z]/g, "") ?? "work";
  return `${firstAuthor || "Seetharaman"}${year}${firstWord}`.slice(0, 36);
}

export function toBibTeX(pub: Publication): string {
  const key = sanitizeBibKey(pub);
  const yearLine = pub.year ? `  year      = {${pub.year}},\n` : "";
  const doiLine = pub.doi ? `  doi       = {${pub.doi}},\n` : "";
  const idLine = pub.identifier ? `  note      = {${pub.identifier}},\n` : "";

  if (pub.category === "International Journal" || pub.category === "National Journal") {
    return `@article{${key},
  author    = {${pub.authors}},
  title     = {${pub.title}},
  journal   = {${pub.venue}},
${yearLine}${doiLine}${idLine}}`;
  }

  if (pub.category === "International Conference" || pub.category === "National Conference") {
    return `@inproceedings{${key},
  author    = {${pub.authors}},
  title     = {${pub.title}},
  booktitle = {${pub.venue}},
${yearLine}${doiLine}${idLine}}`;
  }

  if (pub.category === "Book") {
    return `@book{${key},
  author    = {${pub.authors}},
  title     = {${pub.title}},
  publisher = {${pub.venue}},
${yearLine}${idLine}}`;
  }

  return `@incollection{${key},
  author    = {${pub.authors}},
  title     = {${pub.title}},
  booktitle = {${pub.venue}},
${yearLine}${doiLine}${idLine}}`;
}

export function exportAllBibTeX(pubs: Publication[]): string {
  return pubs.map(toBibTeX).join("\n\n");
}
