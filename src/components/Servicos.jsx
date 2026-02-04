import React from "react";

import pic1 from "../assets/pic1.png";
import pic2 from "../assets/pic2.png";
import pic3 from "../assets/pic3.png";

const Servicos = (props) => {
  const listaServicos = [
    { id: 1, img: pic1, tituloCard: "Fácil de pedir", descricao: "Você só precisa de alguns passos para fazer o pedido" },
    { id: 2, img: pic2, tituloCard: "Entrega mais rápida", descricao: "Entrega sempre no horário, ou até mais rápida" },
    { id: 3, img: pic3, tituloCard: "Boa qualidade", descricao: "Não apenas rapidez — para nós, a qualidade vem em primeiro lugar" }
  ];

  const subtitulo = "Melhor Qualidade de café e acompanhamentos para se deliciar";

  /** Componente Servicos que exibe os serviços da cafeteria
   * Pré-condição: props.titulo deve ser uma string válida
   * Pós-condição: seção de serviços renderizada com título, subtítulo e cards de serviços
   */
  return (
    <section className="sec services" id="services">
      <div className="head">
        <h3 className="heading_1">{props.titulo}</h3>
        <h1 className="heading">
          {subtitulo}
          <br />
          Peça já o seu!
        </h1>
      </div>

      {/** Cards de serviços
       * Pré-condição: listaServicos contém objetos válidos com img, tituloCard e descricao
       * Pós-condição: todos os serviços são exibidos com imagem, título e descrição
       */}
      <div className="boxes">
        {listaServicos.map((servico) => (
          <div className="box" key={servico.id}>
            <img src={servico.img} alt={servico.tituloCard} />
            <h4>{servico.tituloCard}</h4>
            <p>{servico.descricao}</p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Servicos;
