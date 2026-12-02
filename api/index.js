/**
 * This is the main file that will be running to the world
 */

// import packages
const express = require('express');
const app = express();
const cors = require("cors"); //this is a library to config easily cors
const path = require('node:path');

// importing required custom files
const m = require('./main.js')

// constant vars
const HELPER_DEST = './helpers'

app.use(express.json());
app.use(cors({ origin: true })); // enable origin cors

// main api backend page
app.get("/", (req, res) => {
    res.sendFile(__dirname + '/public/index.html');
});

// ADD ADMIN AUTHENTICATION LATER
app.get("/admin", (req, res) => {
    res.sendFile(__dirname + '/private/admin/index.html');
});
app.get("/admin/:page", (req, res) => {
	res.sendFile(path.join(__dirname, "private/admin", `${req.params.page}.html`))
});
app.use("/admin/css", express.static(path.join(__dirname, "private/admin/css")));
app.use("/admin/js", express.static(path.join(__dirname, "private/admin/js")));

// testing route
app.get("/test", async (req, res)=> {
    console.log("l")
    let o = await m.test();
    res.json(o);
});


// backend router manager
const beRouter = require(HELPER_DEST + "/router_backend")
app.use("/be", beRouter)

// event end points

app.get("/events", (req, res) => {

});

app.get("/events/full", (req, res) => {
    
});

app.get("/events/ext", (req, res) => {
    
});

// people endpoints

app.get("/people", (req, res) => {
    
});

app.get("/people/:id", (req, res) => {
    
});

app.get("/people/school", (req, res) => {
    
});

// location end points

app.get("/locations", (req, res) => {
    
});

app.get("/location/:id", (req, res) => {
    
});

// chapel titles

app.get("/speaker/:id", (req, res) => {
    
});

// speaker routers
const peopleRouter = require(HELPER_DEST + "/router_people")
app.use("/people", peopleRouter);


app.listen(3003, () => console.log("listening on port 3003"))