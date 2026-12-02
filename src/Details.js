import html from "./assets/techstack/html.png";
import css from "./assets/techstack/css.png";
import js from "./assets/techstack/js.png";
import clanguage from "./assets/techstack/clanguage.png";
import react from "./assets/techstack/react.png";
import java from "./assets/techstack/java.png";
import tailwind from "./assets/techstack/tailwind.png";
import vscode from "./assets/techstack/vscode.png";
import github from "./assets/techstack/github.png";
import git from "./assets/techstack/git.png";
import figma from "./assets/techstack/figma.png";
import kotlin from "./assets/techstack/kotlin.svg";
import vuejs from "./assets/techstack/vuejs.svg";
import docker from "./assets/techstack/docker.svg";
import postman from "./assets/techstack/postman.svg";

import projectImage1 from "./assets/projects/project1.png";
import projectImage2 from "./assets/projects/project2.png";
import projectImage3 from "./assets/projects/project3.png";
import projectImage4 from "./assets/projects/project4.png";
import projectImage5 from "./assets/projects/project5-admin.png";
import projectImage5b from "./assets/projects/project5-settings.jpeg";
import projectImage5c from "./assets/projects/project5-upload.jpeg";
import projectImage6 from "./assets/projects/project6.png";

import profile from "./assets/profile.jpg"; // You can add your photo here

export const personalDetails = {
  name: "Gregorius William Koswari",
  tagline: "Crafting clean and functional web experiences.",
  img: profile, 
  about: `Computer Science undergraduate at Bina Nusantara University, experienced in building and maintaining full-stack web and mobile applications with Vue.js, React, Node.js, and PostgreSQL. I have a strong foundation in software engineering, data structures, algorithms, and object-oriented programming, along with experience in project management, team coordination, and stakeholder communication.`,
};

export const socialMediaUrl = {
  linkedin: "https://www.linkedin.com/in/gregoriuswilliam",
  github: "https://github.com/gregoriuswilliam",
  instagram : "https://www.instagram.com/gwk3003/",
};

export const workDetails = [
  {
    Position: "Full Stack Web Developer Intern",
    Company: "Onero Solution",
    Location: "Indonesia",
    Type: "Internship",
    Duration: "Feb 2026 – Feb 2027",
    Description: "Building and maintaining full-stack web and mobile applications with Vue.js, Quasar, Express.js, and PostgreSQL. Work spans a self-serve advertising platform (with Redis/BullMQ background jobs and a wallet payment gateway), a TikTok-inspired short video platform (Kotlin + Jetpack Compose mobile app), and internal admin systems, all shipped with Docker.",
  },
];

export const eduDetails = [
  {
    Position: "Bachelor of Computer Science",
    University: "Bina Nusantara University",
    Location: "Indonesia",
    Duration: "2023 – 2027",
  },
];

export const techStackDetails = {
  html: html,
  css: css,
  js: js,
  react: react,
  tailwind: tailwind,
  vscode: vscode,
  clanguage: clanguage,
  git: git,
  java: java,
  github: github,
  figma: figma,
  nodejs: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/nodejs/nodejs-original.svg",
  express: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/express/express-original.svg",
  postgresql: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/postgresql/postgresql-original.svg",
  php: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/php/php-original.svg",
  quasar: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/quasar/quasar-original.svg",
  kotlin: kotlin,
  vuejs: vuejs,
  docker: docker,
  postman: postman,
};


export const projectDetails = [
  {
    title: "PapuAdventure Travel Website",
    image: projectImage1,
    description: `A travel website to promote tourism in Papua, built with HTML, CSS, and JavaScript.`,
    techstack: "HTML, CSS, JavaScript",
    demo: "https://papuadventure-sepia.vercel.app/",
  },
  {
    title: "Alflix Streaming Platform",
    image: projectImage2,
    description: `A movie streaming platform built with the MERN stack (MongoDB, Express, React, Node.js).`,
    techstack: "React.js, Tailwind CSS",
  },
  {
    title: "Ecommerce website",
    image: projectImage3,
    description: `An e-commerce platform built with Express.js and Quasar, focusing on product management and user flow.`,
    techstack: "Express.js, Quasar, Node.js",
    demo: "https://ecommerce-frontend-sooty-rho.vercel.app/",
  },
  {
    title: "Short Video Platform",
    image: projectImage5,
    images: [projectImage5, projectImage5b, projectImage5c],
    description: `Short video platform inspired by TikTok. Admin and Mobile apps are built with Kotlin and Jetpack Compose, while the backend is built with Express.js and PostgreSQL. The web admin panel is built with Quasar and Pinia.`,
    techstack: "Kotlin, Jetpack Compose, Express.js, PostgreSQL, Quasar, Pinia, Docker",
  },
  {
    title: "Internal System",
    image: projectImage4,
    description: `Internal admin platform built with Quasar for admin.`,
    techstack: "Vue.js, Quasar, Pinia, Vitest",
  },
  {
    title: "Self-Serve Advertising Platform",
    image: projectImage6,
    description: `A full-stack self-serve ad platform where advertisers buy credit packages, create and target campaigns across in-house publisher channels, pay via a wallet payment gateway, and track performance. Admins review ad creatives, manage placements and CPM rates, and oversee transactions. Backend uses Express and PostgreSQL with Redis/BullMQ background jobs; the SPA is built with Vue and Quasar; the whole stack ships with Docker.`,
    techstack: "Vue.js, Quasar, Express.js, PostgreSQL, Redis, Docker",
  },
];


