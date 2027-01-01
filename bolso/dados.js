/* No seu bolso, Divinópolis. Atualize só com fonte conferida.
   numeros: valor em vigor de cada conta, com a data em "periodo". agenda: data "AAAA-MM-DD" ou "AAAA-MM" (sem dia marcado).
   noticias: só as que NÃO estão em EDICOES (as de lá entram sozinhas); mesmo formato dos itens das edições. */
const BOLSO = {
 "lead": "Ônibus, IPTU, água e combustível na cidade, e o que muda em 2027.",
 "numeros": [
  {"rotulo": "Passagem de ônibus", "valor": "R$ 6", "detalhe": "Em dinheiro. No cartão Divpass, R$ 5,50. Eram R$ 4,15 até o fim do subsídio da Prefeitura.", "fonte": "Agora Com Você", "url": "https://agoracomvoce.com.br/noticia/divinopolis-prepara-mudancas-no-transporte-coletivo-a-partir-de-2027", "periodo": "Desde 1º/5/2026"},
  {"rotulo": "Desconto no IPTU à vista", "valor": "8%", "detalhe": "Foi a regra de 2026, para quem pagou até 20 de fevereiro. Sem desconto, 10 de março ou até 10 parcelas.", "fonte": "Prefeitura de Divinópolis", "url": "https://www.divinopolis.mg.gov.br/portal/noticias/0/3/27007/iptu-2026-ja-pode-ser-emitido-pelos-canais-oficiais-do-municipio", "periodo": "IPTU 2026"},
  {"rotulo": "Conta de água em janeiro", "valor": "Sem alta", "detalhe": "O reajuste de 7,74% da Copasa não vale em Divinópolis, que é regulada pela Arismig. A agência deve atualizar a tarifa em 2027, sem percentual nem data definidos.", "fonte": "Portal G37", "url": "https://portalg37.com.br/divinopolis/divinopolis-nao-tera-aumento-de-774-na-conta-de-agua-e-esgoto-da-copasa-em-janeiro-de-2027/", "periodo": "Janeiro de 2027"},
  {"rotulo": "Gasolina comum, o litro", "valor": "R$ 6,09", "detalhe": "Preço médio na pesquisa da Agência Nacional do Petróleo.", "fonte": "ANP, via Tecnovix", "url": "https://tecnovix.com.br/dados/gasolina/mg", "periodo": "29/11 a 5/12/2026"}
 ],
 "agenda": [
  {"data": "2027-01-04", "rotulo": "4 jan 2027", "evento": "Bancos começam a aceitar o pagamento do IPVA 2027.", "fonte": "SEF-MG", "url": "https://www.fazenda.mg.gov.br/noticias/2026/2026.12.15_IPVA_2027/"},
  {"data": "2027-02", "rotulo": "fev 2027", "evento": "Novo reajuste da passagem de ônibus, segundo a prefeita Janete Aparecida (Avante). Ela rejeitou os R$ 8,30 em 29/12 e ainda não definiu o valor.", "fonte": "Prefeitura de Divinópolis", "url": "https://www.divinopolis.mg.gov.br/portal/noticias/0/3/29713/prefeita-janete-rejeita-reajuste-solicitado-pelas-empresas-de-onibus-e-repasse-de-subsidios-ao-consorcio-transoeste/"},
  {"data": "2027-02-15", "rotulo": "15 fev 2027", "evento": "Começam os vencimentos do IPVA 2027, pelo final da placa, em cota única ou três parcelas.", "fonte": "SEF-MG", "url": "https://www.fazenda.mg.gov.br/noticias/2026/2026.12.15_IPVA_2027/"}
 ],
 "noticias": [
  {"tag": "Combustível", "titulo": "Gasolina perde parte do desconto de imposto federal", "resumo": "O desconto caiu de R$ 0,89 para R$ 0,79 por litro em 1º de janeiro e vale até o dia 31. O etanol segue sem PIS e Cofins no período.", "angulo": "Se os postos repassarem tudo, o litro da gasolina comum sobe perto de 7 centavos.", "fonte": "Portal G37", "url": "https://portalg37.com.br/brasil/governo-lula-reduz-beneficio-tributario-da-gasolina-em-janeiro-e-motoristas-poderao-pagar-mais-pelo-combustivel/", "data": "2026-12-31"},
  {"tag": "Tarifas", "titulo": "Reajuste de 7,74% da Copasa não vale em Divinópolis", "resumo": "O aumento de janeiro foi aprovado pela Arsae-MG, agência do Estado. Desde 2024, a água e o esgoto de Divinópolis são regulados pela Arismig, uma agência de municípios.", "angulo": "A Arismig deve definir o reajuste da cidade ao longo de 2027.", "fonte": "Portal G37", "url": "https://portalg37.com.br/divinopolis/divinopolis-nao-tera-aumento-de-774-na-conta-de-agua-e-esgoto-da-copasa-em-janeiro-de-2027/", "data": "2026-12-28"},
  {"tag": "Ônibus", "titulo": "Prefeita prevê nova alta da passagem em fevereiro", "resumo": "Janete Aparecida (Avante) diz que o reajuste é anual e que o valor será sugerido pelo Conselho Municipal de Trânsito. A Prefeitura não pretende voltar a pagar subsídio.", "angulo": "A passagem já subiu de R$ 4,15 para até R$ 6 em maio.", "fonte": "Portal MPA", "url": "https://www.sistemampa.com.br/noticias/divinopolis/passaginha-pode-subir-em-2027-janete-aponta-novo-reajuste-para-fevereiro-em-divinopolis/", "data": "2026-12-04"}
 ]
};
