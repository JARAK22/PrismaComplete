const express = require("express");
const app = express();
const port = 3000;

// cors
const cors = require("cors");
app.use(cors({
    origin: "http://localhost:5173",
    methods: ["GET", "POST", "PUT", "DELETE"],
    allowedHeaders: ["Content-Type"]
}));

app.use(express.json());

// routers
const avesRoute = require("./routes/avesRoute");
app.use("/api", avesRoute);

app.listen(port, () => {
    console.log(`Servidor corriendo en el puerto localhost:${port}`);
});
