export function setupScore({ score, life, message, isFinalRound, onNext }) {
  const scoreElement = document.getElementById("score");
  const lifeElement = document.getElementById("life");
  const scoreMessage = document.getElementById("scoreMessage");
  const nextQuestionButton = document.getElementById("nextQuestionButton");

  scoreElement.textContent = score;
  lifeElement.textContent = life;
  scoreMessage.textContent = message;
  nextQuestionButton.textContent = isFinalRound ? "結果発表へ" : "次の問題へ";

  if (life <= 0) {
    scoreMessage.textContent = "ライフが0になりました。ゲーム終了です。";
    nextQuestionButton.textContent = "結果発表へ";
  }

  nextQuestionButton.addEventListener("click", () => {
    onNext();
  });
}
