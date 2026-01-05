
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
    type: "pie",
    data: {
      labels: labels,
      datasets: [{
        label: "Lift Score",
        data: data,
        backgroundColor: [
          "#2b7cd3",
          "#4caf50",
          "#ff9800",
          "#e91e63",
          "#9c27b0",
          "#00bcd4"
        ],
        borderWidth: 1
      }]
    },
    options: {
        responsive: true,
        maintainAspectRatio: false
        }
  });
}

