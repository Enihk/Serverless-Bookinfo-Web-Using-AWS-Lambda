// ratings/handler.js
exports.getRatings = async () => {
  return {
    statusCode: 200,
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      bookId: "book-001",
      ratings: {
        reviewer1: 5,
        reviewer2: 4
      },
      average: 4.5
    })
  };
};