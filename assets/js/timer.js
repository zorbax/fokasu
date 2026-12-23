const startButton = document.getElementById("start");
const countdown = document.getElementById("countdown");
const phase = document.getElementById("phase");
const time = document.getElementById("time");
const promptDialog = document.getElementById("prompt");
const promptTitle = document.getElementById("prompt-title");
const nextButton = document.getElementById("next");

const focus = {
  label: "Focus",
  minutes: 52,
  done: "Take a break!",
  alarm: document.getElementById("focus-alarm"),
};
const rest = {
  label: "Break",
  minutes: 17,
  done: "Back to work!",
  alarm: document.getElementById("break-alarm"),
};

let session = focus;
let deadline;
let interval;

function tick() {
  const remaining = Math.max(0, Math.ceil((deadline - Date.now()) / 1000));
  const minutes = Math.floor(remaining / 60);
  const seconds = String(remaining % 60).padStart(2, "0");
  time.textContent = `${minutes}:${seconds}`;

  if (remaining === 0) {
    clearInterval(interval);
    const next = session === focus ? rest : focus;
    promptTitle.textContent = session.done;
    nextButton.textContent = `Start ${next.minutes}-minute ${next.label.toLowerCase()}`;
    promptDialog.showModal();
    // The prompt still works when the browser blocks audio playback.
    session.alarm.play().catch(() => {});
  }
}

function startSession() {
  phase.textContent = session.label;
  deadline = Date.now() + session.minutes * 60_000;
  interval = setInterval(tick, 1000);
  tick();
  phase.focus();
}

startButton.addEventListener(
  "click",
  () => {
    startButton.hidden = true;
    countdown.hidden = false;
    startSession();
  },
  { once: true },
);

// Keep the next session available until the user starts it.
promptDialog.addEventListener("cancel", (event) => event.preventDefault());

nextButton.addEventListener("click", () => {
  session.alarm.pause();
  session.alarm.currentTime = 0;
  session = session === focus ? rest : focus;
  promptDialog.close();
  startSession();
});
