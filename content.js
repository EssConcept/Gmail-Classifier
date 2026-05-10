
const SENDER_RULES = [
  // Security / Account
  { domains: ["accounts.google.com", "google.com", "googlemail.com", "no-reply.accounts.google.com"], category: "Security", color: "#e91e63" },
  { domains: ["account.microsoft.com", "microsoft.com", "microsoftonline.com"], category: "Security", color: "#e91e63" },
  { domains: ["appleid.apple.com", "apple.com"], category: "Security", color: "#e91e63" },
  { domains: ["security.twitter.com", "twitter.com", "x.com"], category: "Security", color: "#e91e63" },
  { domains: ["security.instagram.com", "instagram.com", "facebookmail.com"], category: "Security", color: "#e91e63" },
  { domains: ["github.com", "noreply.github.com"], category: "Security", color: "#e91e63" },

  // Job / Career
  { domains: ["linkedin.com", "linkedin.co", "e.linkedin.com", "jobs-noreply.linkedin.com"], category: "Job Offer", color: "#8e24aa" },
  { domains: ["indeed.com", "glassdoor.com", "stepstone.de", "karriere.at"], category: "Job Offer", color: "#8e24aa" },
  { domains: ["smartrecruiters.com", "greenhouse.io", "lever.co", "workable.com"], category: "Job Offer", color: "#8e24aa" },

  // School / University
  { domains: ["moodle.org", "canvas.com", "blackboard.com"], category: "School", color: "#f57c00" },
  { domains: ["coursera.org", "udemy.com", "edx.org"], category: "School", color: "#f57c00" },

  // Finance
  { domains: ["paypal.com", "paypal.de", "service.paypal.com"], category: "Finance", color: "#00897b" },
  { domains: ["revolut.com", "n26.com", "wise.com"], category: "Finance", color: "#00897b" },
  { domains: ["stripe.com", "billing.stripe.com"], category: "Finance", color: "#00897b" },

  // Shopping
  { domains: ["amazon.com", "amazon.de", "amazon.co.uk", "ses.amazon.com"], category: "Shopping", color: "#039be5" },
  { domains: ["ebay.com", "ebay.de", "ebay.at"], category: "Shopping", color: "#039be5" },
  { domains: ["aliexpress.com", "shein.com", "zalando.de", "zalando.si"], category: "Shopping", color: "#039be5" },
  { domains: ["myhermes.co.uk", "dhl.com", "dpd.com", "ups.com", "fedex.com"], category: "Shopping", color: "#039be5" },

  // Promo / Newsletters
  { domains: ["newsletters.apple.com", "news.apple.com"], category: "Promo", color: "#7cb342" },
  { domains: ["spotify.com", "noreply.spotify.com"], category: "Promo", color: "#7cb342" },
  { domains: ["netflix.com", "noreply.netflix.com"], category: "Promo", color: "#7cb342" },
];

const KEYWORD_CATEGORIES = [
  {
    name: "Urgent", color: "#e53935",
    keywords: ["urgent", "asap", "deadline", "due today", "action required", "immediately", "critical", "overdue", "response needed"],
  },
  {
    name: "Security", color: "#e91e63",
    keywords: ["verify your email", "verify your account", "confirm your email", "confirm your account", "security alert", "security code", "security check", "sign-in attempt", "suspicious activity", "unusual activity", "two-factor", "2fa", "one-time code", "otp", "password reset", "password was changed", "password was reset", "your pin", "new device", "new sign-in", "account recovery", "verify it's you", "someone signed in"],
  },
  {
    name: "Job Offer", color: "#8e24aa",
    keywords: ["job offer", "job application", "interview", "hiring", "internship", "offer letter", "recruiter", "we'd like to offer", "application received", "your application"],
  },
  {
    name: "School", color: "#f57c00",
    keywords: ["university", "lecture", "exam", "assignment", "homework", "course", "grade", "enrollment", "semester", "thesis"],
  },
  {
    name: "Work", color: "#fb8c00",
    keywords: ["meeting", "standup", "zoom", "teams call", "project", "sprint", "pull request", "code review", "deliverable", "presentation", "report", "ticket"],
  },
  {
    name: "Finance", color: "#00897b",
    keywords: ["invoice", "payment due", "bill", "bank statement", "credit card", "wire transfer", "transaction", "direct debit", "amount due", "refund processed"],
  },
  {
    name: "Shopping", color: "#039be5",
    keywords: ["your order", "order confirmed", "order shipped", "order delivered", "delivery update", "package", "tracking number", "estimated arrival", "out for delivery", "has been shipped"],
  },
  {
    name: "Promo", color: "#7cb342",
    keywords: ["promo", "sale", "discount", "newsletter", "unsubscribe", "offer expires", "limited time", "% off", "coupon", "deal", "flash sale", "free trial", "earn rewards", "special offer"],
  },
];

function classifyBySender(senderEmail) {
  if (!senderEmail) return null;
  const domain = senderEmail.split("@")[1]?.toLowerCase();
  if (!domain) return null;

  for (const rule of SENDER_RULES) {
    if (rule.domains.some((d) => domain === d || domain.endsWith("." + d))) {
      return { name: rule.category, color: rule.color, source: "sender" };
    }
  }
  return null;
}

function classifyByKeywords(subject, preview) {
  const text = (subject + " " + preview).toLowerCase();
  for (const cat of KEYWORD_CATEGORIES) {
    if (cat.keywords.some((kw) => text.includes(kw))) {
      return { name: cat.name, color: cat.color, source: "keyword" };
    }
  }
  return { name: "Personal", color: "#78909c", source: "default" };
}


function processRow(row) {
  if (row.hasAttribute("data-gc")) return;
  row.setAttribute("data-gc", "1");

  const subjectEl = row.querySelector(".bog");
  if (!subjectEl) return;

  const subject = subjectEl.innerText.trim();
  const previewEl = row.querySelector(".y2");
  const preview = previewEl ? previewEl.innerText.trim() : "";

  const senderEl = row.querySelector(".zF") || row.querySelector(".yP");
  const senderEmail = senderEl?.getAttribute("email") || "";

  const result = classifyBySender(senderEmail) || classifyByKeywords(subject, preview);

  const senderCell = row.querySelector("td.yX") || senderEl?.closest("td");
  const targetCell = senderCell || row.querySelector(".a4W") || row.querySelector("td.xY");
  if (!targetCell) return;

  // Badge: dot + label
  const badge = document.createElement("span");
  badge.setAttribute("data-gc-badge", "1");
  badge.style.cssText = `
    display: inline-flex;
    align-items: center;
    gap: 5px;
    margin-right: 8px;
    vertical-align: middle;
    flex-shrink: 0;
    pointer-events: none;
  `;

  const dot = document.createElement("span");
  dot.style.cssText = `
    display: inline-block;
    width: 10px;
    height: 10px;
    min-width: 10px;
    border-radius: 50%;
    background: ${result.color};
    box-shadow: 0 0 6px ${result.color}bb;
  `;

  const label = document.createElement("span");
  label.style.cssText = `
    font-size: 11px;
    font-weight: 700;
    color: ${result.color};
    white-space: nowrap;
    font-family: 'Google Sans', Roboto, Arial, sans-serif;
    letter-spacing: 0.3px;
  `;
  label.textContent = result.name;

  badge.title = `${result.name} · via ${result.source}${senderEmail ? " · " + senderEmail : ""}`;

  badge.appendChild(dot);
  badge.appendChild(label);
  targetCell.insertBefore(badge, targetCell.firstChild);
}

function scanRows() {
  document.querySelectorAll("tr.zA:not([data-gc])").forEach(processRow);
}

const observer = new MutationObserver((mutations) => {
  for (const m of mutations) {
    for (const node of m.addedNodes) {
      if (node.nodeType !== 1) continue;
      if (node.matches?.("tr.zA") && !node.hasAttribute("data-gc")) processRow(node);
      node.querySelectorAll?.("tr.zA:not([data-gc])").forEach(processRow);
    }
  }
});

observer.observe(document.body, { childList: true, subtree: true });

setTimeout(scanRows, 1000);
setTimeout(scanRows, 3000);

let classifierEnabled = true;

chrome.storage.local.get("enabled", (data) => {
  classifierEnabled = data.enabled !== false;
  if (classifierEnabled) scanRows();
});

chrome.runtime.onMessage.addListener((msg) => {
  if (msg.type === "SET_ENABLED") {
    classifierEnabled = msg.enabled;
    if (!classifierEnabled) {
      document.querySelectorAll("[data-gc-badge]").forEach(el => el.style.display = "none");
    } else {
      document.querySelectorAll("[data-gc-badge]").forEach(el => el.style.display = "inline-flex");
      scanRows();
    }
  }

  if (msg.type === "RELOAD") {
    document.querySelectorAll("[data-gc-badge]").forEach(el => el.remove());
    document.querySelectorAll("tr.zA[data-gc]").forEach(row => row.removeAttribute("data-gc"));
    scanRows();
  }
});