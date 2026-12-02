// details/handler.js
exports.getDetail = async () => {
  return {
    statusCode: 200,
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      id: "book-001",
      title: "The Comedy of Errors",
      author: "William Shakespeare",
      year: 1594,
      pages: 120,
      language: "English",
      isbn: "978-0743484871"
    })
  };
};