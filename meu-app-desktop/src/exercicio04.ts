export interface Produto {
  id: number;
  nome: string;
  preco: number;
}

export function consultarProdutoBanco(id: number, lista: Produto[]): Promise<Produto> {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      const produtoEncontrado = lista.find((produto) => produto.id === id);

      if (produtoEncontrado) {
        resolve(produtoEncontrado);
      } else {
        reject(`Produto com ID ${id} não encontrado no banco de dados.`);
      }
    }, 1000); // 1000ms = 1 segundo de latência simulada
  });
}

export const listaDeProdutos: Produto[] = [
  { id: 1, nome: "Teclado Mecânico", preco: 250.0 },
  { id: 2, nome: "Mouse Gamer", preco: 120.0 },
  { id: 3, nome: "Monitor 24''", preco: 899.9 },
];

export async function testarConsulta(id: number) {
  console.log(`\nBuscando produto com ID ${id}...`);

  try {
    const produto = await consultarProdutoBanco(id, listaDeProdutos);
    console.log("✅ Produto encontrado:", produto);
  } catch (mensagemErro) {
    console.log("❌ Erro:", mensagemErro);
  }
}

export async function main() {
  await testarConsulta(2); // Caso de sucesso (existe na lista)
  await testarConsulta(99); // Caso de falha (não existe na lista)
}

main();

