export function setupWaiting({ players, connectionStatus, initialPlayerName, onJoin }) {
  const readyCountElement = document.getElementById("readyCount");
  const connectionStatusElement = document.getElementById("connectionStatus");
  const waitingPlayerList = document.getElementById("waitingPlayerList");
  const playerNameInput = document.getElementById("playerName");
  const readyButton = document.getElementById("readyButton");
  const joinButton = document.getElementById("joinButton");
  const messageElement = document.getElementById("message");
  const countdownBox = document.getElementById("countdownBox");
  const countdownNumber = document.getElementById("countdownNumber");

  let waitingPlayers = [...players];
  let readyCount = waitingPlayers.filter((player) => player.ready).length;
  let joinedPlayerName = "";
  let isJoined = false;
  let isReady = false;
  let isCountdownStarted = false;
  let countdownTimer = null;

  if (initialPlayerName) {
    playerNameInput.value = initialPlayerName;
    updateSelfPlayer(initialPlayerName);
  }

  function renderWaitingStatus() {
    connectionStatusElement.textContent = connectionStatus;
    readyCountElement.textContent = readyCount;
    waitingPlayerList.innerHTML = waitingPlayers.map((player) => `
      <li class="player-list-item ${player.isSelf ? "self-player" : ""}">
        <span>${player.name}</span>
        <span class="${player.ready ? "ready-badge" : "waiting-badge"}">
          ${player.ready ? "準備完了" : "準備中"}
        </span>
      </li>
    `).join("");
  }

  function getPlayerName() {
    const playerName = playerNameInput.value.trim();

    if (playerName === "") {
      messageElement.textContent = "名前を入力してください。";
      return "";
    }

    return playerName;
  }

  function updateSelfPlayer(playerName) {
    waitingPlayers = waitingPlayers.map((player) => (
      player.isSelf
        ? { ...player, name: playerName, ready: isReady }
        : player
    ));
    readyCount = waitingPlayers.filter((player) => player.ready).length;
    renderWaitingStatus();
  }

  function tryStartCountdown() {
    if (!isJoined || !isReady || isCountdownStarted) {
      return;
    }

    isCountdownStarted = true;
    messageElement.textContent = "全員の参加と準備完了を確認しました。";

    let remainingSeconds = 5;

    countdownBox.hidden = false;
    countdownNumber.textContent = remainingSeconds;
    countdownNumber.classList.add("countdown-pop");

    countdownTimer = setInterval(() => {
      remainingSeconds -= 1;

      if (remainingSeconds <= 0) {
        clearInterval(countdownTimer);
        messageElement.textContent = "クイズを開始します。";
        onJoin(joinedPlayerName);
        return;
      }

      countdownNumber.textContent = remainingSeconds;
      countdownNumber.classList.remove("countdown-pop");

      requestAnimationFrame(() => {
        countdownNumber.classList.add("countdown-pop");
      });
    }, 1000);
  }

  readyButton.addEventListener("click", () => {
    const playerName = getPlayerName();

    if (playerName === "") {
      return;
    }

    if (isCountdownStarted) {
      messageElement.textContent = "開始カウント中のため、準備状態は変更できません。";
      return;
    }

    isReady = !isReady;

    if (isReady) {
      readyButton.textContent = "準備完了";
      readyButton.classList.add("is-ready");
      messageElement.textContent = `${playerName}さんは準備完了です。参加すると開始待ちになります。`;
    } else {
      readyButton.textContent = "準備中";
      readyButton.classList.remove("is-ready");
      messageElement.textContent = `${playerName}さんは準備中に戻りました。`;
    }

    updateSelfPlayer(playerName);
    tryStartCountdown();
  });

  joinButton.addEventListener("click", () => {
    const playerName = getPlayerName();

    if (playerName === "") {
      return;
    }

    joinedPlayerName = playerName;
    isJoined = true;
    updateSelfPlayer(playerName);
    messageElement.textContent = `${playerName}さんが参加しました。`;
    joinButton.disabled = true;
    joinButton.textContent = "参加済み";
    playerNameInput.disabled = true;

    tryStartCountdown();
  });

  renderWaitingStatus();
}
