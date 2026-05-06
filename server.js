const express = require("express");
const bodyParser = require("body-parser");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(bodyParser.json());
app.use(express.static("public"));

let leads = [];
let sessions = {};

const ADMIN = {
  username: "admin",
  password: "1234"
};

app.post("/login", (req, res) => {
  const { username, password } = req.body;

  if (username === ADMIN.username && password === ADMIN.password) {
    const token = Date.now().toString();
    sessions[token] = true;
    return res.send({ success: true, token });
  }

  res.status(401).send({ success: false });
});

function isAuth(req) {
  const token = req.headers.authorization;
  return sessions[token];
}

app.post("/submit", (req, res) => {
  const { name, email } = req.body;
  leads.push({ id: Date.now(), name, email });
  res.send({ success: true });
});

app.get("/leads", (req, res) => {
  if (!isAuth(req)) return res.status(403).send("Unauthorized");
  res.send(leads);
});

app.delete("/lead/:id", (req, res) => {
  if (!isAuth(req)) return res.status(403).send("Unauthorized");

  leads = leads.filter(l => l.id != req.params.id);
  res.send({ success: true });
});

app.listen(3000, () => console.log("Server running on port 3000"));
