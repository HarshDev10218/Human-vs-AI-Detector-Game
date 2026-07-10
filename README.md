# Human vs. AI: The Ultimate Guessing Game

Can you spot the digital fingerprint? This interactive web application challenges players to put their instincts to the test and distinguish between authentic human creativity and generative AI outputs across three distinct categories: Text, Code, and Art.

---

## 🎮 Game Features

*   **Arcade-Style Entry:** Players are greeted by a welcome screen requiring a custom name or initials before the game initializes.
*   **Dynamic Category Filtering:** Players can filter challenges using custom navigation tabs to play through "All" categories or focus specifically on "Text", "Code", or "Art"[cite: 3].
*   **Aesthetic Display Cards:** The application dynamically formats code blocks using a terminal-style monospace layout and handles prose using standard sans-serif layouts[cite: 3].
*   **Instant Post-Round Explanations:** The game reveals the true creator alongside a targeted explanation detailing the logical errors, stylistic cues, or human behaviors behind the asset immediately after a guess is submitted[cite: 3].
*   **Live Scoreboard Mechanics:** Tracks current performance metrics including the raw score, total answered questions, and real-time accuracy percentages[cite: 3].
*   **Persistent Top 5 Leaderboard:** Saves the highest scores to a persistent leaderboard using browser `localStorage`, allowing players to compete against past runs.

---

## 📂 Project Architecture

The application is modularized into three core decoupled files:

1.  **`index.html`**
    *   Establishes the application's visual framework[cite: 3].
    *   Declares structural nodes for the score indicator panels, filter tabs, display card containers, feedback modals, and high score list elements[cite: 3].
2.  **`style.css`**
    *   Defines a cohesive dark-mode aesthetic using Tailwind-inspired layout principles[cite: 2].
    *   Manages custom design system tokens through CSS custom properties (variables) for theme accents like cyan, fuchsia, emerald, and rose[cite: 2].
    *   Handles smooth fade-in transitional animations for responsive user feedback UI states[cite: 2].
3.  **`script.js`**
    *   Maintains the game state engine, keeping track of active question arrays, current scores, validation frames, and user registration flags.
    *   Houses a pre-loaded, balanced dataset containing detailed human and machine examples.
    *   Features randomizing routines to mix the question pool on each run, sanitizes input metrics to mitigate XSS risks, and hooks directly into the browser storage matrix.

---

## 🚀 Quick Start / Installation

Because this application relies entirely on clean, vanilla client-side technologies, it requires **no build steps, servers, or external dependencies** to run.

1.  Download or copy `index.html`, `style.css`, and `script.js` into the **same directory** on your machine.
2.  Ensure the file names exactly match the declarations inside the HTML markup:
    *   `<link rel="stylesheet" href="style.css">`[cite: 3]
    *   `<script src="script.js"></script>`[cite: 3]
3.  Double-click `index.html` or open it using any modern web browser (Chrome, Firefox, Safari, Edge).
4.  Enter your name on the welcome screen and click **Enter Game** to start hunting for anomalies!

---

## 🛠️ Expanding the Dataset

To add more custom text examples, code snippets, or artwork descriptions to your local game, open `script.js` and push new object frames into the `quizData` array using the following schema:

```javascript
{
  id: 31,                       // Incremental integer ID
  category: "text",             // "text", "code", or "art"
  content: "Your text here...", // The asset text shown to the player
  isAI: true,                   // true if machine-generated, false if human-crafted
  explanation: "Telltale sign"  // The specific clue revealed after guessing
}
