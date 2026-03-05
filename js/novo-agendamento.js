document.addEventListener("DOMContentLoaded", () => {

    // 🔒 Garante que só rode na página correta
    const form = document.getElementById("formAgendamento");
    if (!form) return;

    const selectCliente = document.getElementById("cliente");
    const inputCarro = document.getElementById("carro");
    const selectTipo = document.getElementById("tipo");
    const inputData = document.getElementById("data");
    const selectPagamento = document.getElementById("pagamento");

    // ============================
    // 1️⃣ Data mínima = hoje
    // ============================
    const hoje = new Date().toISOString().split("T")[0];
    inputData.min = hoje;

    // ============================
    // 2️⃣ Buscar clientes (do storage.js)
    // ============================
    const clientes = getClientes();

    // Se não houver clientes cadastrados
    if (!clientes || clientes.length === 0) {
        alert("Você precisa cadastrar um cliente primeiro.");
        window.location.href = "novo-cliente.html";
        return;
    }

    // Preencher select com clientes
    clientes.forEach(cliente => {
        const option = document.createElement("option");
        option.value = cliente.id; // 🔥 agora usamos o ID (mais profissional)
        option.textContent = cliente.nome;
        selectCliente.appendChild(option);
    });

    // ============================
    // 3️⃣ Salvar agendamento
    // ============================
    form.addEventListener("submit", (e) => {
        e.preventDefault();

        const clienteSelecionado = clientes.find(
            c => c.id == selectCliente.value
        );

        const novoAgendamento = {
            id: Date.now(),
            clienteId: clienteSelecionado.id,
            clienteNome: clienteSelecionado.nome,
            carro: inputCarro.value.trim(),
            tipo: selectTipo.value,
            data: inputData.value,
            pagamento: selectPagamento.value,
            status: "Agendado"
        };

        const agendamentos = getAgendamentos();
        agendamentos.push(novoAgendamento);
        salvarAgendamentos(agendamentos);

        //alert("Agendamento criado com sucesso!");

        window.location.href = "agendamentos.html";
    });

});