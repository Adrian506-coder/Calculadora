let graficaActual;

function calcularLaplace() {

    let tipo = document.getElementById("tipoFuncion").value;

    let formula = "";
    let pasos = "";
    let resultado = "";

    let n, K, a;

    // ==========================
    // CONSTANTE
    // ==========================
    if (tipo === "constante") {

        formula = "\\( L\\{1\\} = \\frac{1}{s} \\)";

        pasos = `
        <b>Paso 1:</b> Identificamos que la función es constante.<br><br>

        <b>Paso 2:</b> Aplicamos la definición de la Transformada de Laplace:
        \\[
        L\\{1\\} = \\int_0^{\\infty} e^{-st}(1) dt
        \\]

        <b>Paso 3:</b> Resolvemos la integral:
        \\[
        = \\left[ \\frac{-e^{-st}}{s} \\right]_0^{\\infty}
        \\]

        <b>Paso 4:</b> Evaluamos los límites:
        \\[
        = 0 - \\left(\\frac{-1}{s}\\right)
        \\]

        <b>Paso 5:</b> Resultado final:
        \\[
        = \\frac{1}{s}
        \\]
        `;

        resultado = "\\( \\frac{1}{s} \\)";
    }

    // ==========================
    // POTENCIA
    // ==========================
    if (tipo === "potencia") {

        n = parseFloat(document.getElementById("n").value);
        let fact = factorial(n);

        formula = "\\( L\\{t^n\\} = \\frac{n!}{s^{n+1}} \\)";

        pasos = `
        <b>Paso 1:</b> Identificamos que la función es una potencia:
        \\[
        t^${n}
        \\]

        <b>Paso 2:</b> Aplicamos la fórmula general:
        \\[
        L\\{t^n\\} = \\frac{n!}{s^{n+1}}
        \\]

        <b>Paso 3:</b> Sustituimos n = ${n}:
        \\[
        = \\frac{${n}!}{s^{${n+1}}}
        \\]

        <b>Paso 4:</b> Calculamos el factorial:
        \\[
        ${n}! = ${fact}
        \\]

        <b>Paso 5:</b> Resultado final:
        \\[
        = \\frac{${fact}}{s^{${n+1}}}
        \\]
        `;

        resultado = `\\( \\frac{${fact}}{s^{${n+1}}} \\)`;
    }

    // ==========================
    // CONSTANTE × POTENCIA
    // ==========================
    if (tipo === "constantePotencia") {

        K = parseFloat(document.getElementById("K").value);
        n = parseFloat(document.getElementById("n").value);
        let fact = factorial(n);

        formula = "\\( L\\{K t^n\\} = K \\frac{n!}{s^{n+1}} \\)";

        pasos = `
        <b>Paso 1:</b> Identificamos una constante multiplicando una potencia:
        \\[
        ${K}t^${n}
        \\]

        <b>Paso 2:</b> Aplicamos la propiedad de linealidad:
        \\[
        L\\{K t^n\\} = K L\\{t^n\\}
        \\]

        <b>Paso 3:</b> Sustituimos la fórmula:
        \\[
        = ${K} \\frac{${n}!}{s^{${n+1}}}
        \\]

        <b>Paso 4:</b> Calculamos factorial:
        \\[
        ${n}! = ${fact}
        \\]

        <b>Paso 5:</b> Resultado final:
        \\[
        = \\frac{${K*fact}}{s^{${n+1}}}
        \\]
        `;

        resultado = `\\( \\frac{${K*fact}}{s^{${n+1}}} \\)`;
    }

    // ==========================
    // EXPONENCIAL POSITIVA
    // ==========================
    if (tipo === "exponencialPositiva") {

        a = parseFloat(document.getElementById("a").value);

        formula = "\\( L\\{e^{at}\\} = \\frac{1}{s-a} \\)";

        pasos = `
        <b>Paso 1:</b> Identificamos una función exponencial:
        \\[
        e^{${a}t}
        \\]

        <b>Paso 2:</b> Aplicamos la fórmula:
        \\[
        L\\{e^{at}\\} = \\frac{1}{s-a}
        \\]

        <b>Paso 3:</b> Sustituimos a = ${a}:
        \\[
        = \\frac{1}{s-${a}}
        \\]

        <b>Paso 4:</b> Resultado final:
        \\[
        \\frac{1}{s-${a}}
        \\]
        `;

        resultado = `\\( \\frac{1}{s-${a}} \\)`;
    }

    // ==========================
    // EXPONENCIAL NEGATIVA
    // ==========================
    if (tipo === "exponencialNegativa") {

        a = parseFloat(document.getElementById("a").value);

        formula = "\\( L\\{e^{-at}\\} = \\frac{1}{s+a} \\)";

        pasos = `
        <b>Paso 1:</b> Identificamos una exponencial negativa:
        \\[
        e^{-${a}t}
        \\]

        <b>Paso 2:</b> Aplicamos la fórmula correspondiente:
        \\[
        L\\{e^{-at}\\} = \\frac{1}{s+a}
        \\]

        <b>Paso 3:</b> Sustituimos a = ${a}:
        \\[
        = \\frac{1}{s+${a}}
        \\]
        `;

        resultado = `\\( \\frac{1}{s+${a}} \\)`;
    }

    // ==========================
    // e^(-at) t^n
    // ==========================
    if (tipo === "expPotenciaNegativa") {

        a = parseFloat(document.getElementById("a").value);
        n = parseFloat(document.getElementById("n").value);
        let fact = factorial(n);

        formula = "\\( L\\{e^{-at}t^n\\} = \\frac{n!}{(s+a)^{n+1}} \\)";

        pasos = `
        <b>Paso 1:</b> Identificamos producto exponencial × potencia:
        \\[
        e^{-${a}t} t^${n}
        \\]

        <b>Paso 2:</b> Sabemos que:
        \\[
        L\\{t^n\\} = \\frac{n!}{s^{n+1}}
        \\]

        <b>Paso 3:</b> Aplicamos desplazamiento s → s+${a}:
        \\[
        = \\frac{${n}!}{(s+${a})^{${n+1}}}
        \\]

        <b>Paso 4:</b> Calculamos factorial:
        \\[
        ${n}! = ${fact}
        \\]

        <b>Paso 5:</b> Resultado final:
        \\[
        = \\frac{${fact}}{(s+${a})^{${n+1}}}
        \\]
        `;

        resultado = `\\( \\frac{${fact}}{(s+${a})^{${n+1}}} \\)`;
    }

    // ==========================
    // SENO
    // ==========================
    if (tipo === "seno") {

        a = parseFloat(document.getElementById("a").value);

        formula = "\\( L\\{\\sin(at)\\} = \\frac{a}{s^2 + a^2} \\)";

        pasos = `
        <b>Paso 1:</b> Identificamos función seno:
        \\[
        \\sin(${a}t)
        \\]

        <b>Paso 2:</b> Aplicamos la fórmula:
        \\[
        L\\{\\sin(at)\\} = \\frac{a}{s^2 + a^2}
        \\]

        <b>Paso 3:</b> Sustituimos a = ${a}:
        \\[
        = \\frac{${a}}{s^2 + ${a}^2}
        \\]

        <b>Paso 4:</b> Elevamos al cuadrado:
        \\[
        ${a}^2 = ${a**2}
        \\]

        <b>Paso 5:</b> Resultado final:
        \\[
        = \\frac{${a}}{s^2 + ${a**2}}
        \\]
        `;

        resultado = `\\( \\frac{${a}}{s^2 + ${a**2}} \\)`;
    }

    // ==========================
    // COSENO
    // ==========================
    if (tipo === "coseno") {

        a = parseFloat(document.getElementById("a").value);

        formula = "\\( L\\{\\cos(at)\\} = \\frac{s}{s^2 + a^2} \\)";

        pasos = `
        <b>Paso 1:</b> Identificamos función coseno:
        \\[
        \\cos(${a}t)
        \\]

        <b>Paso 2:</b> Aplicamos la fórmula:
        \\[
        L\\{\\cos(at)\\} = \\frac{s}{s^2 + a^2}
        \\]

        <b>Paso 3:</b> Sustituimos a = ${a}:
        \\[
        = \\frac{s}{s^2 + ${a}^2}
        \\]

        <b>Paso 4:</b> Elevamos al cuadrado:
        \\[
        ${a}^2 = ${a**2}
        \\]

        <b>Paso 5:</b> Resultado final:
        \\[
        = \\frac{s}{s^2 + ${a**2}}
        \\]
        `;

        resultado = `\\( \\frac{s}{s^2 + ${a**2}} \\)`;
    }

    document.getElementById("formula").innerHTML = formula;
    document.getElementById("pasos").innerHTML = pasos;
    document.getElementById("resultadoFinal").innerHTML = resultado;

    MathJax.typeset();
}

// ==========================
// FACTORIAL
// ==========================
function factorial(n) {
    if (n === 0) return 1;
    return n * factorial(n - 1);
}


// --------------------------
// INPUTS DINÁMICOS
// --------------------------
function actualizarInputs() {

    let tipo = document.getElementById("tipoFuncion").value;
    let contenedor = document.getElementById("inputsDinamicos");

    contenedor.innerHTML = "";

    if (tipo === "potencia") {
        contenedor.innerHTML =
            '<input type="number" id="n" placeholder="Valor de n">';
    }

    else if (tipo === "constantePotencia") {
        contenedor.innerHTML =
            '<input type="number" id="K" placeholder="Valor de K">' +
            '<input type="number" id="n" placeholder="Valor de n">';
    }

    else if (tipo === "exponencialPositiva" ||
             tipo === "exponencialNegativa") {

        contenedor.innerHTML =
            '<input type="number" id="a" placeholder="Valor de a">';
    }

    else if (tipo === "expPotenciaNegativa") {

        contenedor.innerHTML =
            '<input type="number" id="a" placeholder="Valor de a">' +
            '<input type="number" id="n" placeholder="Valor de n">';
    }

    else if (tipo === "seno" || tipo === "coseno") {

        contenedor.innerHTML =
            '<input type="number" id="a" placeholder="Valor de a">';
    }
}

document.addEventListener("DOMContentLoaded", function() {

    const selector = document.getElementById("tipoFuncion");

    selector.addEventListener("change", actualizarInputs);

    actualizarInputs();
});
