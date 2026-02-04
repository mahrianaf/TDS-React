import { useState } from "react";
import Navbar from "./Navbar";
import Home from "./Home";
import Servicos from "./Servicos";
import Produtos from "./Produtos";
import Formulario from "./Formulario";
import Tabela from "./Tabela";

import "./css/App.css";
import 'bootstrap/dist/css/bootstrap.min.css';

function App() {
  const [usuario, setUsuario] = useState({
    nome: "",
    email: "",
    produto: "",
    quantidade: 1,
    preco: 0
  });

  const [carrinhoItens, setCarrinhoItens] = useState([]);
  const [mostrarFormulario, setMostrarFormulario] = useState(false);

  // ===============================
  // Funções de controle de formulário
  // ===============================

  /** Abre o formulário de pedido
   * Pré-condição: nenhuma
   * Pós-condição: mostrarFormulario = true
   */
  const abrirFormulario = () => setMostrarFormulario(true);

  /** Fecha o formulário de pedido
   * Pré-condição: nenhuma
   * Pós-condição: mostrarFormulario = false
   */
  const fecharFormulario = () => setMostrarFormulario(false);

  // ===============================
  // Funções de cálculo
  // ===============================

  /** Calcula o total do carrinho
   * Pré-condição: carrinhoItens deve ser um array válido
   * Pós-condição: retorna a soma do preço * quantidade de todos os itens
   */
  const calcularTotal = () => {
    return carrinhoItens.reduce(
      (acc, item) => acc + item.preco * (item.quantidade || 1),
      0
    );
  };

  // ===============================
  // Funções de envio de dados
  // ===============================

  /** Envia o pedido para a API
   * Pré-condição: carrinhoItens deve ter pelo menos 1 item
   * Pós-condição: pedido enviado, carrinho limpo, usuário resetado, formulário fechado
   */
  const enviarSolicitacao = async (e) => {
    e.preventDefault();

    if (carrinhoItens.length === 0) {
      alert("Carrinho vazio!");
      return;
    }

    const novoPedido = {
      cliente: usuario.nome,
      email: usuario.email,
      produtos: carrinhoItens.map(item => ({
        nome: item.nome,
        quantidade: item.quantidade || 1,
        preco: item.preco
      })),
      total: calcularTotal(),  
      status: "Em preparo",
      data: new Date().toISOString().split("T")[0]
    };

    try {
      const res = await fetch("http://localhost:3000/pedidos", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(novoPedido)
      });

      if (!res.ok) throw new Error("Erro ao enviar pedido");

      alert("Pedido enviado com sucesso!");

      setCarrinhoItens([]);
      setUsuario({ nome: "", email: "", produto: "", quantidade: 1, preco: 0 });
      fecharFormulario();

    } catch (error) {
      console.error(error);
      alert("Erro ao enviar pedido.");
    }
  };

  // ===============================
  // Funções de manipulação do carrinho
  // ===============================

  /** Adiciona um produto ao carrinho
   * Pré-condição: produto deve ter nome e preco definidos
   * Pós-condição: produto adicionado ao carrinho, estado do usuário atualizado
   */
  const adicionarAoCarrinho = (produto) => {
    setCarrinhoItens((prev) => [...prev, produto]);
    setUsuario((prev) => ({
      ...prev,
      produto: produto.nome,
      preco: produto.preco,
      quantidade: 1
    }));
    alert(`${produto.nome} adicionado ao carrinho!`);
  };

  /** Remove um item do carrinho pelo índice
   * Pré-condição: índice válido dentro de carrinhoItens
   * Pós-condição: item removido do carrinho
   */
  const removerDoCarrinho = (index) => {
    setCarrinhoItens((prev) => prev.filter((_, i) => i !== index));
  };

  return (
    <>
      <Navbar 
        carrinhoItens={carrinhoItens} 
        removerDoCarrinho={removerDoCarrinho}
        abrirFormulario={abrirFormulario} 
      />

      <Home nomeInput={usuario.nome} abrirFormulario={abrirFormulario} />
      <Servicos titulo="SERVIÇOS" />
      <Produtos adicionarAoCarrinho={adicionarAoCarrinho} />

      <Formulario
        mostrarFormulario={mostrarFormulario}
        fecharFormulario={fecharFormulario}
        enviarSolicitacao={enviarSolicitacao}
        usuario={usuario}
        setUsuario={setUsuario}
        carrinhoItens={carrinhoItens} 
        total={calcularTotal()}     
      />
      
      <Tabela titulo="FILIAIS" />
    </>
  );
}

export default App;
