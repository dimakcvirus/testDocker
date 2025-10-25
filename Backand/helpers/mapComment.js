/*
 Маппер - 👉  это “переводчик данных”**, который берёт «сырые» данные (например, из базы)
  и преобразует их в удобный или безопасный вид** перед тем,
как отправить дальше — в клиент, API или другую часть программы.
*/
module.exports = function (comment) {
  return {
    content: comment.content,
    author: comment.author?.login || "Unknown",
    id: comment._id,
    publishedAt: comment.createdAt,
  };
};
