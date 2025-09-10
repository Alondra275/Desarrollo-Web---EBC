// 1: Cambiar el título (.getElementById)

document.getElementById("btn-titulo").addEventListener("click",()=>             {
  const titulo = document.getElementById("titulo");
  titulo.textContent = "¡Alo Hernández!";
});

//Desafio 2 cambiar el color de las cajas getElementsByClassName//

document.getElementById("btn-cajas").addEventListener("click", () => {
  const cajas = document.getElementsByClassName("caja");
  for (let i = 0; i < cajas.length; i++) {
    cajas[i].style.backgroundColor = "#701707";
  }
});

// 3er reto

document.getElementById("btn-primera").addEventListener("click", () => {
  const primercaja = 
        document.querySelector(".caja");
  
  primercaja.style.backgroundColor = "green";
});

//4

document.getElementById("btn-bordes").addEventListener("click",()=> 
{
  const cajas = 
        document.querySelectorAll(".caja");
  cajas.forEach(caja=>{
    caja.style.border = "4px solid pink"
  });
});
