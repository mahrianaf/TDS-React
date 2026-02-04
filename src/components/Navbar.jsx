import React, { useState } from "react";

const Navbar = (props) => {
  const icone_compras = "ri-shopping-cart-2-line";
  const links_navbar = ["Home", "Sobre", "Cardápio"];
  
  const logo = {
    link: "https://i.ibb.co/yp84LgK/logo.png",
    size: "120"
  };
  
  const [carrinhoAberto, setCarrinhoAberto] = useState(false);

  // Calcula o total do carrinho
  const total = props.carrinhoItens.reduce(
    (acc, item) => acc + item.preco * (item.quantidade || 1),
    0
  );

  /** Componente Navbar que exibe logo, links de navegação e carrinho
   * Pré-condição: props.carrinhoItens é um array; props.removerDoCarrinho e props.abrirFormulario são funções
   * Pós-condição: renderiza navbar fixa com interatividade do carrinho
   */
  return (
    <div>
      <nav 
        className={`navbar navbar-expand-lg navbar-light fixed-top minha-navbar 
        ${carrinhoAberto ? "navbar-destaque" : ""}`}
      >
        <div className="container-fluid">
          <a className="navbar-logo" href="#">
            <img src={logo.link} width={logo.size} alt="logo"/>
          </a>

          <div className="collapse navbar-collapse justify-content-center">
            <ul className="navbar-nav">
              <li className="nav-item">
                <a className="nav-link" href="#home">{links_navbar[0]}</a>
              </li>
              <li className="nav-item">
                <a className="nav-link" href="#about">{links_navbar[1]}</a>
              </li>
              <li className="nav-item">
                <a className="nav-link" href="#cardapio">{links_navbar[2]}</a>
              </li>

              {/** Ícone do carrinho abre o aside
               * Pré-condição: props.carrinhoItens é um array
               * Pós-condição: carrinhoAberto = true
               */}
              <li 
                id="cart-icon" 
                onClick={() => setCarrinhoAberto(true)} 
                style={{cursor: 'pointer'}}
              >
                <i className={icone_compras}></i>
                <span className="badge bg-danger">
                  {props.carrinhoItens.length}
                </span>
              </li>
            </ul>
          </div>
        </div>
      </nav>

      {/* Aside do Carrinho */}
      <aside className={`cart ${carrinhoAberto ? "active" : ""}`}>
        <div className="d-flex justify-content-between align-items-center mb-4">
          <h2 className="cart-title">Seu Carrinho</h2>
          {/** Fecha o carrinho
           * Pré-condição: setCarrinhoAberto disponível
           * Pós-condição: carrinhoAberto = false
           */}
          <i 
            className="ri-close-line" 
            onClick={() => setCarrinhoAberto(false)}
            style={{cursor: 'pointer'}}
          ></i>
        </div>

        <div className="cart-content">
          {props.carrinhoItens.length === 0 ? (
            <p className="text-center">Seu carrinho está vazio</p>
          ) : (
            props.carrinhoItens.map((item, index) => (
              <div className="cart-box" key={index}>
                <img 
                  className="cart-img" 
                  src={item.imagem} 
                  alt={item.nome}
                />

                <div className="detail-box">
                  <div className="cart-product-title">
                    {item.nome}
                  </div>

                  <div className="cart-qty">
                    Qtd: {item.quantidade || 1}
                  </div>

                  <div className="cart-price">
                    R$ {(item.preco * (item.quantidade || 1)).toFixed(2)}
                  </div>
                </div>

                {/** Remove item do carrinho
                 * Pré-condição: index válido dentro de props.carrinhoItens
                 * Pós-condição: item removido do carrinho
                 */}
                <i 
                  className="ri-delete-bin-line cart-remove" 
                  onClick={() => props.removerDoCarrinho(index)}
                  style={{cursor: 'pointer'}}
                ></i>
              </div>
            ))
          )}
        </div>

        <div className="total">
          <div className="total-title">Total</div>
          <div className="total-price">
            R$ {total.toFixed(2)}
          </div>
        </div>

        {/** Botão Finalizar Compra abre o formulário
         * Pré-condição: props.abrirFormulario é uma função; props.carrinhoItens é um array
         * Pós-condição: carrinhoAberto = false, formulário aberto
         */}
        <button 
          className="btn-buy w-100 mt-3"
          onClick={() => {
            if (props.carrinhoItens.length === 0) {
              alert("Adicione produtos ao carrinho antes de finalizar.");
              return;
            }

            setCarrinhoAberto(false);
            props.abrirFormulario();
          }}
        >
          Finalizar Compra
        </button>
      </aside>
    </div>
  );
};

export default Navbar;
