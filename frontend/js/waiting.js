export function setupWaiting({ onJoin }) {
  const playerCountElement = document.getElementById("playerCount");
  const readyCountElement = document.getElementById("readyCount");
  const playerNameInput = document.getElementById("playerName");
  const readyButton = document.getElementById("readyButton");
  const joinButton = document.getElementById("joinButton");
  const messageElement = document.getElementById("message");
  const countdownBox = document.getElementById("countdownBox");
  const countdownNumber = document.getElementById("countdownNumber");

  let playerCount = 1;
  let readyCount = 0;
  let joinedPlayerName = "";
  let isJoined = false;
  let isReady = false;
  let isCountdownStarted = false;
  let countdownTimer = null;

  function getPlayerName() {
    const playerName = playerNameInput.value.trim();

    if (playerName === "") {
      messageElement.textContent = "名前を入力してください。";
      return "";
    }

    return playerName;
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
      readyCount = 1;
      readyCountElement.textContent = readyCount;
      readyButton.textContent = "準備完了";
      readyButton.classList.add("is-ready");
      messageElement.textContent = `${playerName}さんは準備完了です。参加すると開始待ちになります。`;
    } else {
      readyCount = 0;
      readyCountElement.textContent = readyCount;
      readyButton.textContent = "準備中";
      readyButton.classList.remove("is-ready");
      messageElement.textContent = `${playerName}さんは準備中に戻りました。`;
    }

    tryStartCountdown();
  });

  joinButton.addEventListener("click", () => {
    const playerName = getPlayerName();

    if (playerName === "") {
      return;
    }

    joinedPlayerName = playerName;
    isJoined = true;
    messageElement.textContent = `${playerName}さんが参加しました。`;
    joinButton.disabled = true;
    joinButton.textContent = "参加済み";
    playerNameInput.disabled = true;

    playerCount += 1;
    playerCountElement.textContent = playerCount;

    tryStartCountdown();
  });
}
