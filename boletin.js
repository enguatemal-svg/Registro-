let array = [];

function agregarNota() {
    let input = document.getElementById("nuevaNota");  // ← corregido
    let nuevaNota = parseFloat(input.value);

    if (!isNaN(nuevaNota)) {
        array.push(nuevaNota);
        input.value = "";
    }
    listarNotas();
}

function listarNotas() {
    let lista = document.getElementById("listaNotas");
    lista.innerHTML = ""; // ← LIMPIAR para evitar duplicados

    for (let nota of array) {
        let item = document.createElement("li");
        item.innerText = nota;
        lista.appendChild(item);
    }
}
function calcularPromedio(){
    let suma=0;
    for( let nota of array){
        suma += nota;
    }
    let promedio = suma / array.length;
    document.getElementById("promedio").innerText = promedio.toFixed(2);

  }
  function notaMasAlta() {
    let maxNota = Math.max(...array);
    document.getElementById("nota").innerText = maxNota;
}
function hayAplazo(){
    let aplazo = array.some(nota => nota >= 4);
    document.getElementById("aplazo").innerText = aplazo ? "Sí" : "No";
    
}