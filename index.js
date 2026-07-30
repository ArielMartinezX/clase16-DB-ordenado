const express = require("express");
const app = express();

app.use(express.json()); // permite que el body se lea en json - parseo del body

const autoRouter = require("./ROUTES/auto.routes")

app.use("/auto", autoRouter);

app.listen(3000, () => {
    console.log("servidor ok");
});