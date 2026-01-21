function abrirModal() {
  overlay.classList.add("active");
  criarTarefa.classList.add("active");
  cliente.value = "";
  quantidade.value = "1";
  produto.value = "";
  retirar_btn.classList.add("active");
  criarList.classList.add("active");
}

function fecharModal() {
  overlay.classList.remove("active");
  criarTarefa.classList.remove("active");
}

function pegarDadosDoFormulario() {
  return {
    cliente: document.getElementById("cliente").value,
    produto: document.getElementById("produto").value,
    quantidade: document.getElementById("quantidade").value,
  };
}

function listaDePedidos(listaDePedidos) {
  lista.innerHTML = "";

  if (listaDePedidos.length > 0) {
    listaDePedidos.map((pedido) => {
      lista.innerHTML += `<li>
              <h5>${pedido.cliente}</h5>
              <p>${pedido.quantidade}   -  ${pedido.produto}</p>
              <div>
                <i class='bx bx-edit' onclick="editarTarefa(${pedido.id}, '${pedido.cliente}', '${pedido.produto}', ${pedido.quantidade})"></i>
                <i class='bx bx-trash' onclick="removerTarefa(${pedido.id})"></i>
              </div>
            </li>`;
    });
  }
}

function retirarH6(lista) {
  if (lista.length > 0) {
    semRegistro.classList.add("active");
  } else {
    semRegistro.classList.remove("active");
  }
}

function buscarTarefas() {
  fetch("http://localhost:3000/Pedidos")
    .then((res) => res.json())
    .then((res) => {
      listaDePedidos(res);
      retirarH6(res);
    });
}
buscarTarefas();

let idEditar = null;
function editarTarefa(idAtual, clienteAtual, produtoAtual, qtdAtual) {
  idEditar = idAtual;
  cliente.value = clienteAtual;
  document.getElementById("produto").value = produtoAtual;
  document.getElementById("quantidade").value = qtdAtual;
  abrirModal();
  retirar_btn.classList.remove("active");
}

function novaTarefa() {
  event.preventDefault();
  let pedido = {
    cliente: cliente.value,
    produto: produto.value,
    quantidade: quantidade.value,
  };
  fetch("http://localhost:3000/Pedidos", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(pedido),
  })
    .then((res) => res.json())
    .then((res) => {
      fecharModal();
      buscarTarefas();
    });
}

function salvarAtualizacao() {
  let pedidoAtualizada = {
    cliente: cliente.value,
    produto: produto.value,
    quantidade: quantidade.value,
  };

  fetch(`http://localhost:3000/Pedidos/${idEditar}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(pedidoAtualizada),
  })
    .then((res) => res.json())
    .then(() => {
      fecharModal();
      buscarTarefas();
      //idEditar = null; // Limpa o ID após terminar
    });
}

function removerTarefa(id) {
  fetch(`http://localhost:3000/Pedidos/${id}`, {
    method: "DELETE",
  })
    .then((res) => res.json())
    .then((res) => {
      buscarTarefas();
    });
}

function carregarProdutos() {
  const selectProduto = document.getElementById("produto");

  fetch("http://localhost:3000/Pedidos") // Supondo que você tenha essa rota
    .then((res) => res.json())
    .then((produtos) => {
      // Cria uma nova <option> para cada produto vindo da API
      produtos.forEach((prod) => {
        const option = document.createElement("option");
        option.value = prod.nome; // O valor que será salvo
        option.textContent = prod.nome; // O texto que aparece no menu
        selectProduto.appendChild(option);
      });
    })
    .catch((err) => console.error("Erro ao carregar produtos:", err));
}

function preencherSelectProdutos() {
  const select = document.getElementById("produto");

  fetch("http://localhost:3000/Pedidos")
    .then((res) => res.json())
    .then((dados) => {
      // 1. Limpa o select
      ((select.innerHTML = `<option value="">Escolha um sabor</option>
      <option value="Limao-TR">Limao-TR</option>
      <option value="Caja-TR">Caja-TR</option>
      <option value="Morango-TR">Morango-TR</option>`),
        dados.forEach((item) => {
          const option = document.createElement("option");
          option.value = item.nome;
          option.textContent = item.nome;
          select.appendChild(option);
        }));
    })

    .catch((err) => {
      select.innerHTML = '<option value="">Erro ao carregar</option>';
      console.error("Erro:", err);
    });
}

function pesquisarPedido() {
  let lis = document.querySelectorAll("ul li");
  if (busca.value.length > 0) {
    lis.forEach((li) => {
      if (!li.children[0].innerText.toLowerCase().includes(busca.value)) {
        li.classList.add("oculto")
      }else{
        li.classList.remove("oculto")
        
      }
    });
  }else{
    lis.forEach((li) => {
       li.classList.remove("oculto")
    })
  }
}
