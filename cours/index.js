// SELECTEURS

// Le selecteur qui est une fonction permet de rechercher une partie sur le site : titre h4

// const baliseHTML = document.querySelector("h4");
// console.log(baliseHTML);

// Le selecteur permet aussi de modifier une balise apres l'avoir selectionne au niveau CSS comme HTML
// document.querySelector("h4").style.background = "yellow";

// CLICK EVENT

// const questionContainer = document.querySelector(".click-event");

// Pour ajouter du style

// questionContainer.style.borderRadius = "150px";

// AJOUTER UN EVENEMENT (un evenement+function)

// questionContainer.addEventListener("click", () => {
//   questionContainer.classList.add("question-clicked");
// // });

// Enlever ou reajouter un evenement lors du click

// questionContainer.addEventListener("click", () => {
//   questionContainer.classList.toggle("question-clicked");
// });

// Declarer les variables et ensuite la logique du code

const questionContainer = document.querySelector(".click-event");
const btn1 = document.querySelector("#btn-1");
const btn2 = document.getElementById("btn-2");
const response = document.querySelector("p");

questionContainer.addEventListener("click", () => {
  questionContainer.classList.toggle("question-clicked");
});

btn1.addEventListener("click", () => {
  response.classList.add("show-response");
  response.style.background = "green";
});

btn2.addEventListener("click", () => {
  response.classList.add("show-response");
  response.style.background = "red";
});

// -------------------------------------------------------------------

// MouseEvents
const mousemove = document.querySelector(".mousemove");
// Mousemove=la souris bouge

window.addEventListener("mousemove", (e) => {
  mousemove.style.left = e.pageX + "px";
  mousemove.style.top = e.pageY + "px";
  // console.log(e);
});

// Mousedown = bouton appuye

window.addEventListener("mousedown", () => {
  mousemove.style.transform = "scale(2) translate(-25%,-25%)";
});

// Mouseup = bouton relache

window.addEventListener("mouseup", () => {
  mousemove.style.transform = "scale(1) translate(-50%,-50%)";
  mousemove.style.border = "2px solid teal";
});

// Mouseenter = quand la souris survole une zone

questionContainer.addEventListener("mouseenter", () => {
  questionContainer.style.background = "rgba(0,0,0,0.6)";
});

// Mouseout = quand la souris sort de la zone

questionContainer.addEventListener("mouseout", () => {
  questionContainer.style.background = "pink";
});

// Mouseover =declenche un evenemet a divers passage

response.addEventListener("mouseover", () => {
  response.style.transform = "rotate(2dge)";
});

//--------------------------------------------------------
// Keypress Event

const keypressContainer = document.querySelector(".keypress");
const key = document.getElementById("key");
const ring = () => {
  const audio = new Audio();
  // audio.src = "./enter.mp3";
  // console.log(audio.src);
  audio.play();
};

document.addEventListener("keydown", (e) => {
  key.textContent = e.key;
  ring();

  if (e.key === "j") {
    keypressContainer.style.background = "pink";
  } else if (e.key === "h") {
    keypressContainer.style.background = "teal";
  } else {
    keypressContainer.style.background = "red";
  }
});

//----------------------------------------------------------

// Scroll Event Navigation

// const nav = document.querySelector("nav");
// window.addEventListener("scroll", () => {
//   console.log(window.scrollY);
//   if (window.scrollY > 120) {
//     nav.style.top = 0;
//   } else {
//     nav.style.top = "-50px";
//   }
// });

//----------------------------------------------------------
//  Form Events
const inputName = document.querySelector('input[type="text"]');
const select = document.querySelector("select");
const form = document.querySelector("form");
let pseudo = "";
let language = "";

console.log(form);

inputName.addEventListener("input", (e) => {
  pseudo = e.target.value;
});

select.addEventListener("input", (e) => {
  language = e.target.value;
});

form.addEventListener("submit", (e) => {
  valider = e.preventDefault();

  if (cgv.checked) {
    document.querySelector("form > div").innerHTML = `
    <h3> Pseudo : ${pseudo}</h3>
    <h4>Langage prefere : ${language}</h4>
    `;
  } else {
    alert("Veuillez accepter les CGV");
    console.log(cgv.checked);
  }
});

// pour interroger la console tu as deux moyens ,
// soit par l'ajout du script console log ()
// ou soit en tapant directement sur la console 'console log()'
//---------------------------------------------------------------

// Load Event

// Se declenche qund la page est entierement charge et
// permet une meilleure performance ou peut detecter des bugs
// en cas de JS sans HTML

window.addEventListener("load", () => {
  console.log("Document charge !");
});

//--------------------------------------------------------------
// ForEach permet de ne pas repeter plusieurs fois la
// meme fonction sur plusieurs boites
// const boxes = document.getElementsByClassName("box")
const boxes = document.querySelectorAll(".box");

console.log(boxes);

boxes.forEach((box) => {
  box.addEventListener("click", (e) => {
    e.target.style.transform = "scale(0.7)";
  });
});
//--------------------------------------------------------------

// addEventListener et onclick, le premier permet plusieurs fonctions executes
// et onclick est pour une seule fonction unique et plus ancien

// document.body.onclick = function () {
// console.log("scroll!");
// };

// document.body.addEventListener("click", () => {
// console.log("click 1");
// });
// document.body.addEventListener("click", () => {
// console.log("click 2");
// });

// Bubbling => fin (De base levenlistener est parametre en mode false Bubbling)

document.body.addEventListener("click", () => {
  console.log("click 1 !");
});

// Use capture il declenche l'evenement plus tot

document.body.addEventListener(
  "click",
  () => {
    console.log("click 2 !");
  },
  true,
);

// Voir plus de details sur le sujet sur le site gomakething.com

//------------------------------------------------------------------

// Stop Propagation ; pour declencher un seul evenement parmi plusieurs
// Mais celui qui s'affichera en premier sera
// Use capture avec true
// Stop Propagation
// Bubling avec False

// STOP PROPAGATION
// questionContainer.addEventListener("click", (e) => {
//   alert("Test !");
//   e.stopPropagation();
// });

// Il est possible d'enlever en "addevenlistener" pour cela il faudra utiliser
// 'remove Eventlistener'

//---------------------------------------------------------------------

// Le BOM - Broswer Object Model

// console.log(window.innerHeight);
// console.log(window.scrollY);

// window.open("http://google.com", "cours js", "height=600, width=:800");

// Les evenements lies a Window

// 1 - il y a deja 'Alert' et il ne sera pas necessaire de commencer le code avec
// window mais juste 'alert'

// window.alert("Hello"); = alert("Hello");

// 2 - Le Confirm
btn2.addEventListener("click", () => {
  confirm("voulez vous vraiment vous tromper?");
});

// 3 - Le Prompt
btn1.addEventListener("click", () => {
  let answer = prompt("Entrez votre nom !");

  //  Celui permet de mettre un texte avec balise grace a INNER
  // tout en concateneant (plusieurs actions)

  questionContainer.innerHTML += "<h3>Bravo" + answer + "</h3>";
});

// le += sert a eviter d'ecraser une apparence
// entre l'ouverture d'une fenetre=answer (reponse)

// 4 - setTimeout, cest un temps en milisecondes avant de le declancher
// (logique a execute, un timer, un compte a rebours )
// Dans l'exemple ci dessous je demande que la box en haut
// s'arrondit au bout de deux secondes (2000)
setTimeout(() => {
  questionContainer.style.borderRadius = "300px";
}, 2000);

// 5 - Le SetInterval - on demande une intervale de temps par seconde et
// chaque seconde, une nouvelle boite s'ajoute une en dessous l'autre
// sur la page et pour l'arreter
// il faudra le declarer dans la variable 'let interval'
// et ajouter un evenement 'clear interval' pour stopper

// let interval = setInterval(() => {
//   document.body.innerHTML += `<div class='box'>
// <h2>Nouvelle Boite !</h2>
// </div>`;
// }, 1000);

document.body.addEventListener("click", (e) => {
  e.target.remove();
  clearInterval(interval);
});
// 6 - Pour enlever une boite et la faire disparaitre au clic
//  il faudra faire e.target.remove(e);

// 7 - Le LOCATION m pour connaitre le ip, le lost du site...

// console.log(location.href); l'url complet du site ou je suis
// console.log(location.host);le nom de domaine et port(local ou prod)
// console.log(location.pathname);le chemin apres le domaine Ex : /dossier/page/html
// console.log(location.search);parametre GET Ex : ?age=30?lang=fr
// location.replace("https://lequipe.fr");redirection vers autre site sans retour

// autre ;oyen tres rapide de se rediriger vers un autre site :

// window.onload = () => {
//   Location.href = "https://lequipe.fr";
// };

// 8 - Navigator ; il permet de differencier entre mobile et destop et aussi la localisation
// de l'utilisateur
// console.log(navigator.userAgent);

// 9 - History - connaitre mon historique
// console.log(history);(connaitre lhistoriaue depuis la console)
// Window.history.back(); (retourner en arriere dans mon historique)
// history.go(-2); (retourne deux pages en arriere dans l'historique)

//-----------------------------------------------------------------------
