import { setupWaiting } from "./waiting.js";
import { setupQuiz } from "./quiz.js";
import { setupResult } from "./result.js";
import { setupJudge } from "./judge.js";
import { setupPenalty } from "./penalty.js";
import { setupScore } from "./score.js";

const app = document.getElementById("app");

const gameState = {
  playerName: "",
  score: 0,
  life: 3,
  questionNumber: 1,
  maxQuestions: 3,
  opponents: [
    { name: "対戦相手A", score: 0 },
    { name: "対戦相手B", score: 0 },
    { name: "対戦相手C", score: 0 }
  ]
};

const opponentScoreTable = [
  [10, 0, 10],
  [0, 10, 10],
  [10, 10, 0]
];

function resetGameState() {
  gameState.playerName = "";
  gameState.score = 0;
  gameState.life = 3;
  gameState.questionNumber = 1;
  gameState.opponents = gameState.opponents.map((opponent) => ({
    ...opponent,
    score: 0
  }));
}

async function loadScreen(path) {
  const response = await fetch(path);

  if (!response.ok) {
    throw new Error(`${path} の読み込みに失敗しました`);
  }

  const html = await response.text();
  app.innerHTML = html;
}

async function showWaitingScreen() {
  await loadScreen("./components/waiting.html");

  setupWaiting({
    onJoin: async (playerName) => {
      gameState.playerName = playerName;
      await showQuizScreen();
    }
  });
}

async function showQuizScreen() {
  await loadScreen("./components/quiz.html");

  setupQuiz({
    playerName: gameState.playerName,
    score: gameState.score,
    life: gameState.life,
    questionNumber: gameState.questionNumber,
    maxQuestions: gameState.maxQuestions,
    onPressed: async () => {
      await showJudgeScreen();
    }
  });
}

async function showJudgeScreen() {
  await loadScreen("./components/judge.html");

  setupJudge({
    onCorrect: async () => {
      gameState.score += 10;
      updateOpponentScores();
      await showScoreScreen("正解です。10点追加されました。");
    },
    onWrong: async () => {
      gameState.life -= 1;
      updateOpponentScores();
      await showPenaltyScreen();
    }
  });
}

function updateOpponentScores() {
  const roundScores = opponentScoreTable[gameState.questionNumber - 1] || [];

  gameState.opponents = gameState.opponents.map((opponent, index) => ({
    ...opponent,
    score: opponent.score + (roundScores[index] || 0)
  }));
}

async function showPenaltyScreen() {
  await loadScreen("./components/penalty.html");

  setupPenalty({
    playerName: gameState.playerName,
    life: gameState.life,
    onConfirm: async () => {
      await showScoreScreen("お手付きです。ライフが1減りました。");
    }
  });
}

async function showScoreScreen(message) {
  await loadScreen("./components/score.html");

  setupScore({
    score: gameState.score,
    life: gameState.life,
    message,
    isFinalRound: gameState.questionNumber >= gameState.maxQuestions,
    onNext: async () => {
      if (gameState.questionNumber >= gameState.maxQuestions || gameState.life <= 0) {
        await showResultScreen();
        return;
      }

      gameState.questionNumber += 1;
      await showQuizScreen();
    }
  });
}

async function showResultScreen() {
  await loadScreen("./components/result.html");

  setupResult({
    players: [
      {
        name: gameState.playerName,
        score: gameState.score,
        isSelf: true
      },
      ...gameState.opponents
    ],
    onRestart: async () => {
      resetGameState();
      await showWaitingScreen();
    },
    onTitle: async () => {
      resetGameState();
      await showWaitingScreen();
    }
  });
}

showWaitingScreen().catch((error) => {
  console.error(error);
  app.innerHTML = `
    <section class="waiting-card">
      <h1>エラー</h1>
      <p>画面の読み込みに失敗しました。</p>
      <p>${error.message}</p>
    </section>
  `;
});
