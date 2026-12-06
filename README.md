# Moh. Khanapi — Front-end Developer Portfolio

A production-quality personal portfolio website for **Moh. Khanapi**, a front-end developer. Built with React, TypeScript, Tailwind CSS, Motion, and an integrated Web Audio synthesizer & Spotify integration with full Indonesian (ID) and English (EN) language options.

All dummy personal content (bio, stories, projects, jobs, school, music taste, social links) is centralized in `/src/data/profile.ts` and `/src/data/projects.ts` with the marker comment:
`/* DUMMY DATA – REPLACE WITH REAL CONTENT */`

---

## 🚀 How to Run the Project

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Run development server:**
   ```bash
   npm run dev
   ```
   Open [http://localhost:3000](http://localhost:3000) (or the Cloud Run dev URL in AI Studio) to view the application.

3. **Build for production:**
   ```bash
   npm run build
   ```

---

## 🎨 Design Tokens & Aesthetic System

- **Hero / Header Background:** Periwinkle Blue (`#ADC8EE`)
- **Alternating Sections:** Cream (`#F7F2EA`) and Soft Gray-Blue (`#E3E9F2`)
- **Primary Text & Dark Surfaces:** Deep Navy (`#0F1D3A`)
- **Accent Elements:** Warm Yellow (`#F2C94C`)
- **Typography:**
  - `Inter Tight` (Display & Body)
  - `Instrument Serif` (Italic accent words like *"clickable."*)
  - `Caveat` (Handwritten notes & curved arrows)
  - `JetBrains Mono` (Small numbered labels, code tags)

---

## 📋 Checklist of Dummy Content & Assets to Replace

Every piece of placeholder content is consolidated so you can personalize it in one place:

### 1. Personal Details & Bio (`/src/data/profile.ts`)
- [ ] **Display Name & Wordmark**: `name` ("Moh. Khanapi"), `wordmark` ("khanapi.").
- [ ] **Bio & Role**: `role` ("Front-end Developer"), `bio.en` and `bio.id`.
- [ ] **Meta Row**: `meta.age` ("[Your age] years old"), `meta.location` ("Based in Indonesia").
- [ ] **Sticker Cards**: `stickers.listening`, `stickers.curiosity`.
- [ ] **Handwritten Notes**: `handwrittenNotes.waitingLove`, `handwrittenNotes.humanBeing`.
- [ ] **Email & Socials**: `email` ("hello@example.com"), `socials` (`href="#"` for GitHub, LinkedIn, Instagram, TikTok).

### 2. Profile Portrait Photo
- [ ] Currently mounted: Your uploaded portrait at `/assets/aistudio/12511082_fc6f6466.JPG`.
- [ ] To replace with your own transparent cutout, drop a PNG into `/public/images/profile.png` or update `profileImage` in `/src/data/profile.ts`.

### 3. Timeline Chapters ("Beyond the code" in `/src/data/profile.ts`)
- [ ] **Chapter 01**: Title & story description.
- [ ] **Chapter 02**: Title & story description.
- [ ] **Today**: Title & story description.
- [ ] **Hobbies / Life beyond laptop**: Customize the 4 hobby cards.

### 4. Journey & Education (`/src/data/profile.ts`)
- [ ] **Jobs / Roles**: Update `DUMMY_JOURNEY` entries (Studio Placeholder, Community Placeholder).
- [ ] **School / University Card**: Update `DUMMY_EDUCATION` ("Your School / University Name", years "2026–2029", major).

### 5. Projects & Screenshots (`/src/data/projects.ts`)
- [ ] **Featured Projects**: Update titles, taglines, URLs, and screenshots for:
  - 01 `Lumen Music` (Music)
  - 02 `Notely` (Web)
  - 03 `TaskFlow Desk` (Desktop)
  - 04 `Kopi Kita` (Web)
- [ ] **Project Index (05–12)**: Update the other 8 items in `DUMMY_PROJECTS`.

### 6. Music & Spotify Keys (`.env` and `/src/data/profile.ts`)
- [ ] **Audio Synthesizer / Playlist**: The mini player includes a built-in offline Web Audio acoustic lo-fi synthesizer so pressing Play produces relaxing sound immediately in any browser without external files. You can drop custom audio tracks in `/public/audio/`.
- [ ] **Spotify API (Optional for live account sync)**:
  1. Open [Spotify Developer Dashboard](https://developer.spotify.com/dashboard).
  2. Create an App and add `http://127.0.0.1:3000/callback` to the **Redirect URIs**.
  3. Copy your credentials into `.env`:
     ```env
     SPOTIFY_CLIENT_ID="your_client_id"
     SPOTIFY_CLIENT_SECRET="your_client_secret"
     SPOTIFY_REFRESH_TOKEN="your_refresh_token"
     ```
  4. When keys are omitted, the portfolio gracefully displays the realistic curated tracks in `DUMMY_SPOTIFY_TRACKS`.
