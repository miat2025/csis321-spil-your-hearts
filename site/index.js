async function main() {
    let y = await fetchGetBackend("events/next")
    console.log(y)
}

main();