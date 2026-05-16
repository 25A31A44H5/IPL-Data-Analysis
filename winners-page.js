function renderWinnersTable(filterSeason = "", filterTeam = "") {
    let data = [...iplData.winners];
    if (filterSeason) data = data.filter(w => w.season.toString().includes(filterSeason));
    if (filterTeam && filterTeam !== "all") data = data.filter(w => w.winner === filterTeam || w.runner === filterTeam);
    
    const tbody = document.getElementById("winnersTableBody");
    tbody.innerHTML = data.map(w => {
        let statusText = w.status === "Pending" ? "⏳ Season in Progress" : "Completed";
        return `<tr>
            <td>${w.season}</td>
            <td>🏆 ${w.winner}${w.status === "Pending" ? " (TBD)" : ""}</td>
            <td>${w.runner === "TBD" ? "—" : w.runner}</td>
            <td>${statusText}</td>
        </tr>`;
    }).join("");
}

function updateTitleSummary() {
    const titles = {};
    iplData.winners.filter(w => w.season <= 2025).forEach(w => {
        titles[w.winner] = (titles[w.winner] || 0) + 1;
    });
    const sorted = Object.entries(titles).sort((a, b) => b[1] - a[1]);
    const container = document.getElementById("titleSummary");
    container.innerHTML = sorted.map(([team, count]) => `
        <div class="stats-summary-item"><strong>${team}</strong> — ${count} title${count > 1 ? 's' : ''}</div>
    `).join("");
}

function populateTeamFilter() {
    const teamsSet = new Set();
    iplData.winners.forEach(w => { teamsSet.add(w.winner); if (w.runner !== "TBD") teamsSet.add(w.runner); });
    const select = document.getElementById("teamFilter");
    select.innerHTML = '<option value="all">All Teams</option>' + Array.from(teamsSet).sort().map(t => `<option value="${t}">${t}</option>`).join("");
}

function applyFilters() {
    const search = document.getElementById("seasonSearch").value;
    const team = document.getElementById("teamFilter").value;
    renderWinnersTable(search, team);
}

document.addEventListener("DOMContentLoaded", () => {
    populateTeamFilter();
    renderWinnersTable();
    updateTitleSummary();
    document.getElementById("seasonSearch").addEventListener("input", applyFilters);
    document.getElementById("teamFilter").addEventListener("change", applyFilters);
});