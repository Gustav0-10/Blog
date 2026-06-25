const container = document.getElementById("containerJogadores");

let jogadores = [];

fetch("jogadores.json")
.then(response => response.json())
.then(data => {

jogadores = data;

mostrarJogadores(jogadores);

});

function mostrarJogadores(lista){

container.innerHTML = "";

lista.forEach(jogador => {

let likes =
parseInt(localStorage.getItem(`likes_${jogador.id}`)) || 0;

let dislikes =
parseInt(localStorage.getItem(`dislikes_${jogador.id}`)) || 0;

let comentarios =
JSON.parse(
localStorage.getItem(`comentarios_${jogador.id}`)
) || [];

const card = document.createElement("div");

card.classList.add("card");

card.innerHTML = `

<img src="${jogador.imagem}" alt="${jogador.nome}">

<div class="conteudo">

<h2>${jogador.nome}</h2>

<p><strong>País:</strong> ${jogador.pais}</p>

<div class="estatisticas">

<h3>📊 Estatísticas</h3>

<p>⚽ Gols: ${jogador.gols}</p>
<p>🎯 Assistências: ${jogador.assistencias}</p>
<p>🏟️ Jogos: ${jogador.jogos}</p>
<p>🟨 Cartões: ${jogador.cartoesAmarelos}</p>
<p>🟥 Vermelhos: ${jogador.cartoesVermelhos}</p>

</div>

<h3>🏆 Clubes</h3>

<ul>

${jogador.clubes.map(clube => `<li>${clube}</li>`).join("")}

</ul>

<h3>🥇 Premiações</h3>

<ul>

${jogador.premios.map(p => `<li>${p}</li>`).join("")}

</ul>

<div class="botoes">

<button class="like">
👍 Gostei (<span>${likes}</span>)
</button>

<button class="dislike">
👎 Não gostei (<span>${dislikes}</span>)
</button>

</div>

<div class="comentarios">

<h3>💬 Comentários</h3>

<textarea placeholder="Digite um comentário"></textarea>

<button class="comentar">
Comentar
</button>

<div class="listaComentarios">

${comentarios.map(c =>
`<div class="comentario">${c}</div>`
).join("")}

</div>

</div>

</div>

`;

container.appendChild(card);

const likeBtn = card.querySelector(".like");
const dislikeBtn = card.querySelector(".dislike");

let curtiu =
localStorage.getItem(`curtiu_${jogador.id}`) === "true";

let naoGostou =
localStorage.getItem(`naoGostou_${jogador.id}`) === "true";

likeBtn.addEventListener("click",()=>{

let valor =
parseInt(localStorage.getItem(`likes_${jogador.id}`)) || 0;

if(curtiu){

valor--;

curtiu = false;

localStorage.setItem(
`curtiu_${jogador.id}`,
false
);

}else{

valor++;

curtiu = true;

localStorage.setItem(
`curtiu_${jogador.id}`,
true
);

if(naoGostou){

let d =
parseInt(
localStorage.getItem(`dislikes_${jogador.id}`)
) || 0;

d--;

localStorage.setItem(
`dislikes_${jogador.id}`,
d
);

naoGostou = false;

localStorage.setItem(
`naoGostou_${jogador.id}`,
false
);

}

}

localStorage.setItem(
`likes_${jogador.id}`,
valor
);

mostrarJogadores(jogadores);

});

dislikeBtn.addEventListener("click",()=>{

let valor =
parseInt(
localStorage.getItem(`dislikes_${jogador.id}`)
) || 0;

if(naoGostou){

valor--;

naoGostou = false;

localStorage.setItem(
`naoGostou_${jogador.id}`,
false
);

}else{

valor++;

naoGostou = true;

localStorage.setItem(
`naoGostou_${jogador.id}`,
true
);

if(curtiu){

let l =
parseInt(
localStorage.getItem(`likes_${jogador.id}`)
) || 0;

l--;

localStorage.setItem(
`likes_${jogador.id}`,
l
);

curtiu = false;

localStorage.setItem(
`curtiu_${jogador.id}`,
false
);

}

}

localStorage.setItem(
`dislikes_${jogador.id}`,
valor
);

mostrarJogadores(jogadores);

});

const comentarBtn =
card.querySelector(".comentar");

const textarea =
card.querySelector("textarea");

comentarBtn.addEventListener("click",()=>{

const texto = textarea.value.trim();

if(!texto) return;

comentarios.push(texto);

localStorage.setItem(
`comentarios_${jogador.id}`,
JSON.stringify(comentarios)
);

mostrarJogadores(jogadores);

});

});

}

document
.getElementById("pesquisa")
.addEventListener("input",(e)=>{

const valor =
e.target.value.toLowerCase();

const filtrados =
jogadores.filter(jogador =>
jogador.nome.toLowerCase().includes(valor)
);

mostrarJogadores(filtrados);

});

document
.getElementById("modoEscuro")
.addEventListener("click",()=>{

document.body.classList.toggle("dark");

});