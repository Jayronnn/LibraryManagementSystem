export type BookStatus = "Available" | "On loan" | "Reference only";

export interface CatalogBook {
  id: string;
  title: string;
  author: string;
  isbn: string;
  callNumber: string;
  shelf: string;
  accessionCode: string;
  barcode: string;
  status: BookStatus;
}

export const CATALOG_METRICS = [
  { id: "titles", label: "Book titles", value: "1,284" },
  { id: "copies", label: "Physical copies", value: "3,842" },
  { id: "added", label: "Added this month", value: "42" },
];

export const INITIAL_CATALOG_BOOKS: CatalogBook[] = [
  {
    id: "bk-1",
    title: "Noli Me Tángere",
    author: "José Rizal",
    isbn: "9780143039693",
    callNumber: "899.2113 RIZ",
    shelf: "Filipiniana · F-02",
    accessionCode: "LOC-00482",
    barcode: "10000482",
    status: "Available",
  },
  {
    id: "bk-2",
    title: "Introduction to Algorithms",
    author: "Thomas H. Cormen et al.",
    isbn: "9780262046305",
    callNumber: "005.1 COR",
    shelf: "General · A-04",
    accessionCode: "LOC-01942",
    barcode: "10001942",
    status: "On loan",
  },
  {
    id: "bk-3",
    title: "The Philippine Islands",
    author: "Emma H. Blair et al.",
    isbn: "Not assigned",
    callNumber: "959.9 BLA",
    shelf: "Reference · R-01",
    accessionCode: "LOC-00814",
    barcode: "10000814",
    status: "Reference only",
  },
  {
    id: "bk-4",
    title: "Understanding the Self",
    author: "Maria Teresa D. Lazo",
    isbn: "9786210408010",
    callNumber: "155.2 LAZ",
    shelf: "General · B-01",
    accessionCode: "LOC-02471",
    barcode: "10002471",
    status: "Available",
  },
  {
    id: "bk-5",
    title: "Research Design",
    author: "John W. Creswell",
    isbn: "9781071817940",
    callNumber: "300.72 CRE",
    shelf: "General · C-02",
    accessionCode: "LOC-02611",
    barcode: "10002611",
    status: "Available",
  },
];
