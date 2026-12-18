// Itens do cardápio: ficam em um array para facilitar manutenção e filtro.
const itens = [
  { nome: "Espresso", preco: 6.5, categoria: "cafe" },
  { nome: "Coado na V60", preco: 9.0, categoria: "cafe" },
  { nome: "Cappuccino", preco: 11.0, categoria: "cafe" },
  { nome: "Cold brew", preco: 12.5, categoria: "cafe" },
  { nome: "Pão de queijo (3 un.)", preco: 8.0, categoria: "comida" },
  { nome: "Bolo de fubá", preco: 9.5, categoria: "comida" },
  { nome: "Torrada com manteiga", preco: 7.0, categoria: "comida" },
  { nome: "Croissant", preco: 10.0, categoria: "comida" },
];

const formatarPreco = (valor) =>
  valor.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });

const lista = document.getElementById("lista-cardapio");

function renderizarCardapio(categoria = "todos") {
  const filtrados = categoria === "todos" ? itens : itens.filter((i) => i.categoria === categoria);
  lista.innerHTML = filtrados
    .map((i) => `<li><span>${i.nome}</span><span class="preco">${formatarPreco(i.preco)}</span></li>`)
    .join("");
}

document.querySelectorAll(".filtro").forEach((botao) => {
  botao.addEventListener("click", () => {
    document.querySelectorAll(".filtro").forEach((b) => b.classList.remove("ativo"));
    botao.classList.add("ativo");
    renderizarCardapio(botao.dataset.categoria);
  });
});

renderizarCardapio();

// Menu mobile
const menuBtn = document.querySelector(".menu-btn");
const menu = document.querySelector(".menu");
menuBtn.addEventListener("click", () => {
  const aberto = menu.classList.toggle("aberto");
  menuBtn.setAttribute("aria-expanded", aberto);
});
menu.querySelectorAll("a").forEach((link) =>
  link.addEventListener("click", () => menu.classList.remove("aberto"))
);

// Validação simples do formulário (sem envio real)
const form = document.getElementById("form-contato");
const retorno = document.getElementById("retorno");
const emailValido = (email) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

form.addEventListener("submit", (evento) => {
  evento.preventDefault();
  let ok = true;

  form.querySelectorAll("input, textarea").forEach((campo) => {
    const valor = campo.value.trim();
    const invalido = !valor || (campo.type === "email" && !emailValido(valor));
    campo.classList.toggle("erro", invalido);
    if (invalido) ok = false;
  });

  if (!ok) {
    retorno.textContent = "Confira os campos destacados.";
    return;
  }

  retorno.textContent = `Obrigado, ${form.nome.value.trim()}! Responderemos em breve.`;
  form.reset();
});
