async function main() {
    let y = await fetchGetBackend("/events/next")
    console.log(y)
    setNextEvents(y);
}

function setNextEvents(data) {
    let i = 1;
    let main = document.getElementById("upcoming-rows");
    
    for (const row of data) {
        console.log(row)
        let card = createEventCard(row.title, row.date, row.time_start);
        main.append(card);
    }

    function createEventCard(title, Date, time ){
        let main = document.createElement("div");
        main.id = `upcoming-events-${i}`;
        main.classList.add("upcoming");

        let up_contianer = document.createElement("div");
        up_contianer.classList.add("upcoming-event");
        
        // add chapel title
        let title_ele = document.createElement("h2");
        title_ele.id = `upcoming-event-title-${i}`
        title_ele.textContent = title;

        // add date

        // add time

        // chapel credit

        // append elements
        up_contianer.append(title);
        main.append(up_contianer);

        i++;

        return main;
    }
}

main();