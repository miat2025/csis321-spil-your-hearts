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
    return await fetchGet(`https://api-csis321.oregonbr.com` + route) //Removed /be to fetch data from the backend
}

/**
 * POST request for api
 * @param {String} link URL of request
 * @param {Object} params Body to be sent in request
 * @returns API response
 */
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

/**
 * POST request for system backend
 * @param {String} route endpoint of request
 * @param {Object} params Body to be sent in request
 * @returns API response
 */
async function fetchPostBackend(route, params) {
    return await fetchPost(`https://api-csis321.oregonbr.com` + route, params)
}

/**
 * Get the time in normal AM PM
 * @param {String} time database military time
 * @returns String to non military time
 */
function formatNonMilitary(time){
    let time_split = time.split(":");
    let hours = time_split[0];
    let minutes = time_split[1];

	let ap = "AM"
	if(hours > 11){ap = "PM";};
	if(hours > 12){hours = hours-12;};

	if(hours == 0){hours = 12;}
	return hours+":"+minutes + " " + ap
}

/**
 * Format database time
 * @param {String} time string of a date in MM-DD-YYYY
 * @returns string of formatted time
 */
function getFormatDate(time){
	const date = new Date(time);
	const formattedTime = date.toLocaleString('en-US', {
		//timeZone: timezone,
        weekday:"long",
        day: "numeric",
        year: "numeric",
        month: "short"
	});
	return formattedTime;
} 
