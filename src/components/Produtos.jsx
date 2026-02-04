import React from "react";

import cupcakesImg from "../assets/cupcakes2.jpg";
import boloImg from "../assets/bolo-red-velvet.jpg";
import expressoImg from "../assets/expresso.jpg";
import cappuccinoImg from "../assets/cappuccino.jpg";
import croissantsImg from "../assets/croissants.jpg";
import panquecaImg from "../assets/panqueca.jpg";


const Produtos = (props) => {
  const titulo = "Cardápio Dolce Vita";

  // Lista de produtos disponíveis
  const carrinhoItens = [
    { nome: "Cupcakes", preco: 10.0, imagem: cupcakesImg, desc: "Mini bolinhos fofos e coloridos." },
    { nome: "Bolo Red Velvet", preco: 18.0, imagem: boloImg, desc: "Camadas macias de bolo aveludado." },
    { nome: "Café Expresso", preco: 6.0, imagem: expressoImg, desc: "Grãos selecionados e moídos na hora." },
    { nome: "Cappuccino", preco: 8.0, imagem: cappuccinoImg, desc: "Leite vaporizado e espuma cremosa." },
    { nome: "Croissant", preco: 9.5, imagem: croissantsImg, desc: "Massa folhada leve e amanteigada." },
    { nome: "Panquecas com Mel", preco: 12.0, imagem: panquecaImg, desc: "Servidas com mel e frutas frescas." }
  ];

  /** Componente Produtos que exibe o cardápio e permite adicionar itens ao carrinho
   * Pré-condição: props.adicionarAoCarrinho é uma função válida
   * Pós-condição: produto selecionado adicionado ao carrinho via props.adicionarAoCarrinho
   */
  return (
    <div id="cardapio">
      <div className="container cardapio-container py-5 px-5">
        <h1 className="text-center cardp mb-4">{titulo}</h1>

        <div 
          className="row row-cols-1 row-cols-sm-2 row-cols-lg-3 g-4"
          style={{ paddingBottom: "50px", paddingTop: "50px" }}
        >
          {carrinhoItens.map((produto, index) => (
            <div className="col" key={index}>
              <div className="card h-100">
                <img src={produto.imagem} className="card-img-top" alt={produto.nome} />

                <div className="card-body">
                  <h5 className="card-title">{produto.nome}</h5>
                  <p className="card-text">{produto.desc}</p>
                </div>

                {/** Botão que adiciona produto ao carrinho
                 * Pré-condição: props.adicionarAoCarrinho é uma função
                 * Pós-condição: produto adicionado ao carrinho
                 */}
                <div className="mb-4 d-flex justify-content-around align-items-center">
                  <h5 className="price mb-0">R$ {produto.preco.toFixed(2)}</h5>
                  <button 
                    className="btn btn-primary" 
                    onClick={() => props.adicionarAoCarrinho(produto)}
                  >
                    Adicionar ao carrinho
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Produtos;
