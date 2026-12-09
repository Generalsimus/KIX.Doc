import { aboutPageData } from "./page-data/about";
import { contactPageData } from "./page-data/contact";
import { docPageData } from "./page-data/documentation";
import { sponsorPageData } from "./page-data/sponsor";
import { DocumentationPage } from "./pages/docs";

export const v3 = {
  v: 5,
  pages: {
    Docs: DocumentationPage,
    // Hidden for now (their pages are kept in ./pages): Sponsor, About, Contact.
  },
  pagesData: {
    sponsor: sponsorPageData,
    doc: docPageData,
    about: aboutPageData,
    contact: contactPageData,
  },
};
