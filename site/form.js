async function main() {
    
}

async function submitForm() {
    console.log("begin submission")

    // get the elements
    let f_name = document.getElementById("fname").value;
    let l_name = document.getElementById("lname").value;
    let email = document.getElementById("email").value;

    let event_id = null;

    let ch1 = document.getElementById("chapel1").value;
    let ch2 = document.getElementById("chapel2").value;
    let ch3 = document.getElementById("chapel3").value;

    let form_what = document.getElementById("form-what").value;
    let form_why = document.getElementById("form-why").value;
    let form_how = document.getElementById("form-how").value;
    let form_agree = document.getElementById("consent").value;

    // clean up nulls for empty
    if(ch2 == "null") ch2 = null;
    else {ch2 = Number(ch2);}
    if(ch3 == "null") ch3 = null;
    else {ch3 = Number(ch3);}

    // agree checking
    if (form_agree.toLowerCase() != "yes") {
        console.log("user did not agree")
        return
    }

    // post to database
    console.log(f_name, l_name, email, event_id, ch1, ch2, ch3, form_what, form_why, form_how, form_agree)
    let params = {data: [[f_name, l_name, email, event_id, ch1, ch2, ch3, form_what, form_why, form_how, true]]}
    let {status} = await fetchPostBackend("/forms/submit", params)
    if(status == "ok") {
        alert("You Have completed the form! You will hear back soon")
    }
    else {
        alert("There was an error. Please try again later")
    }
}

main();