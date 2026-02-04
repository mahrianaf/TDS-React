import React from "react";

const Formulario = (props) => {
  const titulo = "IDENTIFICAÇÃO";
  const entrega = ["Retirar no local", "Delivery"];

  /** Renderiza o formulário de pedido se mostrarFormulario for true
   * Pré-condição: props.mostrarFormulario é um booleano
   * Pós-condição: formulário exibido na tela ou oculto
   */
  return (
    <>
      {props.mostrarFormulario && (
        <div id="formCard" className="card-oculto" style={{ display: 'block' }}>
          
          {/* Cabeçalho do formulário */}
          <div className="form-header">
            <h4>{titulo}</h4>
            {/** Fecha o formulário ao clicar no ícone
             * Pré-condição: props.fecharFormulario é uma função
             * Pós-condição: props.mostrarFormulario = false
             */}
            <i 
              className="bi bi-x-circle-fill" 
              id="closeCard" 
              onClick={props.fecharFormulario}
            ></i> 
          </div>
          <br/>

          {/* ===== RESUMO DO PEDIDO - Reuso dos componentes em loop ===== */}
          {props.carrinhoItens && props.carrinhoItens.length > 0 && (
            <div className="mb-4 p-3 border rounded bg-white shadow">
              <h6 className="mb-2">🛒 Resumo do Pedido</h6>
              {props.carrinhoItens.map((item, index) => (
                <div key={index} className="d-flex justify-content-between">
                  <span>
                    {item.nome} (x{item.quantidade || 1})
                  </span>
                  <span>
                    R$ {(item.preco * (item.quantidade || 1)).toFixed(2)}
                  </span>
                </div>
              ))}

              <hr />
              <div className="d-flex justify-content-between fw-bold">
                <span>Total:</span>
                <span>R$ {props.total?.toFixed(2)}</span>
              </div>
            </div>
          )}

          {/** Formulário de envio de pedido
           * Pré-condição: props.enviarSolicitacao é uma função
           * Pós-condição: pedido enviado e estados resetados conforme App.js
           */}
          <form onSubmit={props.enviarSolicitacao}>

            {/* Nome */}
            <div className="mb-3">
              <input 
                type="text" 
                className="form-control" 
                placeholder="Nome" 
                value={props.usuario.nome}
                onChange={(e) => 
                  props.setUsuario({ 
                    ...props.usuario, 
                    nome: e.target.value 
                  })
                }
                required
              />
            </div>

            {/* Email */}
            <div className="mb-3">
              <input 
                type="email" 
                className="form-control" 
                placeholder="Email" 
                value={props.usuario.email}
                onChange={(e) => 
                  props.setUsuario({ 
                    ...props.usuario, 
                    email: e.target.value 
                  })
                }
                required
              />
            </div>

            {/* Telefone */}
            <div className="mb-3">
              <input 
                type="tel" 
                className="form-control" 
                placeholder="Telefone/Celular *" 
                required
              />
            </div>

            {/* Data */}
            <div className="mb-3">
              <input 
                type="date" 
                className="form-control" 
                title="Data do Pedido" 
                required
              /> 
            </div>

            {/* Tipo de entrega */}
            <select className="form-select mb-3">
              <option value="retirar">{entrega[0]}</option>
              <option value="delivery">{entrega[1]}</option>
            </select>

            {/* Receber notificações */}
            <div className="form-check form-switch mb-3">
              <input 
                className="form-check-input" 
                type="checkbox" 
                role="switch" 
                id="switchCheckDefault"
              />
              <label className="form-check-label" htmlFor="switchCheckDefault">
                Receber notificações
              </label>
            </div>

            {/* Botão enviar */}
            {/** Botão envia o formulário
             * Pré-condição: onSubmit do form definido
             * Pós-condição: dispara props.enviarSolicitacao
             */}
            <button 
              className="btn-buy" 
              type="submit" 
              onMouseOver={() => console.log("Mouse passou sobre o botão Enviar")}
            >
              Finalizar Pedido
            </button>
          </form>
        </div>
      )}
    </>
  );
};

export default Formulario;
