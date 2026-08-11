const form = document.getElementById("form");

form.addEventListener("submit", function(event) {
    event.preventDefault();

    const peso = document.getElementById("peso").value;
    const altura = document.getElementById("altura").value;
    
    form.addEventListener("click", function(event) {
    const peso = parseFloat(peso.value);
    const altura = parseFloat(altura.value);
    });

    const imc = (peso / (altura * altura)).toFixed(2);

    const resultado = document.getElementById("resultado");
    const classificação = document.getElementById("classificação");


    if (imc < 18.5) {
        resultado.textContent = imc;
        classificação.textContent = "Abaixo do peso";
    } else if (imc >= 18.5 && imc < 24.9) {
        resultado.textContent = imc;
        classificação.textContent = "Peso normal";
    } else if (imc >= 25 && imc < 29.9) {
        resultado.textContent = imc;
        classificação.textContent = "Sobrepeso";
    } else if (imc >= 30 && imc < 34.9) {
        resultado.textContent = imc;
        classificação.textContent = "Obesidade grau I";
    } else if (imc >= 35 && imc < 39.9) {
        resultado.textContent = imc;
        classificação.textContent = "Obesidade grau II";
    } else if (imc > 40) {
        resultado.textContent = imc;
        classificação.textContent = "Obesidade grau III";
    }
})

    
    
