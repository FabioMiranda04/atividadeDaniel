import {
  renderTabela, salvarContato,
  editarContato, excluirContato
} from './controller/ContatoController.mjs';
import {
  verEnderecos, salvarEndereco, excluirEndereco
} from './controller/EnderecoController.mjs';

// Expõe funções globalmente (necessário pois HTML usa onclick="...")
Object.assign(window, {
  renderTabela,
  salvarContato,
  editarContato,
  excluirContato,
  verEnderecos,
  salvarEndereco,
  excluirEndereco
});

// Inicializa a tabela ao carregar
document.addEventListener('DOMContentLoaded', renderTabela);
