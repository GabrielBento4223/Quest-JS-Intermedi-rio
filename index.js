const inputs = document.querySelectorAll('input');
const camposErro = document.querySelectorAll('.erroCampo');
const botao = document.querySelector('.enviar');

console.log(inputs)
console.log(camposErro)
console.log(botao)

botao.addEventListener('click', (enviar) => {
    enviar.preventDefault();
    verificarCampos();
});


function verificarCampos () {
    inputs.forEach((input, index) => {
        if (input.value === '') {
            input.classList.remove('verde');
            input.classList.add('vermelho');
            camposErro[index].classList.add('mostrar');
        } else {      
            input.classList.remove('vermelho');
            camposErro[index].classList.remove('mostrar');
            input.classList.add('verde');
        }
    });
}


