const express = require("express");
const path=require("path")
const { connectDB } = require("./connection");
const urlRoute = require("./routes/url");
const staticRoute = require("./routes/staticRouter");


const app = express();
const PORT = 8001;
app.set('view engine','ejs');
app.set('views',path.resolve('./views'))
app.use(express.json());
app.use(express.urlencoded({extended:false}))



connectDB("mongodb://127.0.0.1:27017/short-url").then(() =>
  console.log("MongoDB connected sucessfully")
);

app.use("/url", urlRoute);
app.use("/",staticRoute)

app.listen(PORT, () => console.log(`Server started at port ${PORT}`));
