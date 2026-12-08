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
        e.id AS event_id,
        e.title,
        e.date,
        COALESCE(e.new_time_start, ct.time_start) AS event_time_start,
        COALESCE(e.new_time_end, ct.time_end) AS event_time_end,
        l.name AS location_name,
        l.code,
        s.*,
        ct.*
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
    let query = `SELECT * FROM location;`
    try {
        let data = (await db.pgGetPool().query(query)).rows;
        res.status(200).json(data)

    } catch(error) {
        // if something is wrong, return proper statsus code
        console.log(error)
        res.status(500).json(["Internal Error"])
    }
})

router.get("/series", async (req, res) => {
    let query = `SELECT * FROM series;`
    try {
        let data = (await db.pgGetPool().query(query)).rows;
        res.status(200).json(data)

    } catch(error) {
        // if something is wrong, return proper statsus code
        console.log(error)
        res.status(500).json(["Internal Error"])
    }
})

router.get("/chapel_title", async (req, res) => {
    let query = `SELECT * FROM chapel_title;`
    try {
        let data = (await db.pgGetPool().query(query)).rows;
        res.status(200).json(data)

    } catch(error) {
        // if something is wrong, return proper statsus code
        console.log(error)
        res.status(500).json(["Internal Error"])
    }
})

router.get("/forms/event/:id", async (req, res) => {
    let id = req.params.id;

    let query = `SELECT * FROM form_submissions WHERE event_id = $1;`
    try {
        // query data
        let data = (await db.pgGetPool().query(query, [id])).rows[0];

        // delete the id from the result since, we know it
        if(data) delete data.id
        res.status(200).json(data)

    } catch(error) {
        // if something is wrong, return proper statsus code
        console.log(error)
        res.status(500).json(["Internal Error"])
    }
})

router.get("/forms", async (req, res) => {
    let query = `
    SELECT 
        fs.*, 
        ct1.title AS ct1_title,
        ct2.title AS ct2_title,
        ct3.title AS ct3_title
    FROM form_submission fs
    LEFT JOIN chapel_title ct1 ON ct1.id = fs.first_ct_choice
    LEFT JOIN chapel_title ct2 ON ct2.id = fs.second_ct_choice
    LEFT JOIN chapel_title ct3 ON ct3.id = fs.third_ct_choice
    ORDER BY id ASC
    ;`

    let query2 = `
    SELECT 
        *
    FROM form_submission ;`
    try {
        let data = (await db.pgGetPool().query(query)).rows;
        res.status(200).json(data)
    } catch(error) {
        // if something is wrong, return proper statsus code
        console.log(error)
        res.status(500).json(["Internal Error"])
    }
})

router.get("/form/:id", async (req, res) => {
    let id = req.params.id;

    let query = `SELECT * FROM form_submissions WHERE id = $1;`
    try {
        let data = (await db.pgGetPool().query(query, [id])).rows[0];

        if(data) delete data.id;
        res.status(200).json(data);
    } catch(error) {
        // if something is wrong, return proper statsus code
        console.log(error)
        res.status(500).json(["Internal Error"])
    }
})

module.exports = router;
