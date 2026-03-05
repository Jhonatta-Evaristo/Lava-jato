document.addEventListener("DOMContentLoaded", () => {

    const form = document.getElementById("formCliente");
    if (!form) return;

    form.addEventListener("submit", (e) => {
        e.preventDefault();

        const nome = document.getElementById("nome").value.trim();
        const telefone = document.getElementById("telefone").value.trim();
        const cpf = document.getElementById("cpf").value.trim();

        if (!nome || !telefone) {
            alert("Preencha os campos obrigatórios.");
            return;
        }

        const novoCliente = {
            id: Date.now(),
            nome,
            telefone,
            cpf,
            dataCadastro: new Date().toLocaleDateString()
        };

        const clientes = getClientes();
        clientes.push(novoCliente);
        salvarClientes(clientes);

        //alert("Cliente cadastrado com sucesso!");

        window.location.href = "clientes.html";
    });

});