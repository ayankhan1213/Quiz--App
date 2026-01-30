const quizQuestions = [
  {
    question: "What is the capital of Pakistan?",
    options: ["Karachi", "Lahore", "Islamabad", "Peshawar"],
    answer: "Islamabad"
  },
  {
    question: "What is the national animal of India?",
    options: ["Lion", "Tiger", "Elephant", "Horse"],
    answer: "Tiger"
  },
  {
    question: "Which is the largest ocean in the world?",
    options: ["Atlantic Ocean", "Indian Ocean", "Arctic Ocean", "Pacific Ocean"],
    answer: "Pacific Ocean"
  },
  {
    question: "How many hearts does a human have?",
    options: ["1", "2", "3", "4"],
    answer: "1"
  },
  {
    question: "From which direction does the sun rise?",
    options: ["North", "South", "East", "West"],
    answer: "East"
  },
  {
    question: "What is the brain of the computer?",
    options: ["Keyboard", "Mouse", "CPU", "Monitor"],
    answer: "CPU"
  },
  {
    question: "Which is the tallest animal in the world?",
    options: ["Elephant", "Giraffe", "Horse", "Camel"],
    answer: "Giraffe"
  },
  {
    question: "How many days are there in a week?",
    options: ["5", "6", "7", "8"],
    answer: "7"
  }
];

let question = document.getElementById("question")
let options = document.getElementById("options")
let nextButt = document.getElementById("next")
let heading = document.getElementById("heading")
let scor = document.querySelector(".score")
let playAgain = document.querySelector("#playAgain")
let currQues = document.querySelector(".curQues")
let totQues = document.querySelector(".totQues")
let quesNum = document.querySelector("#quesNum")

let currQuestion = 0;
let score = 0;

function showQuestion() {
  options.innerHTML = ""
  question.textContent = `${currQuestion + 1}. ${quizQuestions[currQuestion].question}`
  nextButt.disabled = true
  totQues.textContent = quizQuestions.length
  currQues.textContent = (currQuestion + 1 + "/")

  let opt = quizQuestions[currQuestion].options
  for (let i = 0; i < opt.length; i++) {
    let button = document.createElement("button")
    button.innerText = opt[i]
    button.classList.add("btn")
    options.appendChild(button)

    button.addEventListener("click", function (e) {
      let allButtons = options.querySelectorAll("button");
      allButtons.forEach(btn => {
        btn.disabled = true;
      });
        nextButt.disabled = false 
      let answer = quizQuestions[currQuestion].answer
      if (e.target.textContent === answer) {
        score++
        e.target.style.fontWeight = '600'
        e.target.classList.add("correct")

      } else {
        e.target.classList.remove('btn')
        e.target.classList.add("incorrect")

        let butto = document.querySelectorAll(".btn")
        butto.forEach(ass => {
          if (ass.textContent === answer) {
            ass.classList.add("correct")
          }
        })
      }
    })
  }

}

function next() {
  currQuestion++
  if (currQuestion < quizQuestions.length) {
    showQuestion()
  } else {
    handleQuestion()
  }
}


function handleQuestion() {
  question.innerHTML = ''
  options.innerHTML = ''
  nextButt.style.display = 'none'
  heading.textContent = 'Your Result🎉'
  scor.classList.add("finalScore")
  playAgain.style.display = 'block'
  scor.style.display = 'block'
  currQues.style.display = 'none'
  totQues.style.display = 'none'
  scor.textContent = score < 3 ? `Your Final Score is ${score} out of ${quizQuestions.length}😑`: `Your Final Score is ${score} out of ${quizQuestions.length}😉`

}

function play() {
  score = 0;
  currQuestion = 0;
  nextButt.style.display = 'block'
  heading.textContent = 'Quiz App'
  playAgain.style.display = 'none'
  scor.style.display = 'none'
  currQues.style.display = 'block'
  totQues.style.display = 'block'
  showQuestion()
}




showQuestion()