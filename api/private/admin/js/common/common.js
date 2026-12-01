/**
 * Basic get api request
 * @param {String} link Link to fetch data from
 * @returns JSON
 */
async function fetchGet(link) {
    return new Promise ((res, rej)=>{
        fetch(link).then(responce => {
            if (!responce.ok) {console.log(`HTTP error! status: ${responce.status}`, link);}
			return responce.json();
        })
        .then(json => {
            res(json); // return result
        })
        .catch(e => {
            // reject result
            console.error(e)
            rej(e);
        })
    })
}

async function fetchGetBackend(route) {
    return await fetchGet(`${window.location.origin}/be` + route)
}

async function fetchPost(link, params) {
    const postData = JSON.stringify(params);
    return new Promise ((res, rej)=>{
        fetch(link, {
            method: 'POST',
			headers: {'Content-Type': 'application/json'},
			body: postData
        })
        .then(responce => {
            if (!responce.ok) {console.log(`HTTP error! status: ${responce.status}`, link);}
			return responce.json();
        })
        .then(json => {
            res(json); // return result
        })
        .catch(e => {
            // reject result
            console.error(e)
            rej(e);
        })
    })
}

async function fetchPostBackend(route, params) {
    return await fetchPost(`${window.location.origin}/be` + route, params)
}

async function fetchDelete(link) {
    return new Promise ((res, rej)=>{
        fetch(link, {
            method: 'DELETE'
        })
        .then(responce => {
            if (!responce.ok) {console.log(`HTTP error! status: ${responce.status}`, link);}
			return responce.json();
        })
        .then(json => {
            res(json); // return result
        })
        .catch(e => {
            // reject result
            console.error(e)
            rej(e);
        })
    })
}

async function fetchDeleteBackend(route) {
    return await fetchDelete(`${window.location.origin}/be` + route)
}

function parseSvg(string){
    let svg_pre = dompar.parseFromString(string, 'text/html')
    return drop_icon = svg_pre.body.firstElementChild;
}

class TableManager {
    /**
     * Create manager
     * @param {Document} table table node
     */
    constructor (table) {
        this.table_element = table; // hold the dom element
    }

    /**
     * Return the head node for the head
     */
    getHead(){return this.table_element.querySelector("thead").querySelector("tr");}

    getBody(){return this.table_element.querySelector("tbody");}

    getTable() {return this.table_element}

    populateTable() {
        ; // dummy for overloading
    }
}
