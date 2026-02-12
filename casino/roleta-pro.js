/**
 * Roleta Europeia Profissional - Casino UMa
 */

(function () {
  const RED_NUMBERS = [1, 3, 5, 7, 9, 12, 14, 16, 18, 19, 21, 23, 25, 27, 30, 32, 34, 36];
  const ORDER = [0, 32, 15, 19, 4, 21, 2, 25, 17, 34, 6, 27, 13, 36, 11, 30, 8, 23, 10, 5, 24, 16, 33, 1, 20, 14, 31, 9, 22, 18, 29, 7, 28, 12, 35, 3, 26];

  const balanceEl = document.getElementById("roulette-balance");
  const betInput = document.getElementById("roulette-bet");
  const betLabel = document.getElementById("roulette-bet-label");
  const numberWrapper = document.getElementById("roulette-number-wrapper");
  const numberInput = document.getElementById("roulette-number");
  const resultEl = document.getElementById("roulette-result");
  const lastNumEl = document.getElementById("roulette-last-num");
  const wheelEl = document.getElementById("roulette-wheel");
  const ballEl = document.getElementById("roletaBall");
  const spinBtn = document.getElementById("roulette-spin");
  const msgEl = document.getElementById("roulette-message");
  const numbersEl = document.getElementById("roletaNumbers");

  if (!balanceEl || !betInput || !wheelEl || !spinBtn) return;

  let balance = 1000;
  let spinning = false;
  let currentBetType = "red";

  function formatBRL(v) {
    return v.toLocaleString("pt-BR", { style: "currency", currency: "BRL", maximumFractionDigits: 0 });
  }

  function isRed(n) {
    return RED_NUMBERS.includes(n);
  }

  function getColor(n) {
    if (n === 0) return "green";
    return isRed(n) ? "red" : "black";
  }

  function updateUI() {
    balanceEl.textContent = formatBRL(balance);
    betLabel.textContent = formatBRL(Number(betInput.value) || 0);
  }

  function buildNumbersGrid() {
    if (!numbersEl) return;
    numbersEl.innerHTML = "";
    ORDER.forEach((n) => {
      const div = document.createElement("div");
      div.className = "roleta-num " + getColor(n);
      div.textContent = n;
      div.dataset.num = n;
      numbersEl.appendChild(div);
    });
  }

  function buildWheel() {
    if (!wheelEl) return;
    wheelEl.innerHTML = "";
    const degPerNum = 360 / ORDER.length;
    ORDER.forEach((n, i) => {
      const seg = document.createElement("div");
      seg.className = "segment";
      seg.textContent = n;
      seg.style.transform = `rotate(${i * degPerNum}deg)`;
      wheelEl.appendChild(seg);
    });
  }

  function setBetType(type) {
    currentBetType = type;
    document.querySelectorAll(".roleta-bet-btn").forEach((b) => b.classList.remove("active"));
    const btn = document.querySelector('.roleta-bet-btn[data-type="' + type + '"]');
    if (btn) btn.classList.add("active");
    if (numberWrapper) numberWrapper.style.display = type === "number" ? "block" : "none";
  }

  document.querySelectorAll(".roleta-bet-btn").forEach((btn) => {
    btn.addEventListener("click", () => setBetType(btn.dataset.type));
  });

  betInput.addEventListener("input", () => {
    let v = Number(betInput.value);
    if (v < 1) betInput.value = "1";
    if (v > 500) betInput.value = "500";
    updateUI();
  });

  spinBtn.addEventListener("click", () => {
    if (spinning) return;

    const bet = Number(betInput.value);
    if (!bet || bet <= 0) {
      msgEl.textContent = "Defina um valor de aposta válido.";
      return;
    }
    if (bet > balance) {
      msgEl.textContent = "Saldo insuficiente.";
      return;
    }

    let chosenNumber = null;
    if (currentBetType === "number") {
      chosenNumber = Number(numberInput.value);
      if (isNaN(chosenNumber) || chosenNumber < 0 || chosenNumber > 36) {
        msgEl.textContent = "Informe um número entre 0 e 36.";
        return;
      }
    }

    spinning = true;
    spinBtn.disabled = true;
    spinBtn.textContent = "Girando...";
    msgEl.textContent = "";

    balance -= bet;
    updateUI();

    const targetNum = Math.floor(Math.random() * 37);
    const targetIdx = ORDER.indexOf(targetNum);
    const degPerNum = 360 / ORDER.length;
    const baseRotation = 360 * 5 + (ORDER.length - targetIdx) * degPerNum + Math.random() * degPerNum;

    wheelEl.classList.add("spinning");
    wheelEl.style.transition = "transform 4s cubic-bezier(0.17, 0.67, 0.12, 0.99)";
    wheelEl.style.transform = "rotate(" + baseRotation + "deg)";

    setTimeout(() => {
      wheelEl.classList.remove("spinning");
      wheelEl.style.transition = "";

      const color = getColor(targetNum);
      if (lastNumEl) {
        lastNumEl.textContent = targetNum + " (" + (color === "green" ? "verde" : color === "red" ? "vermelho" : "preto") + ")";
      }

      let win = 0;
      if (currentBetType === "red" && color === "red") win = bet * 2;
      else if (currentBetType === "black" && color === "black") win = bet * 2;
      else if (currentBetType === "1-18" && targetNum >= 1 && targetNum <= 18) win = bet * 2;
      else if (currentBetType === "19-36" && targetNum >= 19 && targetNum <= 36) win = bet * 2;
      else if (currentBetType === "number" && targetNum === chosenNumber) win = bet * 35;

      if (win > 0) {
        balance += win;
        msgEl.textContent = "Parabéns! Ganhou " + formatBRL(win) + ".";
      } else {
        msgEl.textContent = "Aposta perdida. Tente novamente!";
      }

      updateUI();
      spinning = false;
      spinBtn.disabled = false;
      spinBtn.textContent = "Girar a roleta";
    }, 4100);
  });

  buildNumbersGrid();
  buildWheel();
  setBetType("red");
  updateUI();
})();
