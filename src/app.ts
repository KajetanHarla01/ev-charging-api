import express from "express";
import stationRoutes from "./routes/stationRoutes.js";
import userRoutes from "./routes/userRoutes.js";
import sessionRoutes from "./routes/sessionRoutes.js"
import { errorHandler } from "./middleware/errorHandler.js";
import "dotenv/config"
import authRoutes from "./routes/authRoutes.js"

const app = express();

app.use(express.json());

app.use("/stations", stationRoutes);
app.use("/users", userRoutes);
app.use("/sessions", sessionRoutes);
app.use("/auth", authRoutes);

app.get("/", (req, res) => {
  res.json({
    message: "EV Charging API",
    status: "OK"
  });
});

app.listen(3000, () => {
  console.log("Server running on port 3000");
});


app.use(errorHandler);

export default app;