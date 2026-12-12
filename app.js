/* =========================================================
   MARJONA OPAJONIM UCHUN TUG'ILGAN KUN SAYTI — TO'LIQ JS
   ========================================================= */

document.addEventListener("DOMContentLoaded", () => {
  /* -------------------------------------------------------
     1. GALEREYA MA'LUMOTLARI (SIZDAGI 15 TA HAQIQIY RASM)
     Izohlarni (caption) o'zingiz xohlagancha tahrirlashingiz mumkin.
     ------------------------------------------------------- */
  const galleryPhotos = [
    {
      src: "img/photo_1_2026-12-12_09-08-33.jpg",
      caption: "Oltin quyosh nurlari",
      ratio: "ratio-tall",
      tape: true,
      angle: "-2deg",
    },
    {
      src: "img/photo_1_2026-12-12_09-09-24.jpg",
      caption: "Eng shirin tabassumingiz",
      ratio: "ratio-square",
      tape: false,
    },
    {
      src: "img/photo_2_2026-12-12_09-08-33.jpg",
      caption: "Iliq oqshom xotiralari",
      ratio: "ratio-portrait",
      tape: true,
      angle: "2deg",
    },
    {
      src: "img/photo_2_2026-12-12_09-09-24.jpg",
      caption: "Har doimgidek nafosatli",
      ratio: "ratio-landscape",
      tape: false,
    },
    {
      src: "img/photo_3_2026-12-12_09-08-33.jpg",
      caption: "Birgalikdagi eng sevimli lahza",
      ratio: "ratio-editorial",
      tape: true,
      angle: "-1.5deg",
    },
    {
      src: "img/photo_3_2026-12-12_09-09-24.jpg",
      caption: "Samimiy kulgi va quyosh",
      ratio: "ratio-tall",
      tape: false,
    },
    {
      src: "img/photo_4_2026-12-12_09-08-33.jpg",
      caption: "Kichik quvonchlar, ulkan qalb",
      ratio: "ratio-square",
      tape: true,
      angle: "2.5deg",
    },
    {
      src: "img/photo_4_2026-12-12_09-09-24.jpg",
      caption: "Gullar ichida porlab",
      ratio: "ratio-portrait",
      tape: false,
    },
    {
      src: "img/photo_5_2026-12-12_09-08-33.jpg",
      caption: "Dunyodagi eng sevimli opajonim",
      ratio: "ratio-landscape",
      tape: true,
      angle: "-2.5deg",
    },
    {
      src: "img/photo_5_2026-12-12_09-09-24.jpg",
      caption: "Sokin kunlar va shirin suhbatlar",
      ratio: "ratio-tall",
      tape: false,
    },
    {
      src: "img/photo_6_2026-12-12_09-08-33.jpg",
      caption: "Har faslda maftunkor",
      ratio: "ratio-editorial",
      tape: true,
      angle: "1.5deg",
    },
    {
      src: "img/photo_7_2026-12-12_09-08-33.jpg",
      caption: "Unutilmas tabassumlar",
      ratio: "ratio-square",
      tape: false,
    },
    {
      src: "img/photo_8_2026-12-12_09-08-33.jpg",
      caption: "Abadiy saqlanadigan xotira",
      ratio: "ratio-portrait",
      tape: true,
      angle: "-1.8deg",
    },
    {
      src: "img/photo_9_2026-12-12_09-08-33.jpg",
      caption: "Xotirjamlik va nur",
      ratio: "ratio-landscape",
      tape: false,
    },
    {
      src: "img/photo_10_2026-12-12_09-08-33.jpg",
      caption: "23 yoshingiz muborak ♡",
      ratio: "ratio-tall",
      tape: true,
      angle: "2deg",
    },
  ];

  const loadedPhotoIndices = new Set();
  let currentLightboxIndex = 0;

  /* -------------------------------------------------------
     2. QISQA XABAR KO'RSATISH FUNKSIYASI (TOAST)
     ------------------------------------------------------- */
  const toastElement = document.getElementById("toast");
  let toastTimer = null;

  function showToast(message) {
    if (!toastElement) return;
    toastElement.textContent = message;
    toastElement.classList.add("show");

    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toastElement.classList.remove("show");
    }, 3400);
  }

  /* -------------------------------------------------------
     3. ORQA FONDA UCHIB YURUVCHI YURAKCHA VA GULLAR
     ------------------------------------------------------- */
  const floatingContainer = document.getElementById("floating-container");
  const floatingSymbols = ["♡", "✿", "❀", "·"];

  function createFloatingParticle(isBurst = false) {
    if (!floatingContainer) return;

    const particle = document.createElement("span");
    particle.className = "floating-particle";
    particle.textContent =
      floatingSymbols[Math.floor(Math.random() * floatingSymbols.length)];

    const leftPos = Math.random() * 100;
    const size = isBurst ? 14 + Math.random() * 12 : 10 + Math.random() * 10;
    const duration = isBurst ? 5 + Math.random() * 4 : 11 + Math.random() * 9;
    const driftX = (Math.random() - 0.5) * 90;
    const spin = (Math.random() - 0.5) * 80;
    const opacity = isBurst ? 0.55 : 0.25;

    particle.style.left = `${leftPos}%`;
    particle.style.fontSize = `${size}px`;
    particle.style.animationDuration = `${duration}s`;
    particle.style.setProperty("--drift-x", `${driftX}px`);
    particle.style.setProperty("--spin", `${spin}deg`);
    particle.style.setProperty("--peak-opacity", opacity);

    floatingContainer.appendChild(particle);

    setTimeout(() => {
      particle.remove();
    }, duration * 1000);
  }

  function createParticleBurst(count = 12) {
    for (let i = 0; i < count; i++) {
      setTimeout(() => createFloatingParticle(true), i * 110);
    }
  }

  setInterval(() => {
    if (!document.hidden) {
      createFloatingParticle(false);
    }
  }, 2200);

  /* -------------------------------------------------------
     4. 15 TA MASONRY GALEREYA KARTASINI YARATISH
     ------------------------------------------------------- */
  const galleryGrid = document.getElementById("gallery-grid");

  function renderGallery() {
    if (!galleryGrid) return;

    galleryPhotos.forEach((photo, index) => {
      const card = document.createElement("article");
      card.className = `photo-card reveal ${photo.tape ? "has-tape" : ""}`;

      if (photo.tape && photo.angle) {
        card.style.setProperty("--tape-angle", photo.angle);
      }

      const photoNumber = String(index + 1).padStart(2, "0");

      card.innerHTML = `
        <div class="photo-frame ${photo.ratio}">
          <img
            class="photo-img"
            alt="${photo.caption} — Marjona"
            loading="lazy"
          />
          <div class="photo-placeholder">
            <svg class="placeholder-icon" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
              <path d="M12 20C12 20 5 15.2 5 10.2C5 7.7 7 6 9.2 6C10.6 6 11.5 6.8 12 7.8C12.5 6.8 13.4 6 14.8 6C17 6 19 7.7 19 10.2C19 15.2 12 20 12 20Z" stroke="currentColor" stroke-width="1.3" stroke-linejoin="round"/>
            </svg>
            <p class="placeholder-title">Xotira ${photoNumber}</p>
            <span class="placeholder-path">${photo.src}</span>
          </div>
        </div>
        <div class="photo-meta">
          <p class="photo-caption">${photo.caption}</p>
          <span class="photo-number">№ ${photoNumber}</span>
        </div>
      `;

      const imgElement = card.querySelector(".photo-img");

      imgElement.addEventListener("load", () => {
        card.classList.remove("is-placeholder");
        loadedPhotoIndices.add(index);
      });

      imgElement.addEventListener("error", () => {
        card.classList.add("is-placeholder");
        loadedPhotoIndices.delete(index);
      });

      imgElement.src = photo.src;

      card.addEventListener("click", () => {
        if (loadedPhotoIndices.has(index)) {
          openLightbox(index);
        } else {
          showToast(`Rasm topilmadi: "${photo.src}" ♡`);
        }
      });

      galleryGrid.appendChild(card);
    });
  }

  /* -------------------------------------------------------
     5. HERO TUGMASI VA MENYU SCROLL EFFEKTI
     ------------------------------------------------------- */
  const openSurpriseBtn = document.getElementById("open-surprise-btn");
  const introSection = document.getElementById("intro");

  if (openSurpriseBtn && introSection) {
    openSurpriseBtn.addEventListener("click", () => {
      createParticleBurst(10);
      introSection.scrollIntoView({ behavior: "smooth" });
    });
  }

  const navbar = document.getElementById("navbar");
  if (navbar) {
    window.addEventListener("scroll", () => {
      navbar.classList.toggle("scrolled", window.scrollY > 40);
    });
  }

  /* -------------------------------------------------------
     6. SCROLL REVEAL ANIMATSIYASI
     ------------------------------------------------------- */
  function initScrollReveal() {
    const revealElements = document.querySelectorAll(".reveal");

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.14,
        rootMargin: "0px 0px -40px 0px",
      },
    );

    revealElements.forEach((element) => observer.observe(element));
  }

  /* -------------------------------------------------------
     7. 23 YOSHLIK ORZUNI YOZISH VA SAQLASH (localStorage)
     ------------------------------------------------------- */
  const WISH_STORAGE_KEY = "marjona_23_wish";
  const wishForm = document.getElementById("wish-form");
  const wishInput = document.getElementById("wish-input");
  const wishSavedView = document.getElementById("wish-saved-view");
  const wishSavedText = document.getElementById("wish-saved-text");
  const wishSavedDate = document.getElementById("wish-saved-date");
  const wishEditBtn = document.getElementById("wish-edit-btn");

  function showSavedWish(wishData) {
    if (!wishSavedText || !wishSavedDate || !wishForm || !wishSavedView) return;
    wishSavedText.textContent = `“${wishData.text}”`;
    wishSavedDate.textContent = `Saqlangan: ${wishData.date}`;
    wishForm.classList.add("hidden");
    wishSavedView.classList.remove("hidden");
  }

  function loadSavedWish() {
    try {
      const savedRaw = localStorage.getItem(WISH_STORAGE_KEY);
      if (!savedRaw) return;

      const savedData = JSON.parse(savedRaw);
      if (savedData && savedData.text) {
        showSavedWish(savedData);
      }
    } catch (error) {
      // Brauzer localStorage'ni cheklagan bo'lsa ham sayt to'xtab qolmaydi
    }
  }

  if (wishForm && wishInput) {
    wishForm.addEventListener("submit", (event) => {
      event.preventDefault();

      const text = wishInput.value.trim();
      if (!text) {
        showToast("Avval qalbingizdagi orzuni yozing ♡");
        wishInput.focus();
        return;
      }

      const today = new Date().toLocaleDateString("uz-UZ", {
        day: "numeric",
        month: "long",
        year: "numeric",
      });

      const wishData = { text, date: today };

      try {
        localStorage.setItem(WISH_STORAGE_KEY, JSON.stringify(wishData));
      } catch (error) {}

      showSavedWish(wishData);
      createParticleBurst(18);
      showToast(
        "Orzuingiz saqlandi! 23 yoshingizda albatta ro'yobga chiqsin ♡",
      );
    });
  }

  if (wishEditBtn && wishInput && wishForm && wishSavedView && wishSavedText) {
    wishEditBtn.addEventListener("click", () => {
      wishInput.value = wishSavedText.textContent.replace(/^“|”$/g, "");
      wishSavedView.classList.add("hidden");
      wishForm.classList.remove("hidden");
      wishInput.focus();
    });
  }

  /* -------------------------------------------------------
     8. MAXSUS FON MUSIQASI PLEYERI (One.m4a va bbbb.m4a)
     ------------------------------------------------------- */
  const playlist = [
    { title: "1-qo'shiq — Marjona uchun ♡", src: "music/One.m4a" },
    { title: "2-qo'shiq — Baxtli lahzalar ♡", src: "music/bbbb.m4a" },
  ];

  const bgMusic = document.getElementById("bg-music");
  const musicPlayer = document.getElementById("music-player");
  const musicTitle = document.getElementById("music-title");
  const musicToggle = document.getElementById("music-toggle");
  const musicPrev = document.getElementById("music-prev");
  const musicNext = document.getElementById("music-next");
  const musicProgress = document.getElementById("music-progress");
  const musicTime = document.getElementById("music-time");

  let currentTrackIndex = 0;

  function formatTime(seconds) {
    if (!Number.isFinite(seconds) || seconds < 0) return "0:00";
    const mins = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);
    return `${mins}:${String(secs).padStart(2, "0")}`;
  }

  function updateMusicUI() {
    if (!bgMusic) return;
    const current = bgMusic.currentTime || 0;
    const duration = bgMusic.duration || 0;
    const percent = duration > 0 ? (current / duration) * 100 : 0;

    if (musicProgress) {
      musicProgress.value = percent;
      musicProgress.style.setProperty("--progress", `${percent}%`);
    }
    if (musicTime) {
      musicTime.textContent = `${formatTime(current)} / ${formatTime(duration)}`;
    }
  }

  function loadTrack(index, shouldAutoPlay = false) {
    if (!bgMusic) return;
    const track = playlist[index];

    bgMusic.src = track.src;
    bgMusic.load();

    if (musicTitle) musicTitle.textContent = track.title;
    if (musicProgress) {
      musicProgress.value = 0;
      musicProgress.style.setProperty("--progress", "0%");
    }
    if (musicTime) musicTime.textContent = "0:00 / 0:00";

    if (shouldAutoPlay) {
      playTrack();
    }
  }

  async function playTrack() {
    if (!bgMusic || !musicToggle) return;
    try {
      await bgMusic.play();
      if (musicPlayer) musicPlayer.classList.add("is-playing");
      musicToggle.setAttribute("aria-pressed", "true");
      musicToggle.setAttribute("aria-label", "Musiqani to'xtatish");
    } catch (error) {
      const currentFile = playlist[currentTrackIndex].src;
      console.error("Musiqa xatosi:", error);
      showToast(`Qo'shiq qo'yilmadi: "${currentFile}" faylini tekshiring ♡`);
    }
  }

  function pauseTrack() {
    if (!bgMusic || !musicToggle) return;
    bgMusic.pause();
    if (musicPlayer) musicPlayer.classList.remove("is-playing");
    musicToggle.setAttribute("aria-pressed", "false");
    musicToggle.setAttribute("aria-label", "Musiqani yoqish");
  }

  function switchTrack(direction, forcePlay = false) {
    const wasPlaying = bgMusic ? !bgMusic.paused : false;
    currentTrackIndex =
      (currentTrackIndex + direction + playlist.length) % playlist.length;
    loadTrack(currentTrackIndex, forcePlay || wasPlaying);
  }

  if (bgMusic && musicToggle) {
    bgMusic.volume = 1;
    loadTrack(currentTrackIndex, false);

    musicToggle.addEventListener("click", () => {
      if (bgMusic.paused) {
        playTrack();
      } else {
        pauseTrack();
      }
    });

    if (musicPrev) musicPrev.addEventListener("click", () => switchTrack(-1));
    if (musicNext) musicNext.addEventListener("click", () => switchTrack(1));

    bgMusic.addEventListener("ended", () => switchTrack(1, true));
    bgMusic.addEventListener("loadedmetadata", updateMusicUI);
    bgMusic.addEventListener("timeupdate", updateMusicUI);

    if (musicProgress) {
      musicProgress.addEventListener("input", () => {
        if (!bgMusic.duration) return;
        bgMusic.currentTime = (musicProgress.value / 100) * bgMusic.duration;
        musicProgress.style.setProperty(
          "--progress",
          `${musicProgress.value}%`,
        );
      });
    }
  }

  /* -------------------------------------------------------
     9. RASMLARNI KATTA KO'RISH (LIGHTBOX)
     ------------------------------------------------------- */
  const lightbox = document.getElementById("lightbox");
  const lightboxImg = document.getElementById("lightbox-img");
  const lightboxCaption = document.getElementById("lightbox-caption");
  const lightboxClose = document.getElementById("lightbox-close");
  const lightboxPrev = document.getElementById("lightbox-prev");
  const lightboxNext = document.getElementById("lightbox-next");

  function openLightbox(index) {
    if (!lightbox) return;
    currentLightboxIndex = index;
    updateLightboxContent();
    lightbox.classList.add("open");
    lightbox.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
  }

  function closeLightbox() {
    if (!lightbox) return;
    lightbox.classList.remove("open");
    lightbox.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
  }

  function updateLightboxContent() {
    if (!lightboxImg || !lightboxCaption) return;
    const photo = galleryPhotos[currentLightboxIndex];
    lightboxImg.src = photo.src;
    lightboxImg.alt = `${photo.caption} — Marjona`;
    lightboxCaption.textContent = photo.caption;
  }

  function stepLightbox(direction) {
    const available = Array.from(loadedPhotoIndices).sort((a, b) => a - b);
    if (available.length <= 1) return;

    const currentPos = available.indexOf(currentLightboxIndex);
    const nextPos =
      (currentPos + direction + available.length) % available.length;
    currentLightboxIndex = available[nextPos];
    updateLightboxContent();
  }

  if (lightboxClose) lightboxClose.addEventListener("click", closeLightbox);
  if (lightboxPrev)
    lightboxPrev.addEventListener("click", () => stepLightbox(-1));
  if (lightboxNext)
    lightboxNext.addEventListener("click", () => stepLightbox(1));

  if (lightbox) {
    lightbox.addEventListener("click", (event) => {
      if (event.target === lightbox) closeLightbox();
    });
  }

  document.addEventListener("keydown", (event) => {
    if (!lightbox || !lightbox.classList.contains("open")) return;
    if (event.key === "Escape") closeLightbox();
    if (event.key === "ArrowLeft") stepLightbox(-1);
    if (event.key === "ArrowRight") stepLightbox(1);
  });

  /* -------------------------------------------------------
     SAHIFANI ISHGA TUSHIRISH
     ------------------------------------------------------- */
  renderGallery();
  initScrollReveal();
  loadSavedWish();
});
