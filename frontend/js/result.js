export function setupResult({ players, onRestart, onTitle }) {
  const podium = document.getElementById("podium");
  const rankingList = document.getElementById("rankingList");
  const restartButton = document.getElementById("restartButton");
  const titleButton = document.getElementById("titleButton");

  const sortedPlayers = [...players].sort((a, b) => b.score - a.score);
  const topPlayers = sortedPlayers.slice(0, 3);

  podium.innerHTML = topPlayers.map((player, index) => {
    const rank = index + 1;
    return `
      <div class="podium-player rank-${rank}">
        <div class="podium-rank">${rank}位</div>
        <div class="podium-name">${player.name}</div>
        <div class="podium-score">${player.score}点</div>
      </div>
    `;
  }).join("");

  rankingList.innerHTML = sortedPlayers.map((player, index) => {
    const rank = index + 1;
    return `
      <li class="ranking-item ${player.isSelf ? "self-player" : ""}">
        <span class="ranking-rank">${rank}位</span>
        <span class="ranking-name">${player.name}</span>
        <span class="ranking-score">${player.score}点</span>
      </li>
    `;
  }).join("");

  restartButton.addEventListener("click", () => {
    onRestart();
  });

  titleButton.addEventListener("click", () => {
    onTitle();
  });
}
