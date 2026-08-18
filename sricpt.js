//Escuta de eventos

//1. Carregamento do DOM - utilizado com funções complexas que dependem
document.addEventListener('DOMContentLoaded', (event) => {
    console.log('O DOM foi carregado e está pronto para usar!')
});

//2. Disparo por meio de SUBMIT de Form
//Muito útil para validações antes do envio.

const form = document.getElementById('meuForm');
form.addEventListener('submit', (event) => {
    event.preventDefault();
    console.log('o evento submit foi interceptado');
    const msg = document.getElementById('msg');

    const valorInput = document.getElementById('meuInput').value;

    if(valorInput. length === 10){
        msg.textContent = "Você digitou 10 caracteres"
        msg.style.color = 'green'
    }else{
        msg.textContent = 'Você digitou menos de 10 caracteres'
        msg.style.color = 'orange'
    }
})