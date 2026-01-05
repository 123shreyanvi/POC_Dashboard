$(document).on("click", ".tool-close", function (e) {
    e.stopPropagation();
    $(this).closest(".card").remove();
});



const SHEET_ID = "1N0C25XLkqnIZ7nmqWabjDmb4DpTZ2vj1If-_ST8Qlis";
const SHEET_NAME = "Sheet1";

const url = `https://docs.google.com/spreadsheets/d/${SHEET_ID}/gviz/tq?sheet=${SHEET_NAME}`;

fetch(url)
  .then(res => res.text())
  .then(text => {
    const json = JSON.parse(text.substring(47).slice(0, -2));
    const rows = json.table.rows;

    const labels = [];
    const data = [];

    rows.forEach(row => {
      const market = row.c[0].v;
      const device = row.c[1].v;
      const lift = Number(row.c[3].v);

      labels.push(`${market} (${device})`);
      data.push(lift);
    });

    renderChart(labels, data);
  })
  .catch(err => console.error(err));

function renderChart(labels, data) {
  const ctx = document.getElementById("liftChart");

  new Chart(ctx, {
    type: "line",
    data: {
      labels: labels,
      datasets: [{
        label: "Lift Score",
        data: data,
        borderColor: "#2b7cd3",
        backgroundColor: "rgba(43,124,211,0.25)",
        tension: 0.4,
        fill: true,
        pointRadius: 8
      }]
    },
    options: {
        responsive: true,
        maintainAspectRatio: false
        }

  });
}




$(document).ready(function () {

    let targetElement = null;

    $(".arrow").on("click", function () {
        targetElement = $(this);
        $("#popupOverlay").css("display","flex");
    });

    $("#cancelBtn").on("click", function () {
        $("#popupOverlay").fadeOut();
        targetElement = null;
    });

    $("#continueBtn").on("click", function () {
        $("#popupOverlay").fadeOut();
        console.log("Proceeding...");
    });

});



let hiddenCards = JSON.parse(localStorage.getItem("hiddenCards")) || [];

$(document).on("click", ".tool-close", function (e) {
    e.stopPropagation();

    const card = $(this).closest(".tool-card");
    const id = card.data("card-id");
    const title = card.find("h3").text().trim();

    card.hide(); 

    if (!hiddenCards.find(c => c.id === id)) {
        hiddenCards.push({ id, title });
        localStorage.setItem("hiddenCards", JSON.stringify(hiddenCards));
    }
});

$("#settingsIcon").on("click", function () {
    $("#removedCardsList").empty();

    hiddenCards.forEach(card => {
        $("#removedCardsList").append(`
            <label class="restore-item">
                <input type="checkbox" value="${card.id}">
                <span>${card.title}</span>
            </label>
        `);
    });

    $("#settingsOverlay").css("display", "flex");
});


$(document).ready(function () {
    hiddenCards = JSON.parse(localStorage.getItem("hiddenCards")) || [];

    hiddenCards.forEach(card => {
        $(`[data-card-id="${card.id}"]`).hide();
    });
});


$("#restoreSelected").on("click", function () {
    $("#removedCardsList input:checked").each(function () {
        const id = $(this).val();
        $(`[data-card-id="${id}"]`).show();
        hiddenCards = hiddenCards.filter(c => c.id !== id);
    });

    localStorage.setItem("hiddenCards", JSON.stringify(hiddenCards));
    $("#settingsOverlay").fadeOut();
});

$("#closeSettings").on("click", function () {
    $("#settingsOverlay").fadeOut();
});
