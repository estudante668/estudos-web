let myButton = document.querySelector("button");
let myHeading = document.querySelector("h1");

function setUserName() {
  const myName = prompt("Por favor, digite o seu nome");
  localStorage.setItem("name", myName);
  myHeading.textContent = `Mozilla é legal, ${myName}`;
}

myButton.onclick = () => {
  setUserName();
};

document.querySelector("html").addEventListener("click", function () {
  alert("Ai! Pare de me cutucar!");
});

const myImage = document.querySelector("img");

myImage.onclick = () => {
  const mySrc = myImage.getAttribute("src");
  if (mySrc === "imagens/imagem-a.jpg") {
    myImage.setAttribute("src", "imagens/escritórios-pequenos-21.png");
  } else {
    myImage.setAttribute("src", "imagens/imagem-a.jpg");
  }
}; 

