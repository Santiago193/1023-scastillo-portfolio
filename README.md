# Santiago Castillo Ochoa — Portfolio

Personal portfolio built with Angular 22. Single-page application with three sections — Hero, Skills and Projects — and a floating navigation bar with scroll spy.

## Tech Stack

- **Framework:** Angular 22 (standalone components)
- **Language:** TypeScript
- **Styles:** SCSS
- **Angular CLI:** 22.3.0
- **Node.js:** 24.x

## Features

- Floating navbar that appears on scroll and highlights the active section
- Hero section with LinkedIn, GitHub and email links
- Skills section grouped by category (Backend, Frontend & Databases, DevOps & Tools)
- Project cards with 3D flip animation — hover on desktop, tap on mobile
- Fully responsive layout
- Black and purple color scheme

## Project Structure

```
src/app/
├── components/
│   ├── navbar/        # Floating navigation bar with scroll spy
│   ├── hero/          # Name, title, bio and social links
│   ├── skills/        # Skills grouped by category
│   └── projects/      # Flip cards with project details
├── app.ts
├── app.html
└── app.scss
```

## Getting Started

**Prerequisites:** Node.js 18+ and Angular CLI installed globally.

```bash
# Install Angular CLI if you don't have it
npm install -g @angular/cli

# Install dependencies
npm install

# Start development server
ng serve
```

Open `http://localhost:4200` in your browser.

## Build

```bash
ng build
```

Output is generated in the `dist/portafolio/` directory.

## Live Demo

Coming soon.

## Author

**Santiago Castillo Ochoa**
- GitHub: [Santiago193](https://github.com/Santiago193)
- LinkedIn: [sdcastillo](https://www.linkedin.com/in/sdcastillo)
- Email: sdcastillo.dev@gmail.com
