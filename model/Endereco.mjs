export class Endereco {
  constructor({ id = null, contatoId, cep, logradouro, numero, complemento = '', bairro, cidade, uf }) {
    this.id = id ?? crypto.randomUUID();
    this.contatoId = contatoId;
    this.cep = cep;
    this.logradouro = logradouro;
    this.numero = numero;
    this.complemento = complemento;
    this.bairro = bairro;
    this.cidade = cidade;
    this.uf = uf;
  }
  static validar(dados) {
    const erros = [];
    if (!dados.cep?.trim()) erros.push('CEP é obrigatório');
    if (!dados.logradouro?.trim()) erros.push('Logradouro é obrigatório');
    if (!dados.numero?.trim()) erros.push('Número é obrigatório');
    if (!dados.cidade?.trim()) erros.push('Cidade é obrigatória');
    if (!dados.uf?.trim()) erros.push('UF é obrigatória');
    return erros;
  }
}
