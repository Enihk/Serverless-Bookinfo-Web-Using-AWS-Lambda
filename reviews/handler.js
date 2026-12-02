// reviews/handler.js

// Helper: build a response with version-specific star styling
function response(version, stars) {
  const reviews = [
    {
      reviewer: "Reviewer1",
      text: "An excellent read, full of wit and confusion.",
      rating: 5
    },
    {
      reviewer: "Reviewer2",
      text: "A classic Shakespearean comedy worth reading twice.",
      rating: 4
    }
  ];

  return {
    statusCode: 200,
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      version,
      stars,          // null | "black" | "red"
      reviews
    })
  };
}

exports.reviewV1 = async () => response("v1", null);
exports.reviewV2 = async () => response("v2", "black");
exports.reviewV3 = async () => response("v3", "red");