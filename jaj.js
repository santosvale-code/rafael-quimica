// Busca simples na “tabela periódica”
function buscarElemento() {
    const input = document.getElementById("search").value.toLowerCase();
    const elementos = document.querySelectorAll("#lista-elementos li");

    elementos.forEach(el => {
        const texto = el.textContent.toLowerCase();
        el.style.display = texto.includes(input) ? "" : "none";
    });
}

