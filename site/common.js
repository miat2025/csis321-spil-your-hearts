/**
 * Basic get api request
 * @param {String} link Link to fetch data from
 * @returns JSON
 */
async function fetchGet(link) {
    console.log(link)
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
    return await fetchGet(`https://api-csis321.oregonbr.com` + route) //Removed /be to fetch data from the backend
}

async function fetchPost(link, params) {
    const postData = JSON.stringify(params);
    console.log(link)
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
    return await fetchPost(`https://api-csis321.oregonbr.com` + route, params)
}
