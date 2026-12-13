const router = require("express").Router();
const posts = require("../controllers/postController");

router.get("/posts", posts.list);
router.get("/add-post", posts.addForm);
router.post("/add-post", posts.create);
router.get("/edit-post/:id", posts.editForm);
router.post("/edit-post/:id", posts.update);
router.post("/delete-post/:id", posts.remove);

module.exports = router;