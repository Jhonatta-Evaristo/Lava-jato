document.addEventListener("DOMContentLoaded", () => {

    const btnClientes = document.getElementById("btnClientes");
    const btnAgendamentos = document.getElementById("btnAgendamentos");
    const btnNovoCliente = document.getElementById("btnNovoCliente");
    const btnNovoAgendamento = document.getElementById("btnNovoAgendamento");

    if (btnClientes) {
        btnClientes.addEventListener("click", () => {
            window.location.href = "clientes.html";
        });
    }

    if (btnAgendamentos) {
        btnAgendamentos.addEventListener("click", () => {
            window.location.href = "agendamentos.html";
        });
    }

    if (btnNovoCliente) {
        btnNovoCliente.addEventListener("click", () => {
            window.location.href = "novo-cliente.html";
        });
    }

    if (btnNovoAgendamento) {
        btnNovoAgendamento.addEventListener("click", () => {
            window.location.href = "novo-agendamento.html";
        });
    }

});