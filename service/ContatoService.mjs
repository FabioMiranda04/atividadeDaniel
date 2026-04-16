import { Contato } from '../model/Contato.mjs';

const KEY = 'contatos';

export class ContatoService {
  listar() {
    const dados = localStorage.getItem(KEY);
    return dados ? JSON.parse(dados) : [];
  }
  buscarPorId(id) {
    return this.listar().find(c => c.id === id) ?? null;
  }
  salvar(dados) {
    const erros = Contato.validar(dados);
    if (erros.length) throw new Error(erros.join(' | '));
    const lista = this.listar();
    const contato = new Contato(dados);
    lista.push(contato);
    localStorage.setItem(KEY, JSON.stringify(lista));
    return contato;
  }
  atualizar(id, dados) {
    const erros = Contato.validar(dados);
    if (erros.length) throw new Error(erros.join(' | '));
    const lista = this.listar().map(c => c.id === id ? { ...c, ...dados, id } : c);
    localStorage.setItem(KEY, JSON.stringify(lista));
  }
  excluir(id) {
    const lista = this.listar().filter(c => c.id !== id);
    localStorage.setItem(KEY, JSON.stringify(lista));
  }
}
