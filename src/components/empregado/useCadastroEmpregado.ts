import { useEffect, useState } from 'react';
import { Empregado } from './empregado';
import { formatarCPF } from '../../utils/util'
import { validarCPF } from '../../utils/util'
import { HttpService } from '../../core/http.service';

export function useCadastroEmpregado() {
  const [formData, setFormData] = useState<Empregado>({
    id: '',
    nome: '',
    cpf: '',
    sexo: '',
    idade: '',
  });

  const http = new HttpService();

  const [dados, setDados] = useState<Empregado[]>([]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    const novoValor = name === 'cpf' ? formatarCPF(value) : value;
    setFormData((prev) => ({ ...prev, [name]: novoValor }));
  };



  useEffect(() => {
    carregarDados();
    limparFomulario();
  }, []);


  const carregarDados = async () => {
    http.get('v1/empregado/listar').then(e => {
      setDados(e);
    });
  }

  function limparFomulario() {
    setFormData({ id: '', nome: '', cpf: '', sexo: '', idade: '' });
  }


  const gravar = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!validarCPF(formData.cpf)) return alert('CPF inválido!');

    http.post('v1/empregado/salvar', formData).then(e => {
      carregarDados();
      limparFomulario();
    });



  };

  const editar = (index: number) => {
    setFormData(dados[index]);
  };

  const excluir = async (empregado: Empregado) => {
    http.delete('v1/empregado/excluir', empregado).then(e => {
      carregarDados();
      limparFomulario();
      alert('Empregado excluido com sucesso');
    });

  };


  const kafka = async (empregado: Empregado) => {
    http.post('v1/empregado/kafka', empregado).then(e => {
      alert('CPF ' + e.cpf + ' enviado para o kafka');
    });
  };

  return {
    formData,
    dados,
    handleChange,
    gravar,
    editar,
    excluir,
    kafka,
  };
}
