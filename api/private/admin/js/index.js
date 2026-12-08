async function main() {
    let stats = await fetchGetBackend("/stats");
    console.log(stats);

    let events = document.getElementById("events-count");
    let sub = document.getElementById("submissions-count");
    let speaker = document.getElementById('speaker-count');
    let elec = document.getElementById('elective-count');

    events.textContent = stats.total_num_events + " Events";
    elec.textContent = stats.num_elective_events + " Elective events";
    speaker.textContent = stats.speaker_count + " Speakers";
    sub.textContent = stats.count + " Form submissions";

}

main();

