export interface Produto {
  nome: string;
  preco: number;
}

export function buscarProdutosPorTexto(lista: Produto[], termoBusca: string): Produto[] {
    if (!termoBusca.trim()) {
        return lista;
    }

    return lista.filter((produto) =>
    produto.nome.toLowerCase().includes(termoBusca.toLowerCase())

  );
}

export const produtos: Produto[] = [
  { nome: "Notebook", preco: 3500 },
  { nome: "Mouse sem fio", preco: 80 },
  { nome: "Teclado mecânico", preco: 250 },
  { nome: "Monitor 24 polegadas", preco: 900 },
];

export const termoBusca = "teclado";

export const resultado = buscarProdutosPorTexto(produtos, termoBusca);

console.log(resultado);

