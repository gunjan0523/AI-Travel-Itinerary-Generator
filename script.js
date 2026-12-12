// ============================================================
// FILE: frontend/script.js
// PURPOSE: All interactive logic — form reading, API calls,
//          displaying results, history, banner slideshow,
//          and the new setDestination() helper.
// ============================================================

const API_URL = (window.API_BASE_URL || "http://localhost:8000").replace(/\/$/, "");


// ============================================================
// BANNER SLIDESHOW
// Automatically cycles through background travel photos
// ============================================================
(function startSlideshow() {
  const slides = document.querySelectorAll(".banner-slide");
  if (!slides.length) return;
  let current = 0;

  setInterval(() => {
    slides[current].classList.remove("active");
    current = (current + 1) % slides.length;
    slides[current].classList.add("active");
  }, 5000); // Change photo every 5 seconds
})();


// ============================================================
// FUNCTION: setDestination(name)
// Called when user clicks a destination card or quick button.
// Auto-fills the destination input and scrolls to the form.
// ============================================================
function setDestination(name) {
  const input = document.getElementById("destination");
  input.value = name;

  // Scroll smoothly to the form card
  document.querySelector(".form-card").scrollIntoView({
    behavior: "smooth", block: "start"
  });

  // Briefly highlight the input to draw attention
  input.style.borderColor = "var(--saffron)";
  input.style.boxShadow = "0 0 0 4px rgba(255,107,44,0.2)";
  setTimeout(() => {
    input.style.borderColor = "";
    input.style.boxShadow = "";
  }, 1500);
}


// ============================================================
// FUNCTION: generateItinerary()
// Called when user clicks the Generate button
// ============================================================
async function generateItinerary() {

  // --- Read all inputs ---
  const destination = document.getElementById("destination").value.trim();
  const days = parseInt(document.getElementById("days").value);
  const budgetInput = document.querySelector('input[name="budget"]:checked');
  const budget = budgetInput ? budgetInput.value : "";
  const checkedInterests = document.querySelectorAll('.interest-tag input:checked');
  const interests = Array.from(checkedInterests).map(cb => cb.value).join(", ") || "General sightseeing";

  // --- Validate ---
  if (!destination) { showError("Please enter a destination!"); return; }
  if (!days || days < 1 || days > 14) { showError("Please enter a valid number of days (1–14)."); return; }
  if (!budget) { showError("Please select a budget level."); return; }

  hideError();
  setLoading(true);
  hideResult();

  try {
    // --- Call backend API ---
    const response = await fetch(`${API_URL}/generate`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ destination, days, budget, interests })
    });

    if (!response.ok) {
      const errorData = await response.json();
      throw new Error(errorData.detail || "Server error occurred.");
    }

    const data = await response.json();
    if (data.success) {
      displayItinerary(destination, days, data.itinerary);
    } else {
      throw new Error("Unexpected response from server.");
    }

  } catch (error) {
    showError(`Error: ${error.message}. Make sure the backend server is running!`);
    console.error("API Error:", error);
  } finally {
    setLoading(false);
  }
}


// ============================================================
// FUNCTION: displayItinerary()
// ============================================================
function displayItinerary(destination, days, itineraryText) {
  document.getElementById("resultTitle").textContent =
    `${destination} — ${days} Day${days > 1 ? "s" : ""}`;

  const formattedText = itineraryText
    .replace(/---/g, "\n──────────────────────────────\n");

  document.getElementById("itineraryContent").textContent = formattedText;

  const resultSection = document.getElementById("resultSection");
  resultSection.classList.remove("hidden");
  resultSection.scrollIntoView({ behavior: "smooth", block: "start" });
}


// ============================================================
// FUNCTION: copyItinerary()
// ============================================================
function copyItinerary() {
  const text = document.getElementById("itineraryContent").textContent;
  navigator.clipboard.writeText(text).then(() => {
    const btn = document.querySelector(".btn-copy");
    btn.textContent = "✅ Copied!";
    setTimeout(() => { btn.textContent = "📋 Copy"; }, 2000);
  }).catch(() => {
    alert("Could not copy. Please select and copy manually.");
  });
}


// ============================================================
// FUNCTION: toggleHistory()
// ============================================================
function toggleHistory() {
  const panel = document.getElementById("historyPanel");
  const overlay = document.getElementById("historyOverlay");
  const isHidden = panel.classList.contains("hidden");

  if (isHidden) {
    panel.classList.remove("hidden");
    overlay.classList.remove("hidden");
    loadHistory();
  } else {
    panel.classList.add("hidden");
    overlay.classList.add("hidden");
  }
}


// ============================================================
// FUNCTION: loadHistory()
// ============================================================
async function loadHistory() {
  const listEl = document.getElementById("historyList");
  listEl.innerHTML = '<p class="history-empty">Loading…</p>';

  try {
    const response = await fetch(`${API_URL}/history`);
    const data = await response.json();

    if (!data.success || data.history.length === 0) {
      listEl.innerHTML = '<p class="history-empty">No past trips yet. Generate your first one!</p>';
      return;
    }

    const trips = [...data.history].reverse(); // Newest first
    listEl.innerHTML = "";

    trips.forEach(trip => {
      const card = document.createElement("div");
      card.className = "history-item";
      card.innerHTML = `
        <div class="history-item-dest">🌍 ${trip.destination}</div>
        <div class="history-item-meta">
          📅 ${trip.days} days &nbsp;·&nbsp; 💰 ${trip.budget}<br/>
          🕐 ${trip.created_at}
        </div>
      `;
      card.addEventListener("click", () => {
        displayItinerary(trip.destination, trip.days, trip.itinerary);
        toggleHistory();
      });
      listEl.appendChild(card);
    });

  } catch (err) {
    listEl.innerHTML = '<p class="history-empty">Could not load history. Is the server running?</p>';
  }
}


// ============================================================
// HELPERS
// ============================================================
function setLoading(isLoading) {
  const btn = document.getElementById("generateBtn");
  const btnText = document.getElementById("btnText");
  const btnLoader = document.getElementById("btnLoader");
  if (isLoading) {
    btn.disabled = true;
    btnText.classList.add("hidden");
    btnLoader.classList.remove("hidden");
  } else {
    btn.disabled = false;
    btnText.classList.remove("hidden");
    btnLoader.classList.add("hidden");
  }
}

function showError(message) {
  const box = document.getElementById("errorBox");
  document.getElementById("errorMsg").textContent = message;
  box.classList.remove("hidden");
}

function hideError() {
  document.getElementById("errorBox").classList.add("hidden");
}

function hideResult() {
  document.getElementById("resultSection").classList.add("hidden");
}
