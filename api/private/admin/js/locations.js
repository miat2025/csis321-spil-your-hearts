let locations_list = null;

/**
 * main function
 */
async function main() {
    // get data
    locations_list = await fetchGetBackend("/locations");

    // set up table controller
    locationsTable = new LocationsTable(document.getElementById("locations-table"));
    locationsTable.populateTable(locations_list)
}


class LocationsTable extends TableManager {
    constructor (table) {
        super(table);
    }

    /**
     * add data to the table
     * @param {Array} data event data
     */
    populateTable(data) {
        // get the table
        let table = this.getTable()
        
        // iterate through data
        for(const row of data) {
            // create row element
            let row_element = document.createElement("tr");

            // add id
            let id_ele = document.createElement("td");
            id_ele.textContent = row.id;

            // add date
            let name_ele = document.createElement("td");
            name_ele.textContent = row.name;

            // add chaple title
            let code_ele = document.createElement("td");
            code_ele.textContent = row.code;

            // add time
            let zip_ele = document.createElement("td");
            zip_ele.textContent = row.zip;

            let state_ele = document.createElement('td');
            state_ele.textContent = row.state;

            let country_ele = document.createElement('td');
            country_ele.textContent = row.country;

           let city_ele = document.createElement("td");
           city_ele.textContent = row.city;

           let address_ele = document.createElement('td');
           address_ele.textContent = row.address;

            row_element.append(id_ele, name_ele,zip_ele,country_ele,state_ele, city_ele, name_ele, address_ele, code_ele);
            table.append(row_element)
        }
    }
}

main();