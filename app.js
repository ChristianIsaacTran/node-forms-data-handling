// const { body, validationResult } = require("express-validator");
const express = require("express");
const app = express();
const path = require("node:path");
const usersRouter = require("./routes/usersRouter");

// defined views folder and view engine for server
app.set("views", path.join(__dirname, "views"));
app.set("view engine", "ejs");

// allows express to read form inputs
app.use(express.urlencoded({ extended:true}));

// set the root path to the usersRouter
app.use("/", usersRouter);


const PORT = process.env.PORT || 3000;

app.listen(PORT, (error) => {
    if(error) {
        console.log(error);
        throw error;
    }

    console.log(`Server is running on port ${PORT}`);
})