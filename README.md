# Guiding Light Trust - NGO Website

Welcome to the official web application for the **Guiding Light Trust**. This project is a modern, responsive, and beautifully designed web application built to showcase the NGO's services, missions, and contact information.

## 🚀 Technologies Used

- **Framework:** [Next.js (App Router)](https://nextjs.org/)
- **UI & Styling:** [React Bootstrap](https://react-bootstrap.github.io/) & Vanilla SCSS
- **Animations:** [Framer Motion](https://www.framer.com/motion/)
- **Icons:** [React Icons](https://react-icons.github.io/react-icons/)
- **Data Management:** Static JSON configuration files (`src/data/`)

## 🛠️ Project Structure

The project is structured around modular, reusable React components and globally controlled SCSS typography/variables.

- `/src/app` - Next.js App Router pages (`layout.js`, `page.js`, dynamic routing).
- `/src/components` - Reusable UI elements (Header, Footer, Banners, FAQ, ImageContent, FloatingWhatsApp).
- `/src/styles` - Global SCSS variables, mixins (responsive breakpoints), and font definitions.
- `/src/data` - Centralized JSON files (e.g., `SiteConfig.json`) that act as a lightweight CMS for easy text/link updates without touching React code.

## 🎨 Design System

The application features a strictly controlled responsive typography scale and 4pt/8pt grid system to ensure pixel-perfect rendering across all devices. 

- Global variables and colors are managed in `_variables.scss`
- Responsive mixins are managed in `_mixins.scss`
- Global tag typography (h1-h6, p) is dynamically scaled in `globals.scss`

## 💻 Getting Started

First, install the dependencies:

```bash
npm install
```

Then, run the development server:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

## 📝 Content Management

To update core site information (like phone numbers, emails, social links, menu items, or the floating WhatsApp button), simply edit the `/src/data/SiteConfig.json` file. The application dynamically pulls information from these JSON configurations, making content updates safe and easy.
