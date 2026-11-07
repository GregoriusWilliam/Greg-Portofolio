import html from "./assets/techstack/html.png";
import css from "./assets/techstack/css.png";
import js from "./assets/techstack/js.png";
import clanguage from "./assets/techstack/clanguage.png";
import react from "./assets/techstack/react.png";
import java from "./assets/techstack/java.png";
import csharp from "./assets/techstack/csharp.png";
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
import projectImage5 from "./assets/projects/project5.jpeg";

import profile from "./assets/profile.jpg"; // You can add your photo here

export const personalDetails = {
  name: "Gregorius William Koswari",
  tagline: "Crafting clean and functional web experiences.",
  img: profile, 
  about: `Computer Science student at Binus University with a focus on full-stack web development. I am passionate about building clean, functional, and scalable applications that provide a great user experience.`,
};

export const socialMediaUrl = {
  linkedin: "https://www.linkedin.com/in/gregoriuswilliam",
  github: "https://github.com/gregoriuswilliam",
  instagram : "https://www.instagram.com/gwk3003/",
};

export const workDetails = [
  {
    Position: "Web Developer Intern",
    Company: "Onero Solution",
    Location: "Indonesia",
    Type: "Internship",
    Duration: "Februari 2026 – 2027",
    Description: "Developing web applications using PHP, Quasar, and Node.js. I work on both the front-end and back-end, building APIs and UI components.",
  },
];

export const eduDetails = [
  {
    Position: "Undergraduate in Computer Science",
    University: "Bina Nusantara University",
    Location: "Indonesia",
    Duration: "2023 - Present",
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
  csharp: csharp,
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
  },
  {
    title: "AXL Short Video",
    image: projectImage5,
    description: `Short video platform for a client, inspired by TikTok. Admin and Mobile apps are built with Kotlin and Jetpack Compose, while the backend is built with Express.js and PostgreSQL. The web admin panel is built with Quasar and Pinia.`,
    techstack: "Kotlin, Jetpack Compose, Express.js, PostgreSQL, Quasar, Pinia, Docker",
  },
  {
    title: "Onero Internal System (Oisy)",
    image: projectImage4,
    description: `Internal admin platform for Onero Solution, built with Quasar for admin.`,
    techstack: "Vue.js, Quasar, Pinia, Vitest",
  },
];


