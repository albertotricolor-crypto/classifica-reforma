# Classifica Reforma

Sistema web próprio (clean-room) de classificação fiscal em lote para a Reforma
Tributária: importa a lista de produtos do cliente, sugere tratamento, CST e
cClassTrib de IBS/CBS com base legal, exporta CSV pronto para o ERP e audita
XML de saída (grupo IBSCBS e compatibilidade CST × cClassTrib).

## Base legal
- LC 214/2025, art. 125 + Anexo I (cesta básica, alíquota zero → CST 200, cClassTrib 200003)
- LC 214/2025, Anexo XV (hortifrúti/ovos, zero → 200014)
- LC 214/2025, art. 135 + Anexo VII (redução de 60% → 200034)
- Fora dos anexos: alíquota padrão (CST 000, cClassTrib 000001)
- 2027: CBS 10,4% (Resolução Senado 61/2026, ref. 10,5% − 0,1 p.p., art. 347)
  + IBS 0,1% (art. 344)

## Limites declarados
- Base embutida cobre anexos de alimentos e exemplos comuns; item fora da base
  cai em CONFERIR — nunca presume benefício nem alíquota cheia.
- Material de apoio: não substitui contador nem a tabela oficial vigente.
- Simples Nacional dentro do DAS não usa estas faixas.
- Imposto Seletivo não somado; itens prováveis são marcados para conferência.

## Planos (assinatura mensal via Kiwify)
- Essencial R$ 49,90/mês — 500 produtos/mês, 1 usuário
- Escritório R$ 99,90/mês — 5.000 produtos/mês, auditoria de XML, 5 usuários
- Carteira R$ 199,90/mês — ilimitado (uso justo), atualização da base

## Arquivos
- `index.html` + `style.css` + `app.js` — sistema (roda no navegador, sem servidor)
- `copy-venda.md` — textos de venda e legenda do post
