// const { body, validationResult } = require("express-validator");
const express = require("express");
const app = express();
const path = require("node:path");
const usersRouter = require("./routes/usersRouter");

// defined views folder and view engine for server
app.set("views", path.join(__dirname, "views"));
app.set("view engine", "ejs");

// define static assets root directory and give it to the server
const assetsPath = path.join(__dirname, "public"); //used node:path module to join current directory with "public"
app.use(express.static(assetsPath)); //express.static() is a middleware function that defines to express where to find static assets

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