/**
 * get router info
 */

const express = require("express");
const db = require("../db.js");

// define out router
const router = express.Router();

router.get("/full_list", async (req, res) => {
    try {
        let query = `
            SELECT id, first_name, last_name, is_gfu FROM people;
        `
        let data = (await db.pgGetPool().query(query)).rows;
        res.status(200).json(data)

    }
    catch(error) {
        // if something is wrong, return proper statsus code
        console.log(error)
        res.status(500).json(["Internal Error"])
    }
})

router.get("/full_list_ext", async (req, res) => {
    try {
        let query = `
            SELECT * FROM people;
        `
        let data = (await db.pgGetPool().query(query)).rows;
        res.status(200).json(data)

    }
    catch(error) {
        // if something is wrong, return proper statsus code
        console.log(error)
        res.status(500).json(["Internal Error"])
    }
})

module.exports = router;