import React from 'react';
import { Empregado } from './empregado';

interface Props {
  formData: Empregado;
  handleChange: (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => void;
  gravar: (e: React.FormEvent) => void;
  dados: Empregado[];
  editar: (index: number) => void;
  excluir: (empregado: Empregado) => void;
  kafka: (empregado: Empregado) => void;
}


export function CadastroEmpregado({ formData, handleChange, gravar, dados, editar, excluir, kafka }: Props) {
  return (
    <div>
    <form onSubmit={gravar}>
      <input name="nome" value={formData.nome} onChange={handleChange} placeholder="Nome" required />
      <input name="cpf" value={formData.cpf} onChange={handleChange} placeholder="CPF" maxLength={14} required />
      <select name="sexo" value={formData.sexo} onChange={handleChange} required>
        <option value="">-- Selecione --</option>
        <option value="Masculino">Masculino</option>
        <option value="Feminino">Feminino</option>
      </select>
      <input name="idade" value={formData.idade} onChange={handleChange} placeholder="Idade" required />
      <button type="submit">Salvar</button>
    </form>

    <table>
      <thead>
        <tr>
          <th>Nome</th>
          <th>CPF</th>
          <th>Sexo</th>
          <th>Idade</th>
          <th>Ações</th>
        </tr>
      </thead>
      <tbody>
      {dados.map((item, index) => (
        <tr key={index}>
          <td>{item.nome}</td>
          <td>{item.cpf}</td>
          <td>{item.sexo}</td>
          <td>{item.idade}</td>
          <td>
            <button onClick={() => editar(index)}>Editar</button>
            <button onClick={() => excluir(item)}>Excluir</button>
            <button onClick={() => kafka(item)}>Enviar</button>
          </td>
        </tr>
      ))}
      </tbody>
    </table>

    </div>

  );
}
