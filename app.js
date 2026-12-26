/* =========================================================================
   EGG INC LEADERBOARD - app.js
   =========================================================================
   This is the ONLY JavaScript file for the site. It is organized into the
   following sections (search for the "====" banners to jump around):

     1. DOM ELEMENT REFERENCES   - grabs elements from index.html
     2. PLAYER ALIASES           - handles players who changed their name
     3. STATE (SHARED VARIABLES) - values that change while the app runs
     4. DATE / LEADERBOARD LOADING - fetching data/*.json files
     5. PLAYER SEARCH             - the "Search player history" box
     6. CHART RENDERING           - the score/rank line chart (Chart.js)
     7. DATA FILTERING (weekly/monthly averages + peaks)
     8. HEATMAP MODAL             - the "Data Coverage" popup
     9. GAPS MODAL                - the "Data Gaps" popup
    10. EVENT LISTENERS           - wires up buttons/inputs to functions above
    11. FORMATTING / UTILITY HELPERS - small reusable functions

   HOW TO MAKE COMMON CHANGES:
     - To change what data is shown per leaderboard row, edit
       loadLeaderboard() in section 4.
     - To change how search matches players, edit searchPlayers() and
       chooseFocusedPlayer() in section 5.
     - To change chart colors/behavior, edit renderScoreChart() in section 6.
     - To change date/number formatting (e.g. DD/MM/YYYY), edit the helpers
       in section 11 (formatDate, formatRank, formatScore).
   ========================================================================= */

/* -------------------------------------------------------------------------
   1. DOM ELEMENT REFERENCES
   Every constant below just grabs an existing HTML element by its id so the
   rest of the code can read/update it. If you rename an id in index.html,
   you must update the matching line here too.
   ------------------------------------------------------------------------- */
const dateSelect = document.getElementById("date-select");
const dateFormatSelect = document.getElementById("date-format-select");
const previousButton = document.getElementById("previous-date");
const nextButton = document.getElementById("next-date");
const selectedDateHeading = document.getElementById("selected-date");
const statusText = document.getElementById("status");
const leaderboardBody = document.getElementById("leaderboard-body");

const playerSearch = document.getElementById("player-search");
const clearSearchButton = document.getElementById("clear-search");
const searchStatus = document.getElementById("search-status");
const otherMatchesList = document.getElementById("other-matches-list");
const searchResultsTable = document.getElementById("search-results-table");
const searchResultsBody = document.getElementById("search-results-body");
const playerSummary = document.getElementById("player-summary");
const historyToggleButton = document.getElementById("history-toggle-button");
const historyTableWrapper = document.getElementById("history-table-wrapper");
const historyHeader = document.getElementById("history-header");

const scoreChartContainer =
  document.getElementById("score-chart-container");

const scoreChartCanvas =
  document.getElementById("score-chart");

const chartStatus =
  document.getElementById("chart-status");

const chartTitle =
  document.getElementById("chart-title");

const scoreChartButton =
  document.getElementById("score-chart-button");

const rankChartButton =
  document.getElementById("rank-chart-button");

const rankScaleZoomSelect =
  document.getElementById("rank-scale-zoom");

const timeRangeZoomSelect =
  document.getElementById("time-range-zoom");

const dataFilterSelect =
  document.getElementById("data-filter-select");

const allTimeViewButton = document.getElementById("all-time-view-button");
const seasonalViewButton = document.getElementById("seasonal-view-button");
const allTimeView = document.getElementById("all-time-view");
const seasonalView = document.getElementById("seasonal-view");
const dateFormatFloater = document.getElementById("date-format-floater");
const dateFormatRow = document.getElementById("date-format-row");
const seasonalSeasonButtons = document.getElementById("seasonal-season-buttons");
const seasonalSelectedSeason = document.getElementById("seasonal-selected-season");
const seasonalStatus = document.getElementById("seasonal-status");
const seasonalLeaderboardBody = document.getElementById("seasonal-leaderboard-body");
const seasonalPlayerSearch = document.getElementById("seasonal-player-search");
const seasonalClearSearchButton = document.getElementById("seasonal-clear-search");
const seasonalPlayerStatus = document.getElementById("seasonal-player-status");
const seasonalOtherMatchesList = document.getElementById("seasonal-other-matches-list");
const seasonalPlayerSummary = document.getElementById("seasonal-player-summary");
const seasonalRankChartContainer = document.getElementById("seasonal-rank-chart-container");
const seasonalRankChartCanvas = document.getElementById("seasonal-rank-chart");
const seasonalRankScaleZoomSelect = document.getElementById("seasonal-rank-scale-zoom");
const seasonalPlayerHistoryWrapper = document.getElementById("seasonal-player-history-wrapper");
const seasonalPlayerHistoryBody = document.getElementById("seasonal-player-history-body");
const seasonalSubmitScoreButton = document.getElementById("seasonal-submit-score-button");
const seasonalSubmitModal = document.getElementById("seasonal-submit-modal");
const closeSeasonalSubmitModalButton = document.getElementById("close-seasonal-submit-modal");
const seasonalSubmitLookupForm = document.getElementById("seasonal-submit-lookup-form");
const seasonalSubmitEidInput = document.getElementById("seasonal-submit-eid");
const seasonalSubmitLookupButton = document.getElementById("seasonal-submit-lookup-button");
const seasonalSaveEidCheckbox = document.getElementById("seasonal-save-eid-checkbox");
const seasonalSavedEidsWrapper = document.getElementById("seasonal-saved-eids-wrapper");
const seasonalSavedEidsList = document.getElementById("seasonal-saved-eids-list");
const seasonalSubmitLookupSection = document.getElementById("seasonal-submit-lookup-section");
const seasonalSubmitStatus = document.getElementById("seasonal-submit-status");
const seasonalSubmitPreview = document.getElementById("seasonal-submit-preview");
const seasonalSubmitPlayer = document.getElementById("seasonal-submit-player");
const seasonalSubmitResults = document.getElementById("seasonal-submit-results");
const seasonalSubmitChartCanvas = document.getElementById("seasonal-submit-chart");
const seasonalSubmitConfirmButton = document.getElementById("seasonal-submit-confirm-button");
const seasonalSubmitAgainButton = document.getElementById("seasonal-submit-again-button");
const seasonalSubmitCancelButton = document.getElementById("seasonal-submit-cancel-button");

const disclaimerModal = document.getElementById("disclaimer-modal");
const closeDisclaimerModalButton = document.getElementById("close-disclaimer-modal");
const disclaimerCloseButton = document.getElementById("disclaimer-close-button");
const disclaimerDontShowAgainButton = document.getElementById("disclaimer-dont-show-again");

const submitScoreButton = document.getElementById("submit-score-button");
const submitModal = document.getElementById("submit-modal");
const closeSubmitModalButton = document.getElementById("close-submit-modal");
const submitLookupForm = document.getElementById("submit-lookup-form");
const submitEidInput = document.getElementById("submit-eid");
const submitLookupButton = document.getElementById("submit-lookup-button");
const submitStatus = document.getElementById("submit-status");
const submitPreview = document.getElementById("submit-preview");
const submitPreviewPlayer = document.getElementById("submit-preview-player");
const submitPreviewRank = document.getElementById("submit-preview-rank");
const submitPreviewScore = document.getElementById("submit-preview-score");
const submitPreviewLastSeen = document.getElementById("submit-preview-last-seen");
const jumpTopButton = document.getElementById("jump-top-button");
const jumpSearchButton = document.getElementById("jump-search-button");
const jumpControlsButton = document.getElementById("jump-controls-button");
const jumpLeaderboardButton = document.getElementById("jump-leaderboard-button");
const floatingToolsToggle = document.getElementById("floating-tools-toggle");
const submitConfirmButton = document.getElementById("submit-confirm-button");
const submitCancelButton = document.getElementById("submit-cancel-button");
const submitSearchAgainButton = document.getElementById("submit-search-again-button");
const submitLookupSection = document.getElementById("submit-lookup-section");
const savedEidsWrapper = document.getElementById("saved-eids-wrapper");
const savedEidsList = document.getElementById("saved-eids-list");
const saveEidCheckbox = document.getElementById("save-eid-checkbox");

/* -------------------------------------------------------------------------
   8. HEATMAP MODAL - lazy getters
   These use functions instead of constants because the heatmap modal
   elements are looked up only when the modal is opened, not on page load.
   ------------------------------------------------------------------------- */
// Lazy getters for heatmap elements (query on demand)
function getHeatmapButton() {
  return document.getElementById("heatmap-button");
}

function getHeatmapModal() {
  return document.getElementById("heatmap-modal");
}

function getCloseHeatmapModal() {
  return document.getElementById("close-heatmap-modal");
}

function getHeatmapGrid() {
  return document.getElementById("heatmap-grid");
}

function getHeatmapLegend() {
  return document.getElementById("heatmap-legend");
}

function getHeatmapStatus() {
  return document.getElementById("heatmap-status");
}

/* -------------------------------------------------------------------------
   9. GAPS MODAL - lazy getters (same idea as the heatmap getters above)
   ------------------------------------------------------------------------- */
// Lazy getters for gaps elements (query on demand)
function getGapsButton() {
  return document.getElementById("gaps-button");
}

function getGapsModal() {
  return document.getElementById("gaps-modal");
}

function getCloseGapsModal() {
  return document.getElementById("close-gaps-modal");
}

function getGapsList() {
  return document.getElementById("gaps-list");
}

function getGapsStatus() {
  return document.getElementById("gaps-status");
}

/* -------------------------------------------------------------------------
   2. PLAYER ALIASES
   Some players change their in-game name over time. data/player-aliases.json
   maps a "canonical" (current/preferred) name to a list of older names they
   used to go by. This lets search and history lookups treat all of a
   player's past names as the same person.

   To add/update aliases, edit data/player-aliases.json directly - no code
   changes needed here.
   ------------------------------------------------------------------------- */
// Player alias mapping - resolves name changes
let playerAliasMap = {};

function aliasLookupKey(name) {
  return String(name ?? "").trim().toLowerCase();
}

async function loadPlayerAliases() {
  try {
    const response = await fetch("data/player-aliases.json");
    if (!response.ok) {
      console.error("Could not load player-aliases.json");
      return;
    }

    const aliases = await response.json();
    // Remove comment fields and build reverse lookup
    playerAliasMap = {};

    for (const [canonicalName, aliasList] of Object.entries(aliases)) {
      if (canonicalName.startsWith("_")) {
        continue;
      }

      const canonical = String(canonicalName).trim();
      const allKnownNames = new Set([canonical]);

      if (Array.isArray(aliasList)) {
        aliasList.forEach(alias => {
          allKnownNames.add(String(alias).trim());
        });
      }

      allKnownNames.forEach(name => {
        const key = aliasLookupKey(name);
        if (key) {
          playerAliasMap[key] = canonical;
        }
      });
    }

  } catch (error) {
    console.error("Failed to load player aliases:", error);
  }
}

// Resolve a player name to its canonical form using the alias map
function resolvePlayerName(playerName) {
  if (playerName === null || playerName === undefined) return playerName;
  const original = String(playerName).trim();
  const key = aliasLookupKey(original);
  return playerAliasMap[key] || original;
}

// Normalize player name for display (converts aliases to canonical names)
function normalizePlayerName(playerName) {
  return resolvePlayerName(playerName);
}

/* -------------------------------------------------------------------------
   3. STATE (SHARED VARIABLES)
   These variables are updated as the user interacts with the page (picking
   dates, searching, changing chart mode, etc.) and are read by functions
   throughout the rest of the file.
   ------------------------------------------------------------------------- */
let availableDates = [];       // every ISO date (YYYY-MM-DD) that has data
let currentDateIndex = -1;     // index into availableDates for the shown date
let allLeaderboards = [];      // every leaderboard, preloaded for search
let scoreChart = null;         // the active Chart.js instance (or null)
let seasonalRankChart = null;
let chartMode = "score";       // "score" or "rank" - which chart is shown
let rankScaleZoom = "default"; // y-axis zoom preset for the rank chart
let timeRangeZoom = "all";     // x-axis time zoom preset: "all", "1y", "6m", "3m", "1m"
let dateEntryCountMap = {};    // date -> number of entries (used by heatmap)
let dataFilterMode = "raw";    // "raw" | "weekly" | "weekly-peak" | "monthly" | "monthly-peak"
let seasonalCatalog = null;
let seasonalLeaderboards = [];
let seasonalSubmissions = [];
let currentSeasonalScope = null;
let seasonalDataLoaded = false;
let seasonalDataLoading = null;
let cachedSeasonalSubmitResults = null;
let seasonalSubmitChart = null;
let seasonalRankScaleZoom = "default";

// URLs for the Cloudflare Worker submission endpoints. All Time rank lookups
// are fetched in the browser; the Worker validates, rate-limits, and publishes
// the resulting public data (see worker/README.md
// for how to deploy your own and get this URL). Leave as-is if you haven't
// deployed the Worker yet - the submission form will just show an error.
const SUBMIT_WORKER_URL = "https://egg-leaderboard-submit.jarem.workers.dev/submit";
const SEASONAL_SUBMIT_WORKER_URL = "https://egg-leaderboard-submit.jarem.workers.dev/submit-seasonal";

// Store pre-fetched player data from the lookup phase so we can use it in confirm
let cachedSubmitData = null;

// Same Worker, but the read-only endpoint that returns today's (or another
// date's) submissions that have been confirmed but not yet folded into the
// permanent data/<date>.json file by the weekly GitHub Action / rebuilt by
// Vercel. Letting the site check this on load means a submission shows up
// immediately instead of visitors having to wait for the next deploy.
const PENDING_WORKER_URL = "https://egg-leaderboard-submit.jarem.workers.dev/pending";

// "dmy" (DD/MM/YYYY) | "mdy" (MM/DD/YYYY) | "iso" (YYYY-MM-DD)
// Restored from localStorage so the choice persists across visits.
let dateFormatMode = localStorage.getItem("dateFormatMode") || "dmy";

// Whether the "Full snapshot history" list below the chart is expanded.
// Restored from localStorage so the choice persists across visits.
let historyListExpanded = localStorage.getItem("historyListExpanded") !== "false";

// Tracks which player's results are currently shown, so we can tell a fresh
// search apart from the same search re-rendering (e.g. while typing further
// characters of the same name).
let lastSearchedPlayer = null;

/* -------------------------------------------------------------------------
   4. DATE / LEADERBOARD LOADING
   loadDates() runs once on page load: it fetches the list of available
   dates, fills the date dropdown, and loads the most recent leaderboard.
   loadLeaderboard(date) fetches and displays a single day's leaderboard.
   loadAllLeaderboards() preloads every day's data so the search box can
   look across all history without extra network requests per search.
   ------------------------------------------------------------------------- */
// Quick check used by loadDates(): does the Worker have any pending
// (not-yet-archived) submissions cached for the given date? Used only to
// decide whether to add "today" to the date dropdown before Vercel has
// rebuilt the static data/dates.json file.
async function checkForPendingEntriesToday(date) {
  try {
    const response = await fetch(`${PENDING_WORKER_URL}?date=${date}`);

    if (!response.ok) {
      return false;
    }

    const result = await response.json();
    return Array.isArray(result.entries) && result.entries.length > 0;
  } catch {
    return false;
  }
}

async function loadDates() {
  try {
    const response = await fetch("data/dates.json");

    if (!response.ok) {
      throw new Error("Could not load dates.json");
    }

    availableDates = await response.json();

    // If today isn't listed yet (the static data/dates.json hasn't been
    // rebuilt by Vercel since someone submitted a score today), but the
    // Worker has pending submissions cached for today, add today to the
    // list anyway so visitors can actually navigate to it and see them.
    const todayString = new Date().toISOString().split("T")[0];

    if (!availableDates.includes(todayString)) {
      const hasPendingToday = await checkForPendingEntriesToday(todayString);

      if (hasPendingToday) {
        availableDates.push(todayString);
      }
    }

    availableDates.sort();

    dateSelect.innerHTML = "";

    availableDates.forEach(date => {
      const option = document.createElement("option");
      option.value = date;
      option.textContent = formatDate(date);
      dateSelect.appendChild(option);
    });

    if (availableDates.length === 0) {
      selectedDateHeading.textContent = "No dates available";
      statusText.textContent = "No leaderboard data found.";
      updateNavigationButtons();
      return;
    }

    currentDateIndex = availableDates.length - 1;
    dateSelect.value = availableDates[currentDateIndex];

    await loadLeaderboard(availableDates[currentDateIndex]);
  } catch (error) {
    selectedDateHeading.textContent = "Error";
    statusText.textContent = error.message;
    previousButton.disabled = true;
    nextButton.disabled = true;
  }
}

// Jumps the main snapshot view to a specific date - used when a row in the
// "Full snapshot history" list is clicked so visitors can inspect that
// snapshot directly instead of manually stepping through with the dropdown.
function goToSnapshotDate(date) {
  if (!availableDates.includes(date)) {
    return;
  }

  currentDateIndex = availableDates.indexOf(date);
  dateSelect.value = date;
  loadLeaderboard(date);

  const leaderboardSection = document.querySelector(".leaderboard-card");
  if (leaderboardSection) {
    leaderboardSection.scrollIntoView({ behavior: "smooth", block: "start" });
  }
}

async function loadLeaderboard(date) {
  try {
    selectedDateHeading.textContent = formatDate(date);
    statusText.textContent = "Loading leaderboard...";
    leaderboardBody.innerHTML = "";

    const todayString = new Date().toISOString().split("T")[0];
    const isToday = date === todayString;

    const response = await fetch(`data/${date}.json`);

    let leaderboard;

    if (response.ok) {
      leaderboard = await response.json();
    } else if (isToday) {
      // Today's file may not exist in the static build yet (a submission
      // was confirmed, but Vercel hasn't rebuilt from that GitHub commit).
      // Fall back to an empty snapshot - any pending submissions fetched
      // below will still show up live.
      leaderboard = { date, complete: false, observed_entries: 0, entries: [] };
    } else {
      throw new Error(`Could not load leaderboard for ${date}`);
    }

    // If we're looking at today, ask the Worker for any submissions that
    // were confirmed today but haven't made it into the static file yet
    // (Vercel rebuilds can lag behind), and merge them in so they show up
    // immediately instead of only after the next deploy.
    let mergedEntries = leaderboard.entries;

    if (isToday) {
      try {
        const pendingResponse = await fetch(`${PENDING_WORKER_URL}?date=${date}`);

        if (pendingResponse.ok) {
          const pendingResult = await pendingResponse.json();
          const pendingEntries = pendingResult.entries || [];

          if (pendingEntries.length > 0) {
            const byPlayer = new Map(
              mergedEntries.map(row => [row.player.toLowerCase(), row])
            );

            pendingEntries.forEach(row => {
              byPlayer.set(row.player.toLowerCase(), row);
            });

            mergedEntries = [...byPlayer.values()];
          }
        }
      } catch {
        // Non-fatal - just show whatever's already in the static file.
      }
    }

    // Entries aren't guaranteed to be stored in rank order (e.g. player
    // submissions get appended to the end of the file) - sort by rank here
    // so the table always displays best-to-worst regardless of file order.
    const sortedEntries = [...mergedEntries].sort(
      (a, b) => Number(a.rank) - Number(b.rank)
    );
    const firstPlaceScore = sortedEntries.find(entry => Number(entry.rank) === 1)?.score;

    sortedEntries.forEach((entry, index) => {
      const row = document.createElement("tr");
      const displayName = normalizePlayerName(entry.player);
      const previousEntry = sortedEntries[index - 1];

      row.innerHTML = `
        <td>${formatRank(entry.rank)}${getRankMedal(Number(entry.rank)) ? ` ${getRankMedal(Number(entry.rank))}` : ""}</td>
        <td class="player-name-cell" tabindex="0" role="button">${escapeHtml(displayName)}</td>
        <td class="snapshot-score-cell">${formatScore(entry.score)}</td>
        <td class="snapshot-gap-cell">${previousEntry ? formatScoreGap(previousEntry.score, entry.score) : "—"}</td>
        <td class="snapshot-first-gap-cell">${formatSeasonalScoreGap(entry.score, firstPlaceScore)}</td>
      `;

      // Clicking (or pressing Enter/Space on) a player's name jumps to the
      // search box and searches for that player automatically.
      const nameCell = row.querySelector(".player-name-cell");
      nameCell.addEventListener("click", () => {
        searchForPlayer(displayName);
      });
      nameCell.addEventListener("keydown", event => {
        if (event.key === "Enter" || event.key === " ") {
          event.preventDefault();
          searchForPlayer(displayName);
        }
      });

      leaderboardBody.appendChild(row);
    });

    if (sortedEntries.length === 0) {
      const row = document.createElement("tr");

      row.innerHTML = `
        <td colspan="5">No entries recorded for this date.</td>
      `;

      leaderboardBody.appendChild(row);
    }

    statusText.textContent =
      `${sortedEntries.length} observed entries`;

    updateNavigationButtons();
  } catch (error) {
    statusText.textContent = error.message;
    leaderboardBody.innerHTML = "";
    updateNavigationButtons();
  }
}

async function loadAllLeaderboards() {
  const results = await Promise.all(
    availableDates.map(async date => {
      const response = await fetch(`data/${date}.json`);

      if (!response.ok) {
        if (response.status === 404) {
          return {
            date,
            entries: []
          };
        }

        throw new Error(`Could not load leaderboard for ${date}`);
      }

      const leaderboard = await response.json();
      const sourceEntries = Array.isArray(leaderboard.entries) ? leaderboard.entries : [];

      // Normalize player names to canonical form when loading
      const normalizedEntries = sourceEntries.map(entry => ({
        ...entry,
        player: normalizePlayerName(entry.player)
      }));

      return {
        date,
        entries: normalizedEntries
      };
    })
  );

  allLeaderboards = results;
}

async function loadSeasonalLeaderboards() {
  if (seasonalDataLoaded) {
    return;
  }
  if (seasonalDataLoading) {
    return seasonalDataLoading;
  }

  seasonalStatus.textContent = "Loading seasonal leaderboard data...";
  seasonalDataLoading = (async () => {
    const response = await fetch("data/seasonal/index.json");
    if (!response.ok) {
      throw new Error("Could not load the seasonal leaderboard list.");
    }

    const catalog = await response.json();
    if (!catalog || !Array.isArray(catalog.seasons)) {
      throw new Error("The seasonal leaderboard list is invalid.");
    }

    const seasons = catalog.seasons.filter(season =>
      season && typeof season.scope === "string" &&
      /^[a-zA-Z0-9_-]+$/.test(season.scope) &&
      typeof season.name === "string"
    );

    seasonalCatalog = { ...catalog, seasons };
    if (seasons.length === 0) {
      seasonalSeasonButtons.innerHTML = "<p class=\"status\">No seasons available</p>";
      seasonalSelectedSeason.textContent = "No seasons available";
      seasonalLeaderboardBody.innerHTML = "";
      seasonalStatus.textContent = "Seasonal data will appear after this site receives its first successful update.";
      seasonalPlayerStatus.textContent = "No seasonal leaderboard results are available yet.";
      return;
    }

    const loadedSeasons = await Promise.all(seasons.map(async season => {
      const resultsResponse = await fetch(`data/seasonal/${encodeURIComponent(season.scope)}.json`);
      if (!resultsResponse.ok) {
        throw new Error(`Could not load the ${season.name} leaderboard results.`);
      }

      const results = await resultsResponse.json();
      if (results.scope !== season.scope || !Array.isArray(results.entries)) {
        throw new Error(`The ${season.name} results are invalid.`);
      }

      return {
        ...season,
        updatedAt: results.updatedAt,
        entries: results.entries
      };
    }));

    seasonalLeaderboards = loadedSeasons;
    await loadSeasonalSubmissions();
    const selectedScope = loadedSeasons.some(season => season.scope === catalog.currentScope)
      ? catalog.currentScope
      : loadedSeasons[loadedSeasons.length - 1].scope;
    renderSeasonButtons(loadedSeasons, selectedScope);
    renderSeasonalLeaderboard(selectedScope);
    if (seasonalPlayerSearch.value.trim()) {
      searchSeasonalPlayer(seasonalPlayerSearch.value);
    }
  })();

  try {
    await seasonalDataLoading;
    seasonalDataLoaded = true;
  } catch (error) {
    seasonalStatus.textContent = `Could not load seasonal data: ${error.message}`;
    seasonalSelectedSeason.textContent = "Seasonal data unavailable";
    seasonalSeasonButtons.innerHTML = "<p class=\"status\">Seasonal data unavailable</p>";
    seasonalDataLoaded = false;
  } finally {
    seasonalDataLoading = null;
  }
}

async function loadSeasonalSubmissions() {
  try {
    const response = await fetch("data/seasonal-submissions.json");
    if (response.status === 404) {
      seasonalSubmissions = [];
      return;
    }
    if (!response.ok) {
      throw new Error("Could not load seasonal submissions.");
    }
    const archive = await response.json();
    seasonalSubmissions = Array.isArray(archive.entries) ? archive.entries : [];
  } catch (error) {
    console.error("Failed to load seasonal submissions:", error);
    seasonalSubmissions = [];
  }
}

function renderSeasonButtons(seasons, selectedScope) {
  const seasonsByYear = new Map();
  [{ name: "Winter 2023", scope: null, unavailable: true }, ...seasons].forEach(season => {
    const year = season.name.match(/\b\d{4}\b/)?.[0] ?? "Other seasons";
    if (!seasonsByYear.has(year)) {
      seasonsByYear.set(year, []);
    }
    seasonsByYear.get(year).push(season);
  });

  seasonalSeasonButtons.innerHTML = "";
  seasonsByYear.forEach((yearSeasons, year) => {
    const yearGroup = document.createElement("section");
    yearGroup.className = "season-year-group";

    const heading = document.createElement("h3");
    heading.className = "season-year-heading";
    heading.textContent = year;

    const buttonGrid = document.createElement("div");
    buttonGrid.className = "season-button-grid";
    yearSeasons.forEach(season => {
      const button = document.createElement("button");
      button.type = "button";
      button.className = "season-button";
      button.textContent = season.name.replace(new RegExp(`\\s*${year}$`), "");
      if (season.unavailable) {
        button.disabled = true;
        button.classList.add("unavailable");
        button.setAttribute("aria-label", `${season.name}, leaderboard unavailable`);
      }
      button.setAttribute("aria-pressed", String(season.scope === selectedScope));
      if (season.scope === selectedScope) {
        button.classList.add("active");
      }
      if (season.scope === seasonalCatalog?.currentScope) {
        button.classList.add("current");
        button.setAttribute("aria-label", `${season.name}, current season`);
      }
      button.addEventListener("click", () => {
        if (season.unavailable) return;
        seasonalSeasonButtons.querySelectorAll(".season-button").forEach(seasonButton => {
          const isSelected = seasonButton === button;
          seasonButton.classList.toggle("active", isSelected);
          seasonButton.setAttribute("aria-pressed", String(isSelected));
        });
        renderSeasonalLeaderboard(season.scope);
      });
      buttonGrid.appendChild(button);
    });

    yearGroup.append(heading, buttonGrid);
    seasonalSeasonButtons.appendChild(yearGroup);
  });
}

function renderSeasonalLeaderboard(scope) {
  currentSeasonalScope = scope;
  const season = seasonalLeaderboards.find(item => item.scope === scope);
  seasonalLeaderboardBody.innerHTML = "";

  if (!season) {
    seasonalSelectedSeason.textContent = "No season selected";
    seasonalStatus.textContent = "Choose an available season.";
    return;
  }

  const isCurrent = seasonalCatalog?.currentScope === season.scope;
  seasonalSelectedSeason.textContent = `${season.name}${isCurrent ? " (Current)" : ""}`;
  const updatedLabel = season.updatedAt ? ` · Last changed ${season.updatedAt}` : "";
  const combinedEntries = getSeasonalEntries(season);
  seasonalStatus.textContent = `${combinedEntries.length} observed entries${updatedLabel}`;
  const firstPlaceScore = getSeasonalEntries(season).find(entry => Number(entry.rank) === 1)?.score;

  [...combinedEntries]
    .sort((a, b) => Number(a.rank) - Number(b.rank))
    .forEach((entry, index, sortedEntries) => {
      const displayName = normalizePlayerName(entry.player);
      const row = document.createElement("tr");
      const previousEntry = sortedEntries[index - 1];
      row.innerHTML = `
        <td>${formatRank(entry.rank)}${getRankMedal(Number(entry.rank)) ? ` ${getRankMedal(Number(entry.rank))}` : ""}</td>
        <td class="player-name-cell" tabindex="0" role="button">${escapeHtml(displayName)}</td>
        <td class="snapshot-score-cell">${formatScore(entry.score)}</td>
        <td class="snapshot-gap-cell">${previousEntry ? formatScoreGap(previousEntry.score, entry.score) : "—"}</td>
        <td class="snapshot-first-gap-cell">${formatSeasonalScoreGap(entry.score, firstPlaceScore)}</td>
      `;

      const nameCell = row.querySelector(".player-name-cell");
      nameCell.addEventListener("click", () => selectSeasonalPlayer(displayName));
      nameCell.addEventListener("keydown", event => {
        if (event.key === "Enter" || event.key === " ") {
          event.preventDefault();
          selectSeasonalPlayer(displayName);
        }
      });
      seasonalLeaderboardBody.appendChild(row);
    });
}

function getSeasonalEntries(season) {
  const canonicalPlayers = new Set(
    season.entries.map(entry => resolvePlayerName(entry.player).toLowerCase())
  );
  const supplementalEntries = seasonalSubmissions
    .filter(entry => entry.scope === season.scope)
    .filter(entry => !canonicalPlayers.has(resolvePlayerName(entry.player).toLowerCase()))
    .map(entry => ({ ...entry, seasonName: season.name }));
  return [...season.entries, ...supplementalEntries];
}

function formatSeasonalScoreGap(score, firstPlaceScore) {
  return formatScoreGap(firstPlaceScore, score);
}

function formatScoreGap(higherScore, lowerScore) {
  const numericHigherScore = Number(String(higherScore ?? "").replaceAll(",", "").trim());
  const numericLowerScore = Number(String(lowerScore ?? "").replaceAll(",", "").trim());
  const gap = Number.isFinite(numericHigherScore) && Number.isFinite(numericLowerScore)
    ? Math.max(0, numericHigherScore - numericLowerScore)
    : null;

  return gap === null ? "—" : formatScore(gap);
}

function selectSeasonalPlayer(playerName) {
  seasonalPlayerSearch.value = playerName;
  searchSeasonalPlayer(playerName);
  scrollToElementById("seasonal-search-card");
}

function searchSeasonalPlayer(searchValue = seasonalPlayerSearch.value) {
  hideSeasonalRankChart();
  const searchTerm = searchValue.trim().toLowerCase();
  seasonalPlayerSummary.innerHTML = "";
  seasonalPlayerSummary.classList.add("hidden");
  seasonalPlayerHistoryBody.innerHTML = "";
  seasonalPlayerHistoryWrapper.classList.add("hidden");
  seasonalOtherMatchesList.innerHTML = "";
  seasonalOtherMatchesList.classList.add("hidden");

  if (!searchTerm) {
    seasonalPlayerStatus.textContent = "";
    return;
  }
  if (seasonalLeaderboards.length === 0) {
    seasonalPlayerStatus.textContent = "No seasonal leaderboard data is loaded.";
    return;
  }

  const allEntries = seasonalLeaderboards.flatMap((season, seasonIndex) => {
    return getSeasonalEntries(season).map(entry => ({
      ...entry,
      scope: season.scope,
      seasonName: season.name,
      seasonIndex
    }));
  });
  const matchingNames = [
    ...new Set(
      allEntries
        .filter(entry =>
          entry.player.toLowerCase().includes(searchTerm) ||
          resolvePlayerName(entry.player).toLowerCase().includes(searchTerm)
        )
        .map(entry => resolvePlayerName(entry.player))
    )
  ];

  if (matchingNames.length === 0) {
    seasonalPlayerStatus.textContent = "No matching players found in the seasonal leaderboards.";
    return;
  }

  const focusedPlayer = chooseFocusedPlayer(matchingNames, searchTerm);
  const matches = allEntries
    .filter(entry => resolvePlayerName(entry.player) === focusedPlayer)
    .sort((a, b) => a.seasonIndex - b.seasonIndex);
  const ranks = matches.map(match => Number(match.rank)).filter(Number.isFinite);
  const bestRank = ranks.length > 0 ? Math.min(...ranks) : null;
  const averageRank = ranks.length > 0
    ? (ranks.reduce((sum, rank) => sum + rank, 0) / ranks.length).toFixed(1)
    : "Unknown";
  const currentSeason = seasonalLeaderboards.find(season =>
    season.scope === seasonalCatalog?.currentScope
  );
  const currentEntry = currentSeason && matches.find(match => match.scope === currentSeason.scope);

  if (matches.length > 1) {
    renderSeasonalRankChart(focusedPlayer, matches);
  }

  seasonalPlayerSummary.innerHTML = `
    <div class="summary-item">
      <div class="summary-label">Player</div>
      <div class="summary-value">${escapeHtml(focusedPlayer)}</div>
    </div>
    <div class="summary-item">
      <div class="summary-label">Seasons recorded</div>
      <div class="summary-value">${matches.length}</div>
    </div>
    <div class="summary-item">
      <div class="summary-label">Best seasonal rank</div>
      <div class="summary-value">${bestRank === null ? "Unknown" : `${formatRank(bestRank)} ${getRankMedal(bestRank)}`}</div>
    </div>
    <div class="summary-item">
      <div class="summary-label">Average recorded rank</div>
      <div class="summary-value">${averageRank}</div>
    </div>
    <div class="summary-item">
      <div class="summary-label">Current season rank${currentSeason ? ` (${escapeHtml(currentSeason.name)})` : ""}</div>
      <div class="summary-value">${currentEntry ? `${formatRank(currentEntry.rank)} ${getRankMedal(Number(currentEntry.rank))}` : "Not in recorded top 100"}</div>
    </div>
  `;
  seasonalPlayerSummary.classList.remove("hidden");

  const firstPlaceScores = new Map(seasonalLeaderboards.map(season => [
    season.scope,
    getSeasonalEntries(season).find(entry => Number(entry.rank) === 1)?.score
  ]));
  matches.forEach(match => {
    const row = document.createElement("tr");
    row.innerHTML = `
      <td>${escapeHtml(match.seasonName)}</td>
      <td>${formatRank(match.rank)}${getRankMedal(Number(match.rank)) ? ` ${getRankMedal(Number(match.rank))}` : ""}</td>
      <td>${escapeHtml(match.player)}</td>
      <td>${formatScore(match.score)}</td>
      <td>${formatSeasonalScoreGap(match.score, firstPlaceScores.get(match.scope))}</td>
    `;
    seasonalPlayerHistoryBody.appendChild(row);
  });

  const otherMatchingNames = matchingNames
    .filter(name => name !== focusedPlayer)
    .sort((a, b) => a.localeCompare(b));
  seasonalPlayerStatus.innerHTML =
    `${matches.length} seasonal ranking${matches.length === 1 ? "" : "s"} found for ${escapeHtml(focusedPlayer)}` +
    (otherMatchingNames.length > 0
      ? ` · <span id="seasonal-other-matches-toggle" class="other-matches-toggle" role="button" tabindex="0">` +
        `${otherMatchingNames.length} other matching player${otherMatchingNames.length === 1 ? "" : "s"}</span>`
      : "");
  const otherMatchesToggle = document.getElementById("seasonal-other-matches-toggle");
  if (otherMatchesToggle) {
    const showOtherMatches = () => renderSeasonalOtherMatchesList(otherMatchingNames);
    otherMatchesToggle.addEventListener("click", showOtherMatches);
    otherMatchesToggle.addEventListener("keydown", event => {
      if (event.key === "Enter" || event.key === " ") {
        event.preventDefault();
        showOtherMatches();
      }
    });
  }
  seasonalPlayerHistoryWrapper.classList.remove("hidden");
}

function renderSeasonalOtherMatchesList(names) {
  const isCurrentlyVisible = !seasonalOtherMatchesList.classList.contains("hidden");
  seasonalOtherMatchesList.innerHTML = "";
  if (isCurrentlyVisible) {
    seasonalOtherMatchesList.classList.add("hidden");
    return;
  }

  names.forEach(name => {
    const item = document.createElement("button");
    item.type = "button";
    item.className = "other-matches-item";
    item.textContent = name;
    item.addEventListener("click", () => {
      seasonalPlayerSearch.value = name;
      searchSeasonalPlayer(name);
    });
    seasonalOtherMatchesList.appendChild(item);
  });
  seasonalOtherMatchesList.classList.remove("hidden");
}

function renderSeasonalRankChart(playerName, matches) {
  const allSeasons = seasonalLeaderboards.map(season => ({
    ...season,
    rank: Number(matches.find(match => match.scope === season.scope)?.rank)
  }));
  const firstRankedSeason = allSeasons.findIndex(season => Number.isFinite(season.rank));
  const seasons = allSeasons.slice(firstRankedSeason);
  const rankedSeasons = seasons.filter(season => Number.isFinite(season.rank));
  if (rankedSeasons.length < 2 || !seasonalRankChartCanvas) {
    return;
  }

  const maximumRecordedRank = Math.max(...rankedSeasons.map(season => season.rank));
  const zoomRanges = {
    "0-10": { max: 10, step: 1 },
    "0-25": { max: 25, step: 5 },
    "0-50": { max: 50, step: 10 },
    "0-100": { max: 100, step: 10 }
  };
  const selectedRange = zoomRanges[seasonalRankScaleZoom];
  const rankStepSize = selectedRange?.step ?? Math.max(1, Math.ceil(maximumRecordedRank / 10));
  const rankAxisMax = selectedRange?.max ?? Math.max(2, Math.ceil(maximumRecordedRank / rankStepSize) * rankStepSize);
  if (seasonalRankScaleZoomSelect) {
    seasonalRankScaleZoomSelect.value = seasonalRankScaleZoom;
  }

  const seasonalYearBoundaryPlugin = {
    id: "seasonalYearBoundaryLines",
    afterDatasetsDraw(chart) {
      const { ctx } = chart;
      const xScale = chart.scales.x;
      const yScale = chart.scales.y;
      if (!xScale || !yScale || seasons.length < 2) return;

      ctx.save();
      ctx.strokeStyle = "rgba(142, 157, 178, 0.3)";
      ctx.lineWidth = 2;
      ctx.setLineDash([5, 5]);
      ctx.font = "12px sans-serif";
      ctx.fillStyle = "rgba(142, 157, 178, 0.6)";
      ctx.textAlign = "center";
      ctx.textBaseline = "top";

      seasons.forEach((season, index) => {
        if (index === 0) return;

        const year = season.name.match(/\b\d{4}\b/)?.[0];
        const previousYear = seasons[index - 1].name.match(/\b\d{4}\b/)?.[0];
        if (!year || year === previousYear) return;

        const previousX = xScale.getPixelForValue(index - 1);
        const currentX = xScale.getPixelForValue(index);
        const boundaryX = (previousX + currentX) / 2;
        if (boundaryX < xScale.left || boundaryX > xScale.right) return;

        ctx.beginPath();
        ctx.moveTo(boundaryX, yScale.top);
        ctx.lineTo(boundaryX, yScale.bottom);
        ctx.stroke();
        ctx.fillText(year, boundaryX, yScale.top + 5);
      });

      ctx.restore();
    }
  };

  seasonalRankChart = new Chart(seasonalRankChartCanvas, {
    type: "line",
    data: {
      labels: seasons.map(season => season.name),
      datasets: [{
        label: `${playerName} seasonal rank`,
        data: seasons.map(season => Number.isFinite(season.rank) ? season.rank : null),
        borderColor: "#4d9cff",
        backgroundColor: "rgba(77, 156, 255, 0.16)",
        pointBackgroundColor: seasons.map(season =>
          Number.isFinite(season.rank) ? getRankColor(season.rank) : "transparent"
        ),
        pointBorderColor: "#fff",
        pointBorderWidth: 2,
        pointRadius: 5,
        pointHoverRadius: 7,
        borderWidth: 3,
        tension: 0.25,
        fill: true
      }]
    },
    plugins: [seasonalYearBoundaryPlugin],
    options: {
      responsive: true,
      maintainAspectRatio: false,
      interaction: {
        intersect: false,
        mode: "index"
      },
      plugins: {
        legend: {
          labels: { color: "#c1ccdb" }
        },
        tooltip: {
          callbacks: {
            label: context => {
              const season = seasons[context.dataIndex];
              const match = matches.find(item => item.scope === season.scope);
              return `Rank: ${formatRank(season.rank)} · Score: ${formatScore(match.score)}`;
            }
          }
        }
      },
      scales: {
        x: {
          ticks: {
            color: "#8e9db2",
            maxRotation: 45,
            minRotation: 0
          },
          grid: { display: false }
        },
        y: {
          min: 0,
          max: rankAxisMax,
          reverse: true,
          ticks: {
            color: "#8e9db2",
            stepSize: rankStepSize,
            precision: 0,
            callback: value => Number.isInteger(value) ? formatRank(value) : ""
          },
          grid: { color: "rgba(142, 157, 178, 0.14)" }
        }
      }
    }
  });

  seasonalRankChartContainer.classList.remove("hidden");
}

if (seasonalRankScaleZoomSelect) {
  seasonalRankScaleZoomSelect.addEventListener("change", event => {
    seasonalRankScaleZoom = event.target.value;
    if (seasonalPlayerSearch.value.trim()) {
      searchSeasonalPlayer(seasonalPlayerSearch.value);
    }
  });
}

function setSeasonalSubmitStatus(message, className = "status") {
  seasonalSubmitStatus.textContent = message;
  seasonalSubmitStatus.className = className;
}

function renderSeasonalSubmitPreview(playerName, results) {
  seasonalSubmitPlayer.textContent = `${playerName}'s seasonal results`;
  seasonalSubmitResults.innerHTML = "";
  const rankedResults = results.filter(result => result.rank !== null && result.rank !== undefined && Number.isFinite(Number(result.rank)));
  const chartResults = results.filter(result => seasonalCatalog?.seasons.some(season => season.scope === result.scope));

  chartResults.forEach(result => {
    const row = document.createElement("div");
    row.className = "seasonal-submit-result-row";
    const seasonName = seasonalCatalog?.seasons.find(season => season.scope === result.scope)?.name || result.name;
    row.innerHTML = `
      <span title="${escapeHtml(seasonName)}">${escapeHtml(seasonName)}</span>
      <span>${result.rank === null ? "Not ranked" : `Rank ${formatRank(result.rank)}`}</span>
      <span>${result.score === null ? "—" : formatScore(result.score)}</span>
    `;
    seasonalSubmitResults.appendChild(row);
  });

  if (seasonalSubmitChart) {
    seasonalSubmitChart.destroy();
    seasonalSubmitChart = null;
  }
  if (rankedResults.length > 1 && seasonalSubmitChartCanvas) {
    seasonalSubmitChart = new Chart(seasonalSubmitChartCanvas, {
      type: "line",
      data: {
        labels: chartResults.map(result =>
          seasonalCatalog?.seasons.find(season => season.scope === result.scope)?.name || result.name
        ),
        datasets: [{
          label: "Seasonal rank",
          data: chartResults.map(result => result.rank !== null && result.rank !== undefined && Number.isFinite(Number(result.rank)) ? Number(result.rank) : null),
          borderColor: "#4d9cff",
          backgroundColor: "rgba(77, 156, 255, 0.16)",
          pointBackgroundColor: chartResults.map(result =>
            result.rank !== null && result.rank !== undefined && Number.isFinite(Number(result.rank))
              ? getRankColor(Number(result.rank))
              : "transparent"
          ),
          pointBorderColor: "#fff",
          pointBorderWidth: 2,
          pointRadius: 4,
          borderWidth: 2,
          tension: 0.25,
          spanGaps: false,
          fill: true
        }]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          legend: { labels: { color: "#c1ccdb" } },
          tooltip: {
            callbacks: {
              label: context => {
                const result = chartResults[context.dataIndex];
                return `Rank: ${formatRank(result.rank)} · Score: ${formatScore(result.score)}`;
              }
            }
          }
        },
        scales: {
          x: { ticks: { color: "#8e9db2", maxRotation: 45, minRotation: 0 }, grid: { display: false } },
          y: {
            reverse: true,
            beginAtZero: false,
            ticks: { color: "#8e9db2", precision: 0 },
            grid: { color: "rgba(142, 157, 178, 0.14)" }
          }
        }
      }
    });
  }

  seasonalSubmitLookupSection.classList.add("hidden");
  seasonalSubmitPreview.classList.remove("hidden");
}

function resetSeasonalSubmitLookup() {
  cachedSeasonalSubmitResults = null;
  seasonalSubmitPreview.classList.add("hidden");
  seasonalSubmitLookupSection.classList.remove("hidden");
  seasonalSubmitConfirmButton.disabled = false;
  setSeasonalSubmitStatus("", "status");
  seasonalSubmitLookupButton.disabled = false;
  if (seasonalSubmitChart) {
    seasonalSubmitChart.destroy();
    seasonalSubmitChart = null;
  }
}

function resetSeasonalSubmitModal() {
  resetSeasonalSubmitLookup();
  seasonalSubmitEidInput.value = "";
  seasonalSaveEidCheckbox.checked = true;
  renderSeasonalSavedEids();
}

function closeSeasonalSubmitModal() {
  seasonalSubmitModal?.classList.add("hidden");
  cachedSeasonalSubmitResults = null;
  seasonalSubmitEidInput.value = "";
  renderSeasonalSavedEids();
  if (seasonalSubmitChart) {
    seasonalSubmitChart.destroy();
    seasonalSubmitChart = null;
  }
}

function hideSeasonalRankChart() {
  if (seasonalRankChart) {
    seasonalRankChart.destroy();
    seasonalRankChart = null;
  }

  seasonalRankChartContainer?.classList.add("hidden");
}

function setLeaderboardView(showSeasonal) {
  allTimeView.classList.toggle("hidden", showSeasonal);
  seasonalView.classList.toggle("hidden", !showSeasonal);
  dateFormatFloater.classList.remove("hidden");
  dateFormatRow.classList.toggle("hidden", showSeasonal);
  allTimeViewButton.classList.toggle("active", !showSeasonal);
  seasonalViewButton.classList.toggle("active", showSeasonal);
  allTimeViewButton.setAttribute("aria-pressed", String(!showSeasonal));
  seasonalViewButton.setAttribute("aria-pressed", String(showSeasonal));
  if (showSeasonal) {
    loadSeasonalLeaderboards();
  }
}

// Finds the most recent date this player (matched by canonical/normalized
// name, same as player search) appears in any loaded snapshot. Returns null
// if they've never been recorded, or if snapshot data isn't loaded yet.
function findLastSeenDate(playerName) {
  if (!playerName || allLeaderboards.length === 0) {
    return null;
  }

  const canonicalName = normalizePlayerName(playerName).toLowerCase();
  let lastSeenDate = null;

  allLeaderboards.forEach(leaderboard => {
    const hasMatch = leaderboard.entries.some(
      entry => entry.player.toLowerCase() === canonicalName
    );

    if (hasMatch && (lastSeenDate === null || leaderboard.date > lastSeenDate)) {
      lastSeenDate = leaderboard.date;
    }
  });

  return lastSeenDate;
}

// Renders the "last recorded submission" note in the submit preview panel,
// including a nudge if it's been over a week (or the player has never been
// recorded before).
function renderSubmitPreviewLastSeen(playerName) {
  if (!submitPreviewLastSeen) return;

  const lastSeenDate = findLastSeenDate(playerName);

  if (lastSeenDate === null) {
    submitPreviewLastSeen.textContent =
      "🎉 This will be your first recorded submission!";
    submitPreviewLastSeen.classList.remove("hidden", "nudge-warning");
    return;
  }

  const daysSinceLastSeen = daysBetween(lastSeenDate, getTodayIsoDate());

  if (daysSinceLastSeen > 7) {
    submitPreviewLastSeen.textContent =
      `⚠️ Last recorded ${daysSinceLastSeen} days ago (${formatDate(lastSeenDate)}) — consider submitting today!`;
    submitPreviewLastSeen.classList.add("nudge-warning");
  } else {
    submitPreviewLastSeen.textContent =
      `Last recorded ${daysSinceLastSeen} day${daysSinceLastSeen === 1 ? "" : "s"} ago (${formatDate(lastSeenDate)}).`;
    submitPreviewLastSeen.classList.remove("nudge-warning");
  }

  submitPreviewLastSeen.classList.remove("hidden");
}


/* -------------------------------------------------------------------------
   5. PLAYER SEARCH
   searchPlayers() runs every time the user types in the search box. It:
     1. Finds every leaderboard entry whose name (or known alias) matches.
     2. Picks one "focused" player to show in detail (chooseFocusedPlayer).
     3. Renders the summary card, the results table, and the trend chart.
   ------------------------------------------------------------------------- */

// Fills the search box with a specific player's name, runs the search, and
// scrolls the search card into view. Used when clicking a player's name in
// a leaderboard snapshot (see loadLeaderboard).
function searchForPlayer(playerName) {
  playerSearch.value = playerName;
  searchPlayers();
  playerSearch.scrollIntoView({ behavior: "smooth", block: "center" });
}

// Toggles/renders the list of other players matching the current search
// term (see the "X other matching players" link in the search status line).
// Clicking a name in the list re-runs the search focused on that player.
function renderOtherMatchesList(names) {
  if (!otherMatchesList) return;

  const isCurrentlyVisible = !otherMatchesList.classList.contains("hidden");
  otherMatchesList.innerHTML = "";

  if (isCurrentlyVisible) {
    otherMatchesList.classList.add("hidden");
    return;
  }

  names.forEach(name => {
    const item = document.createElement("button");
    item.type = "button";
    item.className = "other-matches-item";
    item.textContent = name;
    item.addEventListener("click", () => {
      searchForPlayer(name);
    });
    otherMatchesList.appendChild(item);
  });

  otherMatchesList.classList.remove("hidden");
}

// Applies historyListExpanded to the "Full snapshot history" list and
// updates the header's label/aria-expanded state to match.
function applyHistoryListExpandedState() {
  if (!historyTableWrapper || !historyToggleButton || !historyHeader) {
    return;
  }

  historyTableWrapper.classList.toggle("collapsed", !historyListExpanded);
  historyHeader.classList.toggle("expanded", historyListExpanded);
  historyToggleButton.textContent = historyListExpanded ? "Hide list ▲" : "Show list ▼";
  historyHeader.setAttribute("aria-expanded", String(historyListExpanded));
}

// The whole title bar is clickable (not just the small label on the right),
// so both a mouse click and Enter/Space (for keyboard users) toggle it.
if (historyHeader) {
  historyHeader.addEventListener("click", () => {
    historyListExpanded = !historyListExpanded;
    localStorage.setItem("historyListExpanded", String(historyListExpanded));
    applyHistoryListExpandedState();
  });

  historyHeader.addEventListener("keydown", event => {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      historyHeader.click();
    }
  });
}

async function searchPlayers() {
  const searchTerm = playerSearch.value.trim().toLowerCase();

  searchResultsBody.innerHTML = "";
  searchResultsTable.classList.add("hidden");
  if (historyHeader) {
    historyHeader.classList.add("hidden");
  }
  if (historyTableWrapper) {
    historyTableWrapper.classList.add("hidden");
  }
  playerSummary.innerHTML = "";
  playerSummary.classList.add("hidden");
  hideScoreChart();
  if (otherMatchesList) {
    otherMatchesList.innerHTML = "";
    otherMatchesList.classList.add("hidden");
  }

  if (searchTerm.length === 0) {
    searchStatus.textContent = "";
    return;
  }

  if (allLeaderboards.length === 0) {
    searchStatus.textContent = "No leaderboard data is loaded yet.";
    return;
  }

  const allEntries = [];

  allLeaderboards.forEach(leaderboard => {
    leaderboard.entries.forEach(entry => {
      allEntries.push({
        date: leaderboard.date,
        rank: entry.rank,
        player: entry.player,
        score: entry.score
      });
    });
  });

  // Find matches by checking both current name and aliases
  const matchingNames = [
    ...new Set(
      allEntries
        .filter(entry => {
          const currentNameMatch = entry.player.toLowerCase().includes(searchTerm);
          const canonicalName = resolvePlayerName(entry.player);
          const aliasMatch = canonicalName.toLowerCase().includes(searchTerm);
          return currentNameMatch || aliasMatch;
        })
        .map(entry => resolvePlayerName(entry.player))
    )
  ];

  if (matchingNames.length === 0) {
    searchStatus.textContent = "No matching players found.";
    return;
  }

  const focusedPlayer = chooseFocusedPlayer(
    matchingNames,
    searchTerm
  );

  // Find all entries for the canonical player name
  const matches = allEntries
    .filter(entry => resolvePlayerName(entry.player) === focusedPlayer)
    .sort((a, b) => a.date.localeCompare(b.date));

  const numericRanks = matches
    .map(match => Number(match.rank))
    .filter(rank => Number.isFinite(rank));

  const bestRank = numericRanks.length > 0
    ? Math.min(...numericRanks)
    : "Unknown";

  const firstSeenDate = matches[0].date;
  const latestDate = matches[matches.length - 1].date;

  const daysSinceFirstSeen = daysBetween(
    firstSeenDate,
    getTodayIsoDate()
  );

  playerSummary.innerHTML = `
    <div class="summary-item">
      <div class="summary-label">Player</div>
      <div class="summary-value">${escapeHtml(focusedPlayer)}</div>
    </div>

    <div class="summary-item">
      <div class="summary-label">Snapshots</div>
      <div class="summary-value">${matches.length}</div>
    </div>

    <div class="summary-item">
      <div class="summary-label">Best Known Rank</div>
      <div class="summary-value">${formatRank(bestRank)}${typeof bestRank === "number" ? " " + getRankMedal(bestRank) : ""}</div>
    </div>

    <div class="summary-item">
      <div class="summary-label">Days since first seen</div>
      <div class="summary-value">
        ${daysSinceFirstSeen.toLocaleString()}
      </div>
    </div>

    <div class="summary-item">
      <div class="summary-label">Date range</div>
      <div class="summary-value">
        ${formatDate(firstSeenDate)} – ${formatDate(latestDate)}
      </div>
    </div>
  `;

  playerSummary.classList.remove("hidden");

  matches.forEach(match => {
    const row = document.createElement("tr");
    row.classList.add("history-row-clickable");
    row.title = `View the ${formatDate(match.date)} snapshot`;

    row.innerHTML = `
      <td>${formatDate(match.date)}</td>
      <td>${formatRank(match.rank)}</td>
      <td>${escapeHtml(match.player)}</td>
      <td>${formatScore(match.score)}</td>
    `;

    row.addEventListener("click", () => {
      goToSnapshotDate(match.date);
    });

    searchResultsBody.appendChild(row);
  });

  const extraPlayers = matchingNames.length - 1;
  const otherMatchingNames = matchingNames
    .filter(name => name !== focusedPlayer)
    .sort((a, b) => a.localeCompare(b));

  searchStatus.innerHTML =
    `${matches.length} snapshot${matches.length === 1 ? "" : "s"} found for ${escapeHtml(focusedPlayer)}` +
    (extraPlayers > 0
      ? ` · <span id="other-matches-toggle" class="other-matches-toggle" role="button" tabindex="0">` +
        `${extraPlayers} other matching player${extraPlayers === 1 ? "" : "s"}</span>`
      : "");

  const otherMatchesToggle = document.getElementById("other-matches-toggle");
  if (otherMatchesToggle && otherMatchesList) {
    otherMatchesToggle.addEventListener("click", () => {
      renderOtherMatchesList(otherMatchingNames);
    });
    otherMatchesToggle.addEventListener("keydown", event => {
      if (event.key === "Enter" || event.key === " ") {
        event.preventDefault();
        renderOtherMatchesList(otherMatchingNames);
      }
    });
  }

     searchResultsTable.classList.remove("hidden");
     if (historyHeader) {
       historyHeader.classList.remove("hidden");
     }
     if (historyTableWrapper) {
       historyTableWrapper.classList.remove("hidden");
     }

     // Default the "Full snapshot history" list to collapsed whenever a
     // *new* player is searched (not on every re-render of the same query),
     // so long history lists don't dominate the page by default.
     if (focusedPlayer !== lastSearchedPlayer) {
       historyListExpanded = false;
       lastSearchedPlayer = focusedPlayer;
     }

     applyHistoryListExpandedState();

     // Reset zoom scaling to default when a new player is searched
     rankScaleZoom = "default";
     if (rankScaleZoomSelect) {
       rankScaleZoomSelect.value = "default";
     }

     timeRangeZoom = "all";
     if (timeRangeZoomSelect) {
       timeRangeZoomSelect.value = "all";
     }

     renderScoreChart(focusedPlayer, matches);
  }

function chooseFocusedPlayer(names, searchTerm) {
  const exactMatches = names.filter(name =>
    name.toLowerCase() === searchTerm
  );

  if (exactMatches.length > 0) {
    return exactMatches.sort()[0];
  }

  const startsWithMatches = names.filter(name =>
    name.toLowerCase().startsWith(searchTerm)
  );

  if (startsWithMatches.length > 0) {
    return startsWithMatches.sort((a, b) => {
      const lengthDifference = a.length - b.length;

      if (lengthDifference !== 0) {
        return lengthDifference;
      }

      return a.localeCompare(b);
    })[0];
  }

  return names.sort((a, b) => {
    const aPosition = a.toLowerCase().indexOf(searchTerm);
    const bPosition = b.toLowerCase().indexOf(searchTerm);

    if (aPosition !== bPosition) {
      return aPosition - bPosition;
    }

    return a.localeCompare(b);
  })[0];
}

function getRankColor(rank) {
  // Return color based on rank: 1=gold, 2=silver, 3=bronze
  if (rank === 1) {
    return "#ffd700"; // Gold
  }
  if (rank === 2) {
    return "#c0c0c0"; // Silver
  }
  if (rank === 3) {
    return "#cd7f32"; // Bronze
  }
  return "#4d9cff"; // Default blue for other ranks
}

function getRankMedal(rank) {
  // Return medal emoji based on rank
  if (rank === 1) {
    return "🥇";
  }
  if (rank === 2) {
    return "🥈";
  }
  if (rank === 3) {
    return "🥉";
  }
  return "";
}

/* -------------------------------------------------------------------------
   6. CHART RENDERING
   renderScoreChart() draws the "Progression" line chart using Chart.js.
   It supports two modes (score/rank, see chartMode) and can show raw data
   or filtered/averaged data (see section 7) depending on dataFilterMode.
   ------------------------------------------------------------------------- */
function renderScoreChart(playerName, matches) {
  if (!scoreChartContainer || !scoreChartCanvas) {
    console.warn("Chart containers not found");
    return;
  }

  // Apply filter based on selected mode (raw / weekly / monthly, see section 7)
  let filteredMatches = filterMatchesByMode(matches, dataFilterMode);

  // Apply time range zoom filter
  let showZoomFallbackMessage = false;
  if (timeRangeZoom !== "all" && filteredMatches.length > 0) {
    const now = new Date();
    let cutoffDate = new Date();

    if (timeRangeZoom === "1m") {
      cutoffDate.setMonth(cutoffDate.getMonth() - 1);
    } else if (timeRangeZoom === "3m") {
      cutoffDate.setMonth(cutoffDate.getMonth() - 3);
    } else if (timeRangeZoom === "6m") {
      cutoffDate.setMonth(cutoffDate.getMonth() - 6);
    } else if (timeRangeZoom === "1y") {
      cutoffDate.setFullYear(cutoffDate.getFullYear() - 1);
    }

    filteredMatches = filteredMatches.filter(match => {
      const matchDate = new Date(match.date);
      return matchDate >= cutoffDate;
    });

    // If the zoom filtered out too much data, fall back to "all" with a message
    if (filteredMatches.length < 2) {
      showZoomFallbackMessage = true;
      timeRangeZoom = "all";
      if (timeRangeZoomSelect) {
        timeRangeZoomSelect.value = "all";
      }
      // Re-apply with no time filter
      filteredMatches = filterMatchesByMode(matches, dataFilterMode);
    }
  }

  if (filteredMatches.length < 2) {
    hideScoreChart();

    if (chartStatus) {
      chartStatus.textContent =
        "A trend needs at least two recorded snapshots.";
    }

    return;
  }

  const labels = filteredMatches.map(match => formatDate(match.date));

  // Convert dates to Date objects for time-based x-axis
  const dateObjects = filteredMatches.map(match => new Date(match.date));

  const scores = filteredMatches.map(match => {
    return Number(
      String(match.score).replaceAll(",", "").trim()
    );
  });

  const ranks = filteredMatches.map(match => Number(match.rank));

  const isScoreMode = chartMode === "score";
  const values = isScoreMode ? scores : ranks;

  const minimumValue = Math.min(...values);
  const maximumValue = Math.max(...values);
  const valueRange = maximumValue - minimumValue;

  const padding = valueRange === 0
    ? Math.max(minimumValue * 0.1, 1)
    : valueRange * 0.12;

  let chartMinimum;
  let chartMaximum;
  let stepSize;

  if (isScoreMode) {
    chartMinimum = Math.max(0, Math.floor(minimumValue - padding));
    chartMaximum = Math.ceil(maximumValue + padding);
    stepSize = undefined;
  } else if (rankScaleZoom === "default") {
    // Default rank scaling with dynamic step size (10% of max value, whole numbers only)
    chartMinimum = Math.max(1, Math.floor(minimumValue - padding));
    chartMaximum = Math.ceil(maximumValue + padding);
    // Calculate step size as 10% of the max (highest rank), rounded to nearest whole number
    stepSize = Math.max(1, Math.round(chartMaximum * 0.1));
  } else {
    // Constrained zoom levels with specific step sizes
    const zoomRanges = {
      "0-10": { min: 0, max: 10, step: 1 },
      "0-25": { min: 0, max: 25, step: 5 },
      "0-50": { min: 0, max: 50, step: 10 },
      "0-100": { min: 0, max: 100, step: 10 }
    };

    const range = zoomRanges[rankScaleZoom];
    chartMinimum = range.min;
    chartMaximum = range.max;
    stepSize = range.step;
  }

  // Plugin to draw vertical lines and year labels at year boundaries
  const yearBoundaryPlugin = {
    id: "yearBoundaryLines",
    afterDatasetsDraw(chart) {
      const ctx = chart.ctx;
      const xScale = chart.scales.x;
      const yScale = chart.scales.y;

      if (!xScale || !yScale || dateObjects.length === 0) return;

      // Get the actual data date range
      const minDate = new Date(Math.min(...dateObjects.map(d => d.getTime())));
      const maxDate = new Date(Math.max(...dateObjects.map(d => d.getTime())));
      const dateRange = maxDate.getTime() - minDate.getTime();
      const plotWidth = xScale.right - xScale.left;

      // Helper: convert a date to pixel position using linear interpolation
      const getPixelForDate = (date) => {
        const elapsed = date.getTime() - minDate.getTime();
        const fraction = elapsed / dateRange;
        return xScale.left + (fraction * plotWidth);
      };

      // Find all year boundaries
      const yearBoundaries = new Map();
      dateObjects.forEach(date => {
        const year = date.getFullYear();
        const yearStart = new Date(year, 0, 1);
        if (!yearBoundaries.has(year)) {
          yearBoundaries.set(year, yearStart);
        }
      });

      // Generate all monthly gridlines and labels
      const monthlyLines = [];
      for (let d = new Date(minDate.getFullYear(), minDate.getMonth(), 1); d <= maxDate; d.setMonth(d.getMonth() + 1)) {
        monthlyLines.push(new Date(d));
      }

      ctx.save();

      // Draw monthly gridlines (lighter)
      ctx.strokeStyle = "rgba(142, 157, 178, 0.1)";
      ctx.lineWidth = 1;
      monthlyLines.forEach(monthDate => {
        const x = getPixelForDate(monthDate);
        ctx.beginPath();
        ctx.moveTo(x, yScale.top);
        ctx.lineTo(x, yScale.bottom);
        ctx.stroke();
      });

      // Draw month labels at the bottom with responsive density
      ctx.font = "11px sans-serif";
      ctx.fillStyle = "rgba(142, 157, 178, 0.7)";
      ctx.textAlign = "center";
      ctx.textBaseline = "top";

      // Determine label density based on plot width
      // Estimate: ~40px needed per label (adjustable)
      const pixelsPerLabel = 40;
      const availableLabels = Math.floor(plotWidth / pixelsPerLabel);
      let labelInterval = 1; // show every N months

      if (availableLabels < 6) {
        // Super narrow: only Jan and July
        labelInterval = 6; // every 6 months, starting at Jan
      } else if (availableLabels < 8) {
        // Very narrow: every 4th month (Jan, May, Sep)
        labelInterval = 4;
      } else if (availableLabels < 12) {
        // Narrow: every 2nd month (Jan, Mar, May, Jul, Sep, Nov)
        labelInterval = 2;
      }
      // else: show all months (labelInterval = 1)

      monthlyLines.forEach((monthDate, index) => {
        // Only render labels at the appropriate interval
        if (index % labelInterval !== 0) return;

        const x = getPixelForDate(monthDate);
        const monthLabel = monthDate.toLocaleDateString("en-US", { month: "short" });
        ctx.fillText(monthLabel, x, yScale.bottom + 8);
      });

      // Draw year boundary lines (darker) and labels
      ctx.strokeStyle = "rgba(142, 157, 178, 0.3)";
      ctx.lineWidth = 2;
      ctx.setLineDash([5, 5]);
      ctx.font = "12px sans-serif";
      ctx.fillStyle = "rgba(142, 157, 178, 0.6)";
      ctx.textAlign = "center";
      ctx.textBaseline = "top";

      const years = Array.from(yearBoundaries.keys()).sort();

      years.forEach((year, index) => {
        if (index === 0) return; // Skip the first year

        const yearStartDate = yearBoundaries.get(year);
        const x = getPixelForDate(yearStartDate);

        if (x >= xScale.left && x <= xScale.right) {
          // Draw vertical line
          ctx.beginPath();
          ctx.moveTo(x, yScale.top);
          ctx.lineTo(x, yScale.bottom);
          ctx.stroke();

          // Draw year label inside the chart
          const labelY = yScale.top + 5;
          ctx.fillText(String(year), x, labelY);
        }
      });

      ctx.restore();
    }
  };

  if (scoreChart) {
    scoreChart.destroy();
  }

  scoreChart = new Chart(scoreChartCanvas, {
    type: "line",
    data: {
      labels: dateObjects,
      datasets: [
        {
          label: isScoreMode
            ? `${playerName} score`
            : `${playerName} rank`,
          data: values,
          borderColor: "#4d9cff",
          backgroundColor: "rgba(77, 156, 255, 0.16)",
          pointBackgroundColor: ranks.map(rank => getRankColor(rank)),
          pointBorderColor: "#fff",
          pointBorderWidth: 2,
          pointRadius: 5,
          pointHoverRadius: 7,
          borderWidth: 3,
          tension: 0.25,
          fill: true
        }
      ]
    },
    plugins: [yearBoundaryPlugin],
    options: {
      responsive: true,
      maintainAspectRatio: false,
      layout: {
        padding: {
          bottom: 25
        }
      },
      interaction: {
        intersect: false,
        mode: "index"
      },
      plugins: {
        legend: {
          labels: {
            color: "#c1ccdb"
          }
        },
        tooltip: {
          callbacks: {
            label: context => {
              const index = context.dataIndex;

              if (isScoreMode) {
                return `Score: ${formatScore(scores[index])} · Rank: ${formatRank(ranks[index])}`;
              }

              return `Rank: ${formatRank(ranks[index])} · Score: ${formatScore(scores[index])}`;
            }
          }
        }
      },
      scales: {
        x: {
          type: "time",
          time: {
            unit: "month",
            displayFormats: {
              month: "MMM"
            },
            tooltipFormat: "MMM d, yyyy"
          },
          ticks: {
            display: false
          },
          grid: {
            display: false
          }
        },
        y: {
          min: chartMinimum,
          max: chartMaximum,
          reverse: !isScoreMode,
          ticks: {
            color: "#8e9db2",
            stepSize: isScoreMode ? undefined : stepSize,
            precision: isScoreMode ? undefined : 0,
            callback: value => {
              if (!Number.isInteger(value)) {
                return "";
              }

              return isScoreMode
                ? formatScore(value)
                : formatRank(value);
            }
          },
          grid: {
            color: "rgba(142, 157, 178, 0.14)"
          }
        }
      }
    }
  });

  scoreChartContainer.classList.remove("hidden");

  // Show fallback message if we auto-recovered from insufficient zoom data
  if (chartStatus) {
    if (showZoomFallbackMessage) {
      chartStatus.textContent =
        "Not enough data in that range. Showing all available data.";
    } else {
      chartStatus.textContent = "";
    }
  }

  if (chartTitle) {
    chartTitle.textContent = isScoreMode
      ? "Score over time"
      : "Rank over time";
  }

  if (chartStatus) {
    chartStatus.textContent =
      `${matches.length} recorded points`;
  }

  updateChartToggleButtons();
}

function hideScoreChart() {
  if (scoreChart) {
    scoreChart.destroy();
    scoreChart = null;
  }

  if (scoreChartContainer) {
    scoreChartContainer.classList.add("hidden");
  }

  if (chartStatus) {
    chartStatus.textContent = "";
  }
}

function refreshFocusedChart() {
  const searchTerm = playerSearch.value.trim().toLowerCase();

  if (searchTerm.length === 0 || allLeaderboards.length === 0) {
    return;
  }

  const allEntries = [];

  allLeaderboards.forEach(leaderboard => {
    leaderboard.entries.forEach(entry => {
      allEntries.push({
        date: leaderboard.date,
        rank: entry.rank,
        player: entry.player,
        score: entry.score
      });
    });
  });

  const matchingNames = [
    ...new Set(
      allEntries
        .filter(entry =>
          entry.player.toLowerCase().includes(searchTerm)
        )
        .map(entry => entry.player)
    )
  ];

  if (matchingNames.length === 0) {
    return;
  }

  const focusedPlayer = chooseFocusedPlayer(
    matchingNames,
    searchTerm
  );

  const matches = allEntries
    .filter(entry => entry.player === focusedPlayer)
    .sort((a, b) => a.date.localeCompare(b.date));

  renderScoreChart(focusedPlayer, matches);
}

function updateChartToggleButtons() {
  if (!scoreChartButton || !rankChartButton) {
    return;
  }

  scoreChartButton.classList.toggle(
    "active",
    chartMode === "score"
  );

  rankChartButton.classList.toggle(
    "active",
    chartMode === "rank"
  );

  // Show/hide the rank scale zoom dropdown based on chart mode
  if (rankScaleZoomSelect) {
    if (chartMode === "rank") {
      rankScaleZoomSelect.classList.remove("hidden");
      rankScaleZoomSelect.value = rankScaleZoom;
    } else {
      rankScaleZoomSelect.classList.add("hidden");
    }
  }
}

scoreChartButton.addEventListener("click", () => {
  chartMode = "score";
  refreshFocusedChart();
});

rankChartButton.addEventListener("click", () => {
  chartMode = "rank";
  rankScaleZoom = "default";
  refreshFocusedChart();
});

rankScaleZoomSelect.addEventListener("change", (event) => {
  rankScaleZoom = event.target.value;
  refreshFocusedChart();
});

if (timeRangeZoomSelect) {
  timeRangeZoomSelect.addEventListener("change", (event) => {
    timeRangeZoom = event.target.value;
    refreshFocusedChart();
  });
}

/* -------------------------------------------------------------------------
   10. EVENT LISTENERS
   Everything below wires up clicks/changes on the page to the functions
   defined above. If a button/dropdown seems "dead", check here first to
   confirm it has a listener attached to it.
   ------------------------------------------------------------------------- */
if (dataFilterSelect) {
  dataFilterSelect.addEventListener("change", (event) => {
    dataFilterMode = event.target.value;
    refreshFocusedChart();
  });
} else {
  console.warn("dataFilterSelect element not found in DOM");
}

dateSelect.addEventListener("change", event => {
  const selectedDate = event.target.value;
  currentDateIndex = availableDates.indexOf(selectedDate);
  loadLeaderboard(selectedDate);
});

if (dateFormatSelect) {
  // Reflect the restored preference in the dropdown as soon as the page loads.
  dateFormatSelect.value = dateFormatMode;

  dateFormatSelect.addEventListener("change", event => {
    dateFormatMode = event.target.value;
    localStorage.setItem("dateFormatMode", dateFormatMode);
    refreshDateFormatting();
  });
}

// "Jump to..." buttons in the floating date-format widget - simple smooth
// scrolls to the page's main sections, handy on long snapshot pages.
function scrollToElementById(elementId) {
  const element = document.getElementById(elementId);
  if (element) {
    element.scrollIntoView({ behavior: "smooth", block: "start" });
  }
}

if (floatingToolsToggle) {
  floatingToolsToggle.addEventListener("click", () => {
    const isExpanded = floatingToolsToggle.getAttribute("aria-expanded") === "true";
    floatingToolsToggle.setAttribute("aria-expanded", String(!isExpanded));
    dateFormatFloater.classList.toggle("collapsed", isExpanded);
  });
}

if (jumpTopButton) {
  jumpTopButton.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });
}

if (jumpSearchButton) {
  jumpSearchButton.addEventListener("click", () => {
    scrollToElementById(seasonalView.classList.contains("hidden")
      ? "search-card"
      : "seasonal-search-card");
  });
}

if (jumpControlsButton) {
  jumpControlsButton.addEventListener("click", () => {
    scrollToElementById(seasonalView.classList.contains("hidden")
      ? "controls-card"
      : "seasonal-controls-card");
  });
}

if (jumpLeaderboardButton) {
  jumpLeaderboardButton.addEventListener("click", () => {
    scrollToElementById(seasonalView.classList.contains("hidden")
      ? "leaderboard-card"
      : "seasonal-leaderboard-card");
  });
}

allTimeViewButton.addEventListener("click", () => setLeaderboardView(false));
seasonalViewButton.addEventListener("click", () => setLeaderboardView(true));
seasonalPlayerSearch.addEventListener("input", () => {
  searchSeasonalPlayer(seasonalPlayerSearch.value);
});
seasonalClearSearchButton.addEventListener("click", () => {
  seasonalPlayerSearch.value = "";
  searchSeasonalPlayer("");
});

if (seasonalSubmitScoreButton) {
  seasonalSubmitScoreButton.addEventListener("click", () => {
    resetSeasonalSubmitModal();
    seasonalSubmitModal?.classList.remove("hidden");
  });
}

if (closeSeasonalSubmitModalButton) {
  closeSeasonalSubmitModalButton.addEventListener("click", () => {
    closeSeasonalSubmitModal();
  });
}

if (seasonalSubmitModal) {
  seasonalSubmitModal.addEventListener("click", event => {
    if (event.target.classList.contains("modal-backdrop")) {
      closeSeasonalSubmitModal();
    }
  });
}

if (seasonalSubmitLookupForm) {
  seasonalSubmitLookupForm.addEventListener("submit", async event => {
    event.preventDefault();
    const eid = seasonalSubmitEidInput.value.trim().toUpperCase();
    seasonalSubmitEidInput.value = eid;
    if (!/^EI\d{16,20}$/.test(eid)) {
      setSeasonalSubmitStatus("Enter a valid EggInc ID (EI followed by 16–20 digits).", "error");
      return;
    }

    seasonalSubmitLookupButton.disabled = true;
    seasonalSubmitPreview.classList.add("hidden");
    setSeasonalSubmitStatus("Looking up your seasonal results...", "status");
    try {
      const { player, results } = await fetchSeasonalEidResults(eid);
      cachedSeasonalSubmitResults = { eid, player, results };
      renderSeasonalSubmitPreview(player, results);
      if (seasonalSaveEidCheckbox.checked) {
        addSavedEid(eid);
        updateSavedEidUsername(eid, player);
      }
      setSeasonalSubmitStatus("Preview only: nothing is published unless you confirm below.", "status");
      seasonalSubmitConfirmButton.disabled = false;
    } catch (error) {
      setSeasonalSubmitStatus(error.message, "status error");
    } finally {
      seasonalSubmitLookupButton.disabled = false;
    }
  });
}

async function fetchSeasonalEidResults(eid) {
  const apiBase = "https://ei_worker.tylertms.workers.dev";
  const nameResponse = await fetch(`${apiBase}/player_summary?eid=${encodeURIComponent(eid)}`);
  if (!nameResponse.ok) {
    throw new Error(`Could not look up the player name (HTTP ${nameResponse.status}).`);
  }
  const nameData = await nameResponse.json();
  const player = typeof nameData.user_name === "string" ? nameData.user_name.trim() : "";
  if (nameData.error || !player) {
    throw new Error("Could not determine the player's name from that EggInc ID.");
  }

  const infoResponse = await fetch(`${apiBase}/leaderboard_info`);
  if (!infoResponse.ok) {
    throw new Error(`Could not load seasonal leaderboard scopes (HTTP ${infoResponse.status}).`);
  }
  const info = await infoResponse.json();
  if (!Array.isArray(info.seasonsList)) {
    throw new Error("The seasonal leaderboard catalog has an invalid format.");
  }
  const allTimeScope = String(info.allTimeScope || "ALL_TIME").toLowerCase();
  const seasons = info.seasonsList.filter(season =>
    season && typeof season.scope === "string" && /^[a-zA-Z0-9_-]+$/.test(season.scope.trim()) &&
    season.scope.trim().toLowerCase() !== allTimeScope &&
    season.scope.trim().toLowerCase() !== "all_time" &&
    typeof season.name === "string" && season.name.trim()
  );
  if (seasons.length === 0 || seasons.length > 64) {
    throw new Error("The seasonal leaderboard catalog has no valid scopes or exceeds the supported limit.");
  }

  const results = await Promise.all(seasons.map(async season => {
    const url = new URL(`${apiBase}/leaderboard`);
    url.searchParams.set("eid", eid);
    url.searchParams.set("scope", season.scope.trim());
    url.searchParams.set("grade", "5");
    const response = await fetch(url);
    if (!response.ok) {
      throw new Error(`Seasonal lookup failed for ${season.name} (HTTP ${response.status}).`);
    }
    const data = await response.json();
    const rankValue = data.rank;
    const scoreValue = data.score;
    const rank = rankValue === null || rankValue === undefined || rankValue === "" ? NaN : Number(rankValue);
    const score = scoreValue === null || scoreValue === undefined || scoreValue === "" ? NaN : Number(scoreValue);
    if (!Number.isSafeInteger(rank) || rank < 1 || !Number.isFinite(score) || score < 0) {
      return { scope: season.scope.trim(), name: season.name.trim(), rank: null, score: null };
    }
    return {
      scope: season.scope.trim(),
      name: season.name.trim(),
      rank: String(rank),
      score: String(scoreValue)
    };
  }));

  if (!results.some(result => result.rank !== null)) {
    throw new Error("No seasonal rankings were found for this player.");
  }
  return { player, results };
}

if (seasonalSubmitConfirmButton) {
  seasonalSubmitConfirmButton.addEventListener("click", async () => {
    if (!cachedSeasonalSubmitResults) return;
    seasonalSubmitConfirmButton.disabled = true;
    seasonalSubmitAgainButton.disabled = true;
    seasonalSubmitCancelButton.disabled = true;
    setSeasonalSubmitStatus("Submitting your previewed seasonal results...", "status");
    try {
      const response = await fetch(SEASONAL_SUBMIT_WORKER_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          action: "confirm",
          eid: cachedSeasonalSubmitResults.eid,
          player: cachedSeasonalSubmitResults.player,
          results: cachedSeasonalSubmitResults.results
        })
      });
      const result = await response.json();
      if (!response.ok || !result.ok) {
        throw new Error(result.error || "Could not submit seasonal results.");
      }
      cachedSeasonalSubmitResults = null;
      setSeasonalSubmitStatus(`Seasonal results for ${result.player} were submitted.`, "status success");
      seasonalSubmitPreview.classList.add("hidden");
      result.results.filter(entry => entry.rank !== null).forEach(entry => {
        const row = {
          scope: entry.scope,
          seasonName: entry.name,
          rank: entry.rank,
          player: result.player,
          score: entry.score,
          source: "submission"
        };
        const existingIndex = seasonalSubmissions.findIndex(item =>
          item.scope === row.scope && resolvePlayerName(item.player).toLowerCase() === row.player.toLowerCase()
        );
        if (existingIndex >= 0) seasonalSubmissions[existingIndex] = row;
        else seasonalSubmissions.push(row);
      });
      if (seasonalDataLoaded) {
        renderSeasonalLeaderboard(currentSeasonalScope || seasonalCatalog?.currentScope);
        if (seasonalPlayerSearch.value.trim()) searchSeasonalPlayer(seasonalPlayerSearch.value);
      }
    } catch (error) {
      setSeasonalSubmitStatus(error.message, "status error");
    } finally {
      seasonalSubmitConfirmButton.disabled = false;
      seasonalSubmitAgainButton.disabled = false;
      seasonalSubmitCancelButton.disabled = false;
    }
  });
}

if (seasonalSubmitAgainButton) {
  seasonalSubmitAgainButton.addEventListener("click", resetSeasonalSubmitLookup);
}

if (seasonalSubmitCancelButton) {
  seasonalSubmitCancelButton.addEventListener("click", closeSeasonalSubmitModal);
}

previousButton.addEventListener("click", () => {
  if (currentDateIndex > 0) {
    currentDateIndex -= 1;

    const date = availableDates[currentDateIndex];
    dateSelect.value = date;
    loadLeaderboard(date);
  }
});

nextButton.addEventListener("click", () => {
  if (currentDateIndex < availableDates.length - 1) {
    currentDateIndex += 1;

    const date = availableDates[currentDateIndex];
    dateSelect.value = date;
    loadLeaderboard(date);
  }
});

playerSearch.addEventListener("input", searchPlayers);

/* -------------------------------------------------------------------------
   "Saved EggInc IDs" - lets a visitor remember one or more EIDs on their own
   device (localStorage only, never sent anywhere except the existing
   lookup/confirm calls) so they can quickly re-submit for multiple accounts
   without retyping the ID each time. Loosely modeled after the "recent IDs"
   pill list used by wasmegg-carpet/egg.
   ------------------------------------------------------------------------- */
const SAVED_EIDS_STORAGE_KEY = "savedEids";
const SAVED_EIDS_MAX = 10;

function getSavedEids() {
  try {
    const raw = localStorage.getItem(SAVED_EIDS_STORAGE_KEY);
    const parsed = raw ? JSON.parse(raw) : {};
    return parsed && typeof parsed === "object" ? parsed : {};
  } catch {
    return {};
  }
}

function setSavedEids(eids) {
  localStorage.setItem(SAVED_EIDS_STORAGE_KEY, JSON.stringify(eids));
}

function addSavedEid(eid) {
  const eids = getSavedEids();

  if (!eids[eid]) {
    eids[eid] = {};

    const keys = Object.keys(eids);
    if (keys.length > SAVED_EIDS_MAX) {
      // Evict the oldest entry without a nickname/username first; fall back
      // to the very oldest entry if every saved EID already has a name.
      const unnamedKey = keys.find(key => !eids[key].nickname && !eids[key].username);
      delete eids[unnamedKey ?? keys[0]];
    }
  }

  setSavedEids(eids);
  renderSavedEids();
  renderSeasonalSavedEids();
}

function removeSavedEid(eid) {
  const eids = getSavedEids();
  delete eids[eid];
  setSavedEids(eids);
  renderSavedEids();
  renderSeasonalSavedEids();
}

function updateSavedEidUsername(eid, username) {
  const eids = getSavedEids();
  if (!eids[eid] || !username || eids[eid].username === username) {
    return;
  }
  eids[eid] = { ...eids[eid], username };
  setSavedEids(eids);
  renderSavedEids();
  renderSeasonalSavedEids();
}

function savedEidDisplayName(eid, entry) {
  return (entry && (entry.nickname || entry.username)) || eid;
}

function renderSavedEids() {
  renderSavedEidList(savedEidsWrapper, savedEidsList, submitEidInput);
}

function renderSeasonalSavedEids() {
  renderSavedEidList(seasonalSavedEidsWrapper, seasonalSavedEidsList, seasonalSubmitEidInput);
}

function renderSavedEidList(wrapper, list, input) {
  if (!wrapper || !list) return;

  const entries = Object.entries(getSavedEids());
  list.innerHTML = "";

  if (entries.length === 0) {
    wrapper.classList.add("hidden");
    return;
  }

  wrapper.classList.remove("hidden");

  entries.forEach(([eid, entry]) => {
    const pill = document.createElement("span");
    pill.className = "saved-eid-pill";
    if (input?.value.trim().toUpperCase() === eid) {
      pill.classList.add("active");
    }

    const editButton = document.createElement("button");
    editButton.type = "button";
    editButton.className = "saved-eid-edit";
    editButton.setAttribute("aria-label", "Rename");
    editButton.textContent = "✎";
    editButton.addEventListener("click", () => {
      const name = prompt("Enter a name for this ID:", entry.nickname || entry.username || "");
      if (name === null) return;
      const eids = getSavedEids();
      if (!eids[eid]) return;
      eids[eid] = { ...eids[eid], nickname: name || undefined };
      setSavedEids(eids);
      renderSavedEids();
      renderSeasonalSavedEids();
    });
    pill.appendChild(editButton);

    const nameSpan = document.createElement("button");
    nameSpan.type = "button";
    nameSpan.className = "saved-eid-pill-name";
    nameSpan.textContent = savedEidDisplayName(eid, entry);
    nameSpan.title = eid;
    nameSpan.addEventListener("click", () => {
      if (!input) return;
      input.value = eid;
      renderSavedEids();
      renderSeasonalSavedEids();
      input.focus();
    });
    pill.appendChild(nameSpan);

    const removeButton = document.createElement("button");
    removeButton.type = "button";
    removeButton.className = "saved-eid-remove";
    removeButton.setAttribute("aria-label", "Forget this ID");
    removeButton.textContent = "\u00d7";
    removeButton.addEventListener("click", () => removeSavedEid(eid));
    pill.appendChild(removeButton);
    list.appendChild(pill);
  });
}

/* -------------------------------------------------------------------------
   "Submit your ranking" modal - opened via the "Submit Your Score" button.
   Looks up the visitor's All Time entry in the browser and sends the EID and
   prefetched public data to the Cloudflare Worker (see SUBMIT_WORKER_URL and
   worker/README.md) in two steps:

     1. "Look up" runs a read-only preview - the browser fetches the player's
        name/rank/score and the Worker checks rate-limit status.
     2. If the visitor clicks "Confirm & Submit", only THEN does the Worker
        actually publish the result to the leaderboard data.

   Closing the modal (via Cancel, the X button, or clicking the backdrop)
   without confirming never publishes anything.
   ------------------------------------------------------------------------- */
function resetSubmitModal() {
  submitEidInput.value = "";
  submitStatus.textContent = "";
  submitStatus.className = "status";
  submitPreview.classList.add("hidden");
  if (submitLookupSection) {
    submitLookupSection.classList.remove("hidden");
  }
  submitLookupButton.disabled = false;
  if (submitPreviewLastSeen) {
    submitPreviewLastSeen.textContent = "";
    submitPreviewLastSeen.classList.add("hidden");
    submitPreviewLastSeen.classList.remove("nudge-warning");
  }
  renderSavedEids();
}

/* -------------------------------------------------------------------------
   "Before you dive in" disclaimer modal - shown once per visitor on page
   load to explain this is an AI-assisted hobby project, unless they've
   previously clicked "Don't show again" (remembered via localStorage).
   ------------------------------------------------------------------------- */
const DISCLAIMER_DISMISSED_KEY = "disclaimerDismissed";

function closeDisclaimerModal() {
  if (!disclaimerModal) return;
  disclaimerModal.classList.add("hidden");
}

function maybeShowDisclaimerModal() {
  if (!disclaimerModal) return;
  if (localStorage.getItem(DISCLAIMER_DISMISSED_KEY) === "true") return;
  disclaimerModal.classList.remove("hidden");
}

if (closeDisclaimerModalButton) {
  closeDisclaimerModalButton.addEventListener("click", closeDisclaimerModal);
}

if (disclaimerCloseButton) {
  disclaimerCloseButton.addEventListener("click", closeDisclaimerModal);
}

if (disclaimerDontShowAgainButton) {
  disclaimerDontShowAgainButton.addEventListener("click", () => {
    localStorage.setItem(DISCLAIMER_DISMISSED_KEY, "true");
    closeDisclaimerModal();
  });
}

if (disclaimerModal) {
  disclaimerModal.addEventListener("click", event => {
    if (event.target.classList.contains("modal-backdrop")) {
      closeDisclaimerModal();
    }
  });
}

maybeShowDisclaimerModal();

function openSubmitModal() {
  if (!submitModal) return;
  resetSubmitModal();
  submitModal.classList.remove("hidden");
}


function closeSubmitModal() {
  if (!submitModal) return;
  submitModal.classList.add("hidden");
  // Clear cached data when closing
  cachedSubmitData = null;
}

if (submitScoreButton) {
  submitScoreButton.addEventListener("click", openSubmitModal);
}

if (closeSubmitModalButton) {
  closeSubmitModalButton.addEventListener("click", closeSubmitModal);
}

if (submitModal) {
  submitModal.addEventListener("click", event => {
    if (event.target.classList.contains("modal-backdrop")) {
      closeSubmitModal();
    }
  });
}

if (submitEidInput) {
  submitEidInput.addEventListener("input", () => {
    renderSavedEids();
    renderSeasonalSavedEids();
  });
}

if (seasonalSubmitEidInput) {
  seasonalSubmitEidInput.addEventListener("input", renderSeasonalSavedEids);
}

if (submitLookupForm) {
  submitLookupForm.addEventListener("submit", async event => {
    event.preventDefault();

    const eid = submitEidInput.value.trim().toUpperCase();
    submitEidInput.value = eid;

    if (!eid) {
      submitStatus.textContent = "Please enter your EggInc ID.";
      submitStatus.className = "status error";
      return;
    }

    submitLookupButton.disabled = true;
    submitStatus.textContent = "Looking up your ranking...";
    submitStatus.className = "status";
    submitPreview.classList.add("hidden");

    try {
      // STEP 1: Fetch player data from ei_worker directly in the browser
      const eiWorkerResponse = await fetch(
        `https://ei_worker.tylertms.workers.dev/leaderboard?eid=${encodeURIComponent(eid)}&scope=ALL_TIME&grade=5`
      );

      if (!eiWorkerResponse.ok) {
        throw new Error("Failed to look up your ranking. Please try again.");
      }

      const eiWorkerData = await eiWorkerResponse.json();

      if (!eiWorkerData.rank || !eiWorkerData.score) {
        throw new Error("You're not currently ranked on the leaderboard.");
      }

      // STEP 2: Also get player name from player_summary
      const playerSummaryResponse = await fetch(
        `https://ei_worker.tylertms.workers.dev/player_summary?eid=${encodeURIComponent(eid)}`
      );

      if (!playerSummaryResponse.ok) {
        throw new Error("Failed to get your player name. Please try again.");
      }

      const playerSummaryData = await playerSummaryResponse.json();
      const playerName = playerSummaryData.user_name;

      if (!playerName) {
        throw new Error("Could not determine your player name.");
      }

      // STEP 3: Send the pre-fetched data to your worker
      const response = await fetch(SUBMIT_WORKER_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          eid: eid,
          action: "preview",
          player: playerName,
          rank: String(eiWorkerData.rank),
          score: String(eiWorkerData.score)
        })
      });

      const result = await response.json();

      if (!response.ok || !result.ok) {
        throw new Error(result.error || "Something went wrong. Please try again.");
      }

      // Save the prefetched data for the confirm action
      cachedSubmitData = {
        player: playerName,
        rank: String(eiWorkerData.rank),
        score: String(eiWorkerData.score)
      };

      submitPreviewPlayer.textContent = result.player;
      submitPreviewRank.textContent = formatRank(result.rank);
      submitPreviewScore.textContent = formatScore(result.score);
      renderSubmitPreviewLastSeen(result.player);

      if (!saveEidCheckbox || saveEidCheckbox.checked) {
        addSavedEid(eid);
        updateSavedEidUsername(eid, result.player);
      }

      submitStatus.textContent = result.alreadySubmittedToday
        ? "Here's your current ranking. Note: you've already submitted today, so confirming again will be blocked until tomorrow."
        : "Here's your current ranking. Confirm below to add it to the leaderboard.";
      submitStatus.className = "status";

      if (submitLookupSection) {
        submitLookupSection.classList.add("hidden");
      }
      submitPreview.classList.remove("hidden");
    } catch (error) {
      submitStatus.textContent = error.message;
      submitStatus.className = "status error";
    } finally {
      submitLookupButton.disabled = false;
    }
  });
}

if (submitConfirmButton) {
  submitConfirmButton.addEventListener("click", async () => {
    const eid = submitEidInput.value.trim().toUpperCase();

    submitConfirmButton.disabled = true;
    submitCancelButton.disabled = true;
    submitStatus.textContent = "Submitting...";
    submitStatus.className = "status";

    try {
      // Send the cached pre-fetched data along with the confirm action
      const response = await fetch(SUBMIT_WORKER_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          eid,
          action: "confirm",
          player: cachedSubmitData?.player,
          rank: cachedSubmitData?.rank,
          score: cachedSubmitData?.score
        })
      });

      const result = await response.json();

      if (!response.ok || !result.ok) {
        throw new Error(result.error || "Something went wrong. Please try again.");
      }

      if (!saveEidCheckbox || saveEidCheckbox.checked) {
        addSavedEid(eid);
        updateSavedEidUsername(eid, result.player);
      }

      submitStatus.textContent =
        `Success! Added ${result.player} - rank ${result.rank}, score ${result.score}.`;
      submitStatus.className = "status success";
      submitPreview.classList.add("hidden");

      try {
        await refreshArchiveData();
        if (playerSearch.value.trim()) {
          searchPlayers();
        }
      } catch {
        // Non-fatal: the submission already succeeded, so keep the success state.
      }
    } catch (error) {
      submitStatus.textContent = error.message;
      submitStatus.className = "status error";
    } finally {
      submitConfirmButton.disabled = false;
      submitCancelButton.disabled = false;
    }
  });
}

if (submitCancelButton) {
  submitCancelButton.addEventListener("click", () => {
    closeSubmitModal();
  });
}

if (submitSearchAgainButton) {
  submitSearchAgainButton.addEventListener("click", () => {
    resetSubmitModal();
  });
}

clearSearchButton.addEventListener("click", () => {
  playerSearch.value = "";
  searchResultsBody.innerHTML = "";
  searchResultsTable.classList.add("hidden");
  if (historyHeader) {
    historyHeader.classList.add("hidden");
  }
  if (historyTableWrapper) {
    historyTableWrapper.classList.add("hidden");
  }
  playerSummary.innerHTML = "";
  playerSummary.classList.add("hidden");
  searchStatus.textContent = "";
  if (otherMatchesList) {
    otherMatchesList.innerHTML = "";
    otherMatchesList.classList.add("hidden");
  }
  hideScoreChart();
  lastSearchedPlayer = null;
  playerSearch.focus();
});

/* -------------------------------------------------------------------------
   11. FORMATTING / UTILITY HELPERS
   Small, reusable functions with no side effects (aside from
   updateNavigationButtons, which is here because it's tightly related to
   date navigation). Safe to reuse anywhere in this file.
   ------------------------------------------------------------------------- */
function updateNavigationButtons() {
  previousButton.disabled =
    currentDateIndex <= 0 || availableDates.length === 0;

  nextButton.disabled =
    currentDateIndex >= availableDates.length - 1 ||
    availableDates.length === 0;
}

// Month abbreviations used only by the "long" date format below.
const MONTH_ABBREVIATIONS = [
  "Jan", "Feb", "Mar", "Apr", "May", "Jun",
  "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"
];

function formatDate(isoDate) {
  const [year, month, day] = isoDate.split("-");

  if (dateFormatMode === "mdy") {
    return `${month}/${day}/${year}`;
  }

  if (dateFormatMode === "iso") {
    return `${year}-${month}-${day}`;
  }

  if (dateFormatMode === "long") {
    const monthName = MONTH_ABBREVIATIONS[Number(month) - 1] || month;
    return `${monthName} ${Number(day)} ${year}`;
  }

  // Default: "dmy"
  return `${day}/${month}/${year}`;
}

// Re-renders every currently visible piece of UI that shows a formatted
// date, so switching the date format toggle updates everything on screen
// immediately (instead of only new content going forward).
function refreshDateFormatting() {
  // Date dropdown option labels
  Array.from(dateSelect.options).forEach(option => {
    if (option.value) {
      option.textContent = formatDate(option.value);
    }
  });

  // Currently selected leaderboard's heading
  if (currentDateIndex >= 0) {
    selectedDateHeading.textContent = formatDate(availableDates[currentDateIndex]);
  }

  // Re-run search if a search is currently active, so the results table,
  // summary card, and chart labels all pick up the new format.
  if (playerSearch.value.trim().length > 0) {
    searchPlayers();
  }

  // Re-render open modals, if any.
  const heatmapModal = getHeatmapModal();
  if (heatmapModal && !heatmapModal.classList.contains("hidden")) {
    renderHeatmap();
  }

  const gapsModal = getGapsModal();
  if (gapsModal && !gapsModal.classList.contains("hidden")) {
    renderGapsReport();
  }
}

function getTodayIsoDate() {
  const today = new Date();

  return [
    today.getUTCFullYear(),
    String(today.getUTCMonth() + 1).padStart(2, "0"),
    String(today.getUTCDate()).padStart(2, "0")
  ].join("-");
}

function daysBetween(startIsoDate, endIsoDate) {
  const [startYear, startMonth, startDay] = startIsoDate
    .split("-")
    .map(Number);

  const [endYear, endMonth, endDay] = endIsoDate
    .split("-")
    .map(Number);

  const startUtc = Date.UTC(
    startYear,
    startMonth - 1,
    startDay
  );

  const endUtc = Date.UTC(
    endYear,
    endMonth - 1,
    endDay
  );

  return Math.max(
    0,
    Math.floor((endUtc - startUtc) / 86400000)
  );
}

function formatRank(rank) {
  const numericRank = Number(rank);

  if (Number.isFinite(numericRank)) {
    return numericRank.toLocaleString("en-US");
  }

  return escapeHtml(rank);
}

function formatScore(score) {
  const scoreText = String(score)
    .replaceAll(",", "")
    .trim();

  if (!/^\d+$/.test(scoreText)) {
    return escapeHtml(score);
  }

  return Number(scoreText).toLocaleString("en-US");
}

/* -------------------------------------------------------------------------
   7. DATA FILTERING (weekly/monthly averages + peaks)
   These functions turn raw per-day entries into weekly/monthly summaries
   for the chart's "Data" dropdown (Raw / Weekly Peak / Weekly Average /
   Monthly Peak / Monthly Average). "Peak" = best single value in the
   period, "Average" = mean of all values in the period.
   ------------------------------------------------------------------------- */
function getWeekStartDate(isoDate) {
  const [year, month, day] = isoDate.split("-").map(Number);
  const date = new Date(Date.UTC(year, month - 1, day));

  // Get the day of week (0 = Sunday)
  const dayOfWeek = date.getUTCDay();

  // Calculate days to subtract to get to Monday (1)
  const daysToMonday = dayOfWeek === 0 ? 6 : dayOfWeek - 1;

  const weekStart = new Date(date);
  weekStart.setUTCDate(date.getUTCDate() - daysToMonday);

  return [
    weekStart.getUTCFullYear(),
    String(weekStart.getUTCMonth() + 1).padStart(2, "0"),
    String(weekStart.getUTCDate()).padStart(2, "0")
  ].join("-");
}

function getMonthStartDate(isoDate) {
  const [year, month] = isoDate.split("-").map(Number);
  return `${year}-${String(month).padStart(2, "0")}-01`;
}

function groupDataByPeriod(matches, period) {
  const groups = {};

  matches.forEach(match => {
    let key;
    if (period === "weekly" || period === "weekly-peak") {
      key = getWeekStartDate(match.date);
    } else if (period === "monthly" || period === "monthly-peak") {
      key = getMonthStartDate(match.date);
    } else {
      // raw data
      return;
    }

    if (!groups[key]) {
      groups[key] = [];
    }
    groups[key].push(match);
  });

  return groups;
}

function calculateAverages(groups) {
  return Object.entries(groups)
    .map(([dateKey, entries]) => {
      const avgRank = entries.reduce((sum, e) => sum + Number(e.rank), 0) / entries.length;
      const avgScore = entries.reduce((sum, e) => 
        sum + Number(String(e.score).replaceAll(",", "").trim()), 0) / entries.length;

      // Use the first date in the period as the representative date
      return {
        date: dateKey,
        rank: Math.round(avgRank),
        score: Math.round(avgScore)
      };
    })
    .sort((a, b) => a.date.localeCompare(b.date));
}

function calculatePeaks(groups) {
  return Object.entries(groups)
    .map(([dateKey, entries]) => {
      // For rank: lower is better, so we want the minimum (best rank)
      const peakRank = Math.min(...entries.map(e => Number(e.rank)));

      // For score: higher is better, so we want the maximum (highest score)
      const peakScore = Math.max(...entries.map(e => 
        Number(String(e.score).replaceAll(",", "").trim())));

      // Use the first date in the period as the representative date
      return {
        date: dateKey,
        rank: peakRank,
        score: peakScore
      };
    })
    .sort((a, b) => a.date.localeCompare(b.date));
}

function filterMatchesByMode(matches, filterMode) {
  if (filterMode === "raw") {
    return matches;
  }

  const groups = groupDataByPeriod(matches, filterMode);

  if (filterMode === "weekly-peak" || filterMode === "monthly-peak") {
    return calculatePeaks(groups);
  }

  return calculateAverages(groups);
}

function escapeHtml(value) {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}

/* -------------------------------------------------------------------------
   APP STARTUP
   initialize() runs once, right when the page loads (see bottom of file),
   and kicks off everything: loading aliases, dates, all leaderboard data,
   and the heatmap's data map.
   ------------------------------------------------------------------------- */
async function initialize() {
  await loadPlayerAliases();
  await loadDates();

  try {
    await loadAllLeaderboards();

    updateChartToggleButtons();

    if (typeof buildHeatmapDataMap === 'function') {
      buildHeatmapDataMap();
    }
  } catch (error) {
    searchStatus.textContent = error.message;
  }
}

async function refreshArchiveData() {
  await loadDates();
  await loadAllLeaderboards();
  updateChartToggleButtons();
  if (typeof buildHeatmapDataMap === 'function') {
    buildHeatmapDataMap();
  }
}

function buildHeatmapDataMap() {
  dateEntryCountMap = {};
  availableDates.forEach(date => {
    dateEntryCountMap[date] = 0;
  });

  allLeaderboards.forEach(leaderboard => {
    if (dateEntryCountMap[leaderboard.date] !== undefined) {
      dateEntryCountMap[leaderboard.date] = leaderboard.entries.length;
    }
  });
}

function openHeatmapModal() {
  const modal = getHeatmapModal();
  if (!modal) {
    console.error("Heatmap modal element not found");
    return;
  }
  modal.classList.remove("hidden");
  renderHeatmap();
}

function closeHeatmapModalFunc() {
  const modal = getHeatmapModal();
  if (!modal) {
    console.error("Heatmap modal element not found");
    return;
  }
  modal.classList.add("hidden");
}

/* -------------------------------------------------------------------------
   8. HEATMAP MODAL - rendering
   renderHeatmap() builds one calendar-style "month" block per month in the
   data range, coloring each day by how many entries were recorded that day
   (see getHeatmapColor for the color scale).
   ------------------------------------------------------------------------- */
function renderHeatmap() {
  const grid = getHeatmapGrid();
  const legend = getHeatmapLegend();
  const status = getHeatmapStatus();

  if (!grid || !legend || !status) {
    console.error("Heatmap elements not found");
    return;
  }

  grid.innerHTML = "";
  legend.innerHTML = "";
  status.textContent = "";

  if (availableDates.length === 0) {
    status.textContent = "No dates available.";
    return;
  }

  const minDate = new Date(availableDates[0]);
  const maxDate = new Date(availableDates[availableDates.length - 1]);

  const counts = Object.values(dateEntryCountMap).filter(c => c > 0);
  const maxCount = counts.length > 0 ? Math.max(...counts) : 1;
  const minCount = counts.length > 0 ? Math.min(...counts) : 0;

  renderLegend(minCount, maxCount);
  renderMonthsByWeeks(minDate, maxDate, maxCount);

  status.textContent = `Coverage: ${availableDates.length} snapshots recorded from ${formatDate(availableDates[0])} to ${formatDate(availableDates[availableDates.length - 1])}`;
}

function renderLegend(minCount, maxCount) {
  const levels = [
    { label: "No data", value: 0, color: "#4b5563" },
    { label: "1-25 entries", value: 1, color: "#ef4444" },
    { label: "26-50 entries", value: 26, color: "#eab308" },
    { label: "51-99 entries", value: 51, color: "#22c55e" },
    { label: "100+ entries", value: 100, color: "#06b6d4" }
  ];

  const legendHtml = levels
    .map(level => `
      <div class="legend-item">
        <div class="legend-color" style="background: ${level.color};"></div>
        <span>${level.label}</span>
      </div>
    `)
    .join("");

  const legend = getHeatmapLegend();
  if (legend) {
    legend.innerHTML = legendHtml;
  }
}

function renderMonthsByWeeks(minDate, maxDate, maxCount) {
  const currentDate = new Date(minDate);

  while (currentDate <= maxDate) {
    const year = currentDate.getFullYear();
    const month = currentDate.getMonth();

    renderMonth(year, month, maxCount);

    currentDate.setMonth(currentDate.getMonth() + 1);
  }
}

function renderMonth(year, month, maxCount) {
  const monthDiv = document.createElement("div");
  monthDiv.className = "heatmap-month";

  const monthName = new Date(year, month, 1).toLocaleString("en-US", {
    month: "long",
    year: "numeric"
  });

  const monthTitle = document.createElement("div");
  monthTitle.className = "heatmap-month-title";
  monthTitle.textContent = monthName;
  monthDiv.appendChild(monthTitle);

  const weeksContainer = document.createElement("div");
  weeksContainer.className = "heatmap-week-container";

  const firstDayOfMonth = new Date(year, month, 1);
  const lastDayOfMonth = new Date(year, month + 1, 0);
  const daysInMonth = lastDayOfMonth.getDate();

  // Get the day of week for the first day (0 = Sunday)
  const firstDayOfWeek = firstDayOfMonth.getDay();

  let currentWeek = null;
  let dayOfWeekCounter = firstDayOfWeek;

  // Add padding days from previous month
  if (firstDayOfWeek > 0) {
    currentWeek = document.createElement("div");
    currentWeek.className = "heatmap-week";

    for (let i = 0; i < firstDayOfWeek; i++) {
      const emptyDiv = document.createElement("div");
      emptyDiv.className = "heatmap-day heatmap-day-empty";
      emptyDiv.style.setProperty("--heatmap-color", "#1a1a1a");
      currentWeek.appendChild(emptyDiv);
    }
    dayOfWeekCounter = firstDayOfWeek;
  }

  // Add actual days of the month
  for (let day = 1; day <= daysInMonth; day++) {
    if (!currentWeek) {
      currentWeek = document.createElement("div");
      currentWeek.className = "heatmap-week";
      dayOfWeekCounter = 0;
    }

    const dayDiv = document.createElement("div");
    dayDiv.className = "heatmap-day";

    // Create date string in YYYY-MM-DD format using local date
    const d = new Date(year, month, day);
    const dateStr = `${year}-${String(month + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
    const count = dateEntryCountMap[dateStr] || 0;
    const color = getHeatmapColor(count, maxCount);

    dayDiv.style.setProperty("--heatmap-color", color);
    dayDiv.setAttribute("data-tooltip", `${formatDate(dateStr)}: ${count} entries`);
    dayDiv.title = `${formatDate(dateStr)}: ${count} entries`;

    currentWeek.appendChild(dayDiv);
    dayOfWeekCounter++;

    if (dayOfWeekCounter === 7) {
      weeksContainer.appendChild(currentWeek);
      currentWeek = null;
      dayOfWeekCounter = 0;
    }
  }

  // Add padding days from next month
  if (currentWeek) {
    while (dayOfWeekCounter < 7) {
      const emptyDiv = document.createElement("div");
      emptyDiv.className = "heatmap-day heatmap-day-empty";
      emptyDiv.style.setProperty("--heatmap-color", "#1a1a1a");
      currentWeek.appendChild(emptyDiv);
      dayOfWeekCounter++;
    }
    weeksContainer.appendChild(currentWeek);
  }

  monthDiv.appendChild(weeksContainer);

  const grid = getHeatmapGrid();
  if (grid) {
    grid.appendChild(monthDiv);
  }
}

function getHeatmapColor(count, maxCount) {
  if (count === 0) return "#4b5563";      // Dark Grey
  if (count <= 25) return "#ef4444";      // Red
  if (count <= 50) return "#eab308";      // Yellow
  if (count <= 99) return "#22c55e";      // Green
  return "#06b6d4";                       // Aqua (100+)
}

/* -------------------------------------------------------------------------
   9. GAPS MODAL - analysis
   buildGapsList() looks for stretches of 14+ days with no recorded
   snapshot between two known dates, and reports them as "gaps".
   ------------------------------------------------------------------------- */
function buildGapsList() {
  if (availableDates.length === 0) {
    return [];
  }

  const gaps = [];
  const sortedDates = availableDates.slice().sort();
  const minGapDays = 14;

  for (let i = 0; i < sortedDates.length - 1; i++) {
    const currentDate = new Date(sortedDates[i]);
    const nextDate = new Date(sortedDates[i + 1]);

    // Calculate difference in days
    const diffTime = nextDate - currentDate;
    const diffDays = Math.floor(diffTime / (1000 * 60 * 60 * 24));

    // Only include gaps of 14 days or longer
    if (diffDays >= minGapDays) {
      const gapStartDate = new Date(currentDate);
      gapStartDate.setDate(gapStartDate.getDate() + 1);

      const gapEndDate = new Date(nextDate);
      gapEndDate.setDate(gapEndDate.getDate() - 1);

      gaps.push({
        startDate: formatDate(gapStartDate.toISOString().split('T')[0]),
        endDate: formatDate(gapEndDate.toISOString().split('T')[0]),
        durationDays: diffDays - 1,
        rawStartDate: gapStartDate.toISOString().split('T')[0],
        rawEndDate: gapEndDate.toISOString().split('T')[0]
      });
    }
  }

  // Sort gaps by duration (longest first)
  gaps.sort((a, b) => b.durationDays - a.durationDays);

  return gaps;
}

function openGapsModal() {
  const modal = getGapsModal();
  if (!modal) {
    console.error("Gaps modal element not found");
    return;
  }
  modal.classList.remove("hidden");
  renderGapsReport();
}

function closeGapsModalFunc() {
  const modal = getGapsModal();
  if (!modal) {
    console.error("Gaps modal element not found");
    return;
  }
  modal.classList.add("hidden");
}

function renderGapsReport() {
  const list = getGapsList();
  const status = getGapsStatus();

  if (!list || !status) {
    console.error("Gaps list or status element not found");
    return;
  }

  list.innerHTML = "";
  const gaps = buildGapsList();

  if (gaps.length === 0) {
    status.textContent = "No data gaps detected — archive is complete!";
    return;
  }

  gaps.forEach((gap) => {
    const gapItem = document.createElement("div");
    gapItem.className = "gap-item";

    const dateRangeDiv = document.createElement("div");
    dateRangeDiv.className = "gap-date-range";

    const startSpan = document.createElement("span");
    startSpan.textContent = gap.startDate;

    const arrowSpan = document.createElement("span");
    arrowSpan.className = "gap-arrow";
    arrowSpan.textContent = "→";

    const endSpan = document.createElement("span");
    endSpan.textContent = gap.endDate;

    dateRangeDiv.appendChild(startSpan);
    dateRangeDiv.appendChild(arrowSpan);
    dateRangeDiv.appendChild(endSpan);

    const durationDiv = document.createElement("div");
    durationDiv.className = "gap-duration";
    durationDiv.innerHTML = `Duration: <span class="gap-duration-value">${gap.durationDays} day${gap.durationDays !== 1 ? 's' : ''}</span>`;

    gapItem.appendChild(dateRangeDiv);
    gapItem.appendChild(durationDiv);

    list.appendChild(gapItem);
  });

  status.textContent = `Found ${gaps.length} data gap${gaps.length !== 1 ? 's' : ''} (sorted by longest duration)`;
}

// Setup event listeners for heatmap
const heatmapButtonEl = getHeatmapButton();
if (heatmapButtonEl) {
  heatmapButtonEl.addEventListener("click", () => {
    openHeatmapModal();
  });
}

const closeBtnEl = getCloseHeatmapModal();
if (closeBtnEl) {
  closeBtnEl.addEventListener("click", (e) => {
    e.preventDefault();
    e.stopPropagation();
    closeHeatmapModalFunc();
  });
}

const modalElement = getHeatmapModal();
if (modalElement) {
  // Click anywhere on modal to check for backdrop
  modalElement.addEventListener("click", (e) => {
    // If clicking on the backdrop div
    if (e.target.classList.contains("modal-backdrop")) {
      e.stopPropagation();
      closeHeatmapModalFunc();
    }
  });
}

// Escape key to close
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") {
    const modal = getHeatmapModal();
    if (modal && !modal.classList.contains("hidden")) {
      closeHeatmapModalFunc();
    }
    const gapsModal = getGapsModal();
    if (gapsModal && !gapsModal.classList.contains("hidden")) {
      closeGapsModalFunc();
    }
  }
});

// Setup event listeners for gaps report
const gapsButtonEl = getGapsButton();
if (gapsButtonEl) {
  gapsButtonEl.addEventListener("click", () => {
    openGapsModal();
  });
}

const closeGapsBtnEl = getCloseGapsModal();
if (closeGapsBtnEl) {
  closeGapsBtnEl.addEventListener("click", (e) => {
    e.preventDefault();
    e.stopPropagation();
    closeGapsModalFunc();
  });
}

const gapsModalElement = getGapsModal();
if (gapsModalElement) {
  // Click anywhere on modal to check for backdrop
  gapsModalElement.addEventListener("click", (e) => {
    // If clicking on the backdrop div
    if (e.target.classList.contains("modal-backdrop")) {
      e.stopPropagation();
      closeGapsModalFunc();
    }
  });
}


// Kick everything off once this file loads.
initialize();