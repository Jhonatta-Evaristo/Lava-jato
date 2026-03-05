// ===============================
// CLIENTES
// ===============================

function getClientes() {
    return JSON.parse(localStorage.getItem("clientes")) || [];
}

function salvarClientes(clientes) {
    localStorage.setItem("clientes", JSON.stringify(clientes));
}

function addCliente(cliente) {
    const clientes = getClientes();
    cliente.id = Date.now(); // gera ID único
    clientes.push(cliente);
    salvarClientes(clientes);
}

function removeCliente(id) {
    const clientes = getClientes().filter(c => c.id !== id);
    salvarClientes(clientes);
}


// ===============================
// AGENDAMENTOS
// ===============================

function getAgendamentos() {
    return JSON.parse(localStorage.getItem("agendamentos")) || [];
}

function salvarAgendamentos(lista) {
    localStorage.setItem("agendamentos", JSON.stringify(lista));
}