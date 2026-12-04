var alerts = [
    ["Critical", "Flight AI-204 has only 4 minutes of estimated holding time remaining.", "Runway 09L · Just now", false],
    ["High", "Flight AI-620 is approaching the 10-minute holding threshold.", "Airspace · 2 min ago", false],
    ["Warning", "Flight 6E-512 has been waiting in the air for an extended period.", "Airspace · 5 min ago", false],
    ["Information", "Aircraft SG-890 is ready for takeoff.", "Ground · 8 min ago", false],
    ["Information", "Runway 09L is available for the next simulated operation.", "Runway · 12 min ago", true],
    ["Resolved", "Flight SG-410 priority review completed.", "Queue · 20 min ago", true]
];

function drawAlerts() {
    var filter = document.getElementById("alertFilter").value;
    var html = "";

    for (var i = 0; i < alerts.length; i++) {
        var alertItem = alerts[i];

        if (filter === "all" || filter === alertItem[0]) {
            var priorityClass = "normal";

            if (alertItem[0] === "Critical") {
                priorityClass = "critical";
            } else if (alertItem[0] === "High") {
                priorityClass = "high";
            } else if (alertItem[0] === "Warning") {
                priorityClass = "medium";
            }

            var readState = alertItem[3] ? "Read" : "Unread";
            var action = "";

            if (alertItem[3]) {
                action = "<span class='alert-read-state' aria-label='Read notification'>Read</span>";
            } else {
                action = "<button type='button' class='btn btn-secondary btn-small' data-read='" +
                    i + "' aria-label='Mark " + alertItem[1] + " as read'>Mark read</button>";
            }

            html += "<article class='alert-item " + (alertItem[3] ? "" : "unread") + "'>" +
                "<span class='pill " + priorityClass + "'>" + alertItem[0] + "</span>" +
                "<div><h3>" + alertItem[1] + "</h3><p>" + alertItem[2] +
                "</p><small>" + readState + "</small></div>" + action + "</article>";
        }
    }

    document.getElementById("alertList").innerHTML =
        html || "<div class='empty'>No alerts in this category.</div>";

    var unreadCount = 0;

    for (var j = 0; j < alerts.length; j++) {
        if (!alerts[j][3]) {
            unreadCount++;
        }
    }

    document.getElementById("unreadCount").textContent = unreadCount;
}

document.getElementById("alertFilter").addEventListener("change", drawAlerts);

document.getElementById("alertList").addEventListener("click", function (event) {
    var alertIndex = event.target.getAttribute("data-read");

    if (alertIndex !== null) {
        alerts[Number(alertIndex)][3] = true;
        drawAlerts();
    }
});

document.getElementById("readAll").addEventListener("click", function () {
    for (var i = 0; i < alerts.length; i++) {
        alerts[i][3] = true;
    }

    drawAlerts();
});

document.getElementById("removeAlerts").addEventListener("click", function () {
    var filter = document.getElementById("alertFilter").value;

    if (filter === "all") {
        alerts = [];
    } else {
        var remainingAlerts = [];

        for (var i = 0; i < alerts.length; i++) {
            if (alerts[i][0] !== filter) {
                remainingAlerts.push(alerts[i]);
            }
        }

        alerts = remainingAlerts;
    }

    drawAlerts();
});

drawAlerts();
