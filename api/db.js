/**
 * This file is dedicated to host all database components
 * We are connecting to a postgresSQL server
 */

const { Pool } = require('pg');
const { loadEnvFile } = require('node:process');
const placeholder = require("./helpers/placeholder.js");

loadEnvFile();

const pgPool = new Pool({
    user: process.env.DB_USER,
	host: process.env.DB_HOST,
	database: process.env.DB_NAME,
	password: process.env.DB_PASSWORD,
	port: process.env.DB_PORT, 
	max: 50, 
	idleTimeoutMillis: 1000, 
	connectionTimeoutMillis: 6000
})

function pgGetPool() {
    return pgPool
}

async function pgGetConnection() {
	return pgPool.connect();
}

/**
 * delete an element from a table
 * @param {string} table name of table
 * @param {integer} id id of element to delete from cell
 */
async function delete_db_row(table, id){
    await pgGetPool().query(`DELETE FROM ${table} WHERE id = $1`, [id]);
}

/**
 * insert bulk data to a table
 * @param {string} table name of table to insert
 * @param {string} columns columns the data is inerted
 * @param {Array} data information to upload
 */
async function insert_db_row(table, columns, data) {
    // create query
    let query = `INSERT INTO ${table} ${columns} VALUES ${placeholder(data)}`
    console.log(query)

    // add data
    await pgGetPool().query(query, data.flat())
}

module.exports = {
    pgGetPool,
	pgGetConnection,
	delete_db_row,
	insert_db_row
}