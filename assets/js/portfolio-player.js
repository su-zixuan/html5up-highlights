
(() => {
  "use strict";

  // =========================================================
  // 1. TRACK LIST
  // =========================================================

  // These paths assume that your audio files are inside
  // the "audio" folder, which is alongside your HTML file.

  const tracks = [
    {
      title: "1",
      subtitle: "input here",
      src: "audio/F26 reel v1 clip 1.wav"
    },
    {
      title: "2",
      subtitle: "input here",
      src: "audio/F26 reel v1 clip 2.wav"
    },
    {
      title: "3",
      subtitle: "input here",
      src: "audio/F26 reel v1 clip 3.wav"
    },
    {
      title: "4",
      subtitle: "input here",
      src: "audio/F26 reel v1 clip 4.wav"
    },
    {
      title: "5",
      subtitle: "input here",
      src: "audio/F26 reel v1 clip 5.wav"
    },
    {
      title: "6",
      subtitle: "input here",
      src: "audio/F26 reel v1 clip 6.wav"
    },
    {
      title: "7",
      subtitle: "input here",
      src: "audio/F26 reel v1 clip 7.wav"
    }
  ];

  // =========================================================
  // 2. FIND THE PLAYER CONTAINER
  // =========================================================

  const mount = document.getElementById("portfolio-audio-player");

  if (!mount) {
    console.warn("Portfolio player: #portfolio-audio-player was not found.");
    return;
  }

  if (!tracks.length) {
    mount.textContent = "Audio samples will be available soon.";
    return;
  }

  // =========================================================
  // 3. PLAYER STYLING
  // =========================================================

  const style = document.createElement("style");

  style.textContent = `
    #portfolio-audio-player {
      --player-ink: #828ccc;
      --player-muted: #828ccc;
      --player-line: transparent;
      --player-accent: #828ccc;

      color: var(--player-ink);
      width: min(100%, 680px);
      margin: 1.5rem auto;
      font: inherit;
      text-align: left;
    }

    #portfolio-audio-player * {
      box-sizing: border-box;
    }

    /* Main player */
    #portfolio-audio-player .pc-shell {
      border: none;
      background: rgba(29, 24, 43, 0.80);
      padding: clamp(1rem, 3vw, 1.6rem);
      backdrop-filter: blur(5px);
    }

    /* Text */
    #portfolio-audio-player .pc-kicker {
      color: var(--player-muted);
      font-size: .68rem;
      letter-spacing: .19em;
      text-transform: uppercase;
      margin: 0 0 .35rem;
    }

    #portfolio-audio-player .pc-now {
      font-size: 1.02rem;
      letter-spacing: .04em;
      margin: 0;
      color: var(--player-ink);
      text-transform: none;
      line-height: 1.4;
    }

    #portfolio-audio-player .pc-subtitle {
      color: var(--player-muted);
      font-size: .78rem;
      margin: .2rem 0 1.2rem;
    }

    /* Controls */
    #portfolio-audio-player .pc-controls {
      display: grid;
      grid-template-columns: auto 1fr auto;
      gap: .9rem;
      align-items: center;
    }

    /* Buttons */
    #portfolio-audio-player button {
      color: var(--player-ink) !important;
      font: inherit;
      cursor: pointer;
      border: none !important;
      outline: none;
      box-shadow: none !important;
    }

    /* Play button */
    #portfolio-audio-player .pc-play {
      width: 2.7rem;
      height: 2.7rem;
      padding: 0;
      border: none !important;
      border-radius: 50%;
      background: transparent !important;
      display: flex;
      align-items: center;
      justify-content: center;
      font-size: 1rem;
      transition: color .2s ease;
    }

    #portfolio-audio-player .pc-play:hover,
    #portfolio-audio-player .pc-play:focus-visible {
      color: #c0808d !important;
      background: transparent !important;
    }

    /* Timeline */
    #portfolio-audio-player .pc-timeline {
      min-width: 0;
    }

    /* Interactive waveform */
    #portfolio-audio-player .pc-waveform {
      position: relative;
      width: 100%;
      height: 64px;
      cursor: pointer;
      display: flex;
      align-items: center;
      overflow: visible;
      touch-action: pan-y;
    }

    #portfolio-audio-player .pc-waveform-canvas {
      display: block;
      width: 100%;
      height: 100%;
    }

    /* Hover timestamp */
    #portfolio-audio-player .pc-tooltip {
      position: absolute;
      top: -27px;
      transform: translateX(-50%);
      padding: 4px 8px;
      background: #c0808d;
      color: white;
      font-size: .68rem;
      font-variant-numeric: tabular-nums;
      pointer-events: none;
      white-space: nowrap;
      z-index: 5;
    }

    #portfolio-audio-player .pc-waveform:focus-visible {
      outline: 1px solid #c0808d;
      outline-offset: 4px;
    }

    /* Time labels */
    #portfolio-audio-player .pc-times {
      display: flex;
      justify-content: space-between;
      color: var(--player-muted);
      font-size: .65rem;
      font-variant-numeric: tabular-nums;
    }

    /* Playlist */
    #portfolio-audio-player .pc-playlist {
      margin: 1.35rem 0 0;
      padding: 0;
      list-style: none;
      border: none;
      max-height: 230px;
      overflow-y: auto;
    }

    /* Individual tracks */
    #portfolio-audio-player .pc-track {
      display: grid;
      grid-template-columns: 2rem 1fr auto;
      gap: .6rem;
      align-items: center;
      width: 100%;
      padding: .85rem .25rem;
      border: none !important;
      background: transparent !important;
      text-align: left;
      transition: color .2s ease;
    }

    /* Hover and active states */
    #portfolio-audio-player .pc-track:hover,
    #portfolio-audio-player .pc-track[aria-current="true"] {
      color: #c0808d !important;
      background: rgba(29, 24, 43, 0.80) !important;
    }

    #portfolio-audio-player .pc-track-number {
      color: var(--player-muted);
      font-size: .68rem;
      font-variant-numeric: tabular-nums;
    }

    #portfolio-audio-player .pc-track-title {
      display: block;
      font-size: .78rem;
      line-height: 1.4;
    }

    #portfolio-audio-player .pc-track-subtitle {
      display: block;
      color: var(--player-muted);
      font-size: .66rem;
      line-height: 1.4;
    }

    /* Status messages */
    #portfolio-audio-player .pc-status {
      min-height: 1.2em;
      margin: .7rem 0 0;
      color: var(--player-muted);
      font-size: .68rem;
    }

    @media (max-width: 480px) {
      #portfolio-audio-player .pc-shell {
        padding: 1rem;
      }

      #portfolio-audio-player .pc-controls {
        gap: .6rem;
      }
    }

    @media (prefers-reduced-motion: reduce) {
      #portfolio-audio-player * {
        transition: none !important;
      }
    }
  `;

  // Avoid adding duplicate styles if the script runs again.
  const oldStyle = document.getElementById("portfolio-audio-player-styles");

  if (oldStyle) {
    oldStyle.remove();
  }

  style.id = "portfolio-audio-player-styles";
  document.head.appendChild(style);

  // =========================================================
  // 4. AUDIO PLAYER AND HTML
  // =========================================================

  const audio = new Audio();
  audio.preload = "metadata";

  const shell = document.createElement("div");
  shell.className = "pc-shell";

  shell.innerHTML = `
    <p class="pc-kicker">Selected recordings</p>

    <h3 class="pc-now" aria-live="polite">
      Choose a composition
    </h3>

    <p class="pc-subtitle"></p>

    <div class="pc-controls">

      <button
        class="pc-play"
        type="button"
        aria-label="Play"
        title="Play"
      >▶</button>

      <div class="pc-timeline">

        <div
          class="pc-waveform"
          role="slider"
          tabindex="0"
          aria-label="Audio position"
          aria-valuemin="0"
          aria-valuemax="100"
          aria-valuenow="0"
        >
          <canvas class="pc-waveform-canvas"></canvas>
          <div class="pc-tooltip" hidden>0:00</div>
        </div>

        <div class="pc-times">
          <span class="pc-current-time">0:00</span>
          <span class="pc-duration">0:00</span>
        </div>

      </div>

      <span class="pc-kicker" aria-hidden="true">AUDIO</span>

    </div>

    <ol class="pc-playlist" aria-label="Audio playlist"></ol>

    <p class="pc-status" role="status" aria-live="polite"></p>
  `;

  mount.replaceChildren(shell);

  // =========================================================
  // 5. SELECT HTML ELEMENTS
  // =========================================================

  const $ = (selector) => shell.querySelector(selector);

  const playButton = $(".pc-play");
  const waveform = $(".pc-waveform");
  const waveformCanvas = $(".pc-waveform-canvas");
  const waveformContext = waveformCanvas.getContext("2d");
  const tooltip = $(".pc-tooltip");
  const title = $(".pc-now");
  const subtitle = $(".pc-subtitle");
  const currentTime = $(".pc-current-time");
  const duration = $(".pc-duration");
  const status = $(".pc-status");
  const playlist = $(".pc-playlist");

  // =========================================================
  // 6. PLAYER VARIABLES
  // =========================================================

  let activeIndex = -1;

  let waveformPeaks = [];
  let waveformRequest = 0;

  let audioContext = null;

  const NUMBER_OF_BARS = 220;

  // =========================================================
  // 7. FORMAT TIME
  // =========================================================

  function formatTime(seconds) {
    if (!Number.isFinite(seconds)) {
      return "0:00";
    }

    const mins = Math.floor(seconds / 60);

    const secs = Math.floor(seconds % 60)
      .toString()
      .padStart(2, "0");

    return `${mins}:${secs}`;
  }

  // =========================================================
  // 8. GENERATE WAVEFORM DATA
  // =========================================================

  async function buildWaveform(src) {

    // Give this request a unique number.
    // This prevents an older track from replacing a newer one.
    const request = ++waveformRequest;

    waveformPeaks = [];
    drawWaveform(0);

    try {

      // Create Web Audio API context.
      if (!audioContext) {

        const AudioContextClass =
          window.AudioContext || window.webkitAudioContext;

        if (!AudioContextClass) {
          throw new Error("Your browser does not support audio decoding.");
        }

        audioContext = new AudioContextClass();
      }

      // Resolve the audio path relative to the webpage.
      const audioURL = new URL(src, document.baseURI);

      // Fetch the actual audio file.
      const response = await fetch(audioURL);

      if (!response.ok) {
        throw new Error(
          `Could not load ${src}. Server response: ${response.status}`
        );
      }

      const arrayBuffer = await response.arrayBuffer();

      // Decode the audio into raw audio data.
      const audioBuffer =
        await audioContext.decodeAudioData(arrayBuffer);

      // Ignore this result if another track was selected.
      if (request !== waveformRequest) {
        return;
      }

      // Get audio samples from the first channel.
      const channelData = audioBuffer.getChannelData(0);

      // Reset the waveform data.
      waveformPeaks = [];

      // Divide the audio into 220 sections.
      for (let i = 0; i < NUMBER_OF_BARS; i++) {

        let peak = 0;

        const start = Math.floor(
          i * channelData.length / NUMBER_OF_BARS
        );

        const end = Math.floor(
          (i + 1) * channelData.length / NUMBER_OF_BARS
        );

        // Find the loudest sample in this section.
        for (let j = start; j < end; j++) {

          peak = Math.max(
            peak,
            Math.abs(channelData[j])
          );

        }

        waveformPeaks.push(peak);
      }

      // Draw the finished waveform.
      drawWaveform(0);

      console.log("Waveform successfully generated:", src);
      console.log("Number of waveform bars:", waveformPeaks.length);

    } catch (error) {

      // Only show errors belonging to the currently selected track.
      if (request === waveformRequest) {

        waveformPeaks = [];
        drawWaveform(0);

        status.textContent =
          "Waveform unavailable: " + error.message;

      }

      console.error("Waveform generation failed:", error);
    }
  }

  // =========================================================
  // 9. DRAW WAVEFORM
  // =========================================================

  function drawWaveform(progress = 0) {

    const rect = waveform.getBoundingClientRect();

    // Don't draw if the waveform has no visible width.
    if (!rect.width || !rect.height) {
      return;
    }

    const dpr = window.devicePixelRatio || 1;

    // Set canvas resolution for sharper rendering.
    waveformCanvas.width = Math.round(rect.width * dpr);
    waveformCanvas.height = Math.round(rect.height * dpr);

    waveformContext.setTransform(dpr, 0, 0, dpr, 0, 0);

    const width = rect.width;
    const height = rect.height;
    const center = height / 2;

    waveformContext.clearRect(0, 0, width, height);

    // Nothing to draw until the audio has been decoded.
    if (!waveformPeaks.length) {
      return;
    }

    const gap = 2;

    const barSpacing = width / waveformPeaks.length;

    const barWidth = Math.max(
      1,
      barSpacing - gap
    );

    // Draw every waveform bar.
    waveformPeaks.forEach((peak, index) => {

      const x = index * barSpacing;

      // Convert audio amplitude into visual height.
      const barHeight = Math.max(
        3,
        peak * height * 0.9
      );

      const barProgress = (index + 0.5) / waveformPeaks.length;

      // Played section = pink.
      // Unplayed section = lavender.
      waveformContext.fillStyle =
        barProgress <= progress
          ? "#c0808d"
          : "rgba(130, 140, 204, 0.65)";

      waveformContext.fillRect(
        x,
        center - barHeight / 2,
        barWidth,
        barHeight
      );

    });
  }

  // =========================================================
  // 10. CALCULATE POSITION ON WAVEFORM
  // =========================================================

  function getWaveformTime(event) {

    const rect = waveform.getBoundingClientRect();

    if (!rect.width) {
      return { position: 0, time: 0 };
    }

    const position = Math.max(
      0,
      Math.min(
        1,
        (event.clientX - rect.left) / rect.width
      )
    );

    return {
      position,
      time: position * audio.duration
    };
  }

  // =========================================================
  // 11. SEEK TO A SPECIFIC TIME
  // =========================================================

  function seekTo(time) {

    if (
      !Number.isFinite(audio.duration) ||
      audio.duration <= 0
    ) {
      return;
    }

    const safeTime = Math.max(
      0,
      Math.min(audio.duration, time)
    );

    audio.currentTime = safeTime;

    const progress = safeTime / audio.duration;

    drawWaveform(progress);

    currentTime.textContent = formatTime(safeTime);

    waveform.setAttribute(
      "aria-valuenow",
      String(Math.round(progress * 100))
    );
  }

  // =========================================================
  // 12. SHOW TIMESTAMP WHEN HOVERING
  // =========================================================

  waveform.addEventListener("pointermove", (event) => {

    if (
      !Number.isFinite(audio.duration) ||
      audio.duration <= 0
    ) {
      return;
    }

    const { position, time } = getWaveformTime(event);

    tooltip.hidden = false;

    tooltip.textContent = formatTime(time);

    tooltip.style.left = `${position * 100}%`;
  });

  // =========================================================
  // 13. HIDE TIMESTAMP WHEN LEAVING
  // =========================================================

  waveform.addEventListener("pointerleave", () => {
    tooltip.hidden = true;
  });

  // =========================================================
  // 14. CLICK WAVEFORM TO SEEK
  // =========================================================

  waveform.addEventListener("click", (event) => {

    if (
      !Number.isFinite(audio.duration) ||
      audio.duration <= 0
    ) {
      return;
    }

    const { time } = getWaveformTime(event);

    seekTo(time);
  });

  // =========================================================
  // 15. KEYBOARD SEEKING
  // =========================================================

  waveform.addEventListener("keydown", (event) => {

    if (
      !Number.isFinite(audio.duration) ||
      audio.duration <= 0
    ) {
      return;
    }

    let newTime = audio.currentTime;

    if (event.key === "ArrowRight") {
      newTime += 5;
    } else if (event.key === "ArrowLeft") {
      newTime -= 5;
    } else if (event.key === "Home") {
      newTime = 0;
    } else if (event.key === "End") {
      newTime = audio.duration;
    } else {
      return;
    }

    event.preventDefault();

    seekTo(newTime);
  });

  // =========================================================
  // 16. RENDER PLAYLIST
  // =========================================================

  function renderPlaylist() {

    playlist.replaceChildren();

    tracks.forEach((track, index) => {

      const item = document.createElement("li");

      const button = document.createElement("button");

      button.type = "button";
      button.className = "pc-track";
      button.dataset.index = String(index);

      button.innerHTML = `
        <span class="pc-track-number">
          ${String(index + 1).padStart(2, "0")}
        </span>

        <span>
          <span class="pc-track-title"></span>
          <span class="pc-track-subtitle"></span>
        </span>

        <span aria-hidden="true">↗</span>
      `;

      button.querySelector(".pc-track-title").textContent =
        track.title;

      button.querySelector(".pc-track-subtitle").textContent =
        track.subtitle || "";

      button.addEventListener("click", () => {
        loadTrack(index, true);
      });

      item.appendChild(button);

      playlist.appendChild(item);
    });
  }

  // =========================================================
  // 17. UPDATE ACTIVE PLAYLIST TRACK
  // =========================================================

  function updateActiveTrack() {

    const buttons = playlist.querySelectorAll(".pc-track");

    buttons.forEach((button, index) => {

      const active = index === activeIndex;

      button.setAttribute(
        "aria-current",
        active ? "true" : "false"
      );

      button.querySelector('[aria-hidden="true"]').textContent =
        active
          ? (audio.paused ? "Ⅱ" : "♫")
          : "↗";
    });
  }

  // =========================================================
  // 18. LOAD A TRACK
  // =========================================================

  function loadTrack(index, shouldPlay = false) {

    if (index < 0 || index >= tracks.length) {
      return;
    }

    activeIndex = index;

    const track = tracks[index];

    // Stop the previous track and reset its position.
    audio.pause();
    audio.currentTime = 0;

    // Load the new audio source.
    audio.src = track.src;
    audio.load();

    // Update player text.
    title.textContent = track.title;
    subtitle.textContent = track.subtitle || "";

    currentTime.textContent = "0:00";
    duration.textContent = "0:00";

    waveform.setAttribute("aria-valuenow", "0");

    // Clear previous waveform and status.
    waveformPeaks = [];
    drawWaveform(0);

    status.textContent = "";

    // Generate the new waveform.
    buildWaveform(track.src);

    // Update playlist appearance.
    updateActiveTrack();

    // Play if requested.
    if (shouldPlay) {

      audio.play().catch((error) => {

        status.textContent =
          "Playback could not start. Check the audio file path and hosting settings.";

        console.error("Audio playback failed:", error);
      });
    }
  }

  // =========================================================
  // 19. PLAY / PAUSE BUTTON
  // =========================================================

  playButton.addEventListener("click", async () => {

    // If no track has been selected, load the first one.
    if (activeIndex === -1) {
      loadTrack(0, true);
      return;
    }

    // Resume the audio context after a user interaction.
    if (audioContext && audioContext.state === "suspended") {
      await audioContext.resume();
    }

    if (audio.paused) {

      audio.play().catch((error) => {

        status.textContent =
          "Playback could not start. Please check the audio file.";

        console.error("Playback error:", error);
      });

    } else {

      audio.pause();

    }
  });

  // =========================================================
  // 20. PLAY EVENT
  // =========================================================

  audio.addEventListener("play", () => {

    playButton.textContent = "Ⅱ";

    playButton.setAttribute("aria-label", "Pause");

    playButton.title = "Pause";

    updateActiveTrack();
  });

  // =========================================================
  // 21. PAUSE EVENT
  // =========================================================

  audio.addEventListener("pause", () => {

    playButton.textContent = "▶";

    playButton.setAttribute("aria-label", "Play");

    playButton.title = "Play";

    updateActiveTrack();
  });

  // =========================================================
  // 22. AUDIO METADATA LOADED
  // =========================================================

  audio.addEventListener("loadedmetadata", () => {

    duration.textContent = formatTime(audio.duration);

    drawWaveform(0);
  });

  // =========================================================
  // 23. UPDATE PLAYBACK PROGRESS
  // =========================================================

  audio.addEventListener("timeupdate", () => {

    currentTime.textContent = formatTime(audio.currentTime);

    if (
      Number.isFinite(audio.duration) &&
      audio.duration > 0
    ) {

      const progress = audio.currentTime / audio.duration;

      // Redraw waveform to show played and unplayed sections.
      drawWaveform(progress);

      waveform.setAttribute(
        "aria-valuenow",
        String(Math.round(progress * 100))
      );
    }
  });

  // =========================================================
  // 24. AUTOMATICALLY PLAY NEXT TRACK
  // =========================================================

  audio.addEventListener("ended", () => {

    if (activeIndex < tracks.length - 1) {

      loadTrack(activeIndex + 1, true);

    } else {

      // Reset to the beginning after the final track.
      audio.currentTime = 0;

      drawWaveform(0);

      currentTime.textContent = "0:00";

      updateActiveTrack();
    }
  });

  // =========================================================
  // 25. AUDIO ERROR HANDLING
  // =========================================================

  audio.addEventListener("error", () => {

    const error = audio.error;

    let message = "Audio file unavailable.";

    if (error) {

      if (error.code === 2) {
        message = "Network error while loading the audio file.";
      } else if (error.code === 3) {
        message = "The browser could not decode this audio file.";
      } else if (error.code === 4) {
        message = "Audio format or file path is not supported.";
      }
    }

    status.textContent =
      message + " Check the track's src path and hosting settings.";

    console.error("Audio element error:", error);
  });

  // =========================================================
  // 26. REDRAW WAVEFORM WHEN WINDOW RESIZES
  // =========================================================

  window.addEventListener("resize", () => {

    const progress =
      Number.isFinite(audio.duration) && audio.duration > 0
        ? audio.currentTime / audio.duration
        : 0;

    drawWaveform(progress);
  });

  // =========================================================
  // 27. INITIALIZE PLAYER
  // =========================================================

  renderPlaylist();

  // Load the first track without automatically playing it.
  loadTrack(0, false);

})();