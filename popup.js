const toggle = document.getElementById("enableToggle");
const statusText = document.getElementById("statusText");
const reloadBtn = document.getElementById("reloadBtn");
const toast = document.getElementById("toast");


chrome.storage.local.get("enabled", (data) => {
  const enabled = data.enabled !== false; 
  toggle.checked = enabled;
  statusText.textContent = enabled ? "Active" : "Paused";
});


toggle.addEventListener("change", () => {
  const enabled = toggle.checked;
  chrome.storage.local.set({ enabled });
  statusText.textContent = enabled ? "Active" : "Paused";


  sendToGmail({ type: "SET_ENABLED", enabled });
});


reloadBtn.addEventListener("click", () => {
  sendToGmail({ type: "RELOAD" });


  toast.style.display = "block";
  setTimeout(() => { toast.style.display = "none"; }, 2000);
});

function sendToGmail(message) {
  chrome.tabs.query({ url: "https://mail.google.com/*" }, (tabs) => {
    tabs.forEach((tab) => {
      chrome.tabs.sendMessage(tab.id, message).catch(() => {});
    });
  });
}