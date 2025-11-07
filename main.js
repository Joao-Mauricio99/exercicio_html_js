const form = document.getElementById('form-deposito');

form.addEventListener('submit', function(e){
    e.preventDefault();

    const primeiroNumero = parseFloat(document.getElementById('primeiro_numero').value);
    const segundoNumero = parseFloat(document.getElementById('segundo_numero').value);

    const mensagemSucesso = 'O formulário foi aprovado!'
    const mensagemErro = 'O formulário não foi aprovado!'
    const numeroMenor = 'O número é menor que o segundo!'

    const containerMensagemSucesso = document.querySelector('.success_message');
    const containerMensagemErro = document.querySelector('.error_message');
    const containerNumeroMenor = document.querySelector('.number_down');

    containerMensagemSucesso.style.display = 'none';
    containerMensagemErro.style.display = 'none';
    containerNumeroMenor.style.display = 'none';

    if (primeiroNumero <= segundoNumero) {
        containerMensagemSucesso.innerHTML = mensagemSucesso;
        containerMensagemSucesso.style.display = 'block';

    } else {
        containerMensagemErro.innerHTML = mensagemErro;
        containerMensagemErro.style.display = 'block';

        containerNumeroMenor.innerHTML = numeroMenor;
        containerNumeroMenor.style.display = 'block'
    }
});



