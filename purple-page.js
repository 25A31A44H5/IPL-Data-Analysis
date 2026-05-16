function renderPurpleTable(filterSeason = "") {
    let data = [...iplData.purpleCap];
    if (filterSeason) data = data.filter(p => p.season.toString().includes(filterSeason));
    
    document.getElementById("purpleTableBody").innerHTML = data.map(p => {
        let wicketsDisplay = p.wickets ? `🎯 ${p.wickets}` : "—";
        return `<tr>
            <td>${p.season}</td>
            <td>${p.player}</td>
            <td>${wicketsDisplay}</td>
            <td>${p.team}</td>
        </tr>`;
    }).join("");
}

function updatePurpleSummary() {
    const highest = [...iplData.purpleCap].filter(p => p.wickets).sort((a, b) => b.wickets - a.wickets)[0];
    const totalWickets = iplData.purpleCap.filter(p => p.wickets).reduce((sum, p) => sum + p.wickets, 0);
    const container = document.getElementById("purpleSummary");
    container.innerHTML = `
        <div class="stats-summary-item">🎯 <strong>All-Time Highest:</strong> ${highest.player} — ${highest.wickets} wickets (${highest.season})</div>
        <div class="stats-summary-item">📊 <strong>Total Purple Cap Wickets:</strong> ${totalWickets} wickets</div>
    `;
}

function applyFilters() {
    const search = document.getElementById("seasonSearch").value;
    renderPurpleTable(search);
}

document.addEventListener("DOMContentLoaded", () => {
    renderPurpleTable();
    updatePurpleSummary();
    document.getElementById("seasonSearch").addEventListener("input", applyFilters);
});