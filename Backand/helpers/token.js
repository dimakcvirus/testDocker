const jwt = require("jsonwebtoken");

const sign = process.env.JWT_SECRET;

/*
    sign — это секретный ключ, который знает только сервер (например "my_secret_key").
    { expiresIn: "30d" } — срок жизни токена (в данном случае 30 дней).После этого токен станет недействительным.
*/
module.exports = {
  generate(data) {
    return jwt.sign(data, sign, { expiresIn: "30d" });
  },
  verify(token) {
    return jwt.verify(token, sign);
  },
};
