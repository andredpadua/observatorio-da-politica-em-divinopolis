/* Deputados e senadores da cidade: quem mora ou tem domicílio eleitoral aqui (com fonte), quem muda de casa e quem assume em 2027.
   Quem nasceu na cidade entra sozinho, pelos dados oficiais. Chave: casa-id do Observatório de Minas. */
const PARLAMENTARES = {
 mora: {
  "estaduais-28869": ["Mudou-se para Divinópolis, onde foi vereadora", "Estado de Minas", "https://www.em.com.br/politica/2026/10/7514695-divinopolis-vira-protagonista-da-politica-mineira.html"],
  "federais-160758": ["Vota em Divinópolis, cidade de que foi prefeito", "Itatiaia", "https://www.itatiaia.com.br/politica/eleicoes/eleicoes-2026-domingos-savio-vota-em-divinopolis-e-afirma-estar-tranquilo-com-campanha/"]
 },
 vai: {"federais-160758": "Eleito senador, assume em fevereiro de 2027", "estaduais-28869": "Eleita deputada federal, assume em fevereiro de 2027", "estaduais-28860": "Eleita deputada federal, assume em fevereiro de 2027", "estaduais-28862": "Eleito deputado federal, assume em fevereiro de 2027", "senadores-6337": "Governador eleito, deixa o Senado em janeiro de 2027"},
 novos: [
  {"nome": "Ana Elisa", "cargo": "Deputada federal", "partido": "PT", "votos": 524219, "liga": "Natural de Divinópolis", "fonte": "Estado de Minas", "url": "https://www.em.com.br/politica/2026/10/7514695-divinopolis-vira-protagonista-da-politica-mineira.html", "quando": "1º de fevereiro de 2027"},
  {"nome": "Gleide Andrade", "cargo": "Deputada federal", "partido": "PT", "votos": 130253, "liga": "Natural de Divinópolis", "fonte": "Estado de Minas", "url": "https://www.em.com.br/politica/2026/10/7514695-divinopolis-vira-protagonista-da-politica-mineira.html", "quando": "1º de fevereiro de 2027"},
  {"nome": "Gleidson Azevedo", "cargo": "Deputado federal", "partido": "Republicanos", "votos": 126248, "liga": "Ex-prefeito de Divinópolis", "fonte": "Estado de Minas", "url": "https://www.em.com.br/politica/2026/10/7514695-divinopolis-vira-protagonista-da-politica-mineira.html", "quando": "1º de fevereiro de 2027"}
 ]
};
