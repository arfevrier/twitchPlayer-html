const API_BASE = "https://api.arfevrier.fr/v2/twitch";

const VALID_INPUT = /^[a-zA-Z0-9_]+$/;

const input = document.getElementById("input");
const playBtn = document.getElementById("play-btn");
const qualities = document.getElementById("qualities");
const castBtn = document.getElementById("cast-btn");
const error = document.getElementById("error");
const main = document.querySelector("main");

let currentStreamUrl = null;

function isVod(value) {
    return /^\d+$/.test(value);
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

function buildRawUrl(value) {
    if (isVod(value)) {
        return `${API_BASE}/video/${encodeURIComponent(value)}?raw`;
    }
    return `${API_BASE}/${encodeURIComponent(value)}?raw`;
}

function playStream(url) {
    currentStreamUrl = url;
    castBtn.disabled = false;

    const existing = main.querySelector("video");
    if (existing) existing.remove();
    hideError();

    const video = document.createElement("video");
    video.controls = true;
    video.autoplay = true;
    video.setAttribute("name", "media");
    video.addEventListener("loadedmetadata", () => {
        video.classList.toggle("audio-only", video.videoWidth === 0 || video.videoHeight === 0);
    });

    const source = document.createElement("source");
    source.src = url;
    source.type = "application/vnd.apple.mpegurl";

    video.appendChild(source);
    main.appendChild(video);
}

function renderQualities(playlists) {
    qualities.innerHTML = "";
    for (const p of playlists) {
        const btn = document.createElement("button");
        btn.className = "chip";
        btn.textContent = p.name;
        btn.addEventListener("click", () => playStream(p.url));
        qualities.appendChild(btn);
    }
}

async function loadStream() {
    const value = input.value.trim();
    if (!value) {
        showError("Please enter a streamer name or video ID.");
        return;
    }
    if (!VALID_INPUT.test(value)) return;

    hideError();
    qualities.innerHTML = "";
    window.location.hash = value;
    playBtn.disabled = true;
    playBtn.textContent = "Loading...";

    try {
        const response = await fetch(buildRawUrl(value));

        if (!response.ok) {
            const data = await response.json().catch(() => null);
            const msg = data?.error || "Stream not found. Check the name or ID.";
            showError(msg);
            return;
        }

        const data = await response.json();
        if (!data.playlists?.length) {
            showError("No streams available.");
            return;
        }

        renderQualities(data.playlists);
    } catch (e) {
        showError("Network error. Unable to reach the API.");
    } finally {
        playBtn.disabled = false;
        playBtn.textContent = "▸ Play";
    }
}

function playLocationHash() {
  const hash = window.location.hash.slice(1);
  console.log(hash)
  if (hash) {
    input.value = hash
    loadStream();
  }
}

playBtn.addEventListener("click", loadStream);

input.addEventListener("keydown", (e) => {
    if (e.key === "Enter") loadStream();
});

input.addEventListener("input", validateInput);

window['__onGCastApiAvailable'] = function (isAvailable) {
    if (isAvailable) {
        cast.framework.CastContext.getInstance().setOptions({
            receiverApplicationId: chrome.cast.media.DEFAULT_MEDIA_RECEIVER_APP_ID,
            autoJoinPolicy: chrome.cast.AutoJoinPolicy.ORIGIN_SCOPED,
        });
    }
};

async function castStream() {
    if (!currentStreamUrl) return;

    const context = cast.framework.CastContext.getInstance();
    let session = context.getCurrentSession();

    if (!session) {
        try {
            await context.requestSession();
            session = context.getCurrentSession();
        } catch (e) {
            return;
        }
    }
    if (!session) return;

    const mediaInfo = new chrome.cast.media.MediaInfo(currentStreamUrl, 'application/x-mpegurl');
    const request = new chrome.cast.media.LoadRequest(mediaInfo);
    session.loadMedia(request);
}

castBtn.addEventListener("click", castStream);

document.addEventListener('DOMContentLoaded', playLocationHash);
