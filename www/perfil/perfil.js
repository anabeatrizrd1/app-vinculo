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


onAuthStateChanged(auth, async (user) => {  /* o async serve para avisar ao js que o operador await será utilizado nessa função e a função irá retornar uma promise(objeto que representa a conclusão ou a falha de uma operação assíncrona) */ 
    const usuarioAtual = user.uid;

    if (!user) { /* a ! significa negação, ou seja, quando não tiver usuários */
        window.location.href='../acesso/acesso.html';
    } else {
    try {const ongDados = await getDoc(doc(db, "ongs", user.uid)); /* o await serve para"pausar" o código até o banco responder se há ou não usuário*/
        if (ongDados.exists()) {
        const dados = ongDados.data() /* salvar os dados em constante */
        ong.value = dados.nomeOng || ''
        local.value = dados.localOng || ''
        maior.value = dados.maiorNecess || ''
        medio.value = dados.medioNecess || ''
        baixo.value = dados.baixoNecess || ''
        call.value = dados.contact || ''
        info.value = dados.infoOng || ''
        console.log (user.uid)
        } else {
            console.log ('Pefil novo! Nenhum dado salvo.')
        }
    } catch (erro) {console.log('Algo deu errado! Tente novamente.', erro)};
}});

sair.addEventListener("click", async (event) => {
    event.preventDefault();
    await signOut(auth) 
     window.location.href='../feed/feed.html';
});

salvar.addEventListener("click", async (event) => {
    event.preventDefault();
   try { await setDoc(doc(db, "ongs", user.uid), dados.nomeOng, dados.localOng, dados.maiorNecess, dados.medioNecess, dados.baixoNecess, dados.contact, dados.infoOng, {merge: true});
} catch (erro) {console.log('Algo deu errado! Tente novamente.', erro)};
});




