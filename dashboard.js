let titleChart, orangeBarChart, purpleBarChart;

function updateQuickStats() {
    const validWinners = iplData.winners.filter(w => w.season <= 2025);
    const titles = {};
    validWinners.forEach(w => titles[w.winner] = (titles[w.winner] || 0) + 1);
    let maxTeam = Object.keys(titles).reduce((a, b) => titles[a] > titles[b] ? a : b, "");
    
    document.getElementById("totalSeasons").innerText = iplData.winners.length;
    document.getElementById("mostWinsTeam").innerHTML = `${maxTeam} (${titles[maxTeam]} titles)`;
    
    const topRun = [...iplData.orangeCap].filter(o => o.runs).sort((a, b) => b.runs - a.runs)[0];
    document.getElementById("highestIndividualScore").innerHTML = `${topRun.runs} (${topRun.player} - ${topRun.season})`;
    
    const topWicket = [...iplData.purpleCap].filter(p => p.wickets).sort((a, b) => b.wickets - a.wickets)[0];
    document.getElementById("mostWicketsSeason").innerHTML = `${topWicket.wickets} (${topWicket.player} - ${topWicket.season})`;
}

function initCharts() {
    const titlesMap = {};
    iplData.winners.filter(w => w.season <= 2025).forEach(w => {
        titlesMap[w.winner] = (titlesMap[w.winner] || 0) + 1;
    });
    const labels = Object.keys(titlesMap).sort();
    const dataVals = labels.map(l => titlesMap[l]);
    
    const ctx = document.getElementById("titleChart").getContext("2d");
    if (titleChart) titleChart.destroy();
    titleChart = new Chart(ctx, {
        type: 'bar',
        data: { labels, datasets: [{ label: 'IPL Titles', data: dataVals, backgroundColor: '#ff9800', borderRadius: 8 }] },
        options: { responsive: true, maintainAspectRatio: true, plugins: { legend: { labels: { color: 'white' } } } }
    });
    
    const topOrange = [...iplData.orangeCap].filter(o => o.runs).sort((a, b) => b.runs - a.runs).slice(0, 10);
    const ctx2 = document.getElementById("orangeBarChart").getContext("2d");
    if (orangeBarChart) orangeBarChart.destroy();
    orangeBarChart = new Chart(ctx2, {
        type: 'bar',
        data: { labels: topOrange.map(o => `${o.player} (${o.season})`), datasets: [{ label: 'Runs', data: topOrange.map(o => o.runs), backgroundColor: '#42a5f5', borderRadius: 8 }] },
        options: { responsive: true, plugins: { legend: { labels: { color: 'white' } } } }
    });
    
    const topPurple = [...iplData.purpleCap].filter(p => p.wickets).sort((a, b) => b.wickets - a.wickets).slice(0, 10);
    const ctx3 = document.getElementById("purpleBarChart").getContext("2d");
    if (purpleBarChart) purpleBarChart.destroy();
    purpleBarChart = new Chart(ctx3, {
        type: 'bar',
        data: { labels: topPurple.map(p => `${p.player} (${p.season})`), datasets: [{ label: 'Wickets', data: topPurple.map(p => p.wickets), backgroundColor: '#ab47bc', borderRadius: 8 }] },
        options: { responsive: true, plugins: { legend: { labels: { color: 'white' } } } }
    });
}

function updateInsights() {
    const ul = document.getElementById("insightsList");
    ul.innerHTML = `
        <li>🏆 <strong>Most Successful:</strong> Mumbai Indians & Chennai Super Kings — 5 titles each</li>
        <li>🔥 <strong>Highest Runs in a Season:</strong> Virat Kohli — 973 runs (2016)</li>
        <li>🎯 <strong>Most Wickets in a Season:</strong> Dwayne Bravo & Harshal Patel — 32 wickets</li>
        <li>💥 <strong>Chris Gayle's 175*</strong> remains the highest individual IPL score</li>
        <li>⚡ <strong>Fastest Century:</strong> Chris Gayle — 30 balls</li>
        <li>📈 <strong>Most IPL Runs:</strong> Virat Kohli | <strong>Most Wickets:</strong> Yuzvendra Chahal</li>
    `;
}

function displayRecentWinners() {
    const recent = [...iplData.winners].reverse().slice(0, 6);
    const container = document.getElementById("recentWinners");
    container.innerHTML = recent.map(w => `
        <div class="recent-card">
            <div class="recent-season">${w.season}</div>
            <div class="recent-winner">🏆 ${w.winner}</div>
            <div class="recent-runner">🥈 ${w.runner !== "TBD" ? w.runner : "—"}</div>
        </div>
    `).join("");
}

document.addEventListener("DOMContentLoaded", () => {
    updateQuickStats();
    initCharts();
    updateInsights();
    displayRecentWinners();
});