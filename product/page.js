const escapeHtml = (value) => String(value ?? "")
  .replace(/&/g, "&amp;")
  .replace(/</g, "&lt;")
  .replace(/>/g, "&gt;")
  .replace(/"/g, "&quot;")
  .replace(/'/g, "&#39;");

exports.renderPage = ({ detail, review, rating }) => {
  const version = review.version;

  const cards = review.reviews.map((item) => {
    // Fix: Match the lowercase keys in the ratings JSON
    const score = rating.ratings[item.reviewer.toLowerCase()];
    
    // Fix: Reviews doesn't have a "showStars" boolean, so we check if stars exist in the response
    const showStars = review.stars !== null; 
    const color = version === "v3" ? "red" : "black";
    
    const stars = showStars && Number.isInteger(score)
      ? `<div class="stars" style="color:${color}">${"★".repeat(score)}${"☆".repeat(5 - score)}</div>`
      : "";

    return `<div class="card">
      <h3>${escapeHtml(item.reviewer)}</h3>
      ${stars}
      <p class="quote">"${escapeHtml(item.text)}"</p>
    </div>`;
  }).join("");

  return `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${escapeHtml(detail.title)} · Once Upon a Book</title>
<style>
  :root {
    --ink: #48354f;
    --pink: #f9e5ed;
    --lavender: #eee5fa;
    --gold: #9b742b;
  }
  body { 
    font-family: Georgia, serif; 
    background: linear-gradient(135deg, var(--pink), var(--lavender));
    color: var(--ink);
    max-width: 800px; 
    margin: 40px auto; 
    padding: 20px; 
    min-height: 100vh;
  }
  .container {
    background: rgba(255, 255, 255, 0.85);
    padding: 40px;
    border-radius: 20px;
    box-shadow: 0 10px 30px rgba(118, 90, 123, 0.1);
    border: 1px solid #eadde6;
  }
  h1 { margin: 0 0 10px 0; font-size: 36px; color: var(--ink); }
  .author { color: #86647e; font-size: 18px; margin-bottom: 30px; font-style: italic; }
  .details { 
    display: grid; grid-template-columns: 1fr 1fr; gap: 15px; 
    background: #fff; padding: 20px; border-radius: 12px; margin-bottom: 30px;
  }
  .details dt { color: #888; font-size: 12px; text-transform: uppercase; letter-spacing: 1px; }
  .details dd { margin: 5px 0 0 0; font-size: 16px; }
  h2 { border-bottom: 2px solid var(--pink); padding-bottom: 10px; margin-top: 40px; }
  .card { 
    background: #fff; border: 1px solid #ead9e5; 
    border-radius: 12px; padding: 20px; margin-bottom: 15px;
    box-shadow: 0 4px 10px rgba(0,0,0,0.02);
  }
  .card h3 { margin: 0 0 10px 0; font-size: 18px; }
  .stars { font-size: 22px; letter-spacing: 2px; margin-bottom: 15px; }
  .quote { color: #666; line-height: 1.6; margin: 0; font-style: italic; }
  .version-note { text-align: center; color: #888; font-size: 14px; margin-top: 40px; }
</style>
</head>
<body>
  <div class="container">
    <h1>${escapeHtml(detail.title)}</h1>
    <div class="author">by ${escapeHtml(detail.author)}</div>

    <dl class="details">
      <div><dt>Language</dt><dd>${escapeHtml(detail.language)}</dd></div>
      <div><dt>Pages</dt><dd>${escapeHtml(detail.pages)}</dd></div>
      <div><dt>Year</dt><dd>${escapeHtml(detail.year)}</dd></div>
      <div><dt>ISBN</dt><dd>${escapeHtml(detail.isbn)}</dd></div>
    </dl>

    <h2>Reader Reviews</h2>
    ${cards}
    
    <p class="version-note">Average Rating: ${rating.average} · Version: ${version.toUpperCase()}</p>
  </div>
</body>
</html>`;
};