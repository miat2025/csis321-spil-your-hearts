async function main() {
    let y = await fetchGetBackend("/forms");
    
    let formTable = new FormsTable(document.getElementById("submissions-table"));
    formTable.populateTable(y);
}

main();

class FormsTable extends TableManager {
    constructor (table) {
        super(table);
    }

    /**
     * add data to the table
     * @param {Array} data event data
     */
    populateTable(data) {
        // get the table
        let table = this.getTable().querySelector("tbody");
        console.log(table)
        
        // iterate through data
        for(const row of data) {
            // create row element
            let row_element = document.createElement("tr");

            // add id
            let id_ele = document.createElement("td");
            id_ele.textContent = row.id;

            // add date
            let f_name_ele = document.createElement("td");
            f_name_ele.textContent = row.first_name;

            // add chaple title
            let l_name_ele = document.createElement("td");
            l_name_ele.textContent = row.last_name;

            // add time
            let email_ele = document.createElement("td");
            email_ele.textContent = row.email;

             // add time
            let f_ct_ele = document.createElement("td");
            f_ct_ele.textContent = row.first_ct_choice;

             // add time
            let s_ct_choice = document.createElement("td");
            s_ct_choice.textContent = row.second_ct_choice;

            let t_ct_choice = document.createElement("td");
            t_ct_choice.textContent = row.third_ct_choice;

            let f_prompt = document.createElement("td");
            f_prompt.textContent = row.first_prompt;

            let s_prompt = document.createElement("td");
            s_prompt.textContent = row.second_prompt;

            let t_prompt = document.createElement("td");
            t_prompt.textContent = row.third_prompt;

            let a_prompt = document.createElement("td");
            a_prompt.textContent = row.acknowledged;

            row_element.append(f_name_ele, l_name_ele, email_ele, f_ct_ele, s_ct_choice, t_ct_choice,f_prompt,s_prompt,t_prompt, a_prompt);
            table.append(row_element)
        }
    }

    createPeopleDropdownButton(text, callback = null) {
        // create dropdown button
        let main = document.createElement("div");
        main.classList.add("flex-row", 'people-drop')
        main.onclick = callback;

        // create text element
        // create conditional for no speaker and for with speaker
        let text_ele = document.createElement("div");
        text_ele.textContent = text

        // add dropdown svg
        let drop_icon = parseSvg('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"><path d="M12,15L7,10H17l-5,5Z"/></svg>')

        let popup = document.createElement('div');
        popup.classList.add("people-drop-popup");
        popup.textContent = "tet"

        main.append(text_ele, drop_icon, popup);

        return main;
        
    }

    createPeopleDropdown () {
        // create main container
        
        // create a textBox

        // create container for people elements

        // iterate through people and add to list while filtering
    }
}