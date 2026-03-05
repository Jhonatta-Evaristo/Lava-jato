document.addEventListener("DOMContentLoaded", () => {

    const tableBody = document.querySelector("#clientesTable tbody");
    const emptyMessage = document.getElementById("emptyMessage");
    const searchInput = document.getElementById("searchCliente");

    renderClientes();

    function renderClientes() {
        const clientes = getClientes();
        tableBody.innerHTML = "";

        if (clientes.length === 0) {
            emptyMessage.style.display = "block";
            return;
        }

        emptyMessage.style.display = "none";

        clientes.forEach(cliente => {

            const row = document.createElement("tr");

            row.innerHTML = `
                <td>${cliente.nome}</td>
                <td>${cliente.telefone}</td>
                <td>
                    <button class="btn-remove" data-id="${cliente.id}">
                        Remover
                    </button>
                </td>
            `;

            tableBody.appendChild(row);
        });
    }

    // Remover cliente
    tableBody.addEventListener("click", (e) => {
        if (e.target.classList.contains("btn-remove")) {
            const id = Number(e.target.dataset.id);
            removeCliente(id);
            renderClientes();
        }
    });

    // Filtro
    searchInput.addEventListener("input", () => {
        const search = searchInput.value.toLowerCase();
        const rows = tableBody.querySelectorAll("tr");

        rows.forEach(row => {
            const text = row.innerText.toLowerCase();
            row.style.display = text.includes(search) ? "" : "none";
        });
    });

});