import { useState } from "react";
import Navbar from "./components/Navbar";
import Home from "./components/Home";
import Servicos from "./components/Servicos";
import Produtos from "./components/Produtos";
import Formulario from "./components/Formulario";
import Tabela from "./components/Tabela";
import { useFetch } from "./hooks/useFetch";
import "./css/App.css"; 
import 'bootstrap/dist/css/bootstrap.min.css';

function App() {
  // ===============================
  // Estados principais
  // ===============================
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
  // Hook customizado para GET
  // ===============================
  const { data: produtos, loading: loadingProdutos, erro: erroProdutos } = useFetch("http://localhost:3000/produtos");
  const { data: pedidos, setData: setPedidos } = useFetch("http://localhost:3000/pedidos");

  // ===============================
  // Funções de controle do formulário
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
  // Funções de manipulação do carrinho
  // ===============================

  /** Adiciona um produto ao carrinho
   * Pré-condição: produto deve ter nome e preco definidos
   * Pós-condição: produto adicionado ao carrinho, estado do usuário atualizado
   */
  const adicionarAoCarrinho = (produto) => {
    setCarrinhoItens((prev) => [...prev, { ...produto, quantidade: 1 }]);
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

  // ===============================
  // Funções de envio de pedidos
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
      produtos: carrinhoItens.map((item) => ({
        nome: item.nome,
        quantidade: item.quantidade,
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

      const pedidoCriado = await res.json();
      setPedidos((prev) => [...prev, pedidoCriado]); // atualiza a lista de pedidos local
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
  // Renderização do App
  // ===============================
  return (
    <>
      <Navbar 
        carrinhoItens={carrinhoItens} 
        removerDoCarrinho={removerDoCarrinho}
        abrirFormulario={abrirFormulario} 
      />

      <Home 
        nomeInput={usuario.nome} 
        abrirFormulario={abrirFormulario} 
      />

      <Servicos titulo="SERVIÇOS" />

      <Produtos 
        produtos={produtos}
        adicionarAoCarrinho={adicionarAoCarrinho} 
      />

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
