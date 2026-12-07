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
const placeholder = require("./helpers/placeholder.js")

// constant vars
const HELPER_DEST = './helpers'

app.use(express.json());
app.use(cors({ origin: true })); // enable origin cors

// main api backend page
app.get("/", (req, res) => {
    res.sendFile(__dirname + '/public/index.html');
});

// ADD ADMIN AUTHENTICATION LATER

app.use("/admin/css", express.static(path.join(__dirname, "private/admin/css")));
app.use("/admin/js", express.static(path.join(__dirname, "private/admin/js")));

app.get("/admin/:page", (req, res) => {
	res.sendFile(path.join(__dirname, "private/admin", `${req.params.page}.html`))
});

app.get("/admin", (req, res) => {
    res.sendFile(__dirname + '/private/admin/index.html');
});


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

// get all events
app.get("/events", async (req, res) => {
    try {
        let query = `
            SELECT 
                e.id,
                e.title,
                e.date,
                e.is_elective,
                COALESCE(e.new_time_start, ct.time_start) AS time_start,
                COALESCE(e.new_time_end, ct.time_end) AS time_end,
                l.name AS location_name,
                l.code,
                s.name AS series_name,
                ct.credits,
                ct.title
            FROM events e
            JOIN location l 
                ON e.location_id = l.id
            JOIN chapel_title ct
                ON e.chapel_title_id = ct.id
            JOIN series s
                ON e.event_series_id = s.id
            ORDER BY date;
        `
        let data = (await db.pgGetPool().query(query)).rows;
        res.status(200).json(data)

    } catch(error) {
        // if something is wrong, return proper statsus code
        console.log(error)
        res.status(500).json(["Internal Error"])
    }
});

// get next 5 events
app.get("/events/next", async (req, res) => {
    try {
        let query = `
            SELECT 
                e.id,
                e.title AS event_title,
                e.date,
                e.is_elective,
                COALESCE(e.new_time_start, ct.time_start) AS time_start,
                COALESCE(e.new_time_end, ct.time_end) AS time_end,
                l.name AS location_name,
                l.code,
                s.name AS series_name,
                COALESCE(ct.credits, e.new_credits) AS credits,
                ct.title AS ct_title
            FROM events e
            LEFT JOIN location l 
                ON e.location_id = l.id
            LEFT JOIN chapel_title ct
                ON e.chapel_title_id = ct.id
            LEFT JOIN series s
                ON e.event_series_id = s.id
            WHERE e.date >= CURRENT_DATE
            ORDER BY date
            ASC LIMIT 5;
        `
        let data = (await db.pgGetPool().query(query)).rows;
        res.status(200).json(data)

    } catch(error) {
        // if something is wrong, return proper statsus code
        console.log(error)
        res.status(500).json(["Internal Error"])
    }
});

// get next 10 events
app.get("/events/nextExt", async (req, res) => {
    try {
        let query = `
            SELECT 
                e.id,
                e.title AS event_title,
                e.date,
                e.is_elective,
                COALESCE(e.new_time_start, ct.time_start) AS time_start,
                COALESCE(e.new_time_end, ct.time_end) AS time_end,
                l.name AS location_name,
                l.code,
                s.name AS series_name,
                COALESCE(ct.credits, e.new_credits) AS credits,
                ct.title AS ct_title
            FROM events e
            LEFT JOIN location l 
                ON e.location_id = l.id
            LEFT JOIN chapel_title ct
                ON e.chapel_title_id = ct.id
            LEFT JOIN series s
                ON e.event_series_id = s.id
            WHERE e.date >= CURRENT_DATE
            ORDER BY date
            ASC LIMIT 10;
        `
        let data = (await db.pgGetPool().query(query)).rows;
        res.status(200).json(data)

    } catch(error) {
        // if something is wrong, return proper statsus code
        console.log(error)
        res.status(500).json(["Internal Error"])
    }
});

// get an event by id
app.get("/event/:id", async (req, res) => {
    let id = req.params.id;
    try {
        let query = `
            SELECT 
                e.title,
                e.date,
                COALESCE(e.new_time_start, ct.time_start) AS time_start,
                COALESCE(e.new_time_end, ct.time_end) AS time_end,
                l.name AS location_name,
                l.code,
                s.name AS series_name,
                ct.credits,
                ct.title,
                e.is_elective
            FROM events e
            JOIN location l 
                ON e.location_id = l.id
            JOIN chapel_title ct
                ON e.chapel_title_id = ct.id
            JOIN series s
                ON e.event_series_id = s.id
            WHERE e.id = $1
            ORDER BY date
        `
        let data = (await db.pgGetPool().query(query, [id])).rows[0];
        res.status(200).json(data)

    } catch(error) {
        // if something is wrong, return proper statsus code
        console.log(error)
        res.status(500).json(["Internal Error"])
    }
});

// people endpoints

// get people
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

// get people at this school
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

// get person by id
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

// get speakers for an event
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

// get host for an event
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

// get locations avaiable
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

// get location by id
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

// chapel titles

app.get("/ct/:id", async (req, res) => {
    let id_list = (req.params.id).split(',');

    // filter ids
    let filtered_ids = [];

    for(const id of id_list) {
        let id_num = Number(id);

        // check if id is a number
        if(Number.isNaN(id_num)) {
            res.status(500).json({status: "error", message: "not a valid number"});
            return
        }

        filtered_ids.push(id_num);
    }
    try {
        let query = `SELECT * FROM chapel_title WHERE id IN ${placeholder([filtered_ids])};`
        let data = (await db.pgGetPool().query(query, filtered_ids)).rows;
        res.status(200).json(data)

    } catch(error) {
        // if something is wrong, return proper statsus code
        console.log(error)
        res.status(500).json(["Internal Error"])
    }
});

// forms 

app.post("/forms/submit", async (req,res) => {
    let { data } = req.body;

    try {
        // send data through parser. 
        await db.insert_db_row(
            "form_submission", 
            `(
                first_name,
                last_name,
                email,
                event_id,
                first_ct_choice,
                second_ct_choice,
                third_ct_choice,
                first_prompt,
                second_prompt,
                third_prompt,
                acknowledged
            )`,
            data
        )
        res.status(200).json({status: "ok"})
    }
    catch (e) {
        console.log(e)
        res.status(500).json({status: "error", message: e})
    }
})

app.listen(3003, () => console.log("listening on port 3003"))