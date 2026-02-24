function alterarStatus (id) {
    let gameClicado = document.getElementById(`game-${id}`);
    let image = gameClicado.querySelector('.dashboard__item__img');
    let botao = gameClicado.querySelector('.dashboard__item__button');
    let nomeJogo = gameClicado.querySelector('.dashboard__item__name');

    if (image.classList.contains('dashboard__item__img--rented')) {
        image.classList.remove('dashboard__item__img--rented');
        botao.classList.remove('dashboard__item__button--return');
        botao.textContent = 'alugar';
    } else {
        image.classList.add('dashboard__item__img--rented');
        botao.textContent = 'devolver';
        botao.classList.add('dashboard__item__button--return');
    }
}

