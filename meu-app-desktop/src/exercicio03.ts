export interface ProdutoCadastro {
    nome: string;
    preco: number;
    quantidade: number;
    idCategoria: number;
}

export interface ErrosProduto {
    nome?: string;
    preco?: string;
    quantidade?: string;
}

export interface ResultadoValidacao {
    valido: boolean;
    erros: ErrosProduto;
}

export function validarCadastroProduto(dados: ProdutoCadastro): ResultadoValidacao {
    const erros: ErrosProduto = {};
    if (!dados.nome || dados.nome.trim().length < 3) {
        erros.nome = "O nome não pode estar vazio e deve ter no mínimo 3 caracteres.";
    }

    if (dados.preco <= 0) {
        erros.preco = "O preço deve ser maior que zero.";
    }

    if (dados.quantidade < 0) {
        erros.quantidade = "A quantidade não pode ser negativa.";
    }

    return {
        valido: Object.keys(erros).length === 0,
        erros: erros


    };
}

// Exemplo 1: dados válidos
export const produto1: ProdutoCadastro = {
    nome: "Notebook Dell",
    preco: 3500,
    quantidade: 10,
    idCategoria: 1
};

export const resultado1 = validarCadastroProduto(produto1);
console.log(resultado1);
// { valido: true, erros: {} }

// Exemplo 2: nome inválido (menos de 3 caracteres)
export const produto2: ProdutoCadastro = {
    nome: "PC",
    preco: 2000,
    quantidade: 5,
    idCategoria: 2
};

export const resultado2 = validarCadastroProduto(produto2);
console.log(resultado2);
// { valido: false, erros: { nome: "O nome não pode estar vazio e deve ter no mínimo 3 caracteres." } }

