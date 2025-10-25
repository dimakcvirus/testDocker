const mongoose = require("mongoose");
const mapComment = require("./mapComment");

/*
 Маппер - 👉  это “переводчик данных”**, который берёт «сырые» данные (например, из базы)
  и преобразует их в удобный или безопасный вид** перед тем,
как отправить дальше — в клиент, API или другую часть программы.
*/
module.exports = function (post) {
  console.log("testmidleware", post);
  return {
    id: post.id || post._id.toString(),
    title: post.title,
    imageUrl: post.image || post.image_url,
    content: post.content,
    comments: post.comments.map((comment) =>
      mongoose.isObjectIdOrHexString(comment) ? comment : mapComment(comment)
    ),
    publishedAt: post.published_at || post.createdAt,
  };
};
