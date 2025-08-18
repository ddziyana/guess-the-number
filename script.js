'use strict';
/* let number = Math.trunc(Math.random() * 20) + 1;

let score = 20;
let highscore = 0;

document.querySelector('.check').addEventListener('click'), function () {
  const guess = Number(document.querySelector('.guess').value);
  console.log(guess);}

 */
/*   if (!guess) {
    document.querySelector('.message').textContent = 'no number!!1!!!!!!1';
  } else if (guess === number) {
    document.querySelector('.message').textContent = 'correct number!!!!:D';
document.querySelector('.number').textContent = number;

    document.querySelector('body').style.backgroundColor = 'green';
    document.querySelector('.number').style.width = '30rem';
    if (score>highscore){
      highscore=score;
      document.querySelector('.highscore').textContent=highscore;
    };
*//* else if (guess > number) {
    if (score > 1) {
      document.querySelector('.message').textContent = 'too high';
      score--;
      document.querySelector('.score').textContent = score;
    } else {
      document.querySelector('.message').textContent = 'you have lost the game';
      document.querySelector('.score').textContent = 0;
    }
  } else if (guess < number) {
    if (score > 1) {
      document.querySelector('.message').textContent = 'too low';
      score--;
      document.querySelector('.score').textContent = score;
    } else {
      document.querySelector('.message').textContent = 'you have lost the game';
      document.querySelector('.score').textContent = 0;
    }
  }
}); */

/* document.querySelector('.again').addEventListener('click',function(){
score = 20;
 number = Math.trunc(Math.random() * 20) + 1;

      document.querySelector('.message').textContent = 'start guessing...';
       document.querySelector('.number').textContent = '?';
       document.querySelector('.guess').value='';
       
    document.querySelector('body').style.backgroundColor = '#222';
    document.querySelector('.number').style.width = '15rem';
})}
 */

let number = Math.trunc(Math.random() * 20) + 1;
let score = 20;
let highscore = 0;
const displayMessage = function(message){
  document.querySelector('.message').textContent=message;
};

document.querySelector('.check').addEventListener('click', function () {
  const guess = Number(document.querySelector('.guess').value);
  console.log(guess);

  if (!guess) {
    displayMessage('no number!!1!!!!!!1');
  } else if (guess === number) {
    displayMessage('correct number!!!!:D');
    document.querySelector('.number').textContent = number;
    document.querySelector('body').style.backgroundColor = 'green';
    document.querySelector('.number').style.width = '30rem';
    
    if (score > highscore) {
      highscore = score;
      document.querySelector('.highscore').textContent = highscore;
    }
  } else if (guess !== number) {
    if (score > 1) {
      displayMessage(guess > number ? 'too high' : 'too low');
      score--;
      document.querySelector('.score').textContent = score;
    } else {
      displayMessage('you lose');
      document.querySelector('.score').textContent = 0;
    }
  }
});

document.querySelector('.again').addEventListener('click', function() {
  score = 20;
  number = Math.trunc(Math.random() * 20) + 1;
document.querySelector('.score').textContent = score;
 displayMessage('start guessing...')
  document.querySelector('.number').textContent = '?';
  document.querySelector('.guess').value = '';
  document.querySelector('body').style.backgroundColor = '#222';
  document.querySelector('.number').style.width = '15rem';
});