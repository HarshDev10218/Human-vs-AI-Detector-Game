// Database tracking human-authored realities vs. machine footprints
const quizData = [
  // ==================== TEXT SECTION (1-10) ====================
  {
    id: 1,
    category: "text",
    content: "In the tapestry of modern life, it is crucial to delve into the multifaceted dimensions of wellness to foster holistic synergy.",
    isAI: true,
    explanation: "Classic generative AI giveaway: reliance on empty corporate buzzwords and distinct vocabulary crutches like 'tapestry,' 'delve,' and 'multifaceted.'"
  },
  {
    id: 2,
    category: "text",
    content: "Honestly, I tried fixing the kitchen sink leak with duct tape last night. It held for ten minutes before exploding water all over the cat. I give up.",
    isAI: false,
    explanation: "Authentic human style. It relies heavily on chaotic personal context, informal conversational sentence syntax, and specific comedic timing."
  },
  {
    id: 3,
    category: "text",
    content: "In summary, it is vital to acknowledge the pivotal role that digital optimization plays in fostering a collaborative, value-driven ecosystem.",
    isAI: true,
    explanation: "AI text structures heavily lean on predictable transitions ('In summary', 'Furthermore') followed by a string of abstract, non-specific nouns."
  },
  {
    id: 4,
    category: "text",
    content: "bruh i literally just walked into a massive spiderweb outside my front door and did a full martial arts routine trying to get it off me. send help.",
    isAI: false,
    explanation: "Unmistakably human. Uses lowercase 'i', casual internet slang ('bruh'), zero formal punctuation, and hyper-visceral, highly specific situational imagery."
  },
  {
    id: 5,
    category: "text",
    content: "It stands as a testament to human resilience that we navigate the landscape of adversity with unwavering determination and hope.",
    isAI: true,
    explanation: "AI engines favor highly dramatic, generalized, and overly poetic cliches like 'stands as a testament to' and 'landscape of adversity.'"
  },
  {
    id: 6,
    category: "text",
    content: "Quick heads up, running like 15 mins late! Traffic on the highway is completely stationary. Think there is an accident up ahead near exit 4.",
    isAI: false,
    explanation: "Human shorthand. Contains conversational fragments ('running like 15 mins late'), exclamation points used for social buffering, and mundane, hyper-localized real-world data."
  },
  {
    id: 7,
    category: "text",
    content: "Furthermore, this phenomenon serves to underscore the profound paradigm shift occurring within our modern methods of interpersonal communication.",
    isAI: true,
    explanation: "AI loves transition words like 'Furthermore' and academic crutches like 'serves to underscore' and 'paradigm shift' to make simple concepts sound highly formal."
  },
  {
    id: 8,
    category: "text",
    content: "Idk who needs to hear this but putting pineapple on pizza is completely fine and y'all are just being dramatic lol",
    isAI: false,
    explanation: "Human conversational flow. Uses common abbreviations ('Idk'), regional dialects ('y'all'), a total lack of a trailing period, and an informal conversational wrapper ('lol')."
  },
  {
    id: 9,
    category: "text",
    content: "By digging deep into the core tenets of mindfulness, one can unlock a multifaceted approach to achieving daily inner peace and harmony.",
    isAI: true,
    explanation: "AI prose frequently defaults to therapeutic, pseudo-profound summaries ('core tenets', 'multifaceted approach') that sound uniformly tranquil and sanitized."
  },
  {
    id: 10,
    category: "text",
    content: "so i bought this self-watering plant pot and somehow my fern still died inside of a week. i am officially a menace to nature.",
    isAI: false,
    explanation: "Classic human self-deprecating humor. The use of lowercase run-on sentences reflects standard, modern informal digital typing behavior."
  },

  // ==================== CODE SECTION (11-20) ====================
  {
    id: 11,
    category: "code",
    content: "def calculate_average(numbers):\n    # This highly optimized function evaluates the arithmetic mean of a list\n    # with comprehensive error handling for optimal performance.\n    if not numbers:\n        return 0\n    return sum(numbers) / len(numbers)",
    isAI: true,
    explanation: "AI boilerplate style. The layout is textbook-flawlower, but the multi-line documentation comments are completely overkill and overly polite for a basic operations helper."
  },
  {
    id: 12,
    category: "code",
    content: "function fixStuff(x) {\n  // TODO: remove this absolute garbage hack before friday demo\n  let data = x.split(',').filter(Boolean);\n  return data[0] || 'unknown';\n}",
    isAI: false,
    explanation: "Unmistakably human. Features unpolished variables ('fixStuff'), generic quick shortcuts, and an emotionally expressive, self-deprecating comment."
  },
  {
    id: 13,
    category: "code",
    content: "def binary_search(arr, target):\n    \"\"\"\n    Executes a highly performant logarithmic search sequence on a sorted array.\n    Complexity: O(log n) time | O(1) space\n    \"\"\"\n    low, high = 0, len(arr) - 1\n    while low <= high:\n        mid = (low + high) // 2\n        if arr[mid] == target:\n            return mid\n        elif arr[mid] < target:\n            low = mid + 1\n        else:\n            high = mid - 1\n    return -1",
    isAI: true,
    explanation: "AI code templates love generating flawless, pristine docstrings outlining time/space complexity, even if you just ask for a quick snippet."
  },
  {
    id: 14,
    category: "code",
    content: "let x = 100;\n// if i delete this line the whole server crashes for some reason\n// don't touch it until devin looks at it on monday\nconst baseUrl = process.env.URL || 'http://localhost:3000';",
    isAI: false,
    explanation: "Pure human panic. Real-world developers often leave desperate comments about strange architectural bugs, magic numbers, or temporary fixes."
  },
  {
    id: 15,
    category: "code",
    content: "try {\n  initializeSystemArchitecture();\n} catch (error) {\n  console.error(\"An unforeseen operational anomaly has materialized: \", error);\n}",
    isAI: true,
    explanation: "AI error messages sound like textbook descriptions or sci-fi computers ('An unforeseen operational anomaly has materialized') rather than brief, practical technical logs."
  },
  {
    id: 16,
    category: "code",
    content: "if (status === 'admin' || status === 'superadmin' || status === 'owner' || status === 'godmode') {\n  // screw it, give them access\n  allowAccess();\n}",
    isAI: false,
    explanation: "Human code pattern. Highly unoptimized, verbose logical chains with strings containing inside jokes ('godmode') and casual comments."
  },
  {
    id: 17,
    category: "code",
    content: "from functools import lru_cache\n\n@lru_cache(maxsize=None)\ndef fibonacci(n: int) -> int:\n    if n < 2:\n        return n\n    return fibonacci(n-1) + fibonacci(n-2)",
    isAI: true,
    explanation: "AI code is frequently hyper-optimized from the start, automatically including optimization wrappers (`@lru_cache`) and clean Python type-hinting (`n: int -> int`) for trivial tasks."
  },
  {
    id: 18,
    category: "code",
    content: "app.get('/api/user', (req, res) => {\n  // TODO (Mike): rewrite this whole route, it's a massive security hazard\n  res.json(db.users[0]); \n});",
    isAI: false,
    explanation: "Human shortcutting. Leaving dangerous, hardcoded security flaws accompanied by specific reminders to coworkers is a very human development dynamic."
  },
  {
    id: 19,
    category: "code",
    content: "const styles = {\n  container: {\n    display: 'flex',\n    flexDirection: 'column',\n    justifyContent: 'center',\n    alignItems: 'center',\n    padding: '24px',\n  }\n};",
    isAI: true,
    explanation: "AI writes deeply predictable layout files. The indentation will be perfectly consistent down to the pixel, with no trailing syntax errors or missing commas."
  },
  {
    id: 20,
    category: "code",
    content: "console.log(\"here1\");\nlet res = compute(a);\nconsole.log(\"here2\", res);\n// delete these console logs later",
    isAI: false,
    explanation: "Human tracking behavior. Using messy sequential `console.log` markers for manual trace-debugging is an absolute human hallmark."
  },

  // ==================== ART SECTION (21-30) ====================
  {
    id: 21,
    category: "art",
    content: "A hyper-detailed digital painting of an old librarian sitting at a mahogany desk. The ambient lighting looks breathtaking, but close inspection reveals the eye of a needle on the table lacks a hole, and three background books organically melt straight into the wall's wood paneling framework.",
    isAI: true,
    explanation: "Textbook AI logic failure. Diffusion models excel at micro-textures, global reflections, and composition, but struggle mightily with crisp structural boundaries and strict physics rules."
  },
  {
    id: 22,
    category: "art",
    content: "An oil painting of a city street at dusk. The painter used thick, dynamic impasto palette knife strokes to capture rain reflections, leaving portions of raw canvas texture exposed along the edges of the composition.",
    isAI: false,
    explanation: "Human artists lean heavily into structural constraints, showing tangible evidence of physical media choices, brush dynamics, and deliberate stylization over flat perfection."
  },
  {
    id: 23,
    category: "art",
    content: "A futuristic knight in chrome armor. The mirror reflections are photorealistic, but the tactical lettering stenciled onto the shoulder plate consists of asymmetric, unreadable glyphs that blur into random artifacts upon zooming.",
    isAI: true,
    explanation: "Text rendering error. AI models struggle to maintain cohesive typographic rules, creating pseudo-alphabets that look plausible from afar but dissolve into meaningless patterns up close."
  },
  {
    id: 24,
    category: "art",
    content: "A watercolor sketch of a Siamese cat sleeping on a rug. The proportions are slightly distorted to emphasize the cat's roundness, and a soft graphite pencil outline is visibly traced underneath the blue wash.",
    isAI: false,
    explanation: "Human process indicators. The presence of underlying pencil layout guidelines and intentional anatomical distortion highlight steps of manual illustration."
  },
  {
    id: 25,
    category: "art",
    content: "A macro photograph of a dense jungle ecosystem. The moss details are incredibly crisp, but a tree frog resting on a branch has three distinct hind legs, and a nearby vine seamlessly mutates straight into a lizard's tail.",
    isAI: true,
    explanation: "Anatomical hallucination. AI generation models often conflate intersecting concepts, causing organic limbs to duplicate or blend seamlessly into neighboring environmental textures."
  },
  {
    id: 26,
    category: "art",
    content: "A charcoal portrait of an old sailor. The cross-hatching across the cheeks changes angles dynamically, displaying variable hand pressure, and there's a visible fingerprint smudge where the artist blended the shadow manually.",
    isAI: false,
    explanation: "Physical manipulation artifact. Smudges, micro-errors, charcoal dust, and varying stroke depth indicate the physical contact of a human hand working with a medium."
  },
  {
    id: 27,
    category: "art",
    content: "A cozy wooden cabin during a winter storm. The smoke rising from the chimney is highly detailed, but the window panes on the front facade have completely asymmetric gridlines, and one corner of the roof blends smoothly into a pine branch.",
    isAI: true,
    explanation: "Architectural and physical logic failure. AI lacks conceptual awareness of real-world construction rules, leading to windows with mismatched dimensions and objects clipping into one another."
  },
  {
    id: 28,
    category: "art",
    content: "A linocut print of an owl in flight. The black ink distribution across the wings shows minor patchiness and white specks where the hand-pressed block failed to transfer perfectly onto the heavy cardstock.",
    isAI: false,
    explanation: "Analog imperfection. Relief printing techniques organically result in small inconsistencies based on ink viscosity, paper weight, and hand-applied pressure."
  },
  {
    id: 29,
    category: "art",
    content: "An isometric vector graphic of a modern office space. While the rendering is mathematically clean, a staircase in the corner connects two floors that are at conflicting heights, producing an accidental Escher-like optical illusion.",
    isAI: true,
    explanation: "Spatial perspective error. AI can follow localized perspective patterns perfectly while completely failing to map out the macro 3D structural logic of a scene."
  },
  {
    id: 30,
    category: "art",
    content: "A mixed-media collage depicting a city skyline. The newspaper clippings are cut with noticeably jagged scissor marks, and clear glossy mod-podge brush strokes run horizontally across the sky layer.",
    isAI: false,
    explanation: "Tactile production markers. Jagged edges, layered paper depths, and drying adhesive textures represent physical construction details that AI algorithms rarely replicate naturally."
  }
];

// Reactive Runtime Architecture Configurations
let playerName = "";
let currentFilter = 'all';
let filteredPool = [];
let currentPoolIndex = 0;
let score = 0;
let totalAnswered = 0;
let hasGuessedCurrent = false;

// DOM Cache Elements Mapping
const startView = document.getElementById('start-view');
const gameView = document.getElementById('game-view');
const summaryView = document.getElementById('summary-view');
const scoreDisplay = document.getElementById('score-display');
const accuracyDisplay = document.getElementById('accuracy-display');
const categoryBadge = document.getElementById('category-badge');
const contentDisplay = document.getElementById('content-display');
const actionButtons = document.getElementById('action-buttons');
const feedbackPanel = document.getElementById('feedback-panel');
const feedbackTitle = document.getElementById('feedback-title');
const feedbackExplanation = document.getElementById('feedback-explanation');
const finalStats = document.getElementById('final-stats');
const playerGreeting = document.getElementById('player-greeting');

/**
 * Validates initialization view state name input parameters
 */
function handleStartGame() {
  const nameInput = document.getElementById('start-player-name');
  playerName = nameInput.value.trim() || "Player One";
  
  // Custom greeting configuration updates
  playerGreeting.innerHTML = `Operator: <span style="color: #22d3ee; font-weight: 700;">${escapeText(playerName)}</span>`;
  
  // View matrix transition frames
  startView.classList.add('hidden');
  initGame();
}

/**
 * Re-shuffles workspace datasets and maps execution vectors
 */
function initGame() {
  filteredPool = currentFilter === 'all' 
    ? [...quizData] 
    : quizData.filter(item => item.category === currentFilter);
  
  filteredPool.sort(() => Math.random() - 0.5);
  
  currentPoolIndex = 0;
  hasGuessedCurrent = false;
  
  gameView.classList.remove('hidden');
  summaryView.classList.add('hidden');
  feedbackPanel.classList.add('hidden');
  enableActionButtons(true);
  
  renderCurrentQuestion();
}

/**
 * Renders targeted content indexes inside structural layouts
 */
function renderCurrentQuestion() {
  if (filteredPool.length === 0 || currentPoolIndex >= filteredPool.length) {
    endGame();
    return;
  }

  const activeItem = filteredPool[currentPoolIndex];
  
  if (activeItem.category === 'code') {
    contentDisplay.className = "content-text font-mono";
  } else {
    contentDisplay.className = "content-text font-sans";
  }

  contentDisplay.textContent = activeItem.content;
  categoryBadge.textContent = activeItem.category;
  
  feedbackPanel.className = "feedback-panel hidden";
  hasGuessedCurrent = false;
  enableActionButtons(true);
}

/**
 * Evaluates decision metrics and tracks live accuracy configurations
 */
function makeGuess(userGuessedAI) {
  if (hasGuessedCurrent) return;
  hasGuessedCurrent = true;
  enableActionButtons(false);

  const item = filteredPool[currentPoolIndex];
  const isCorrect = (userGuessedAI === item.isAI);

  totalAnswered++;
  if (isCorrect) score++;

  scoreDisplay.textContent = `${score}/${totalAnswered}`;
  accuracyDisplay.textContent = `${Math.round((score / totalAnswered) * 100)}%`;

  feedbackPanel.classList.remove('hidden');
  if (isCorrect) {
    feedbackPanel.className = "feedback-panel correct";
    feedbackTitle.innerHTML = "<span>✨ Correct Choice!</span>";
  } else {
    feedbackPanel.className = "feedback-panel incorrect";
    feedbackTitle.innerHTML = "<span>❌ Outsmarted!</span>";
  }

  feedbackExplanation.innerHTML = `<strong>Reality:</strong> This was created by a <strong>${item.isAI ? 'Generative AI' : 'Human Author'}</strong>.<br style="margin-bottom: 8px;"><span style="display: block; margin-top: 6px;">${item.explanation}</span>`;
}

/**
 * Advancements sequence triggers
 */
function nextQuestion() {
  currentPoolIndex++;
  renderCurrentQuestion();
}

/**
 * Mutation filter triggers updates across navigation structures
 */
function setFilter(filterType) {
  currentFilter = filterType;
  
  document.querySelectorAll('.tab-btn').forEach(btn => {
    if (btn.getAttribute('data-filter') === filterType) {
      btn.classList.add('active');
    } else {
      btn.classList.remove('active');
    }
  });

  initGame();
}

/**
 * Button utility lock triggers
 */
function enableActionButtons(enable) {
  const buttons = actionButtons.querySelectorAll('button');
  buttons.forEach(btn => {
    if (enable) {
      btn.removeAttribute('disabled');
    } else {
      btn.setAttribute('disabled', 'true');
    }
  });
}

/**
 * Finalized score evaluation matrices operations and local storage bindings
 */
function endGame() {
  gameView.classList.add('hidden');
  summaryView.classList.remove('hidden');
  
  const finalPercentage = totalAnswered > 0 ? Math.round((score / totalAnswered) * 100) : 0;
  let rankingPhrase = "Keep practicing! The digital world is tricky.";
  
  if (finalPercentage >= 80) rankingPhrase = "Incredible! You have a certified eye for spotting code patterns and linguistic footprints.";
  else if (finalPercentage >= 50) rankingPhrase = "Not bad! You caught onto quite a few subtle anomalies.";

  finalStats.innerHTML = `Fine work, <strong>${escapeText(playerName)}</strong>! You correctly identified <strong>${score}</strong> out of <strong>${totalAnswered}</strong> assets on this run, landing a final precision rating of <strong>${finalPercentage}%</strong>.<br><br><span style="font-size: 0.85rem; display: block; margin-top: 10px;">${rankingPhrase}</span>`;

  // Automatically append score history profiles to local databases
  saveHighScore();
}

/**
 * Commits structural records to local memory slots
 */
function saveHighScore() {
  const finalPercentage = totalAnswered > 0 ? Math.round((score / totalAnswered) * 100) : 0;
  let highScores = JSON.parse(localStorage.getItem('hva_leaderboard')) || [];

  highScores.push({
    name: playerName.toUpperCase(),
    score: score,
    total: totalAnswered,
    percentage: finalPercentage
  });

  highScores.sort((a, b) => b.percentage - a.percentage || b.total - a.total);
  highScores = highScores.slice(0, 5);

  localStorage.setItem('hva_leaderboard', JSON.stringify(highScores));
  renderLeaderboards();
}

/**
 * Generates leaderboard elements on both start and end views
 */
function renderLeaderboards() {
  const highScores = JSON.parse(localStorage.getItem('hva_leaderboard')) || [];
  const listMarkup = highScores.length === 0 
    ? '<li style="text-align: center; color: #64748b; font-size: 0.85rem; padding: 8px 0;">No saved high scores yet!</li>'
    : highScores.map((entry, index) => `
        <li class="leaderboard-item">
          <span>${index + 1}. <span class="leaderboard-name">${escapeText(entry.name)}</span></span>
          <span class="leaderboard-score">${entry.score}/${entry.total} (${entry.percentage}%)</span>
        </li>`).join('');

  document.getElementById('start-leaderboard-list').innerHTML = listMarkup;
  document.getElementById('end-leaderboard-list').innerHTML = listMarkup;
}

/**
 * Escape utility engine scripts strings protection filters
 */
function escapeText(str) {
  return str.replace(/[&<>'"]/g, tag => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', "'": '&#39;', '"': '&quot;'
  }[tag] || tag));
}

/**
 * Resets tracking states metrics back to base properties initialization levels
 */
function resetGame() {
  score = 0;
  totalAnswered = 0;
  scoreDisplay.textContent = "0/0";
  accuracyDisplay.textContent = "0%";
  
  // Transition seamlessly back to initial registration state configurations
  summaryView.classList.add('hidden');
  startView.classList.remove('hidden');
  document.getElementById('start-player-name').value = '';
  renderLeaderboards();
}

// Initial engine bootstrap execution loops sequence parameters
renderLeaderboards();