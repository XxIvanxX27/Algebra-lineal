document.getElementById("calcular").addEventListener("click", () => {
    let matrizStr = document.getElementById("matrizA").value.trim();
    if (!matrizStr) {
        alert("Por favor ingresa la matriz.");
        return;
    }

    let matriz = matrizStr.split(";").map(row => row.split(",").map(Number));

    let pasosDiv = document.getElementById("pasos");
    pasosDiv.innerHTML = "";

    // Guardar pasos para mostrar
    let pasos = [];
    let m = matriz.length;
    let n = matriz[0].length;

    for (let i = 0; i < m; i++) {
        // Normalizar pivote
        let pivote = matriz[i][i];
        if (pivote !== 0) {
            for (let j = 0; j < n; j++) {
                matriz[i][j] /= pivote;
            }
            pasos.push(`R${i+1} ← R${i+1} / ${pivote} → ${JSON.stringify(matriz)}`);
        }

        // Hacer ceros en otras filas
        for (let k = 0; k < m; k++) {
            if (k !== i) {
                let factor = matriz[k][i];
                for (let j = 0; j < n; j++) {
                    matriz[k][j] -= factor * matriz[i][j];
                }
                pasos.push(`R${k+1} ← R${k+1} - (${factor})·R${i+1} → ${JSON.stringify(matriz)}`);
            }
        }
    }

    pasos.forEach(p => {
        let div = document.createElement("div");
        div.className = "paso";
        div.textContent = p;
        pasosDiv.appendChild(div);
    });

    // Determinar independencia lineal
    let rango = matriz.filter(fila => fila.some(v => v !== 0)).length;
    let diagnostico = "";
    if (rango === m) {
        diagnostico = "La matriz es linealmente independiente (rango máximo).";
    } else {
        diagnostico = "La matriz es linealmente dependiente (rango menor que el número de filas).";
    }

    document.getElementById("diagnostico").textContent = diagnostico;
});
