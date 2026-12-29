// Calls your Flask API and returns { ok, status, data }. It never throws, so one place handles every error.
async function api(method, url, body) {
  const options = { method, headers: {} };
  if (body !== undefined) {
    options.headers["Content-Type"] = "application/json";
    options.body = JSON.stringify(body);
  }
  try {
    const res = await fetch(url, options);
    const data = await res.json().catch(() => null);
    return { ok: res.ok, status: res.status, data };
  } catch (err) {
    return { ok: false, status: 0, data: { error: "Cannot reach the server. Is it running?" } };
  }
}

// Picks a readable message from an error reply such as {"error": "..."} or {"errors": {"name": "..."}}.
function errorText(data) {
  if (data && typeof data.error === "string") return data.error;
  if (data && data.errors && typeof data.errors === "object") return Object.values(data.errors).join(" ");
  return "Something went wrong. Please try again.";
}

// Quote Generator page (starter). Complete every TODO.
const nextButton = document.getElementById("next");
const message = document.getElementById("message");
const historyList = document.getElementById("history");

function showQuote(quote) {
  // TODO: put quote.text and quote.author into #quote-text and #quote-author with textContent, then show #quote
}

function showHistory(quotes) {
  historyList.replaceChildren();
  // TODO: one <li> per quote: the text, and the author in a <small> (textContent only)
}

async function getQuote() {
  nextButton.disabled = true;
  message.textContent = "";
  // TODO: GET /api/quote. On success: showQuote(result.data.quote) and showHistory(result.data.history).
  //       On failure: show errorText(result.data) in #message, and still show result.data.history if it is there.
  nextButton.disabled = false;
}

nextButton.addEventListener("click", getQuote);
// TODO: load the saved history when the page opens (GET /api/history)
