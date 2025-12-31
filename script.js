document.addEventListener("DOMContentLoaded", () => {
    let productData = [];

    // Carga el archivo JSON que contiene los datos
    fetch("productos.json")
        .then(response => response.json())
        .then(data => {
            productData = data;
        })
        .catch(error => console.error("Error al cargar los datos:", error));

    const searchInput = document.getElementById("searchInput");
    const suggestions = document.getElementById("suggestions");
    const results = document.getElementById("results");

    searchInput.addEventListener("input", () => {
        const query = searchInput.value.toLowerCase();
        suggestions.innerHTML = "";

        if (query.length > 2) {
            const matches = productData.filter(item => {
                return (
                    item.referencia.toString().toLowerCase().includes(query) ||
                    item.descripcion_producto.toLowerCase().includes(query)
                );
            });

            matches.slice(0, 10).forEach(item => {
                const li = document.createElement("li");
                li.textContent = `${item.referencia} - ${item.descripcion_producto}`;
                li.addEventListener("click", () => {
                    searchInput.value = li.textContent;
                    showResults(item);
                    suggestions.innerHTML = "";
                });
                suggestions.appendChild(li);
            });
        }
    });

    function showResults(item) {
        results.innerHTML = `
            <h2>Resultado</h2>
            <p><strong>Referencia Alternativa:</strong> ${item.referencia_alternativa}</p>
            <p><strong>Descripción:</strong> ${item.descripcion_alternativa}</p>
            <p><strong>Comentarios:</strong> ${item.comentarios}</p>
        `;
    }
});

