export interface Categoria{
    id: number;
    nome: string;
}

export interface Produto{
    id: number;     
    nome: string;
    preco: number;
    quantidade: number;
    idcategoria: number;   
}

export const produtos:Produto[] = [
    { id: 1, nome: 'fone', preco: 10.99, quantidade: 5, idcategoria: 1 },
    { id: 2, nome: 'Teclado', preco: 19.99, quantidade: 3, idcategoria: 2 },  
]   

export function calcularValorTotalEstoque(lista:Produto[]): number {
    let total = 0;
    for (const produto of lista) {
        total += produto.preco * produto.quantidade;
    }
    return total;
}

export const valorTotalEstoque = calcularValorTotalEstoque(produtos);
console.log(valorTotalEstoque);
