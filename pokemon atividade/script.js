const botao = document.getElementById("nRevelar");
const imagem = document.getElementById("imgPokemon");
const nome = document.getElementById("nomePokemon");
const tipo = document.getElementById("tipoPokemon");

botao.addEventListener("click", function(){
    imagem.classList.remove("silhueta");
    nome.textContent = "Mimikyu";
    tipo.textContent = "Disguise";

    if (valor === "Mimikyu") {
        
        alert("Acertou!");
    }else{
        alert("Errou!");
    }
    
});

