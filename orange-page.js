function renderOrangeTable(filterSeason = "") {
    let data = [...iplData.orangeCap];
    if (filterSeason) data = data.filter(o => o.season.toString().includes(filterSeason));
    
    document.getElementById("orangeTableBody").innerHTML = data.map(o => {
        let runsDisplay = o.runs ? `<strong>${o.runs}</strong>` : "—";
        return `<tr>
            <td>${o.season}</td>
            <td>${o.player}</td>
            <td>${runsDisplay}</td>
            <td>${o.team}</td>
        </tr>`;
    }).join("");
}

function updateOrangeSummary() {
    const highest = [...iplData.orangeCap].filter(o => o.runs).sort((a, b) => b.runs - a.runs)[0];
    const totalRuns = iplData.orangeCap.filter(o => o.runs).reduce((sum, o) => sum + o.runs, 0);
    const container = document.getElementById("orangeSummary");
    container.innerHTML = `
        <div class="stats-summary-item">🔥 <strong>All-Time Highest:</strong> ${highest.player} — ${highest.runs} runs (${highest.season})</div>
        <div class="stats-summary-item">📊 <strong>Total Orange Cap Runs:</strong> ${totalRuns.toLocaleString()} runs</div>
    `;
}

function applyFilters() {
    const search = document.getElementById("seasonSearch").value;
    renderOrangeTable(search);
}

document.addEventListener("DOMContentLoaded", () => {
    renderOrangeTable();
    updateOrangeSummary();
    document.getElementById("seasonSearch").addEventListener("input", applyFilters);
});