const Post = require("../models/postModel");

// список усіх постів
exports.list = async (req, res) => {
  const posts = await Post.find();
  res.render("posts", { posts });
};

// порожня форма
exports.addForm = (req, res) => res.render("form", { post: null });

// створення поста
exports.create = async (req, res) => {
  const { title, description, author } = req.body;
  await Post.create({ title, description, author });
  res.redirect("/posts");
};

// форма з даними поста
exports.editForm = async (req, res) => {
  const post = await Post.findById(req.params.id);
  res.render("form", { post });
};

// збереження змін
exports.update = async (req, res) => {
  const { title, description, author } = req.body;
  await Post.findByIdAndUpdate(req.params.id, { title, description, author });
  res.redirect("/posts");
};

// видалення
exports.remove = async (req, res) => {
  await Post.findByIdAndDelete(req.params.id);
  res.redirect("/posts");
};