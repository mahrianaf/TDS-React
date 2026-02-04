import React from "react";
import cafeImg from "../assets/coffee-img.png"; 
import styles from "./Home.module.css";

const Home = (props) => {
  const info = { titulo: "Sobre Nós" };

  /** Componente Home que exibe o banner e a seção Sobre Nós
   * Pré-condição: props.nomeInput pode ser uma string ou vazia
   * Pós-condição: renderiza o hero/banner de boas-vindas e a seção Sobre Nós na tela
   */
  return (
    <>
      {/* ===== HERO/BANNER ===== */}
      <div className="home-container" id="home">
        <div className="content">

          <h4 className="home-title">
            Bem-vindo(a) {props.nomeInput} <br/>à melhor cafeteria da região
            </h4>


          <p className="home-subtitle">
            Experimente o sabor que desperta o seu código!
          </p>

          {/** Botão que rola suavemente até a seção de cardápio
           * Pré-condição: elemento com id="cardapio" existe no DOM
           * Pós-condição: página rola suavemente até o cardápio
           */}
          <a 
            href="#cardapio" 
            className="btn btn-hero"
            onClick={(e) => {
              e.preventDefault();
              document
                .getElementById("cardapio")
                ?.scrollIntoView({ behavior: "smooth" });
            }}
          >
            Pegue o seu agora
          </a>
        </div>
      </div>

      {/* ===== SOBRE NÓS ===== */}
      <section className="about" id="about">
        <div className="container">
          
          <h2 
            className={`${styles.tituloEspecial} text-center mb-4`}
            style={{ 
              color: '#6f4e37',
              textDecoration: 'none'
            }}
          >
            {info.titulo}
          </h2>

          <div className="row align-items-center g-4 about-row-custom">

            {/* IMAGEM */}
            <div className="col-12 col-md-6 order-2 order-md-1">
              {/** Imagem da seção Sobre Nós
               * Pré-condição: cafeImg deve ser importado corretamente
               * Pós-condição: imagem exibida responsivamente
               */}
              <img 
                src={cafeImg} 
                alt="sobre-nos" 
                className="img-fluid rounded"
                style={{ width: '100%', maxHeight: '500px', objectFit: 'cover' }}
              />
            </div>

            {/* TEXTO */}
            <div className="col-12 col-md-6 order-1 order-md-2">
              <div className="content-about">
                <h3 className="text-center text-md-start mb-3">
                  O Que Faz Nosso Café Ser Especial
                </h3>

                <p className="text-center text-md-start">
                  Na Dolce Vita, acreditamos que um bom café vai muito além do sabor. 
                  Cada xícara é preparada com grãos selecionados, amor e dedicação para 
                  proporcionar a melhor experiência aos nossos clientes.
                </p>

                {/** Botão Saiba Mais que rola até o cardápio
                 * Pré-condição: elemento com id="cardapio" existe no DOM
                 * Pós-condição: usuário é redirecionado para o cardápio
                 */}
                <div className="text-center text-md-start">
                  <a href="#cardapio" className="btn btn-saiba-mais">
                    Saiba mais
                  </a>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>
    </>
  );
};

export default Home;
