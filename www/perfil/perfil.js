import { auth, db } from '../firebase.config.js';
import { setDoc, doc, getDoc } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js";
import { onAuthStateChanged, signOut } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-auth.js";

const ong = document.querySelector("#nome"); 
const local = document.querySelector("#endereco");
const maior = document.querySelector("#urgente");
const medio = document.querySelector("#algumas");
const baixo = document.querySelector("#voluntario");
const call = document.querySelector("#contato");
const info = document.querySelector("#sobre");
const sair = document.querySelector(".sairConta");
const salvar = document.querySelector(".confirmarDados");
const geral = document.querySelector(".feed");
const avisoPerfil = document.getElementById("avisoPerfil");

function mostrarAviso(texto, tipo) {
    avisoPerfil.textContent = texto;
    avisoPerfil.className = tipo === 'sucesso' ? 'aviso-sucesso' : 'aviso-erro';
}

let usuarioAtual = null; /* declaração para o botão 'Confirmar' ler o UID*/

onAuthStateChanged(auth, async (user) => {  /* o async serve para avisar ao js que o operador await será utilizado nessa função e a função irá retornar uma promise(objeto que representa a conclusão ou a falha de uma operação assíncrona) */ 

    if (!user) { /* a ! significa negação, ou seja, quando não tiver usuários */
        window.location.href='../acesso/acesso.html';
        return; /* encerra a execução da função */
    } 

    usuarioAtual = user.uid; /* nomeação da variável*/

    try {
        const ongDados = await getDoc(doc(db, "ongs", usuarioAtual)); /* o await serve para"pausar" o código até o banco responder se há ou não usuário*/

        if (ongDados.exists()) {
        const dados = ongDados.data() /* salvar os dados em constante */
        ong.value = dados.nomeOng || ''; /* recebe o valor que vem do banco de dados */
        local.value = dados.localOng || '';
        maior.value = dados.maiorNecess || '';
        medio.value = dados.medioNecess || '';
        baixo.value = dados.baixoNecess || '';
        call.value = dados.contact || '';
        info.value = dados.infoOng || '';
        console.log (usuarioAtual);
        } else {
            mostrarAviso('Pefil novo! Nenhum dado salvo.', 'sucesso');
        }
    } catch (erro) {
        mostrarAviso('Algo deu errado! Tente novamente.', erro);
    }
});

sair.addEventListener("click", async (event) => {
    event.preventDefault();

    try { /* */
        await signOut(auth) 
        window.location.href='../feed/feed.html';
    } catch (erro) {
        mostrarAviso('Erro ao sair da conta.', erro);
    }
});

salvar.addEventListener("click", async (event) => {
    event.preventDefault();

    if (!usuarioAtual) {
        mostrarAviso('O usuário ainda não foi salvo.', 'erro');
        return;
    }

    const nomeVazio = ong.value.trim(); /* apaga os espaços vazios que podem ser deixados nos campos*/
    const localVazio = local.value.trim();
    const maiorVazio = maior.value.trim();
    const contactVazio = call.value.trim();
    const infoVazio = info.value.trim();

    if (!nomeVazio || !localVazio || !maiorVazio || !contactVazio || !infoVazio) { /* só pode ser salvo se esses campos estiverem preenchidos */
        mostrarAviso('Preencha os campos com um asterisco.')
        return;
    }

    const dadosAtualizados = { 
        nomeOng: ong.value, /* recebe o valor que vem da página e vai para o banco de dados*/
        localOng: local.value,
        maiorNecess: maior.value,
        medioNecess: medio.value,
        baixoNecess: baixo.value,
        contact: call.value,
        infoOng: info.value
    };

   try { 
        await setDoc(doc(db, "ongs", usuarioAtual), dadosAtualizados, {merge: true});
        mostrarAviso('Perfil salvo com sucesso!', 'sucesso');
    } catch (erro) {
        mostrarAviso('Algo deu errado! Tente novamente.', 'erro');
        console.error(erro);
    }
});

geral.addEventListener("click", async (event) => {
    event.preventDefault();
    window.location.href='../feed/feed.html';
});




