import { ContatoService } from '../service/ContatoService.mjs';

const svc = new ContatoService();

export function renderTabela() {
  const tbody = document.getElementById('tbl-contatos');
  const lista = svc.listar();
  
  if (lista.length === 0) {
    tbody.innerHTML = `<tr><td colspan="7" class="text-center text-muted py-4">Nenhum contato cadastrado.</td></tr>`;
    return;
  }

  tbody.innerHTML = lista.map(c => {
    const qtdEnd = (c.enderecos || []).length;
    let priorityClass = 'red';
    let priorityText = qtdEnd;
    if (qtdEnd === 1) priorityClass = 'yellow';
    if (qtdEnd >= 2) priorityClass = 'blue';

    const shortId = c.id.split('-')[0].toUpperCase();

    return `
    <tr>
      <td class="text-muted fw-bold">${shortId}</td>
      <td class="fw-semibold">${c.nome}</td>
      <td>${c.email}</td>
      <td>${c.telefone || '-'}</td>
      <td><span class="badge-priority ${priorityClass}">${priorityText}</span></td>
      <td><span class="badge-status blue">Ativo</span></td>
      <td class="text-end">
        <button class="btn-action-pill" onclick="editarContato('${c.id}')" title="Editar">
          <i class="fas fa-pencil-alt"></i> Editar
        </button>
        <button class="btn-action-pill" onclick="verEnderecos('${c.id}', '${c.nome}')" title="Ver Endereços">
          <i class="fas fa-map-marker-alt"></i> Endereços
        </button>
        <button class="btn-action-pill danger ms-1" onclick="excluirContato('${c.id}')" title="Excluir">
          <i class="fas fa-trash"></i>
        </button>
      </td>
    </tr>`;
  }).join('');
}

export function salvarContato(form) {
  const dados = Object.fromEntries(new FormData(form));
  try {
    const id = form.dataset.editId;
    id ? svc.atualizar(id, dados) : svc.salvar(dados);
    
    form.reset();
    delete form.dataset.editId;
    
    // Esconder o form após salvar se for bootstrap
    const collapseEl = document.getElementById('collapseForm');
    if (collapseEl.classList.contains('show')) {
        const bsCollapse = bootstrap.Collapse.getInstance(collapseEl);
        if (bsCollapse) bsCollapse.hide();
    }
    
    renderTabela();
    mostrarAlerta('Contato salvo com sucesso!', 'success');
  } catch (e) {
    mostrarAlerta(e.message, 'danger');
  }
}

export function editarContato(id) {
  const c = svc.buscarPorId(id);
  if (!c) return;
  const form = document.getElementById('form-contato');
  form.nome.value = c.nome;
  form.email.value = c.email;
  form.telefone.value = c.telefone;
  form.dataset.editId = id;
  
  // Abrir o form
  const collapseEl = document.getElementById('collapseForm');
  if (!collapseEl.classList.contains('show')) {
      const bsCollapse = new bootstrap.Collapse(collapseEl);
      bsCollapse.show();
  }
  
  form.scrollIntoView({ behavior: 'smooth' });
}

export function excluirContato(id) {
  if (!confirm('Confirma a exclusão deste contato? Todos os endereços vinculados também serão removidos.')) return;
  svc.excluir(id);
  renderTabela();
  
  // Ocultar area de endereço caso o contato ativo deletado estava sendo exibido
  document.getElementById('secao-enderecos').classList.add('d-none');
}

function mostrarAlerta(msg, tipo) {
  const div = document.getElementById('alerta');
  div.className = `alert alert-${tipo} shadow-sm`;
  div.innerHTML = `<i class="fas fa-info-circle me-2"></i> ${msg}`;
  div.classList.remove('d-none');
  setTimeout(() => div.classList.add('d-none'), 3500);
}
