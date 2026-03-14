const questions = [

{
question: "Je parle sans bouche et j'entends sans oreilles. Qui suis-je ?",
choices: ["Le vent", "L'écho", "Une ombre"],
answer: 1
},

{
question: "Plus je sèche, plus je deviens mouillé. Qui suis-je ?",
choices: ["Une serviette", "Une éponge", "Un nuage"],
answer: 0
},

{
question: "Je monte mais je ne descends jamais. Qui suis-je ?",
choices: ["La température", "L'âge", "Le soleil"],
answer: 1
},

{
question: "Je peux voler sans ailes et pleurer sans yeux. Qui suis-je ?",
choices: ["Un nuage", "Le vent", "La pluie"],
answer: 2
},

{
question: "Je suis plein de trous mais je peux retenir l'eau. Qui suis-je ?",
choices: ["Une éponge", "Un filet", "Un panier"],
answer: 0
}

];

let currentQuestion = 0;

let score = 0;

function loadQuestion(){

const q = questions[currentQuestion];

document.getElementById("question").innerText = q.question;

const buttons = document.querySelectorAll(".choice");

buttons[0].innerText = q.choices[0];
buttons[1].innerText = q.choices[1];
buttons[2].innerText = q.choices[2];

}

function checkAnswer(choice){

const q = questions[currentQuestion];

if(choice === q.answer){

score++;

document.getElementById("result").innerText = "Bonne réponse !";

}else{

document.getElementById("result").innerText = "Mauvaise réponse";

}

document.getElementById("score").innerText = score;

currentQuestion++;

if(currentQuestion < questions.length){

setTimeout(loadQuestion,1000);

}else{

setTimeout(endGame,1000);

}

}

function endGame(){

document.querySelector(".quiz-container").innerHTML =

"<h1>Fin du jeu</h1><p>Score final : "+score+" / 5</p>";

}

loadQuestion();