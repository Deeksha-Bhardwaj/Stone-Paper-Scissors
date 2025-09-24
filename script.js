let score = JSON.parse(localStorage.getItem("score")) || {
  wins: 0,
  losses: 0,
  ties: 0,
};

document.querySelector(`.rock-btn`).addEventListener(`click`, () => {
  match(`rock`);
});

document.querySelector(`.paper-btn`).addEventListener(`click`, () => {
  match(`paper`);
});

document.querySelector(`.scissors-btn`).addEventListener(`click`, () => {
  match(`scissors`);
});

document.querySelector(`.autoplay-btn`).addEventListener(`click`, () => {
  autoplay();
});

document.querySelector(`.reset-btn`).addEventListener(`click`, () => {
  score.wins = 0;
  score.losses = 0;
  score.ties = 0;
  localStorage.removeItem("score");
  updatescore();
});

document.body.addEventListener(`keydown`, (event) => {
if(event.key ===`r`){
  match(`rock`);
}else if(event.key ===`p`){
  match(`paper`);
}else if(event.key === `s`){
  match(`scissors`);
}
})

let isautoplaying = false;
let intervalid;
function autoplay() {
  if (!isautoplaying) {
    intervalid = setInterval(() => {
      const playermove = game();
      match(playermove);
    }, 1000);
    isautoplaying = true;
  } else {
    clearInterval(intervalid);
    isautoplaying = false;
  }
}

updatescore();

function updatescore() {
  document.querySelector(
    `.js-score`
  ).innerHTML = `WINS: ${score.wins} , LOSSES: ${score.losses} , TIES: ${score.ties}`;
}

function updateresult(result) {
  document.querySelector(`.js-result`).innerHTML = result;
}

function displaymove(computerMove, playermove) {
  document.querySelector(
    `.js-moves`
  ).innerHTML = ` You <img src="images/${playermove}-emoji.png" class="gameimg" /><img src="images/${computerMove}-emoji.png" class="gameimg" />  Computer`;
}

function game() {
  let randomnumber = Math.random();
  let computerMove = ``;

  if (randomnumber >= 0 && randomnumber < 1 / 3) {
    computerMove = "rock";
  } else if (randomnumber >= 1 / 3 && randomnumber < 2 / 3) {
    computerMove = `paper`;
  } else if (randomnumber >= 2 / 3 && randomnumber < 1) {
    computerMove = `scissors`;
  }
  return computerMove;
}

function match(playermove) {
  let result = ``;
  const computerMove = game();

  if (computerMove === `scissors`) {
    if (playermove === `paper`) {
      result = `YOU LOSE`;
    } else if (playermove === `rock`) {
      result = `YOU WIN`;
    } else if (playermove === `scissors`) {
      result = `TIE`;
    }
  }

  if (computerMove === `rock`) {
    if (playermove === `scissors`) {
      result = `YOU LOSE`;
    } else if (playermove === `paper`) {
      result = `YOU WIN`;
    } else if (playermove === `rock`) {
      result = `TIE`;
    }
  }

  if (computerMove === `paper`) {
    if (playermove === `rock`) {
      result = `YOU LOSE`;
    } else if (playermove === `scissors`) {
      result = `YOU WIN`;
    } else if (playermove === `paper`) {
      result = `TIE`;
    }
  }

  if (result === `YOU WIN`) {
    score.wins++;
  } else if (result === `YOU LOSE`) {
    score.losses++;
  } else if (result === `TIE`) {
    score.ties++;
  }

  localStorage.setItem("score", JSON.stringify(score));

  updatescore();

  displaymove(computerMove, playermove);

  updateresult(result);
  return;
}
