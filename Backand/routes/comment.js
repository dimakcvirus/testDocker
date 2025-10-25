const express = require("express");
const { getComments } = require("../controllers/comment");
const mapComment = require("../helpers/mapComment");

const router = express.Router({ mergeParams: true });

router.get("/", async (req, res) => {
  const comments = await getComments(req.query.post_id);
  
  res.send({ data: comments.map(mapComment) });
});

module.exports = router;


