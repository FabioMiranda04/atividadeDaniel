import { Endereco } from '../model/Endereco.mjs';

const KEY = 'contatos';

export class EnderecoService {
  #getContatos() {
    return JSON.parse(localStorage.getItem(KEY) ?? '[]');
  }
  listarPorContato(contatoId) {
    const contato = this.#getContatos().find(c => c.id === contatoId);
    return contato?.enderecos ?? [];
  }
  salvar(contatoId, dados) {
    const erros = Endereco.validar(dados);
    if (erros.length) throw new Error(erros.join(' | '));
    const lista = this.#getContatos();
    const idx = lista.findIndex(c => c.id === contatoId);
    if (idx === -1) throw new Error('Contato não encontrado');
    const endereco = new Endereco({ ...dados, contatoId });
    lista[idx].enderecos = [...(lista[idx].enderecos ?? []), endereco];
    localStorage.setItem(KEY, JSON.stringify(lista));
    return endereco;
  }
  excluir(contatoId, enderecoId) {
    const lista = this.#getContatos();
    const idx = lista.findIndex(c => c.id === contatoId);
    if (idx === -1) return;
    lista[idx].enderecos = lista[idx].enderecos.filter(e => e.id !== enderecoId);
    localStorage.setItem(KEY, JSON.stringify(lista));
  }
}
