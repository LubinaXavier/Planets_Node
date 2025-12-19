const express = require("express");
const path = require("path");
const planets = require("./data.json");

const app = express();


app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));


app.use(express.static(path.join(__dirname, "public")));


app.get("/", (req, res) => {
    res.render("planet", { planet: planets[2] ,color:"#6f2ed6" 
});
});

app.get("/mercury", (req, res) => {
    res.render("planet", { planet: planets[0], color:"#419ebb" })
});
app.get("/venus", (req, res) => {
    res.render("planet", { planet: planets[1], color: "#eda249"})
});
app.get("/earth", (req, res) =>{
    res.render("planet", { planet: planets[2], color:"#6f2ed6" })
});
app.get("/mars", (req, res) =>{
    res.render("planet", { planet: planets[3],color: "#d14c32" })
});
app.get("/jupiter", (req, res) =>{
    res.render("planet", { planet: planets[4],color: "#d83a34"})
});
app.get("/saturn", (req, res) =>{
    res.render("planet", { planet: planets[5],color: "#cd5120"})
});
app.get("/uranus", (req, res) =>{
    res.render("planet", { planet: planets[6],color: "#1ec2a4"})
});
app.get("/neptune", (req, res) =>{
    res.render("planet", { planet: planets[7], color: "#2d68f0"})
});

const PORT = 2500;
app.listen(PORT,(err)=>{
    if(err){
        console.log("Error in saving");
    }
    console.log("Server running in port ",PORT);
})