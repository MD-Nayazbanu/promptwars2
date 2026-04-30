# ElectionPath AI

ElectionPath AI is a lightweight, interactive civic education dashboard designed to demystify the election process for First-Time Voters, Students, and General Citizens.

## 🏆 Chosen Challenge & Problem Statement
**Mission Statement:** *This assistant helps users understand election steps, timelines, and responsibilities through interactive learning.*

**Problem:** The election process can be intimidating and confusing, especially for first-time voters. Many citizens miss out on their democratic right simply due to a lack of clear, step-by-step guidance on registration, required documents, and polling booth procedures.

## 💡 Solution Overview
A fully responsive, interactive single-page application that guides users through their specific electoral role, tests their knowledge, provides a smart checklist, and simulates the polling journey. Built strictly with standard web technologies (HTML, CSS, JS), it prioritizes accessibility, security, and performance.

## ✨ Complete Feature List
- **Role-Based Learning:** Tailored guides for First-Time Voters, Students, Citizens, and Candidates.
- **Interactive Election Timeline:** Step-by-step accordion detailing the election phases.
- **Interactive Journey Simulator:** A guided decision-making simulator that teaches the process through safe trial and error.
- **Civic Quiz & Readiness Score:** Assesses user knowledge and automatically calculates a Readiness Score.
- **Smart Checklist:** A dynamic task list to ensure the voter is completely prepared for polling day.
- **Calendar Reminders (.ics):** Local export of polling day reminders directly to Google Calendar/Apple Calendar.
- **Civic Badge Generator:** Generates a custom "Responsible Voter" badge using client-side canvas APIs.
- **Interactive Chat Assistant:** A quick-response chatbot to answer common election queries.

## ☁️ Google Services Used & Firebase Setup Instructions
This application leverages Google Services to ensure progress is saved securely:
- **Firebase Firestore (v8 Compat):** Used to persist user learning progress (Quiz scores, Completed Modules, Readiness Score).
- **Google Calendar Integration:** Generates `.ics` calendar files formatted for Google Calendar.

### Step-by-Step Firebase Setup
To enable Cloud Sync, provide your own Firebase configuration:
1. Go to the [Firebase Console](https://console.firebase.google.com/) and create a new project.
2. Enable **Firestore Database** in test mode (or configure security rules appropriately).
3. Register a Web App in your project settings and copy the `firebaseConfig` object.
4. Open `script.js` and locate the **FIREBASE CONFIGURATION** block (Line ~25).
5. Uncomment and paste your API keys into the `firebaseConfig` object.

*(Note: If you do not configure Firebase, the app automatically falls back to `localStorage` offline simulation mode to ensure nothing breaks, and displays "Not configured" in the Firebase Status panel).*

## 🧪 Testing Instructions (App Checks)
A robust testing framework (`tests.js`) is included directly within the app to validate 9 specific core features without requiring heavy dependencies.
1. Scroll to the bottom of the dashboard (Footer).
2. Click **"Run App Checks"**.
3. The local diagnostic tool will verify Navigation, Quiz loading, Readiness Score calculation, Simulator flow, Checklist, Badge upload container, Reminder export, Firebase save/load functions, and Accessibility essentials.
4. It will output: **"9/9 app checks passed"** when successful.

## ♿ Accessibility Improvements
- **Strict Semantic HTML:** Uses `<header>`, `<main>`, `<section>`, `<article>`, `<nav>`, and `<footer>` extensively.
- **Form & Input Accessibility:** Explicit `<label>` elements and `aria-labels` added for all form inputs (Chat, File Upload) and buttons.
- **Dynamic Content Updates:** Applied `role="status"` and `aria-live="polite"` attributes to dynamic areas (Toast, Feedback boxes, Chat messages, Test results).
- **High Contrast:** Verified high color contrast for text and background elements.
- **Focus Rings:** Ensure `*:focus-visible` styles are prominent for all interactive elements to support keyboard navigation.

## 🔒 Security and Privacy Notes
- **XSS Prevention:** Used `.textContent` over `.innerHTML` for rendering user-generated content (e.g., chat messages).
- **File Validation:** Enforces strict image file type validation (`accept="image/png, image/jpeg"`) and file size limits (< 2MB) before processing the Civic Badge.
- **Privacy Assurance:** Firebase is used *strictly* to save learning progress. We **do not** collect political preferences, voting choices, or uploaded images. Your image is strictly processed locally in your browser and NEVER uploaded.

## 🚀 How to Run Locally
This project requires **NO** backend, build steps, or dependencies. 
1. Clone or download the repository.
2. Open `index.html` directly in any modern browser (Chrome, Edge, Firefox, Safari).
3. **Deployment Link:** [GitHub Pages Link Placeholder]

## 📌 Assumptions and Limitations
- **Educational Only:** The application does not pull live election data; it provides static educational information.
- **Local Badge Generation:** The Civic Badge generation is dependent on browser Canvas API support.
- **Offline Capability:** If Firebase is unavailable, the app relies on `localStorage` which is isolated per browser and cannot sync across devices.