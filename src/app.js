import express from "express";
import path from "path";
import { fileURLToPath } from "url";
import router from "./router.js";

const app = express();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Views
app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "..", "views"));

// Middlewares
app.use(express.urlencoded({ extended: true }));
app.use(express.json());

// Static files
app.use(express.static(path.join(__dirname, "..", "public")));

// Router con prefijo
app.use("/Crud-Celina", router);

// Redirect raíz
app.get("/", (req, res) => res.redirect("/Crud-Celina"));

const PORT = 3000;
app.listen(PORT, () => {
  console.log(`✅ http://localhost:${PORT}/Crud-Celina`);
});