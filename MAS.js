document.getElementById('btnCalcular').addEventListener('click', function() {
    const m = parseFloat(document.getElementById('masa').value);
    const k = parseFloat(document.getElementById('constanteK').value);
    const elementoResultado = document.getElementById('resultado');

    if (isNaN(m) || isNaN(k)) {
        elementoResultado.textContent = "Por favor, llena ambos campos.";
        elementoResultado.style.color = "#ff7da0"; 
        return;
    }

    if (m <= 0) {
        elementoResultado.textContent = "La masa debe ser mayor a 0 kg.";
        elementoResultado.style.color = "#ff7da0";
        return;
    }

    if (k < 0) {
        elementoResultado.textContent = "La constante k no puede ser negativa.";
        elementoResultado.style.color = "#ff7da0";
        return;
    }

    // Cálculo matemático utilizando la raíz cuadrada: ω₀ = √(k / m)
    const omega0 = Math.sqrt(k / m);

    // Mostramos el resultado final redondeado a 2 decimales
    elementoResultado.textContent = `Resultado: ω₀ = ${omega0.toFixed(2)} rad/s`;
    elementoResultado.style.color = "#e9e3ff"; 
});