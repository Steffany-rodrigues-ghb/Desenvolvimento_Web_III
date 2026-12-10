const express = require('express');
const app = express();

app.use(express.json());

let clientes = [
  { id: 1, nome: 'joao silva', email: 'joao@email.com', telefone: '11999999999', ativo: true }
];

let categorias = [
  { id: 1, nome: 'eletronicos', descricao: 'produtos eletronicos em geral' }
];

let fornecedores = [
  { id: 1, razao_social: 'empresa ltda', cnpj: '12345678000199', contato: '1133334444' }
];

let produtos = [];

app.get('/clientes', (req, res) => {
  res.json(clientes);
});

app.get('/clientes/:id', (req, res) => {
  const id_cliente = parseInt(req.params.id);
  const cliente_encontrado = clientes.find(c => c.id === id_cliente);
  if (!cliente_encontrado) {
    return res.status(404).json({ erro: 'cliente nao encontrado' });
  }
  res.json(cliente_encontrado);
});

app.post('/clientes', (req, res) => {
  const { nome, email, telefone, ativo } = req.body;
  if (!nome || !email || !telefone || ativo === undefined) {
    return res.status(400).json({ erro: 'campos obrigatorios faltando' });
  }
  const email_existe = clientes.some(c => c.email === email);
  if (email_existe) {
    return res.status(409).json({ erro: 'email ja cadastrado' });
  }
  const novo_id = clientes.length > 0 ? clientes[clientes.length - 1].id + 1 : 1;
  const novo_cliente = { id: novo_id, nome, email, telefone, ativo };
  clientes.push(novo_cliente);
  res.status(201).json(novo_cliente);
});

app.put('/clientes/:id', (req, res) => {
  const id_cliente = parseInt(req.params.id);
  const index_cliente = clientes.findIndex(c => c.id === id_cliente);
  if (index_cliente === -1) {
    return res.status(404).json({ erro: 'cliente nao encontrado' });
  }
  const { nome, email, telefone, ativo } = req.body;
  if (!nome || !email || !telefone || ativo === undefined) {
    return res.status(400).json({ erro: 'campos obrigatorios faltando' });
  }
  clientes[index_cliente] = { id: id_cliente, nome, email, telefone, ativo };
  res.json(clientes[index_cliente]);
});

app.delete('/clientes/:id', (req, res) => {
  const id_cliente = parseInt(req.params.id);
  const index_cliente = clientes.findIndex(c => c.id === id_cliente);
  if (index_cliente === -1) {
    return res.status(404).json({ erro: 'cliente nao encontrado' });
  }
  clientes.splice(index_cliente, 1);
  res.status(204).send();
});

app.get('/categorias', (req, res) => {
  res.json(categorias);
});

app.get('/categorias/:id', (req, res) => {
  const id_categoria = parseInt(req.params.id);
  const categoria_encontrada = categorias.find(c => c.id === id_categoria);
  if (!categoria_encontrada) {
    return res.status(404).json({ erro: 'categoria nao encontrada' });
  }
  res.json(categoria_encontrada);
});

app.post('/categorias', (req, res) => {
  const { nome, descricao } = req.body;
  if (!nome || !descricao) {
    return res.status(400).json({ erro: 'campos obrigatorios faltando' });
  }
  const novo_id = categorias.length > 0 ? categorias[categorias.length - 1].id + 1 : 1;
  const nova_categoria = { id: novo_id, nome, descricao };
  categorias.push(nova_categoria);
  res.status(201).json(nova_categoria);
});

app.put('/categorias/:id', (req, res) => {
  const id_categoria = parseInt(req.params.id);
  const index_categoria = categorias.findIndex(c => c.id === id_categoria);
  if (index_categoria === -1) {
    return res.status(404).json({ erro: 'categoria nao encontrada' });
  }
  const { nome, descricao } = req.body;
  if (!nome || !descricao) {
    return res.status(400).json({ erro: 'campos obrigatorios faltando' });
  }
  categorias[index_categoria] = { id: id_categoria, nome, descricao };
  res.json(categorias[index_categoria]);
});

app.delete('/categorias/:id', (req, res) => {
  const id_categoria = parseInt(req.params.id);
  const index_categoria = categorias.findIndex(c => c.id === id_categoria);
  if (index_categoria === -1) {
    return res.status(404).json({ erro: 'categoria nao encontrada' });
  }
  categorias.splice(index_categoria, 1);
  res.status(204).send();
});

app.post('/produtos', (req, res) => {
  const { nome, preco, categoria_id } = req.body;
  if (!nome || !preco || !categoria_id) {
    return res.status(400).json({ erro: 'campos obrigatorios faltando' });
  }
  const categoria_existe = categorias.some(c => c.id === categoria_id);
  if (!categoria_existe) {
    return res.status(400).json({ erro: 'categoria informada nao existe' });
  }
  const novo_id = produtos.length > 0 ? produtos[produtos.length - 1].id + 1 : 1;
  const novo_produto = { id: novo_id, nome, preco, categoria_id };
  produtos.push(novo_produto);
  res.status(201).json(novo_produto);
});

app.get('/fornecedores', (req, res) => {
  res.json(fornecedores);
});

app.get('/fornecedores/:id', (req, res) => {
  const id_fornecedor = parseInt(req.params.id);
  const fornecedor_encontrado = fornecedores.find(f => f.id === id_fornecedor);
  if (!fornecedor_encontrado) {
    return res.status(404).json({ erro: 'fornecedor nao encontrado' });
  }
  res.json(fornecedor_encontrado);
});

app.post('/fornecedores', (req, res) => {
  const { razao_social, cnpj, contato } = req.body;
  if (!razao_social || !cnpj || !contato) {
    return res.status(400).json({ erro: 'campos obrigatorios faltando' });
  }
  if (cnpj.length !== 14) {
    return res.status(400).json({ erro: 'cnpj deve ter 14 caracteres' });
  }
  const novo_id = fornecedores.length > 0 ? fornecedores[fornecedores.length - 1].id + 1 : 1;
  const novo_fornecedor = { id: novo_id, razao_social, cnpj, contato };
  fornecedores.push(novo_fornecedor);
  res.status(201).json(novo_fornecedor);
});

app.put('/fornecedores/:id', (req, res) => {
  const id_fornecedor = parseInt(req.params.id);
  const index_fornecedor = fornecedores.findIndex(f => f.id === id_fornecedor);
  if (index_fornecedor === -1) {
    return res.status(404).json({ erro: 'fornecedor nao encontrado' });
  }
  const { razao_social, cnpj, contato } = req.body;
  if (!razao_social || !cnpj || !contato) {
    return res.status(400).json({ erro: 'campos obrigatorios faltando' });
  }
  if (cnpj.length !== 14) {
    return res.status(400).json({ erro: 'cnpj deve ter 14 caracteres' });
  }
  fornecedores[index_fornecedor] = { id: id_fornecedor, razao_social, cnpj, contato };
  res.json(fornecedores[index_fornecedor]);
});

app.delete('/fornecedores/:id', (req, res) => {
  const id_fornecedor = parseInt(req.params.id);
  const index_fornecedor = fornecedores.findIndex(f => f.id === id_fornecedor);
  if (index_fornecedor === -1) {
    return res.status(404).json({ erro: 'fornecedor nao encontrado' });
  }
  fornecedores.splice(index_fornecedor, 1);
  res.status(204).send();
});

app.listen(3000, () => {
  console.log('servidor rodando na porta 3000');
});
