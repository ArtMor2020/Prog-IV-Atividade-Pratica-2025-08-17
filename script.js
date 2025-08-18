// ==========================
// 1) ALERTA AO ENVIAR FORMULÁRIO
// ==========================
document.getElementById("btn").addEventListener("click", function () {
  const emailInput = document.getElementById("email").value;
  
  if (emailInput) {
    alert("Obrigado por enviar seu contato: " + emailInput);
  } else {
    alert("Por favor, digite um e-mail antes de enviar.");
  }
});

// ==========================
// 2) MOSTRAR/OCULTAR SEÇÃO DE HABILIDADES
// ==========================
const habilidadesSection = document.getElementById("habilidades");

// Cria um botão para alternar a visibilidade
const toggleBtn = document.createElement("button");
toggleBtn.innerText = "Mostrar/Ocultar Habilidades";
toggleBtn.style.margin = "1rem 0";
toggleBtn.style.padding = "0.5rem";
toggleBtn.style.cursor = "pointer";

// Insere o botão antes da seção de habilidades
habilidadesSection.parentNode.insertBefore(toggleBtn, habilidadesSection);

let visible = true;

toggleBtn.addEventListener("click", function () {
  visible = !visible;
  habilidadesSection.style.display = visible ? "block" : "none";
  toggleBtn.innerText = visible ? "Ocultar Habilidades" : "Mostrar Habilidades";
});

// ==========================
// 3) ALTERAR DINAMICAMENTE O CONTEÚDO
// ==========================
const footer = document.querySelector("footer p");
const currentYear = new Date().getFullYear();
footer.innerText = `© ${currentYear} - Currículo de Arthur Romanatto Moro`;
