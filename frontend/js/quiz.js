export function setupQuiz({
  playerName,
  score,
  life,
  questionNumber,
  maxQuestions,
  players,
  connectionStatus,
  onPressed
}) {
  const pushButton = document.getElementById("pushButton");
  const quizMessage = document.getElementById("quizMessage");
  const playerStatus = document.getElementById("playerStatus");
  const questionTitle = document.getElementById("questionTitle");
  const questionCounter = document.getElementById("questionCounter");
  const connectionStatusElement = document.getElementById("connectionStatus");
  const questionText = document.getElementById("questionText");
  const quizPlayerList = document.getElementById("quizPlayerList");
  const choiceButtons = document.querySelectorAll(".choice-button");

  questionTitle.textContent = `第${questionNumber}問`;
  questionCounter.textContent = `${questionNumber} / ${maxQuestions}`;
  connectionStatusElement.textContent = connectionStatus;
  playerStatus.textContent = `${playerName} / ${score}点 / ライフ${life}`;
  quizPlayerList.innerHTML = players.map((player) => `
    <li class="player-list-item ${player.isSelf ? "self-player" : ""}">
      <span>${player.name}</span>
      <span>${player.score}点 / ライフ${player.life}</span>
    </li>
  `).join("");

  let hasAnswerRight = false;
  const fullQuestionText = questionText.textContent;
  let currentIndex = 0;
  let questionTimer = null;

  questionText.textContent = "";

  function stopQuestionAnimation() {
    if (questionTimer !== null) {
      clearInterval(questionTimer);
      questionTimer = null;
    }
  }

  function startQuestionAnimation() {
    if (fullQuestionText.length === 0) {
      return;
    }

    questionTimer = setInterval(() => {
      if (currentIndex >= fullQuestionText.length) {
        stopQuestionAnimation();
        return;
      }

      questionText.textContent += fullQuestionText[currentIndex];
      currentIndex += 1;

      if (currentIndex >= fullQuestionText.length) {
        stopQuestionAnimation();
      }
    }, 90);
  }

  // 最初は選択肢を押せないようにする
  choiceButtons.forEach((button) => {
    button.disabled = true;
  });

  pushButton.addEventListener("click", () => {
    stopQuestionAnimation();

    quizMessage.textContent = "回答権を獲得しました。選択肢を選んでください。";

    pushButton.disabled = true;
    pushButton.textContent = "回答権あり";

    hasAnswerRight = true;

    // 早押し後に選択肢を押せるようにする
    choiceButtons.forEach((button) => {
      button.disabled = false;
    });
  });

  choiceButtons.forEach((button) => {
    button.addEventListener("click", () => {
      if (!hasAnswerRight) {
        quizMessage.textContent = "先に早押しボタンを押してください。";
        return;
      }

      quizMessage.textContent = `${button.textContent}を選択しました。`;

      choiceButtons.forEach((choiceButton) => {
        choiceButton.disabled = true;
      });

      setTimeout(() => {
        onPressed();
      }, 500);
    });
  });

  startQuestionAnimation();
}
