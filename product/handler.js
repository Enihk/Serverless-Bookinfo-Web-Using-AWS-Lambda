// product/handler.js
const { renderPage } = require("./page");

exports.getProduct = async (event) => {
  // 1. Read URLs strictly from Environment Variables injected by Compose
  const detailUrl = process.env.DETAIL_URL;
  const reviewUrl = process.env.REVIEW_URL;
  const ratingUrl = process.env.RATING_URL;

  // 2. Determine the review version (default to v2 if not provided)
  let version = (event.queryStringParameters?.version || "v2").toLowerCase();

  // Handle the "random" version option
  if (version === "random") {
    const versions = ["v1", "v2", "v3"];
    version = versions[Math.floor(Math.random() * versions.length)];
  }

  try {
    // 3. Fetch data from all three downstream services concurrently
    const [detailRes, reviewRes, ratingRes] = await Promise.all([
      fetch(`${detailUrl}/detail`),
      fetch(`${reviewUrl}/review-${version}`),
      fetch(`${ratingUrl}/ratings`)
    ]);

    // 4. Check for downstream errors (404, 500, etc.)
    if (!detailRes.ok || !reviewRes.ok || !ratingRes.ok) {
      console.error("DOWNSTREAM FAILURE STATUSES:", {
        detail: detailRes.status,
        review: reviewRes.status,
        rating: ratingRes.status,
        urls: { detailUrl, reviewUrl, ratingUrl } // Logs URLs to help debug if they are undefined
      });
      return { 
        statusCode: 502, 
        body: "Downstream service failed." 
      };
    }

    // 5. Parse the JSON responses
    const detail = await detailRes.json();
    const review = await reviewRes.json();
    const rating = await ratingRes.json();

    // 6. Render the HTML page
    return {
      statusCode: 200,
      headers: { "Content-Type": "text/html" },
      body: renderPage({ detail, review, rating })
    };

  } catch (err) {
    // Catch network errors (e.g., if a URL is undefined, fetch will fail here)
    console.error("DOWNSTREAM EXCEPTION:", err.message);
    return { 
      statusCode: 502, 
      body: "Downstream service failed due to a network error." 
    };
  }
};