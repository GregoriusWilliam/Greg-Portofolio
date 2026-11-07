import About from "./Pages/About";
import Experience from "./Pages/Experience";
import Projects from "./Pages/Projects";
import Technologies from "./Pages/Technologies";
import Contact from "./Pages/Contact";
import { InfoIcon, FilmIcon, FolderIcon, ToolboxIcon, PhoneIcon, DocumentIcon } from "./Components/Icons";

// Put the PDF in /public as cv.pdf
export const CV_URL = `${process.env.PUBLIC_URL}/cv.pdf`;

// One entry per desktop icon / dock item.
// Apps with `href` open that link in a new tab; the rest open a window.
// `color` is only used for the window title bar.
export const APPS = [
  { id: "about", label: "About Me", title: "About Me", Icon: InfoIcon, color: "#ffd23f", size: { w: 680, h: 500 }, Component: About },
  { id: "experience", label: "My Journey", title: "My Journey", Icon: FilmIcon, color: "#a5f3c4", size: { w: 620, h: 360 }, Component: Experience },
  { id: "projects", label: "Projects", title: "Projects", Icon: FolderIcon, color: "#ffb3a7", size: { w: 820, h: 540 }, Component: Projects },
  { id: "skills", label: "Skills", title: "Skills & Tools", Icon: ToolboxIcon, color: "#c4b5fd", size: { w: 660, h: 500 }, Component: Technologies },
  { id: "cv", label: "CV", title: "Curriculum Vitae", Icon: DocumentIcon, href: CV_URL },
  { id: "contact", label: "Contact Me", title: "Contact", Icon: PhoneIcon, color: "#7cc4ff", size: { w: 520, h: 440 }, Component: Contact },
];
