# Opulence Developer Ltd website

The company website at https://opulencedeveloper.com. One page, built with Next.js and Tailwind CSS.

## Run it

    npm install
    npm run build
    npm start        # http://localhost:3000

`npm run dev` starts the development version.

## Where things are

- `lib/site.js`: company facts, services, questions and answers, and the search data
- `pages/llms.txt.js`: a plain-text summary of the company for AI assistants
- `components/homepage/`: the sections of the page
- `public/site.js`: the only script visitors download (animations, themes, contact form)
- `styles/globals.css`: styles and animations
- `assets/`: images, fonts and the video used on the page
- `pages/api/project-enquiry.js`: sends the contact form by email

## Settings for the contact form

Set these where the site is hosted: `GMAIL_USER`, `GMAIL_APP_PASSWORD` and, if messages should go to another address, `CONTACT_RECEIVER_EMAIL`.
