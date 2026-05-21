export function setupPenalty({ playerName, life, onConfirm }) {
  const penaltyStatus = document.getElementById("penaltyStatus");
  const confirmPenaltyButton = document.getElementById("confirmPenaltyButton");

  penaltyStatus.textContent = `${playerName} / 残りライフ ${life}`;

  confirmPenaltyButton.addEventListener("click", () => {
    onConfirm();
  });
}