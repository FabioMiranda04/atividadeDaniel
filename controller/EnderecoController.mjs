import { EnderecoService } from '../service/EnderecoService.mjs';

const svc = new EnderecoService();
let contatoAtivo = null;

export function verEnderecos(contatoId, contatoNome) {
  contatoAtivo = contatoId;
  const secao = document.getElementById('secao-enderecos');
  secao.classList.remove('d-none');
  document.getElementById('form-endereco').dataset.contatoId = contatoId;
  
  if (contatoNome) {
      document.getElementById('titulo-enderecos').innerHTML = `Endereços de <span class="text-primary">${contatoNome}</span>`;
  }
  
  renderEnderecos();
  secao.scrollIntoView({ behavior: 'smooth' });
}

export function renderEnderecos() {
  const lista = svc.listarPorContato(contatoAtivo);
  const tbody = document.getElementById('tbl-enderecos');
  
  if (lista.length === 0) {
      tbody.innerHTML = `<tr><td colspan="6" class="text-center text-muted py-4">Nenhum endereço cadastrado para este contato.</td></tr>`;
      return;
  }
  
  tbody.innerHTML = lista.map(e => `
    <tr>
      <td class="fw-semibold">${e.cep}</td>
      <td>${e.logradouro}, ${e.numero} ${e.complemento ? ' - ' + e.complemento : ''}</td>
      <td>${e.bairro || '-'}</td>
      <td>${e.cidade}</td>
      <td><span class="badge bg-secondary">${e.uf}</span></td>
      <td class="text-end">
        <button class="btn-action-pill danger" onclick="excluirEndereco('${e.id}')" title="Excluir">
          <i class="fas fa-trash"></i> Excluir
        </button>
      </td>
    </tr>`
  ).join('');
}

export function salvarEndereco(form) {
  const dados = Object.fromEntries(new FormData(form));
  try {
    svc.salvar(contatoAtivo, dados);
    form.reset();
    renderEnderecos();
    
    // Forçar também a re-renderização da tabela principal para atualizar a qtd de endereços
    if (window.renderTabela) window.renderTabela();
    
  } catch (e) {
    alert(e.message);
  }
}

export function excluirEndereco(enderecoId) {
  if (!confirm('Confirma a exclusão deste endereço?')) return;
  svc.excluir(contatoAtivo, enderecoId);
  renderEnderecos();
  
  // Forçar também a re-renderização da tabela principal para atualizar a qtd de endereços
  if (window.renderTabela) window.renderTabela();
}
