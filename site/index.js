async function main() {
    let y = await fetchGetBackend("/events/next")
    console.log(y)
    // load events
    setNextEvents(y);

    // add filters
    eventFilterUpdate()

}

function setNextEvents(data) {
    let main = document.getElementById("upcoming-rows");
    
    for (const row of data) {
        let card = createEventCard(row);
        main.append(card);
    }

    function createEventCard(row){
        let id = row.id;

        let main = document.createElement("div");
        main.id = `upcoming-events-${id}`;
        main.classList.add("upcoming");
        main.setAttribute("is_elective", row.is_elective)

        let up_contianer = document.createElement("div");
        up_contianer.classList.add("upcoming-event");
        
        // add chapel title
        let title_ele = document.createElement("h2");
        title_ele.id = `upcoming-event-title-${id}`;

        let title_text = (row.is_elective) ? row.event_title : row.ct_title;
        title_ele.textContent = title_text;

        // add date
        let date_ele = document.createElement("p");
        date_ele.classList.add("upcoming-event-date");
        date_ele.textContent = getFormatDate(row.date);

        // add time
        let time_ele = document.createElement("p");
        time_ele.classList.add("upcoming-event-time");
        time_ele.textContent = formatNonMilitary(row.time_start);

        // chapel credit
        let credits_ele = document.createElement("p");
        credits_ele.classList.add("upcoming-event-credit");

        let credit_text = (row.is_elective) ? `Elective Credit: ` : `Chapel Credits: `
        credits_ele.textContent = credit_text + row.credits;

        // append elements
        up_contianer.append(title_ele, date_ele, time_ele, credits_ele);
        main.append(up_contianer);

        return main;
    }
}

function eventFilterUpdate() {
    let value = document.getElementById("filter").value;

    // get the container with elements
    let elements = document.getElementById('upcoming-rows').children;
    console.log(elements)
    for (const row of elements) {

        // show for a sec
        row.style.display = "flex"

        // get is elective
        let is_elective = row.getAttribute('is_elective')
        console.log(is_elective)

        // if chapel filter
        if(value == 'cc') {
            if(is_elective == "true") {row.style.display = "none";}
        }
        // is elective filter
        else if(value == 'ec') {
            if(is_elective != "true") {row.style.display = "none";}
        }

        console.log(row)

    }


}

main();