import { CadastroEmpregado } from './/components/empregado/CadastroEmpregado'
import { useCadastroEmpregado } from './components/empregado/useCadastroEmpregado';
import './App.css';

function App() {
  const {
    formData,
    dados,
    handleChange,
    gravar,
    editar,
    excluir,
    kafka,
  } = useCadastroEmpregado();

  return (
    <div className="App">
      <h2>Cadastro de Empregado</h2>
      <h5>Sistema desenvolvido para demonstrar as habilidades necessárias para o projeto da jadlog</h5>
      <CadastroEmpregado
        formData={formData}
        dados={dados}

        handleChange={handleChange}
        gravar={gravar}
        editar={editar}
        excluir={excluir}
        kafka={kafka}
      />
    </div>
  );
}

export default App;
