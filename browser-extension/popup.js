"use strict";

const status = document.getElementById("status");
const media = document.getElementById("media");
const returnButton = document.getElementById("returnButton");
const cookieStatus = document.getElementById("cookieStatus");
const copyCookies = document.getElementById("copyCookies");
let activeTabId = null;
let activeTabUrl = null;

chrome.tabs.query({ active: true, currentWindow: true }).then(([tab]) => {
  if (!tab?.id) return;
  activeTabId = tab.id;
  activeTabUrl = /^https?:/.test(tab.url || "") ? tab.url : null;
  copyCookies.disabled = !activeTabUrl;
  if (activeTabUrl) copyCookies.textContent = `Copy cookies for ${new URL(activeTabUrl).hostname}`;
  else cookieStatus.textContent = "Open the site you are logged in to (TikTok, Instagram, X…) first.";
  return chrome.runtime.sendMessage({ type: "SAVEFLOW_HELPER_SESSION", tabId: tab.id });
}).then((response) => {
  const session = response?.session;
  if (!session) return;
  const candidates = session.candidates || [];
  status.textContent = candidates.length
    ? `${candidates.length} media candidates detected on this tab.`
    : "No media yet. Interact with the page, then check again.";
  media.hidden = !candidates.length;
  for (const candidate of candidates.slice(0, 8)) {
    const item = document.createElement("li");
    item.title = candidate.url;
    item.textContent = `${candidate.kind} · ${new URL(candidate.url).hostname}`;
    media.appendChild(item);
  }
  returnButton.hidden = false;
});

copyCookies.addEventListener("click", async () => {
  try {
    // Everything this tab's URL would send, HttpOnly login cookies included.
    const cookies = await chrome.cookies.getAll({ url: activeTabUrl });
    if (!cookies.length) {
      cookieStatus.textContent = "This site has no cookies. Log in first, then try again.";
      return;
    }
    await navigator.clipboard.writeText(SaveflowMedia.cookiesToNetscape(cookies));
    cookieStatus.textContent = `Copied ${cookies.length} cookies. Paste them into Saveflow → “Login cookies (optional)”.`;
  } catch (error) {
    cookieStatus.textContent = `Could not copy cookies: ${error.message}`;
  }
});

returnButton.addEventListener("click", () => {
  chrome.runtime.sendMessage({ type: "SAVEFLOW_HELPER_RETURN", tabId: activeTabId }).then(() => window.close());
});
