chrome.omnibox.onInputEntered.addListener((text) => {
  chrome.tabs.create({ url: chrome.runtime.getURL("dashboard.html") });
});
