document.addEventListener("DOMContentLoaded", () => {

    if (!document.getElementById("agendamentosTable")) return;

    const tableBody = document.querySelector("#agendamentosTable tbody");
    const emptyMessage = document.getElementById("emptyAgendamentoMessage");
    const searchInput = document.getElementById("searchAgendamento");

    renderAgendamentos();


    function salvarAgendamentos(agendamentos) {
        localStorage.setItem("agendamentos", JSON.stringify(agendamentos));
    }

    function renderAgendamentos() {
        const agendamentos = getAgendamentos();
        tableBody.innerHTML = "";

        if (agendamentos.length === 0) {
            emptyMessage.style.display = "block";
            return;
        }

        emptyMessage.style.display = "none";

        agendamentos.forEach(ag => {

            const row = document.createElement("tr");

            row.innerHTML = `
                <td>${ag.clienteNome}</td>
                <td>${ag.carro}</td>
                <td>${ag.tipo}</td>
                <td>${ag.data}</td>
                <td>${ag.pagamento}</td>
                <td>
                    <button class="btn-remove" data-id="${ag.id}">
                        Remover
                    </button>
                </td>
            `;

            tableBody.appendChild(row);
        });
    }

    tableBody.addEventListener("click", (e) => {
        if (e.target.classList.contains("btn-remove")) {
            const id = Number(e.target.dataset.id);
            let agendamentos = getAgendamentos();
            agendamentos = agendamentos.filter(a => a.id !== id);
            salvarAgendamentos(agendamentos);
            renderAgendamentos();
        }
    });

    searchInput.addEventListener("input", () => {
        const search = searchInput.value.toLowerCase();
        const rows = tableBody.querySelectorAll("tr");

        rows.forEach(row => {
            const text = row.innerText.toLowerCase();
            row.style.display = text.includes(search) ? "" : "none";
        });
    });

});