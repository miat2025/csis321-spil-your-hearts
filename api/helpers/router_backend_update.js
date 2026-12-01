const express = require("express");
const db = require("../db.js");

// create router
const router = express.Router();


router.post("/event-speaker", async (req, res) => {
    // we are gonna list the new speaker set.
    const { speakers } = req.body;

    // remove what is on the db

    // add the new people

})

router.post("/event-host", async (req, res) => {
    // we are gonna list the new speaker set.
    const { host } = req.body;

    // remove what is on the db

    // add the new people

})

/**
 * add people
 */
router.post("/people/add", async (req, res) => {
    const { person } = req.body;

    let add_query = `
        INSERT INTO people (first_name, last_name, email, bio, brief, is_gfu) VALUES ($1, $2, $3, $4, $5, $6)
    `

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
        await db.pgGetPool().query(`DELETE FROM people WHERE id = $1`, [person_id]);
        res.status(200).json({status: "ok"})
    }
    catch (e) {
        console.log(e)
        res.status(500).json({status: "error", message: e})
    }
})

// export
module.exports = router;
