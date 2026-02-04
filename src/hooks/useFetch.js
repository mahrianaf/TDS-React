import { useState, useEffect } from 'react';

/* CUSTOM HOOK - useFetch */

export const useFetch = (url) => {
  const [data, setData] = useState(null);
  const [erro, setErro] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function buscaDados() {
      // Resetar estados ao iniciar nova busca
      setLoading(true);
      setErro(null);

      try {
        const res = await fetch(url);
        
        // Verificar se a resposta foi bem-sucedida
        if (!res.ok) {
          throw new Error(`Erro HTTP! Status: ${res.status}`);
        }
        
        const dados = await res.json();
        setData(dados);
        setLoading(false);
      } catch (erro) {
        console.error("Erro ao carregar dados:", erro);
        setErro("Erro ao carregar dados. Tente novamente mais tarde.");
        setLoading(false);
      }
    }

    buscaDados();
  }, [url]);

  return { data, setData, erro, loading };
};