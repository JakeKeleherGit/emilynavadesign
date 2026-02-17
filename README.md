# Emily Nava Design

Portfolio website for **Emily Nava Design** — illustration, branding, and graphic design. Based in San Diego, California, Emily specializes in logos, patterns, apparel design, and custom illustrations inspired by surf culture, beaches, and coastal life.

## About

Emily Navarro is a graphic design student who founded Emily Nava Design to share her artistic vision with clients around the world. With 30+ clients across the United Kingdom, Hawaii, Australia, and beyond, she creates custom branding, logos, patterns, and apparel that capture her clients' visions.

## Features

- **Home** — Introduction and featured work
- **Portfolio** — Gallery showcasing branding projects (Kala, Seaside Roasters) and illustrations
- **About** — Emily's story and background
- **Contact** — Project inquiry form and social links
- **Admin** — Protected area for content management
- Instagram feed integration via LightWidget

## Tech Stack

- **Frontend:** HTML, CSS, JavaScript
- **Backend:** Node.js, Express
- **Database:** SQLite / MySQL
- **Fonts:** Adobe Typekit, Google Fonts (Poppins, Montserrat)

## Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) (v14 or later)

### Installation

```bash
git clone https://github.com/JakeKeleherGit/emilynavadesign.git
cd emilynavadesign
npm install
```

### Running Locally

**Option 1: Static site only**  
Open `index.html` in a browser, or use a local server like Live Server.

**Option 2: With Express backend (includes admin/login)**

```bash
node server/server.js
```

Then visit [http://localhost:3000](http://localhost:3000).

## Project Structure

```
emilynavadesign/
├── index.html          # Home page
├── portfolio.html      # Portfolio gallery
├── about.html          # About page
├── contact.html        # Contact form & social links
├── login.html          # Login page
├── admin.html          # Admin dashboard
├── style.css           # Main styles
├── script.js           # Frontend JavaScript
├── assets/             # Images, logos, branding assets
├── server/
│   ├── server.js       # Express server
│   └── db.js           # Database setup
└── package.json
```

## License

ISC
