const {Router} = require("express");    

const indexRouter = Router();   


const messages = [
  {
    text: "Hi there!",
    user: "Amando",
    added: new Date()
  },
  {
    text: "Hello World!",
    user: "Charles",
    added: new Date()
  }
];

indexRouter.get("/", (req, res) => {
  res.render("index", { messages: messages, title: "Message Board" });
});

indexRouter.get("/new", (req, res) => {
  res.render("form", { title: "New Message" });
});

indexRouter.post("/new", (req, res) => {
  const { user, text } = req.body;
  messages.push({ user, text, added: new Date() });
  res.redirect("/");
});

module.exports = indexRouter;
