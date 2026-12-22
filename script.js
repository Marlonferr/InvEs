const botao = document.querySelector("#botao");

botao.addEventListener("click", function () {
  const email = document.getElementById("fname").value;
  const senha = document.getElementById("senha").value;

  if (email === "marlon_smot@outlook.com" && senha === "12345++") {
    window.location.href = "login/login.html";
  } else {
    alert("Um dos dados estão incorretos");
  }
});