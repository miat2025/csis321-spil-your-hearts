async function main() {
    console.log('fds')
    let y = await fetchGetBackend("/events/next")
    console.log(y)
}

main();