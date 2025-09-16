import express from "express";
import cors from "cors";
import dotenv from "dotenv";

dotenv.config();
const app = express();
app.use(cors());
app.use(express.json());

app.get("/health", (req, res) => res.send({ status: "ok" }));

app.post("/api/submit_idea", (req, res) => {
  const { idea } = req.body;
  res.json({ received: idea || "no idea provided" });
});

const port = process.env.PORT || 3001;
app.listen(port, () => console.log(`Server running on port ${port}`));
