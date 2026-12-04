var flights = [
    ["AI-204", "Air India", "A320", "Medium", "Landing", "Mumbai → SWI", 145, 8, 4, "Critical", "11:52"],
    ["6E-512", "IndiGo", "A321", "Medium", "Landing", "Delhi → SWI", 120, 6, 9, "High", "11:54"],
    ["SG-890", "SpiceJet", "B737", "Medium", "Takeoff", "SWI → Pune", 0, 14, "N/A", "Normal", "11:50"],
    ["AI-315", "Air India", "A350", "Heavy", "Landing", "Bengaluru → SWI", 110, 5, 18, "Medium", "11:58"],
    ["6E-824", "IndiGo", "ATR 72", "Light", "Takeoff", "SWI → Ahmedabad", 0, 9, "N/A", "Normal", "12:02"],
    ["SG-410", "SpiceJet", "Q400", "Light", "Landing", "Jaipur → SWI", 75, 3, 25, "Normal", "12:05"],
    ["AI-620", "Air India", "B787", "Heavy", "Landing", "Kolkata → SWI", 135, 4, 7, "High", "11:56"],
    ["6E-730", "IndiGo", "A320", "Medium", "Takeoff", "SWI → Goa", 0, 18, "N/A", "Normal", "12:08"]
];

function drawFlights() {
    var tableBody = document.getElementById("flightRows");
    if (!tableBody) return;

    var search = document.getElementById("flightSearch").value.toLowerCase();
    var operation = document.getElementById("opFilter").value;
    var size = document.getElementById("sizeFilter").value;
    var priority = document.getElementById("priorityFilter").value;
    var rows = "";

    for (var i = 0; i < flights.length; i++) {
        var flight = flights[i];
        var matchesSearch = flight[0].toLowerCase().indexOf(search) > -1 ||
            flight[1].toLowerCase().indexOf(search) > -1;
        var matchesOperation = operation === "all" || flight[4] === operation;
        var matchesSize = size === "all" || flight[3] === size;
        var matchesPriority = priority === "all" || flight[9] === priority;

        if (matchesSearch && matchesOperation && matchesSize && matchesPriority) {
            rows += "<tr><td class='flight-id'>" + flight[0] + "<small>" + flight[1] +
                "</small></td><td>" + flight[2] + "</td><td>" + flight[3] + "</td><td>" +
                flight[5] + "</td><td>" + flight[4] + "</td><td>" + flight[6] +
                " min</td><td>" + flight[7] + " min</td><td><span class='pill " +
                flight[9].toLowerCase() + "'>" + flight[9] +
                "</span></td><td><button class='btn btn-secondary btn-small' data-flight='" +
                flight[0] + "'>Details</button></td></tr>";
        }
    }

    tableBody.innerHTML = rows || "<tr><td colspan='9' class='muted'>No matching flights.</td></tr>";
}

function drawSchedule() {
    var tableBody = document.getElementById("scheduleRows");
    if (!tableBody) return;

    var search = document.getElementById("scheduleSearch").value.toLowerCase();
    var operation = document.getElementById("scheduleType").value;
    var rows = "";

    for (var i = 0; i < flights.length; i++) {
        var flight = flights[i];
        var matchesSearch = flight[0].toLowerCase().indexOf(search) > -1 ||
            flight[1].toLowerCase().indexOf(search) > -1;
        var matchesOperation = operation === "all" || flight[4] === operation;

        if (matchesSearch && matchesOperation) {
            var status = flight[4] === "Landing" ? "Approaching" : "Ready";
            rows += "<tr><td>" + flight[10] + "</td><td class='flight-id'>" + flight[0] +
                "</td><td>" + flight[1] + "</td><td>" + flight[3] + "</td><td>" +
                flight[4] + "</td><td>09L</td><td>" + status +
                "</td><td><span class='pill " + flight[9].toLowerCase() + "'>" +
                flight[9] + "</span></td></tr>";
        }
    }

    tableBody.innerHTML = rows || "<tr><td colspan='8' class='muted'>No matching flights.</td></tr>";
}

function showFlightDetails(flightId) {
    for (var i = 0; i < flights.length; i++) {
        var flight = flights[i];
        if (flight[0] === flightId) {
            var readiness = flight[4] === "Landing" ? "Approaching" : "Ready for takeoff";
            alert(flight[0] + " · " + flight[1] + " · " + flight[4] +
                " · scheduled " + flight[10] + " · " + readiness +
                " · waiting " + flight[7] + " min");
            return;
        }
    }
}

["flightSearch", "opFilter", "sizeFilter", "priorityFilter"].forEach(function (id) {
    document.getElementById(id).addEventListener("input", drawFlights);
    document.getElementById(id).addEventListener("change", drawFlights);
});

document.getElementById("flightRows").addEventListener("click", function (event) {
    var flightId = event.target.getAttribute("data-flight");
    if (flightId) showFlightDetails(flightId);
});

document.getElementById("addFlight").addEventListener("click", function () {
    alert("Demo request added to the sample view. Use the queue page to review requests.");
});

document.getElementById("scheduleSearch").addEventListener("input", drawSchedule);
document.getElementById("scheduleType").addEventListener("change", drawSchedule);

drawFlights();
drawSchedule();
