const container = document.getElementById('container')
const filtros = document.getElementById('filtros')
const statusCartoes = document.getElementById('status-cartoes')
const cartoes = []
const categorias = new Set()
let filtroAtivo = 'Todas'

function atualizaCartoes() {
    let quantidadeVisivel = 0

    cartoes.forEach((cartao) => {
        const visivel = filtroAtivo === 'Todas' || cartao.dataset.categoria === filtroAtivo
        cartao.hidden = !visivel
        quantidadeVisivel += Number(visivel)
    })

    statusCartoes.textContent = `${quantidadeVisivel} ${quantidadeVisivel === 1 ? 'cartão disponível' : 'cartões disponíveis'}`
}

function atualizaFiltros() {
    filtros.replaceChildren()

    ;['Todas', ...categorias].forEach((categoria) => {
        const botao = document.createElement('button')
        botao.className = 'filtro'
        botao.type = 'button'
        botao.textContent = categoria
        botao.dataset.categoria = categoria
        botao.setAttribute('aria-pressed', String(filtroAtivo === categoria))
        botao.addEventListener('click', () => {
            filtroAtivo = categoria
            filtros.querySelectorAll('.filtro').forEach((filtro) => {
                filtro.setAttribute('aria-pressed', String(filtro.dataset.categoria === filtroAtivo))
            })
            atualizaCartoes()
        })
        filtros.appendChild(botao)
    })
}

function criaCartao(categoria, pergunta, resposta) {
    const cartao = document.createElement('article')
    cartao.className = 'cartao'
    cartao.dataset.categoria = categoria
    cartao.tabIndex = 0
    cartao.setAttribute('role', 'button')
    cartao.setAttribute('aria-pressed', 'false')
    cartao.setAttribute('aria-label', `${categoria}: ${pergunta}. Toque para revelar a resposta.`)

    const conteudo = document.createElement('div')
    conteudo.className = 'cartao__conteudo'
    conteudo.innerHTML = `
        <div class="cartao__face cartao__frente">
            <span class="cartao__categoria"></span>
            <div class="cartao__texto cartao__pergunta"><p></p></div>
            <span class="cartao__dica">Toque para revelar <span aria-hidden="true">↗</span></span>
        </div>
        <div class="cartao__face cartao__verso" aria-hidden="true">
            <span class="cartao__categoria">RESPOSTA</span>
            <div class="cartao__texto cartao__resposta"><p></p></div>
            <span class="cartao__dica">Toque para voltar <span aria-hidden="true">↻</span></span>
        </div>
    `
    conteudo.querySelector('.cartao__frente .cartao__categoria').textContent = categoria
    conteudo.querySelector('.cartao__pergunta p').textContent = pergunta
    conteudo.querySelector('.cartao__resposta p').textContent = resposta
    cartao.appendChild(conteudo)

    function viraCartao() {
        const respostaVisivel = cartao.classList.toggle('active')
        cartao.setAttribute('aria-pressed', String(respostaVisivel))
        cartao.setAttribute(
            'aria-label',
            respostaVisivel
                ? `${categoria}. Resposta: ${resposta}. Toque para voltar à pergunta.`
                : `${categoria}: ${pergunta}. Toque para revelar a resposta.`
        )
        cartao.querySelector('.cartao__frente').setAttribute('aria-hidden', String(respostaVisivel))
        cartao.querySelector('.cartao__verso').setAttribute('aria-hidden', String(!respostaVisivel))
    }

    cartao.addEventListener('click', viraCartao)
    cartao.addEventListener('keydown', (evento) => {
        if (evento.key === 'Enter' || evento.key === ' ') {
            evento.preventDefault()
            viraCartao()
        }
    })

    cartoes.push(cartao)
    container.appendChild(cartao)
    categorias.add(categoria)
    atualizaFiltros()
    atualizaCartoes()
}
