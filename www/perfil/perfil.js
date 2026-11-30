import { auth, db } from '../firebase.config.js';
import { setDoc, doc, getDoc } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js";
import { onAuthStateChanged, signOut } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-auth.js";


const segundo = document.querySelector("#titulo");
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

onAuthStateChanged(auth, ong)


doc(db, "ongs", user.uid)






