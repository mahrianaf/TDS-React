import React from "react";

const Tabela = (props) => {

    const filiais = [
        { cidade: "CASCAVEL",
          endereco: "R. Vicente Machado, 1028 - Centro",
          telefone: "(45) 99933-8077",
          dias: "DE TERÇA À DOMINGO",
          horario: "18:00 - 23:00"},

        { cidade: "FOZ DO IGUAÇU",
          endereco: "Av. Paraná, 960 - Centro",
          telefone: "(45) 98422-3212",
          dias: "TODOS OS DIAS DA SEMANA",
          horario: "18:00 - 23:00"},

        { cidade: "UMUARAMA",
          endereco: "R. Rio de Janeiro, 1050 - Centro",
          telefone: "(44) 99422-3222",
          dias: "DE TERÇA À DOMINGO",
          horario: "18:00 - 23:00"}
    ];

    /** Componente Tabela que exibe informações das filiais em formato de tabela
     * Pré-condição: props.titulo deve ser uma string válida
     * Pós-condição: tabela renderizada com cidades, endereços, telefones, dias e horários
     */
    return (
        <div className="tabelaContatos">
            <h6 className="text-center pt-4">{props.titulo}</h6>
            <div className="container pt-5 pb-5">
                {/** Corpo da tabela
                 * Pré-condição: filiais é um array de objetos com os campos corretos
                 * Pós-condição: cada filial exibida em colunas com informações completas
                 */}
                <table className="table table-borderless">
                    <thead>
                        <tr>
                            {filiais.map((f, index) => (
                                <th key={index} scope="col">{f.cidade}</th>
                            ))}
                        </tr>
                    </thead>
                    <tbody>
                        <tr> {filiais.map((f, index) => <td key={index}>{f.endereco}</td>)} </tr>
                        <tr> {filiais.map((f, index) => <td key={index}>{f.telefone}</td>)} </tr>
                        <tr> {filiais.map((f, index) => <td key={index}>{f.dias}</td>)}     </tr>
                        <tr> {filiais.map((f, index) => <td key={index}>{f.horario}</td>)}  </tr>
                    </tbody>
                </table>
            </div>
        </div>
    );
};

export default Tabela;
