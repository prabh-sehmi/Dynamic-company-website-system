const express = require("express");
const fs = require("fs");
const path = require("path");

const app = express();

app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));
app.use(express.static("public"));

/* STEP 1: Read all company files */
const dataPath = path.join(__dirname, "data");

function getCompanies() {
  const files = fs.readdirSync(dataPath);

  return files.map(file => {
    const filePath = path.join(dataPath, file);
    const data = JSON.parse(fs.readFileSync(filePath, "utf-8"));
    return data;
  });
}

app.get("/", (req, res) => {
  res.render("temp");
});

/* ROUTE 1: List all companies */
app.get("/glen_group", (req, res) => {
  const companies = getCompanies();
  res.render("companies", { companies });
});


app.get("/glen_group/:slug", (req, res) => {
  const slug = req.params.slug;

  const companies = getCompanies();
  const company = companies.find(c => c.slug === slug);

  if (!company) {
    return res.status(404).send("Company not found");
  }

  res.render("layout", { company });
});

app.listen(3000);