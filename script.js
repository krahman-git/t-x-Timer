const month = 11;
const day = 20;

const elements = {
  days: document.querySelector("#days"),
  hours: document.querySelector("#hours"),
  minutes: document.querySelector("#minutes"),
  seconds: document.querySelector("#seconds"),
  deadline: document.querySelector("#deadline-label"),
  footerYear: document.querySelector("#footer-year"),
};

function nextDeadline(now) {
  const year = now.getFullYear();
  const deadline = new Date(year, month, day + 1);
  if (now >= deadline) deadline.setFullYear(year + 1);
  return deadline;
}

const deadline = nextDeadline(new Date());
const dueDate = new Date(deadline.getFullYear(), month, day);
elements.deadline.textContent = dueDate.toLocaleDateString(undefined, {
  month: "long",
  day: "numeric",
  year: "numeric",
});
elements.footerYear.textContent = deadline.getFullYear();

function updateCountdown() {
  const remaining = Math.max(0, deadline.getTime() - Date.now());
  const totalSeconds = Math.floor(remaining / 1000);
  const values = {
    days: Math.floor(totalSeconds / 86400),
    hours: Math.floor((totalSeconds % 86400) / 3600),
    minutes: Math.floor((totalSeconds % 3600) / 60),
    seconds: totalSeconds % 60,
  };

  for (const [unit, value] of Object.entries(values)) {
    elements[unit].textContent = String(value).padStart(2, "0");
  }
}

updateCountdown();
window.setInterval(updateCountdown, 1000);

document.querySelector("#share-button").addEventListener("click", async () => {
  const status = document.querySelector("#share-status");
  const shareData = {
    title: document.title,
    text: "The final countdown is on. Your mission ends December 20.",
    url: window.location.href,
  };

  try {
    if (navigator.share) {
      await navigator.share(shareData);
    } else {
      await navigator.clipboard.writeText(window.location.href);
      status.textContent = "Link copied to clipboard.";
    }
  } catch (error) {
    if (error.name !== "AbortError") {
      status.textContent = "Unable to share right now. Copy the page link from your browser.";
    }
  }
});
