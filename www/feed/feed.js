import { auth, db } from '../firebase.config.js';
import { collection, getDoc, doc, getDocs } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js";
import { onAuthStateChanged} from "https://www.gstatic.com/firebasejs/10.12.2/firebase-auth.js";

const ongsLogadas = document.getElementById("cardOngs");
const pesOngs = document.getElementById("pesquisar");
const enOngs = document.getElementById("endereco");
const fundo = document.querySelector('.overlay');
const nome = document.querySelector('.inst');
const aviso= document.getElementById("avisoCopia");
const contato = document.getElementById("contato");
const sobre = document.getElementById("sobreOng");
const copiar = document.getElementById("copiar");
const fechar = document.getElementById("fecharAba");
const cadastro = document.querySelector('.confirmarDados');
const ongs = document.querySelector('.feed');
const inicio = document.getElementById("carregamento");

    if (sessionStorage.getItem('appIniciado')) {
        inicio.style.display = 'none';
    }

let authPronto =false; // vigia se o banco já conferiu se existe ong logada no dispositivo
let cardsProntos =false; // vigia se os cards das ongs cadastradas já carregou
let tempoMinimoCarregamento = false;
setTimeout (() => {
    tempoMinimoCarregamento = true;
    verificarCarregamento();
}, 1500);
let todasOngs = [];

function verificarCarregamento () {

    if (authPronto && cardsProntos && tempoMinimoCarregamento) {
        inicio.classList.add('oculto'); // aplica a classe oculto no elemento html
        sessionStorage.setItem('appIniciado', 'true');
    }
}

async function cardOngs() {

    try {
    const snapshot =  await getDocs (collection(db,"ongs"));
    todasOngs = []; // limpa a variável
    snapshot.forEach(doc => { todasOngs.push(doc.data()); }); //pega o objeto dos documentos salvos no banco e salva na memória
    renderizarCards(todasOngs); //chama a função

    } catch (erro) {
        console.error('Erro ao carregar ONG', erro);
    } finally {
        cardsProntos = true; 
        verificarCarregamento();
    }
}

function renderizarCards(lista) { //mostra na tela a lista vinda de cardOngs() (parte dos inputs)
    ongsLogadas.innerHTML = ''

        if (lista.length === 0) {
            ongsLogadas.innerHTML = '<p>Nenhuma ONG/recursos encontrados</p>';
            return;
        }
    lista.forEach(dados => {
        const cards = document.createElement('div');
        cards.classList.add('cards');

        cards.innerHTML = ` 
            <p class="nome"> ${dados.nomeOng || ''}</p>
            <p class="local">Endereço: ${dados.localOng || ''} </p> 
            <p class="recursos">Doações necessárias:</p>
            <p><span class="urgente">Urgente: </span> ${dados.maiorNecess || ''} </p>
            <p><span class="algumas">Algumas Unidades: </span> ${dados.medioNecess || " "} </p>
            <p><span class="voluntario">Voluntário: </span>  ${dados.baixoNecess || " "} </p>
            <button class="mensagem" type="button" data-nome="${dados.nomeOng || ''}" data-contato="${dados.contact || ''}" data-sobre="${dados.infoOng || ''}">💬</button>
        `
        ongsLogadas.appendChild(cards); //pega a div guarda no ongsLogadas e mostra na tela
    });
}

function filtrarOngs() {
    const pesOngs = pesquisar.value.trim().toLowerCase(); //procura o que o usuário digitou, tirando espaços desnecessários e torna tudo minúsculo
    const enOngs = endereco.value.trim().toLowerCase();

    const filtradas = todasOngs.filter(dados => {
        let pesquisa = true;
        let enderecos = true;

        if (pesOngs !== '') { // !== significa diferente de
            pesquisa = 
            (dados.nomeOng || '').toLowerCase() .includes(pesOngs) || //.includes identifica se o que o usuário pesquisou está contido em alguma ONG
            (dados.maiorNecess || '').toLowerCase() .includes(pesOngs) || 
            (dados.medioNecess || '').toLowerCase() .includes(pesOngs) ||
            (dados.baixoNecess || '').toLowerCase() .includes(pesOngs)
        }

         if (enOngs !== '') {
            enderecos =
            (dados.localOng || '').toLowerCase() .includes(enOngs)
        }
        return pesquisa && enderecos; 
    });
    renderizarCards(filtradas);
}
pesOngs.addEventListener('input', filtrarOngs);
enOngs.addEventListener('input', filtrarOngs);
ongsLogadas.addEventListener('click', (event) => { //função ao clicar no botão balão
    const botao = event.target.closest('.mensagem'); //identifica onde o usuário clicou

    if (!botao) { // ! significa não
        return;
    } 
    nome.textContent = botao.dataset.nome;
    contato.textContent = botao.dataset.contato;
    sobre.textContent = botao.dataset.sobre;
    aviso.textContent = ""; // limpa o aviso de copia
    fundo.classList.add('ativo'); //ativa a aba da ong
});

copiar.addEventListener('click', () => {
    const texto = contato.textContent.trim();
    navigator.clipboard.writeText(texto) //cria a area de tranfência
        .then(()=>{ 
            aviso.textContent = "Copiado!";
        });
});

fechar.addEventListener('click', () => {
    fundo.classList.remove('ativo'); //irá remover a aba a partir do overlay
});

ongs.addEventListener("click", async (event) => {
    event.preventDefault();
    window.location.href='../feed/feed.html';
});

let botao2 = '../acesso/acesso.html';

cadastro.addEventListener("click", (event) => {
    event.preventDefault();
    window.location.href=botao2;
});

onAuthStateChanged(auth, async (user) => {
    cadastro.textContent = "Cadastrar ONG";
    botao2 ='../acesso/acesso.html';

    if (user) {
        const docRef = doc(db, "ongs", user.uid);
        const docSnap = await getDoc(docRef);

        if (docSnap.exists()) {
            cadastro.textContent = "Perfil";
            botao2 ='../perfil/perfil.html';
            const dadosOng = docSnap.data();

            if (dadosOng.ultimoFeedback) {
                const trintaDias = 30 * 24 * 60 * 60 * 1000;
                const tempoPassado = Date.now() - dadosOng.ultimoFeedback;

                if ( tempoPassado >= trintaDias && !sessionStorage.getItem('adiouFeedback')) { //!sessionStorage.getItem verifica se o usuário não clicou no botão de fechar a aba de feedback
                    window.location.href = '../feedback/back.html';
                    return;
                }
            }
        }                
    }
    authPronto = true;
    verificarCarregamento();
});
cardOngs();