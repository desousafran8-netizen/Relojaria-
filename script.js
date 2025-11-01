function abrirMenu(num) {
  document.querySelectorAll('.conteudo').forEach(div => div.style.display = 'none');
  document.getElementById('menu' + num).style.display = 'block';
}

// MENU 1
function salvarCliente() {
  const nome = document.getElementById("nomeCliente").value;
  const end = document.getElementById("enderecoCliente").value;
  const contato = document.getElementById("contatoCliente").value;
  const produto = document.getElementById("produtoCliente").value;
  const desc = document.getElementById("descricaoCliente").value;

  const nota = `
  RELOJARIA PATOENSE
  Endereço: Rua 7 de setembro, 72 - Centro
  Cidade: São João dos Patos - MA
  Tel: (99)98120-2820

  Cliente: ${nome}
  Endereço: ${end}
  Contato: ${contato}

  Produto: ${produto}
  Descrição: ${desc}

  Data: ${new Date().toLocaleDateString()}
  Hora: ${new Date().toLocaleTimeString()}

  Assinatura: ________________________

  Obrigado pela preferência, volte sempre!
  `;

  imprimirTexto(nota);
}

// MENU 2
function imprimirNota() {
  const nome = document.getElementById("nomeNota").value;
  const cpf = document.getElementById("cpfNota").value;
  const end = document.getElementById("enderecoNota").value;
  const cidade = document.getElementById("cidadeNota").value;
  const qtd = document.getElementById("qtdNota").value;
  const desc = document.getElementById("descNota").value;
  const valor = document.getElementById("valorNota").value;
  const total = document.getElementById("totalNota").value;
  const pg = document.getElementById("pagamentoNota").value;
  const data = document.getElementById("dataNota").value;
  const hora = document.getElementById("horaNota").value;
  const obs = document.getElementById("obsNota").value;

  const texto = `
RELOJARIA PATOENSE
Endereço: Rua 7 de setembro, 72 - Centro
Cidade: São João dos Patos - MA
Tel:(99)98120-2820

Cliente: ${nome}
CPF/CNPJ: ${cpf}
Endereço: ${end}
Cidade/UF: ${cidade}

Qtde: ${qtd}
Produto: ${desc}
Valor Unit: R$ ${valor}
Total: R$ ${total}

Forma de Pagamento: ${pg}
Data da Venda: ${data} ${hora}

Observações: ${obs}

Assinatura: ___________________________

Obrigado pela preferência, volte sempre!
  `;

  imprimirTexto(texto);
}

function imprimirTexto(conteudo) {
  const janela = window.open('', '', 'width=400,height=600');
  janela.document.write('<pre>' + conteudo + '</pre>');
  janela.print();
  janela.close();
}

// Preenche data/hora atuais automaticamente
window.onload = function() {
  const agora = new Date();
  document.getElementById("dataNota").value = agora.toISOString().split('T')[0];
  document.getElementById("horaNota").value = agora.toTimeString().split(':').slice(0,2).join(':');
};
