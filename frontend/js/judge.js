export function setupJudge({ onCorrect, onWrong }) {
  const answerResult = document.getElementById("answerResult");
  const correctButton = document.getElementById("correctButton");
  const wrongButton = document.getElementById("wrongButton");
  const resultMessage = document.getElementById("resultMessage");

  correctButton.addEventListener("click", () => {
    answerResult.textContent = "正解";
    resultMessage.textContent = "スコアを更新します。";

    correctButton.disabled = true;
    wrongButton.disabled = true;

    setTimeout(() => {
      onCorrect();
    }, 500);
  });

  wrongButton.addEventListener("click", () => {
    answerResult.textContent = "不正解";
    resultMessage.textContent = "ライフを更新します。";

    correctButton.disabled = true;
    wrongButton.disabled = true;

    setTimeout(() => {
      onWrong();
    }, 500);
  });
}
