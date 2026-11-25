# Portfolio (React + TS + Redux + Tailwind / Express)

## Run in development (two terminals)
    cd server && npm install && npm run dev     # http://localhost:5000
    cd client && npm install && npm run dev     # http://localhost:5173

## Production
    cd client && npm run build
    cd ../server && npm start                   # serves API + built client

## Customize
- Projects (images, deploy links, EN/DE text): server/data/projects.js
- Texts and translations: client/src/i18n/translations.ts
- Name/brand, About text, skills: translations.ts and client/src/pages/About.tsx
