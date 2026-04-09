let allowCursorMove = true;

/* ---------- SCREEN CONTROL ---------- */
function showScreen(num) {
  document.querySelectorAll(".screen").forEach(s =>
    s.classList.remove("active")
  );
  document.getElementById(`screen${num}`).classList.add("active");
}

/* ---------- TYPING FUNCTION ---------- */
function typeSentences(id, sentences, speed = 60, pause = 1200, onComplete) {
  const el = document.getElementById(id);
  el.innerHTML = "";
  let s = 0, c = 0;

  function type() {
    if (s < sentences.length) {
      if (c < sentences[s].length) {
        el.innerHTML += sentences[s][c++];
        setTimeout(type, speed);
      } else {
        el.innerHTML += "<br><br>";
        s++; c = 0;
        setTimeout(type, pause);
      }
    } else {
      if (typeof onComplete === "function") {
        onComplete();   // 🔥 typing finished
      }
    }
  }
  type();
}

/* ---------- SCREEN 1 ---------- */
typeSentences("typingText", [
  "I tried my level best,",
  "hope you like it."
], 70, 1000);

setTimeout(() => {
  showScreen(2);
  typeSentences("enterText", ["Enter your name"], 80, 800);
}, 5000);

/* ---------- NAME CHECK ---------- */

function checkName() {
  const name = document.getElementById("nameInput").value.trim().toLowerCase();

  if (name === "jaanu") {
    const music = document.getElementById("bgMusic");
music.volume = 0.4;
music.play();


    /* ---- SCREEN 3 : TREE BIRTHDAY ---- */
    showScreen(3);
    typeSentences("birthdayText", ["HAPPY BIRTHDAY 🎉"], 100, 1000);

    /* ---- GO TO SCREEN 4 AFTER TREE ---- */
    setTimeout(() => {
      showScreen(4);
      allowCursorMove = true;   // enable cursor-follow again
    }, 4500);

    /* ---- ZOOM TRANSITION TO SCREEN 5 ---- */
    setTimeout(() => {
      zoomToFinalScreen();
    }, 20000);

  } else {
    document.getElementById("error").textContent = "Access denied ❌";
  }
}


/* ---------- CURSOR FOLLOW FOR IMAGES ---------- */
document.addEventListener("mousemove", e => {
  if (!allowCursorMove) return;

  const circle = document.querySelector(".circle");
  if (!circle || !circle.closest(".active")) return;

  const x = (e.clientX / window.innerWidth - 0.5) * 40;
  const y = (e.clientY / window.innerHeight - 0.5) * 40;

  circle.style.transform =
    `translate(calc(-50% + ${x}px), calc(-50% + ${y}px)) rotate(${Date.now() / 120}deg)`;
});

/* ---------- ZOOM TRANSITION TO SCREEN 5 ---------- */
function zoomToFinalScreen() {

  const screen4 = document.getElementById("screen4");

  // Stop cursor movement during zoom
  allowCursorMove = false;

  // Apply zoom-out class
  screen4.classList.add("zoom-out");

  // After zoom animation, go to screen 5
  setTimeout(() => {
    screen4.classList.remove("active", "zoom-out");
    showScreen(5);
    showFinalMessage();
  }, 2300);
}

/* ---------- FINAL MESSAGE ---------- */

function showFinalMessage() {
  typeSentences(
    "finalText",
    [
      "happy birthday jaanu",
      "Hope this will be there forever.",
      
    ],
    60,
    1500,
    stopMusicAfterTyping   // 👈 callback
  );
}
function stopMusicAfterTyping() {
  const music = document.getElementById("bgMusic");
  if (!music) return;

  let vol = music.volume;

  const fadeOut = setInterval(() => {
    if (vol > 0.05) {
      vol -= 0.05;
      music.volume = vol;
    } else {
      music.pause();
      music.currentTime = 0;
      clearInterval(fadeOut);
    }
  }, 120);
}

