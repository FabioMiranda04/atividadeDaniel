export class Contato {
  constructor({ id = null, nome, email, telefone, enderecos = [] }) {
    this.id = id ?? crypto.randomUUID();
    this.nome = nome;
    this.email = email;
    this.telefone = telefone;
    this.enderecos = enderecos;
    this.criadoEm = new Date().toISOString();
  }
  static validar(dados) {
    const erros = [];
    if (!dados.nome?.trim()) erros.push('Nome é obrigatório');
    if (!dados.email?.trim()) erros.push('E-mail é obrigatório');
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(dados.email)) erros.push('E-mail inválido');
    return erros;
  }
}
