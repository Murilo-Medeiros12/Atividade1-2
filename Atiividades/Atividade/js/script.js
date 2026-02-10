
const bnt = document.getElementById("bnt");

bnt.addEventListener("click", () => {
    if (document.body.style.backgroundColor === "blue") {
        document.body.style.backgroundColor = "white";
    } else {
        document.body.style.backgroundColor = "blue";
    }
});


const bnt1 = document.getElementById("bnt1");
bnt1.addEventListener("click", () => {
    const v1 = Number(document.getElementById("valor1").value);
    const v2 = Number(document.getElementById("valor2").value);

    const resultado = v1 + v2;

    alert("Resultado: " + resultado);
});
