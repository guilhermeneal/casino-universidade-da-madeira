/**
 * Auth.js - Sistema de login/registro funcional com localStorage
 * Casino UMa - Projeto académico fictício
 */

(function () {
  const USERS_KEY = "casino_uma_users";
  const SESSION_KEY = "casino_uma_session";

  function getUsers() {
    try {
      const data = localStorage.getItem(USERS_KEY);
      return data ? JSON.parse(data) : {};
    } catch {
      return {};
    }
  }

  function saveUsers(users) {
    localStorage.setItem(USERS_KEY, JSON.stringify(users));
  }

  function getSession() {
    try {
      const data = sessionStorage.getItem(SESSION_KEY);
      return data ? JSON.parse(data) : null;
    } catch {
      return null;
    }
  }

  function setSession(user) {
    sessionStorage.setItem(SESSION_KEY, JSON.stringify(user));
  }

  function clearSession() {
    sessionStorage.removeItem(SESSION_KEY);
  }

  // Redireciona se já logado
  if (getSession() && window.location.pathname.endsWith("auth.html")) {
    window.location.href = "index.html";
    throw new Error("redirect");
  }

  const loginTab = document.querySelector('[data-auth-tab="login"]');
  const registerTab = document.querySelector('[data-auth-tab="register"]');
  const loginForm = document.getElementById("loginForm");
  const registerForm = document.getElementById("registerForm");
  const loginError = document.getElementById("loginError");
  const registerError = document.getElementById("registerError");

  function switchTab(tab) {
    const isLogin = tab === "login";
    loginTab?.classList.toggle("active", isLogin);
    registerTab?.classList.toggle("active", !isLogin);
    loginForm?.classList.toggle("active", isLogin);
    registerForm?.classList.toggle("active", !isLogin);
    loginError && (loginError.textContent = "");
    registerError && (registerError.textContent = "");
  }

  loginTab?.addEventListener("click", () => switchTab("login"));
  registerTab?.addEventListener("click", () => switchTab("register"));

  // Tab inicial por query string
  const params = new URLSearchParams(window.location.search);
  if (params.get("tab") === "register") switchTab("register");

  // Login
  loginForm?.addEventListener("submit", (e) => {
    e.preventDefault();
    const email = (document.getElementById("loginEmail")?.value || "").trim().toLowerCase();
    const password = document.getElementById("loginPassword")?.value || "";
    const remember = document.getElementById("loginRemember")?.checked || false;

    loginError.textContent = "";

    if (!email || !password) {
      loginError.textContent = "Preencha e-mail e senha.";
      return;
    }

    const users = getUsers();
    const user = users[email];

    if (!user) {
      loginError.textContent = "E-mail não encontrado. Registre-se primeiro.";
      return;
    }

    if (user.password !== password) {
      loginError.textContent = "Senha incorreta.";
      return;
    }

    const sessionUser = {
      email: user.email,
      name: user.name,
      birth: user.birth
    };

    setSession(sessionUser);
    if (remember) {
      localStorage.setItem("casino_uma_remember", email);
    } else {
      localStorage.removeItem("casino_uma_remember");
    }

    window.location.href = "index.html";
  });

  // Register
  registerForm?.addEventListener("submit", (e) => {
    e.preventDefault();
    const name = (document.getElementById("registerName")?.value || "").trim();
    const email = (document.getElementById("registerEmail")?.value || "").trim().toLowerCase();
    const password = document.getElementById("registerPassword")?.value || "";
    const passwordConfirm = document.getElementById("registerPasswordConfirm")?.value || "";
    const birth = document.getElementById("registerBirth")?.value || "";

    registerError.textContent = "";

    if (name.length < 3) {
      registerError.textContent = "Nome deve ter pelo menos 3 caracteres.";
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      registerError.textContent = "E-mail inválido.";
      return;
    }

    if (password.length < 6) {
      registerError.textContent = "A senha deve ter pelo menos 6 caracteres.";
      return;
    }

    if (password !== passwordConfirm) {
      registerError.textContent = "As senhas não coincidem.";
      return;
    }

    const birthDate = new Date(birth);
    const today = new Date();
    let age = today.getFullYear() - birthDate.getFullYear();
    const m = today.getMonth() - birthDate.getMonth();
    if (m < 0 || (m === 0 && today.getDate() < birthDate.getDate())) age--;
    if (age < 18) {
      registerError.textContent = "Você deve ter 18 anos ou mais para se registrar.";
      return;
    }

    const users = getUsers();
    if (users[email]) {
      registerError.textContent = "Este e-mail já está registrado. Faça login.";
      return;
    }

    users[email] = {
      email,
      name,
      password,
      birth,
      createdAt: new Date().toISOString()
    };
    saveUsers(users);

    setSession({ email, name, birth });
    window.location.href = "index.html";
  });

  document.getElementById("forgotPassword")?.addEventListener("click", (e) => {
    e.preventDefault();
    loginError.textContent = "Recuperação de senha: entre em contato com o suporte.";
  });
})();
