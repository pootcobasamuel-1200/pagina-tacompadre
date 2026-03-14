const scriptURL = "https://script.google.com/macros/s/AKfycbwMz7P-8T0jreTcnNE9GkbdyBpxGwJ_2DBoZKMpikZZDitYwuNE_lAFoVnbIDmRH03O/exec"

const form = document.getElementById("pedidoForm")

/* CALCULAR TOTAL */

const precioPasta = 99

const ordenesInput = document.getElementById("ordenes")
const totalInput = document.getElementById("total")
const totalHidden = document.getElementById("totalHidden")

ordenesInput.addEventListener("input", function(){

let cantidad = ordenesInput.value

if(cantidad > 0){

let total = cantidad * precioPasta

totalInput.value = "$ " + total
totalHidden.value = total

}else{

totalInput.value = ""
totalHidden.value = ""

}

})

/* ENVIAR DATOS A GOOGLE SHEETS */

form.addEventListener("submit", e => {

e.preventDefault()

fetch(scriptURL, {
method: "POST",
body: new FormData(form)
})

.then(response => alert("Pedido enviado correctamente"))
.catch(error => alert("Error al enviar"))

})