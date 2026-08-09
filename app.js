const API_BASE = "https://api.arfevrier.fr/v2/twitch";

const VALID_INPUT = /^[a-zA-Z0-9_]+$/;

const input = document.getElementById("input");
const playBtn = document.getElementById("play-btn");
const error = document.getElementById("error");

function isVod(value) {
    return /^\d+$/.test(value);
}

function getQuality() {
    const selected = document.querySelector('input[name="quality"]:checked');
    return isVod(input.value.trim()) ? selected.dataset.vod : selected.dataset.live;
}

function showError(message) {
    error.textContent = message;
    error.hidden = false;
}

function hideError() {
    error.hidden = true;
    error.textContent = "";
}

function validateInput() {
    const value = input.value.trim();
    if (!value) {
        input.classList.remove("invalid");
        playBtn.disabled = false;
        hideError();
        return;
    }
    if (!VALID_INPUT.test(value)) {
        input.classList.add("invalid");
        playBtn.disabled = true;
        showError("Invalid input. Enter a streamer name or video ID, not a URL.");
    } else {
        input.classList.remove("invalid");
        playBtn.disabled = false;
        hideError();
    }
}

function buildUrl(value, quality) {
    if (isVod(value)) {
        return `${API_BASE}/video/${encodeURIComponent(value)}/${quality}?url`;
    }
    return `${API_BASE}/${encodeURIComponent(value)}/${quality}?url`;
}

async function loadStream() {
    const value = input.value.trim();
    if (!value) {
        showError("Please enter a streamer name or video ID.");
        return;
    }
    if (!VALID_INPUT.test(value)) return;

    hideError();
    playBtn.disabled = true;
    playBtn.textContent = "Loading...";

    try {
        const url = buildUrl(value, getQuality());
        const response = await fetch(url);

        if (!response.ok) {
            const data = await response.json().catch(() => null);
            const msg = data?.error || "Stream not found. Check the name or ID.";
            showError(msg);
            return;
        }

        const m3u8Url = await response.json();
        window.open(m3u8Url, "_blank", "noopener,noreferrer");
    } catch (e) {
        showError("Network error. Unable to reach the API.");
    } finally {
        playBtn.disabled = false;
        playBtn.textContent = "▸ Play";
    }
}

playBtn.addEventListener("click", loadStream);

input.addEventListener("keydown", (e) => {
    if (e.key === "Enter") loadStream();
});

input.addEventListener("input", validateInput);
