/**
 * This is a file to contain all backend programs.
 * and route them to their place
 */

const express = require("express");
const db = require("../db.js");

// define out router
const router = express.Router();

// use this router for updating
const beudRouter = require("./router_backend_update");
router.use("/ud", beudRouter);

router.get("/stats", async (req, res) => {
    let psql = null

    let total_event_query = `SELECT 
        count(*) AS total_num_events,
        count(*) FILTER (WHERE is_elective) AS num_elective_events
    FROM events e;`
    let speaker_query = `
        SELECT 
            count(*) AS speaker_count
        FROM (
            SELECT DISTINCT es.person_id FROM event_speakers es
        ) AS speakers;`
    let sub_count_query = `SELECT count(*) FROM form_submission;`
    
    try{
        psql = await db.pgGetConnection();

        let event_count = (await psql.query(total_event_query)).rows[0];
        let speaker_count = (await psql.query(speaker_query)).rows[0];
        let sub_count = (await psql.query(sub_count_query)).rows[0];

        let result = {...speaker_count, ...event_count, ...sub_count}

        res.status(200).json(result);
    }
    catch (e) {
        console.log(e)
        // on error return error
        res.status(500).json({status: "error", message: e})
    }
    finally {
        if (psql) psql.end();
    }
})

router.get('/people', async (req, res) => {
    try {
        let query = `SELECT * FROM people;`
        let data = (await db.pgGetPool().query(query)).rows;
        res.status(200).json(data)

    } catch(error) {
        // if something is wrong, return proper statsus code
        console.log(error)
        res.status(500).json(["Internal Error"])
    }
})

router.get('/events', async (req, res)=>{
    //const settings = req.body;

     // create query
    let query = `
    SELECT 
        e.id,
        e.title,
        e.date,
        COALESCE(e.new_time_start, ct.time_start) AS time_start,
        COALESCE(e.new_time_end, ct.time_end) AS time_end,
        l.name AS location_name,
        l.code,
        s.*,
        ct.*,
    FROM events e
    JOIN location l 
        ON e.location_id = l.id
    JOIN chapel_title ct
        ON e.chapel_title_id = ct.id
    JOIN series s
        ON e.event_series_id = s.id
    ORDER BY date;`

    // select
    let result = (await db.pgGetPool().query(query)).rows
    res.status(200).json(result);
})

router.get("/locations", async (req, res) => {

})

router.get("/series", async (req, res) => {

})

router.get("/chapel_title", async (req, res) => {

})

router.get("/forms/series/:id", async (req, res) => {

})

router.get("/forms/chapel/:id", async (req, res) => {

})

router.get("/forms", async (req, res) => {

})

router.get("/form/:id", async (req, res) => {

})

module.exports = router;
