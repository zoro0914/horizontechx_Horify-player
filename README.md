<<<<<<< HEAD
# React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Oxc](https://oxc.rs)
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/)

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.
=======
# horizontechx_Horify-player
>>>>>>> 3f0397c9fb75a640bdc53940bb08ea93217eca4e

# Music PlayerX

Music PlayerX ek modern React music player app hai jo Vite ke saath banaya gaya hai. Isme playlist, play/pause controls, shuffle, repeat, volume control, favorites, search, drag-and-drop audio upload, aur local uploaded songs ko browser storage me save karne ka feature hai.

## Features

- Play, pause, next, previous music controls
- Progress bar ke through song seek karna
- Volume slider aur mute/unmute
- Shuffle mode
- Repeat modes: none, all, one
- Playlist search
- Favorites tab
- Local audio upload with drag-and-drop
- Uploaded audio files IndexedDB me save hote hain
- Settings aur favorites localStorage me persist hote hain
- Animated album art aur visualizer
- Keyboard shortcuts:
  - `Space` - play/pause
  - `ArrowRight` - next song
  - `ArrowLeft` - previous song
  - `ArrowUp` - volume up
  - `ArrowDown` - volume down

## Tech Stack

- React
- Vite
- Tailwind CSS
- Lucide React icons
- IndexedDB
- localStorage

## Imported Packages

Project me ye main packages use/import kiye gaye hain:

- `react` - UI components aur hooks ke liye
- `react-dom` - React app ko browser DOM me render karne ke liye
- `lucide-react` - player buttons aur UI icons ke liye
- `tailwindcss` - styling ke liye
- `@tailwindcss/vite` - Tailwind ko Vite ke saath use karne ke liye
- `vite` - development server aur build tool
- `@vitejs/plugin-react` - React support ke liye Vite plugin
- `eslint` - code linting ke liye

## Project Structure

```text
vite-project/
|-- public/
|   |-- favicon.svg
|   `-- icons.svg
|-- src/
|   |-- components/
|   |   |-- PlayerControls.jsx
|   |   |-- Playlist.jsx
|   |   |-- SongInfo.jsx
|   |   `-- Visualizer.jsx
|   |-- data/
|   |   `-- tracks.js
|   |-- utils/
|   |   `-- storage.js
|   |-- App.jsx
|   |-- App.css
|   |-- index.css
|   `-- main.jsx
|-- index.html
|-- package.json
|-- vite.config.js
`-- README.md
```

## How to Run

Pehle Node.js install hona chahiye. Recommended: Node.js latest LTS version.

1. Project clone/download karein:

```bash
git clone <your-repository-url>
cd vite-project
```

2. Dependencies install karein:

```bash
npm install
```

3. Development server start karein:

```bash
npm run dev
```

4. Browser me Vite ka local URL open karein, usually:

```text
http://localhost:5173
```

## Build for Production

Production build banane ke liye:

```bash
npm run build
```

Build files `dist/` folder me generate honge.

Production build ko locally preview karne ke liye:

```bash
npm run preview
```

## Lint

Code lint check karne ke liye:

```bash
npm run lint
```

## GitHub Upload Steps

GitHub par upload karne ke liye:

```bash
git init
git add .
git commit -m "Initial commit"
git branch -M main
git remote add origin <your-repository-url>
git push -u origin main
```

Agar repository already connected hai, to sirf ye commands chalani hoti hain:

```bash
git add .
git commit -m "Update project documentation"
git push
```

## Notes

- Local uploaded songs browser ke IndexedDB me save hote hain, isliye data same browser/device me available rahega.
- Default songs online audio URLs se load hote hain, isliye internet connection required ho sakta hai.
- Uploaded files GitHub repository me upload nahi hoti; woh sirf browser storage me save hoti hain.
