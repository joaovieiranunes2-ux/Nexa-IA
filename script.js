// CONFIGURAÇÕES DA EMPRESA
const empresa = {
  nome: "Minha Empresa",
  horario: "Segunda a sexta, das 8h às 18h",
  endereco: "Endereço da empresa",
  servicos: "Atendimento, suporte e informações"
};

const form = document.getElementById("chat-form");
const input = document.getElementById("user-message");
const messages = document.getElementById("chat-messages");

if (form && input && messages) {
  form.addEventListener("submit", function(event) {
    event.preventDefault();

    const text = input.value.trim();
    if (!text) return;

    const question = text.toLowerCase();

    const userMessage = document.createElement("div");
    userMessage.className = "user-message";
    userMessage.textContent = text;
    messages.appendChild(userMessage);

    let answer = "Não entendi. Poderia explicar de outra forma?";

    if (
      question.includes("oi") ||
      question.includes("olá") ||
      question.includes("bom dia")
    ) {
      answer = "Olá! Seja bem-vindo à " + empresa.nome + "! Como posso ajudar?";
    } else if (
      question.includes("horário") ||
      question.includes("funcionamento")
    ) {
      answer = "Nosso horário é: " + empresa.horario;
    } else if (
      question.includes("endereço") ||
      question.includes("onde fica")
    ) {
      answer = "Nosso endereço é: " + empresa.endereco;
    } else if (
      question.includes("serviços") ||
      question.includes("oferecem")
    ) {
      answer = "Nossos serviços: " + empresa.servicos;
    } else if (
      question.includes("atendente") ||
      question.includes("humano")
    ) {
      answer = "Entre em contato com nossa equipe para falar com um atendente.";
    } else if (
      question.includes("preço") ||
      question.includes("valor")
    ) {
      answer = "Qual produto ou serviço você gostaria de consultar?";
    }

    const botMessage = document.createElement("div");
    botMessage.className = "bot-message";
    botMessage.textContent = answer;
    messages.appendChild(botMessage);

    input.value = "";
  });
}

const botaoSalvar = document.getElementById("salvar-config");

if (botaoSalvar) {
  botaoSalvar.addEventListener("click", function() {
    empresa.nome =
      document.getElementById("config-nome").value.trim() || empresa.nome;

    empresa.horario =
      document.getElementById("config-horario").value.trim() || empresa.horario;

    empresa.endereco =
      document.getElementById("config-endereco").value.trim() || empresa.endereco;

    empresa.servicos =
      document.getElementById("config-servicos").value.trim() || empresa.servicos;

    const titulo = document.querySelector(".chat-header h2");

    if (titulo) {
      titulo.textContent = empresa.nome;
    }

    alert("Configurações salvas com sucesso!");
  });
}
