// Classifica Reforma — sistema próprio (clean-room).
// Base: LC 214/2025 arts. 125 (Anexo I), 135 (Anexo VII), Anexo XV;
// CST/cClassTrib: tabela oficial IT 2025.002 (000001 integral, 200003 cesta
// básica Anexo I, 200014 hortícolas/frutas/ovos Anexo XV, 200034 Anexo VII).
// Material de apoio: não substitui contador nem a tabela oficial vigente.
"use strict";

// [prefixo NCM dígitos, descrição, tratamento, redução, base legal, conferir, cClassTrib]
const BASE = [
  ["100620","Arroz semibranqueado/branqueado","ZERO",1,"LC 214/2025, art. 125, Anexo I","","200003"],
  ["100630","Arroz semibranqueado/branqueado","ZERO",1,"LC 214/2025, art. 125, Anexo I","","200003"],
  ["10064000","Arroz quebrado (trinca)","ZERO",1,"LC 214/2025, art. 125, Anexo I","","200003"],
  ["0713","Feijões e leguminosas secas (posição 0713)","ZERO",1,"LC 214/2025, art. 125, Anexo I","SIM","200003"],
  ["11010010","Farinha de trigo","ZERO",1,"LC 214/2025, art. 125, Anexo I","","200003"],
  ["11062000","Farinha de mandioca","ZERO",1,"LC 214/2025, art. 125, Anexo I","","200003"],
  ["19030000","Tapioca e sucedâneos","ZERO",1,"LC 214/2025, art. 125, Anexo I","","200003"],
  ["19021","Massas alimentícias não recheadas (1902.1)","ZERO",1,"LC 214/2025, art. 125, Anexo I","","200003"],
  ["19059090","Pão francês (descritivo legal) e outros da posição","ZERO",1,"LC 214/2025, art. 125, Anexo I, item 16","SIM","200003"],
  ["19012010","Pré-mistura/massa p/ pão francês","ZERO",1,"LC 214/2025, art. 125, Anexo I","SIM","200003"],
  ["19012090","Pré-mistura/massa p/ pão francês","ZERO",1,"LC 214/2025, art. 125, Anexo I","SIM","200003"],
  ["0401","Leite (posição 0401, requisitos específicos)","ZERO",1,"LC 214/2025, art. 125, Anexo I","SIM","200003"],
  ["0402","Leite em pó/concentrado (conferir item)","ZERO",1,"LC 214/2025, art. 125, Anexo I","SIM","200003"],
  ["0901","Café (posição 0901)","ZERO",1,"LC 214/2025, art. 125, Anexo I","SIM","200003"],
  ["21011","Extratos/essências de café (2101.1)","ZERO",1,"LC 214/2025, art. 125, Anexo I","SIM","200003"],
  ["17011400","Açúcar de cana","ZERO",1,"LC 214/2025, art. 125, Anexo I","","200003"],
  ["17019900","Outros açúcares (cristal/refinado)","ZERO",1,"LC 214/2025, art. 125, Anexo I","SIM","200003"],
  ["25010020","Sal com iodo p/ consumo humano","ZERO",1,"LC 214/2025, art. 125, Anexo I","SIM","200003"],
  ["25010090","Sal (conferir iodo/destinação)","ZERO",1,"LC 214/2025, art. 125, Anexo I","SIM","200003"],
  ["0201","Carne bovina fresca/refrigerada","ZERO",1,"LC 214/2025, art. 125, Anexo I","SIM","200003"],
  ["0202","Carne bovina congelada","ZERO",1,"LC 214/2025, art. 125, Anexo I","SIM","200003"],
  ["0203","Carne suína","ZERO",1,"LC 214/2025, art. 125, Anexo I","SIM","200003"],
  ["0207","Carne de aves","ZERO",1,"LC 214/2025, art. 125, Anexo I","SIM","200003"],
  ["04051000","Manteiga","ZERO",1,"LC 214/2025, art. 125, Anexo I","SIM","200003"],
  ["15171000","Margarina","ZERO",1,"LC 214/2025, art. 125, Anexo I","SIM","200003"],
  ["0406","Queijos listados (mozarela, minas, prato, coalho...)","ZERO",1,"LC 214/2025, art. 125, Anexo I","SIM","200003"],
  ["0701","Batatas frescas/refrigeradas","ZERO",1,"LC 214/2025, Anexo XV","SIM","200014"],
  ["0702","Tomates frescos/refrigerados","ZERO",1,"LC 214/2025, Anexo XV","SIM","200014"],
  ["0703","Cebolas, alhos e afins","ZERO",1,"LC 214/2025, Anexo XV","SIM","200014"],
  ["0803","Bananas","ZERO",1,"LC 214/2025, Anexo XV","SIM","200014"],
  ["0805","Frutas cítricas","ZERO",1,"LC 214/2025, Anexo XV","SIM","200014"],
  ["0807","Melões e mamões","ZERO",1,"LC 214/2025, Anexo XV","SIM","200014"],
  ["0808","Maçãs e peras","ZERO",1,"LC 214/2025, Anexo XV","SIM","200014"],
  ["0407","Ovos de aves","ZERO",1,"LC 214/2025, Anexo XV","SIM","200014"],
  ["19059010","Pão de forma","RED60",0.6,"LC 214/2025, art. 135, Anexo VII, item 12","","200034"],
  ["19022000","Massas alimentícias recheadas","RED60",0.6,"LC 214/2025, art. 135, Anexo VII","","200034"],
  ["19023000","Massas instantâneas/outras massas","RED60",0.6,"LC 214/2025, art. 135, Anexo VII","SIM","200034"],
  ["11081200","Amido de milho","RED60",0.6,"LC 214/2025, art. 135, Anexo VII","","200034"],
  ["1507","Óleo de soja (posição 1507)","RED60",0.6,"LC 214/2025, art. 135, Anexo VII","SIM","200034"],
  ["1512","Óleos de girassol/cártamo/algodão","RED60",0.6,"LC 214/2025, art. 135, Anexo VII","SIM","200034"],
  ["1514","Óleo de canola/colza/mostarda","RED60",0.6,"LC 214/2025, art. 135, Anexo VII","SIM","200034"],
  ["04039000","Leite fermentado/iogurte e afins","RED60",0.6,"LC 214/2025, art. 135, Anexo VII","SIM","200034"],
  ["04029900","Composto lácteo (conferir item)","RED60",0.6,"LC 214/2025, art. 135, Anexo VII","SIM","200034"],
  ["04090000","Mel natural","RED60",0.6,"LC 214/2025, art. 135, Anexo VII","","200034"],
  ["20029000","Extrato de tomate","RED60",0.6,"LC 214/2025, art. 135, Anexo VII","","200034"],
  ["2009","Sucos naturais sem açúcar/conservante (2009)","RED60",0.6,"LC 214/2025, art. 135, Anexo VII","SIM","200034"],
  ["2007","Polpas de fruta sem açúcar (conferir item)","RED60",0.6,"LC 214/2025, art. 135, Anexo VII","SIM","200034"],
  ["1102","Farinhas de cereais fora do Anexo I","RED60",0.6,"LC 214/2025, art. 135, Anexo VII","SIM","200034"],
  ["1103","Grumos e sêmolas de cereais","RED60",0.6,"LC 214/2025, art. 135, Anexo VII","SIM","200034"],
  ["19053100","Biscoitos doces/recheados","CHEIA",0,"Fora dos Anexos I/VII/XV — alíquota padrão","","000001"],
  ["19053200","Wafers e waffles","CHEIA",0,"Fora dos Anexos I/VII/XV — alíquota padrão","","000001"],
  ["22021000","Bebida açucarada/refrigerante (+ Imposto Seletivo)","CHEIA",0,"Alíquota padrão + IS","SIM","000001"],
  ["2203","Cerveja (+ Imposto Seletivo)","CHEIA",0,"Alíquota padrão + IS","SIM","000001"],
  ["2402","Cigarros e afins (+ Imposto Seletivo)","CHEIA",0,"Alíquota padrão + IS","SIM","000001"],
  ["3401","Sabões (higiene/limpeza)","CHEIA",0,"Fora dos anexos de alimentos — alíquota padrão","SIM","000001"],
  ["3304","Cosméticos","CHEIA",0,"Fora dos anexos de alimentos — alíquota padrão","SIM","000001"],
];

const CBS_2027 = 0.104, IBS_2027 = 0.001;

function digitos(ncm){ return String(ncm||"").replace(/\D/g,""); }

function classificar(produto, ncm, preco){
  const d = digitos(ncm);
  const p = Number(preco)||0;
  let regra = null;
  for (const ln of [8,6,5,4]){
    if (d.length < ln) continue;
    const pref = d.slice(0,ln);
    regra = BASE.find(r => r[0] === pref) || null;
    if (regra) break;
  }
  if (!regra){
    return {produto, ncm, digitos:d, preco:p, tratamento:"CONFERIR", reducao:null,
      cst:"", cClassTrib:"", cbs:null, ibs:null, total:null, aliquota:null,
      conferir:"SIM — fora da base",
      base:"NCM fora da base embutida: confira anexo/cClassTrib antes de cadastrar no ERP"};
  }
  const [, desc, tratamento, reducao, baseLegal, conferir, cClassTrib] = regra;
  const cst = cClassTrib.slice(0,3);
  const aliq = (CBS_2027+IBS_2027)*(1-reducao);
  const cbs = Math.round(p*CBS_2027*(1-reducao)*100)/100;
  const ibs = Math.round(p*IBS_2027*(1-reducao)*100)/100;
  return {produto, ncm, digitos:d, preco:p, tratamento, reducao, cst, cClassTrib,
    cbs, ibs, total: Math.round((cbs+ibs)*100)/100, aliquota: aliq,
    conferir: conferir ? "SIM — descritivo" : "",
    base: baseLegal + " · " + desc};
}

function parseLote(texto){
  const linhas = String(texto||"").split(/\r?\n/).map(l=>l.trim()).filter(Boolean);
  const itens = [];
  for (const linha of linhas){
    if (/produto/i.test(linha) && /ncm/i.test(linha)) continue; // cabeçalho
    const partes = linha.split(/[;\t]/).map(s=>s.trim());
    let produto="", ncm="", preco=0;
    if (partes.length >= 2){
      produto = partes[0]; ncm = partes[1];
      preco = parseFloat(String(partes[2]||"0").replace(/\./g,"").replace(",","."))||0;
    } else {
      const m = linha.match(/^(.*?)\s+(\d{4}[.\s]?\d{2}[.\s]?\d{2}|\d{8})\s*([\d.,]*)$/);
      if (!m) continue;
      produto = m[1]; ncm = m[2];
      preco = parseFloat(String(m[3]||"0").replace(/\./g,"").replace(",","."))||0;
    }
    if (produto && digitos(ncm).length >= 4) itens.push({produto, ncm, preco});
  }
  return itens;
}

function auditarXml(xmlTexto){
  // Extrai pares CST/cClassTrib do grupo IBSCBS e confere compatibilidade
  // (3 primeiros dígitos do cClassTrib = CST; divergência = rejeição 1024).
  const achados = [];
  const re = /<IBSCBS>[\s\S]*?<CST>(\d{3})<\/CST>[\s\S]*?<cClassTrib>(\d{6})<\/cClassTrib>/g;
  let m, i = 0;
  while ((m = re.exec(xmlTexto)) !== null){
    i++;
    const [, cst, cct] = m;
    achados.push({item:i, cst, cClassTrib:cct,
      ok: cct.slice(0,3) === cst,
      problema: cct.slice(0,3) === cst ? "" : "CST incompatível com cClassTrib (rejeição 1024)"});
  }
  const temGrupo = /<IBSCBS>/.test(xmlTexto);
  return {temGrupo, itens: achados,
    erros: achados.filter(a=>!a.ok).length,
    aviso: temGrupo ? "" : "XML sem grupo IBSCBS: nota ainda não destaca IBS/CBS"};
}

function resumo(resultados){
  const r = {ZERO:0, RED60:0, CHEIA:0, CONFERIR:0, conferirDescritivo:0,
             somaPreco:0, somaCbs:0, somaIbs:0};
  for (const x of resultados){
    r[x.tratamento] = (r[x.tratamento]||0)+1;
    if (x.conferir) r.conferirDescritivo++;
    r.somaPreco += x.preco||0; r.somaCbs += x.cbs||0; r.somaIbs += x.ibs||0;
  }
  return r;
}

function paraCsv(resultados){
  const esc = v => '"' + String(v??"").replace(/"/g,'""') + '"';
  const cab = ["produto","ncm","cst_ibs_cbs","cclasstrib","tratamento","reducao",
               "preco_base","cbs_2027","ibs_2027","aliquota_efetiva","conferir","base_legal"];
  const linhas = resultados.map(x => [x.produto, x.digitos, x.cst, x.cClassTrib,
    x.tratamento, x.reducao===null?"":x.reducao, x.preco.toFixed(2),
    x.cbs===null?"":x.cbs.toFixed(2), x.ibs===null?"":x.ibs.toFixed(2),
    x.aliquota===null?"":x.aliquota.toFixed(4), x.conferir, x.base].map(esc).join(";"));
  return cab.join(";") + "\n" + linhas.join("\n");
}

if (typeof module !== "undefined" && module.exports){
  module.exports = {BASE, classificar, parseLote, auditarXml, resumo, paraCsv, digitos};
}
