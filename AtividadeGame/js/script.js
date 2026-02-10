const btn = document.getElementById("btn");
btn.addEventListener("click", () => {
    confirm("Parabéns vc clicou no botão");
});
function alteraFundo (){
    const fundo = document.body;

    fundo.style.backgroundColor = 
    fundo.style.backgroundColor ===  "black" ? "red" : "black";
}

let valor = 0;
let valorY = 60;

document.addEventListener("keydown", (e) => {

    console.log(e.key);

    const quad = document.getElementById("quad");

    if (e.key === "ArrowRight") {
        valor += 10;
        quad.style.left = valor + "px";
    }   

    if (e.key === "ArrowLeft") {
        valor -= 10;
        quad.style.left = valor + "px";
    }  

    if (e.key === "ArrowUp") {
        valorY -= 10;
        quad.style.top = valorY + "px";
    }  

    if (e.key === "ArrowDown") {
        valorY += 10;
        quad.style.top = valorY + "px";
    }  
    alteraFundo();
});
