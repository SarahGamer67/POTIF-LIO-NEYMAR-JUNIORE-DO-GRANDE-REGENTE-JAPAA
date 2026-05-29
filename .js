function mensagem(){

alert(" Bem vindo a Copa")


document.getElementById("Texto").innerHTML=
"BEM VINDO A CARREIRA DE NEYMAR"


document.getElementById("titulo").style.color =
"green"

}

let dropdown = document.querySelector(".dropdown")

let submenu = document.getElementById("submenu")

dropdown.addEventListener("mouseover" , function(){   
    submenu.style.display = "flex"
})

dropdown.addEventListener("mouseout" , function(){ 
    submenu.style.display = "none"
})

