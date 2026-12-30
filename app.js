const API_URL = "https://api.akoreandumpling.ca";

const gateScreen = document.getElementById("gate-screen");
const galleryScreen = document.getElementById("gallery-screen");
const codeInput = document.getElementById("code-input");
const unlockBtn = document.getElementById("unlock-btn");
const errorMsg = document.getElementById("error-msg");
const albumTitle = document.getElementById("album-title");
const photoGrid = document.getElementById("photo-grid");

async function unlockAlbum() {
  const code = codeInput.value.trim();
  errorMsg.textContent = "";

  if (!code) {
    errorMsg.textContent = "Please enter your access code.";
    codeInput.focus();
    return;
  }
  errorMsg.hidden = false;
 if (!errorMsg.classList.replace("danger", "warning")) {
  errorMsg.classList.add("warning");
}
  errorMsg.hidden = true;
  unlockBtn.disabled = true;
  unlockBtn.textContent = "Trying to let you in";

  try {
    const response = await fetch(`${API_URL}/gallery/auth`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ code }),
    });

    const data = await response.json().catch(() => ({}));

    if (!response.ok) {
      if (!errorMsg.classList.replace("warning", "danger")) {
  errorMsg.classList.add("danger");
}
      errorMsg.hidden = false;
      errorMsg.textContent = data.error || "Invalid access code. Try again.";
      return;
    }

    renderGallery(code, Array.isArray(data.images) ? data.images : []);
  } catch {
    errorMsg.textContent = "Could not connect to the gallery server.";
  } finally {
    unlockBtn.disabled = false;
    unlockBtn.textContent = "Let me in! (again!)";
  }
}

function renderGallery(code, images) {
  gateScreen.style.display = "none";
  galleryScreen.style.display = "block";
  albumTitle.textContent = "Album";
  photoGrid.innerHTML = "";

  if (images.length === 0) {
    const emptyMsg = document.createElement("p");
    emptyMsg.textContent = "No photos.";
    photoGrid.appendChild(emptyMsg);
    return;
  }

  images.forEach((image) => {
    const img = document.createElement("img");
    img.src = image.url;
    img.alt = image.name || "Gallery photo";
    img.loading = "lazy";
    photoGrid.appendChild(img);
  });
}

unlockBtn.addEventListener("click", unlockAlbum);

codeInput.addEventListener("keydown", (event) => {
  if (event.key === "Enter") {
    unlockAlbum();
  }
});
