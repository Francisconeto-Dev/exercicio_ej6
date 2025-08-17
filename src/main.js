const alunos = [
  { nome: 'Ana', nota: 8 },
  { nome: 'João', nota: 6 },
  { nome: 'Maria', nota: 9 },
  { nome: 'Pedro', nota: 7 },
  { nome: 'Lucas', nota: 5 },
  { nome: 'Carla', nota: 10 },
  { nome: 'Fernanda', nota: 4 }
];

const aprovados = (lista) => {
  lista.filter((aluno) => aluno.nota >= 6);
  return lista.filter((aluno) => aluno.nota >= 6);
};

console.log(aprovados(alunos));
