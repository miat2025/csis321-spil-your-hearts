const express = require("express");
const db = require("../db.js");
const placeholder = require("./placeholder.js");

// create router
const router = express.Router();


router.post("/event-speaker", async (req, res) => {
    // we are gonna list the new speaker set.
    const { data } = req.body;

    try {
        insert_db_row(
            "event_speakers", 
            "(event_id, person_id, confirmed)",
            data
        )
        res.status(200).json({status: "ok"})
    }
    catch (e) {
        console.log(e)
        res.status(500).json({status: "error", message: e})
    }

})

router.post("/event-host", async (req, res) => {
    // we are gonna list the new speaker set.
    const { data } = req.body;

    // remove what is on the db

    // add the new people

})

/**
 * add people
 */
router.post("/people/add", async (req, res) => {
    const { person } = req.body;

    let add_query = `INSERT INTO people (first_name, last_name, email, bio, brief, is_gfu) VALUES ($1, $2, $3, $4, $5, $6)`

    try {
        await db.pgGetPool().query(add_query, person);
        res.status(200).json({status: "ok"})
    }
    catch (e) {
        console.log(e)
        res.status(500).json({status: "error", message: e})
    }
})

router.delete("/people/:id", async (req, res) => {
    const person_id = req.params.id;

    try {
        await delete_db_row("people", person_id)
        res.status(200).json({status: "ok"})
    }
    catch (e) {
        console.log(e)
        res.status(500).json({status: "error", message: e})
    }
})


router.post("/location/add", async (req, res) => {
    const { location } = req.body;

    let add_query = `INSERT INTO location (name, code, address, city, state, zip, country) VALUES ($1, $2, $3, $4, $5, $6, $7)`

    try {
        await db.pgGetPool().query(add_query, location);
        res.status(200).json({status: "ok"})
    }
    catch (e) {
        console.log(e)
        res.status(500).json({status: "error", message: e})
    }
})

router.delete("/location/:id", async (req, res) => {
    const location_id = req.params.id;

    try {
        await delete_db_row("location", location_id)
        res.status(200).json({status: "ok"})
    }
    catch (e) {
        console.log(e)
        res.status(500).json({status: "error", message: e})
    }
})

router.post("/series/add", async (req, res) => {
    const { series } = req.body;

    let add_query = `INSERT INTO series (name, description, start_date, end_date) VALUES ($1, $2, $3, $4)`

    try {
        await db.pgGetPool().query(add_query, series);
        res.status(200).json({status: "ok"})
    }
    catch (e) {
        console.log(e)
        res.status(500).json({status: "error", message: e})
    }
})

router.delete("/series/:id", async (req, res) => {
    const series_id = req.params.id;

    try {
        await delete_db_row("series", series_id)
        res.status(200).json({status: "ok"})
    }
    catch (e) {
        console.log(e)
        res.status(500).json({status: "error", message: e})
    }
})

router.post("/chapel_title/add", async (req, res) => {
    const { chapel_title } = req.body;

    let add_query = `INSERT INTO chapel_title (title, weekday, time_start, time_end, credits) VALUES ($1, $2, $3, $4, $5)`

    try {
        await db.pgGetPool().query(add_query, series);
        res.status(200).json({status: "ok"})
    }
    catch (e) {
        console.log(e)
        res.status(500).json({status: "error", message: e})
    }
})

router.delete("/chapel_title/:id", async (req, res) => {
    const chapel_title_id = req.params.id;

    try {
        await delete_db_row("chapel_title", chapel_title_id)
        res.status(200).json({status: "ok"})
    }
    catch (e) {
        console.log(e)
        res.status(500).json({status: "error", message: e})
    }
})

/**
 * delete an element from a table
 * @param {string} table name of table
 * @param {integer} id id of element to delete from cell
 */
async function delete_db_row(table, id){
    await db.pgGetPool().query(`DELETE FROM ${table} WHERE id = $1`, [id]);
}

async function insert_db_row(table, columns, data) {
    // create query
    let query = `INSERT INTO ${table} ${columns} VALUES ${placeholder(data)}`
    console.log(query)

    // add data
    await db.pgGetPool().query(query, data.flat())
}

// export
module.exports = router;
