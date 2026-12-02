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
const db = require("./db.js");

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

app.get("/events", async (req, res) => {

});

app.get("/events/next", async (req, res) => {
    
});

app.get("/events/nextExt", async (req, res) => {
    
});

app.get("/event/:id", async (req, res) => {
    
});

// people endpoints

app.get("/people", async (req, res) => {
    try {
        let query = `SELECT id, first_name, last_name FROM people;`
        let data = (await db.pgGetPool().query(query)).rows;
        res.status(200).json(data)

    } catch(error) {
        // if something is wrong, return proper statsus code
        console.log(error)
        res.status(500).json(["Internal Error"])
    }
});

app.get("/people/school", async (req, res) => {
    try {
        let query = `SELECT id, first_name, last_name FROM people WHERE is_gfu = true;`
        let data = (await db.pgGetPool().query(query)).rows;
        res.status(200).json(data)

    } catch(error) {
        // if something is wrong, return proper statsus code
        console.log(error)
        res.status(500).json(["Internal Error"])
    }
});

app.get("/people/:id", async (req, res) => {
    let id = req.params.id;
    try {
        let query = `SELECT first_name, last_name FROM people WHERE id = $1;`
        let data = (await db.pgGetPool().query(query, [id])).rows[0];
        res.status(200).json(data)

    } catch(error) {
        // if something is wrong, return proper statsus code
        console.log(error)
        res.status(500).json(["Internal Error"])
    }
});


// speakers and hosts

app.get("/speaker/event/:id", async (req, res) => {
    let id = req.params.id;
    try {
        let query = `
                SELECT p.first_name, p.last_name 
                FROM event_speakers es
                JOIN people p ON p.id = es.event_id
                WHERE p.id = $1;
            `
        let data = (await db.pgGetPool().query(query, [id])).rows;
        res.status(200).json(data)

    } catch(error) {
        // if something is wrong, return proper statsus code
        console.log(error)
        res.status(500).json(["Internal Error"])
    }
});

app.get("/host/event/:id", async (req, res) => {
    let id = req.params.id;
    try {
        let query = `
                SELECT p.first_name, p.last_name 
                FROM event_hosts eh
                JOIN people p ON p.id = eh.event_id
                WHERE p.id = $1;
            `
        let data = (await db.pgGetPool().query(query, [id])).rows;
        res.status(200).json(data)

    } catch(error) {
        // if something is wrong, return proper statsus code
        console.log(error)
        res.status(500).json(["Internal Error"])
    }
});

// location end points

app.get("/locations", async (req, res) => {
    try {
        let query = `SELECT * FROM location;`
        let data = (await db.pgGetPool().query(query)).rows;
        res.status(200).json(data)

    } catch(error) {
        // if something is wrong, return proper statsus code
        console.log(error)
        res.status(500).json(["Internal Error"])
    }
});

app.get("/location/:id", async (req, res) => {
    let id = req.params.id;
    try {
        let query = `SELECT * FROM location WHERE id = $1;`
        let data = (await db.pgGetPool().query(query, [id])).rows[0];
        delete data.id
        res.status(200).json(data)

    } catch(error) {
        // if something is wrong, return proper statsus code
        console.log(error)
        res.status(500).json(["Internal Error"])
    }
});

app.listen(3003, () => console.log("listening on port 3003"))