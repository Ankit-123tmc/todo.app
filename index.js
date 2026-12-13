const express = require("express");
const app = express();

//load config from env file()
require("dotenv").config();
const PORT = process.env.PORT || 4000;

// middleware to parse json request body
app.use(express.json());

//import routes from TODO API
const todoRoutes = require("./routes/todos")


//mount or get add or append the todo API routes
app.use("/api/v1", todoRoutes);



//satrt
app.listen(PORT, () => {
    console.log(`Server started succcessfully at ${PORT}`);
})


//connect to the database
const dbConnect = require("./config/database");
dbConnect();

//default Route
app.get("/", (req, res) => {
    res.send(`<h1> This is HOMEPAGE baby</h1>`);
})







// const express = require("express");
// const app = express();

// app.listen(3000, () => {
//     console.log("App is running successfuly");
// });


