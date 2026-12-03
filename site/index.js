async function main() {
    console.log('fds')
    let y = await fetchGetBackend("/events/next")
    console.log(y)
    setNextEvents(y);
}

function setNextEvents(data) {
    let main = document.getElementById("upcoming-rows");

    for (const row of data) {
        console.log(row)
    }

    function createEventCard(title, Date, time, ){
        let main = document.createElement("div");
    
    }
}

main();