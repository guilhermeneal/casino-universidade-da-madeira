// Menu mobile
const menuToggle = document.getElementById("menuToggle");
const mainNav = document.getElementById("mainNav");

if (menuToggle && mainNav) {
  menuToggle.addEventListener("click", () => {
    mainNav.classList.toggle("open");
  });

  // fecha o menu ao clicar em um link
  mainNav.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => mainNav.classList.remove("open"));
  });
}

// Tabs de Promoções (Bônus / Códigos Promocionais)
const promoTabs = document.querySelectorAll(".promo-tab");
const promoPanels = document.querySelectorAll(".promo-panel");

promoTabs.forEach((tab) => {
  tab.addEventListener("click", () => {
    const targetId = "promo-panel-" + (tab.dataset.promoTab || "");
    promoTabs.forEach((t) => t.classList.remove("active"));
    promoPanels.forEach((p) => p.classList.remove("active"));
    tab.classList.add("active");
    const panel = document.getElementById(targetId);
    if (panel) panel.classList.add("active");
  });
});

// Formulário de código promocional
const codigosValidos = ["BEMVINDO50", "FREESPIN20", "CASHBACK10", "VIPVIP25"];

document.getElementById("codigoForm")?.addEventListener("submit", (e) => {
  e.preventDefault();
  const input = document.getElementById("codigoInput");
  const msgEl = document.getElementById("codigoMessage");
  const codigo = (input?.value || "").trim().toUpperCase();

  if (!input || !msgEl) return;

  if (!codigo) {
    msgEl.textContent = "Digite um código promocional.";
    msgEl.className = "codigo-message error";
    return;
  }

  if (codigosValidos.includes(codigo)) {
    msgEl.textContent = "Código aplicado com sucesso! O bônus foi creditado na sua conta.";
    msgEl.className = "codigo-message success";
    input.value = "";
  } else {
    msgEl.textContent = "Código inválido ou já utilizado. Verifique e tente novamente.";
    msgEl.className = "codigo-message error";
  }
});


// Animação simples do jackpot e usuários online (números oscilando)
const jackpotEl = document.getElementById("jackpotValue");
const usersEl = document.getElementById("onlineUsers");

function formatCurrencyBR(value) {
  return value.toLocaleString("pt-BR", {
    style: "currency",
    currency: "BRL",
    maximumFractionDigits: 0,
  });
}

if (jackpotEl && usersEl) {
  let jackpotBase = 1256430;
  let usersBase = 3842;

  setInterval(() => {
    const jackpotVariation = Math.floor(Math.random() * 3000);
    const usersVariation = Math.floor(Math.random() * 120) - 60;

    jackpotBase += jackpotVariation;
    usersBase = Math.max(1200, usersBase + usersVariation);

    jackpotEl.textContent = formatCurrencyBR(jackpotBase);
    usersEl.textContent = usersBase.toLocaleString("pt-BR");
  }, 3000);
}