const usuarios = [
  { nome: "Ana", idade: 20, ativo: true, compras: [100, 50, 25] },
  { nome: "Bruno", idade: 17, ativo: false, compras: [30, 20] },
  { nome: "Carlos", idade: 32, ativo: true, compras: [200, 150, 50, 100] },
  { nome: "Diana", idade: 25, ativo: true, compras: [] },
  { nome: "Eduardo", idade: 15, ativo: false, compras: [10] }
];

soma = 175
valor = 0

/* 

Parte 1 — Total de Compras por Usuário
Utilizando arrow functions, calcule o valor total de compras de cada usuário.

Resultado esperado:

Ana: total = 175
Bruno: total = 50
Carlos: total = 500
Diana: total = 0
Eduardo: total = 10 

*/

const totalCompras = () => {
    usuarios.forEach(usuario => {

        const total = usuario.compras.reduce((soma, valor) => soma + valor, 0)

        console.log(`${usuario.nome}: total = ${total}`)
    })
}

totalCompras()

/* 

Parte 2 — Usuários Ativos

Utilizando arrow functions, filtre apenas os usuários que estão ativos.

Resultado esperado:

Ana
Carlos
Diana

*/

const usuariosAtivos = () => {
    usuarios.forEach((usuario) => {
        if (usuario.ativo === true) {
            console.log(`Nome: ${usuario.nome}`);
        }
    });
}

usuariosAtivos();

/*

Parte 3 — Usuários Maiores de Idade
Liste apenas usuários com idade >= 18

*/

const maiorDeIdade = () => {
    usuarios.forEach((usuario) => {
    if(usuario.idade >= 18){
        console.log(`Nome: ${usuario.nome}, Idade: ${usuario.idade}`)
        }
    });
}

maiorDeIdade()

/*

Parte 4 — Usuário com Maior Volume de Compras
Determine qual usuário possui o maior total de compras.

Resultado esperado (aproximado):

Usuário com maior volume: Carlos
Total: 500

*/

const MaiorVolumeCompras = () => {
    let maior = 0
    let nomeUsuario = ""

    usuarios.forEach((usuario) => {

        let totalCompras = usuario.compras.reduce((soma, valor) => {
            return soma + valor
        }, 0)

        if (totalCompras > maior) {
            maior = totalCompras
            nomeUsuario = usuario.nome
        }
    })

   console.log(`Maior volume de compras: ${nomeUsuario} - ${maior}`)
}

MaiorVolumeCompras()

console.log("5" + 2); // concatenou
console.log("5" - 2); // subtraiu
console.log(true + 1); // somou, fez o true equivaler ao valor 1
console.log(false == 0); // retornou true
console.log(false === 0); // retornou false

/*

const pessoa = {
  nome: "Maria",
  falar: function(){
    console.log(this.nome);
  }
};

pessoa.falar();

const pessoa = {
  nome: "Maria",
  falar: () => {
    console.log(this.nome);
  }
};

pessoa.falar();

*/

// A primeira função funciona, ela aponta para o próprio obejeto "Maria".
// Já na segunda função o Arrow Function não aponta para o proprio objeto oque resulta em um retorno do tipo Indefinido

/*
Parte 7 — Desafio Final
Crie uma função chamada gerarRelatorio.

Ela deve retornar um objeto contendo:

{
 totalUsuarios: X,
 usuariosAtivos: X,
 usuariosInativos: X,
 mediaIdade: X,
 maiorComprador: "nome"
}
*/

const gerarRelatorio = () => {

    let totalUsuarios = usuarios.length;
    let usuarioAtivo = 0;
    let usuarioInativo = 0;
    let somaIdade = 0;

    let maiorValorCompras = 0;
    let maiorComprador = "";

    usuarios.forEach(usuario => {

        // usuários ativos
        if(usuario.ativo){
            usuarioAtivo++;
        } else {
            usuarioInativo++;
        }

        // soma idade
        somaIdade += usuario.idade;

        // soma compras do usuário
        let totalCompras = 0;
        usuario.compras.forEach(compra => {
            totalCompras += compra;
        });

        // verifica maior comprador
        if(totalCompras > maiorValorCompras){
            maiorValorCompras = totalCompras;
            maiorComprador = usuario.nome;
        }

    });

    let mediaIdade = somaIdade / totalUsuarios;

    return {
        totalUsuarios: totalUsuarios,
        usuariosAtivos: usuarioAtivo,
        usuariosInativos: usuarioInativo,
        mediaIdade: mediaIdade,
        maiorComprador: maiorComprador
    };
}

console.log(gerarRelatorio());

/*

Desafio Extra (para quem terminar antes)
Implemente uma função que retorne:

o usuário mais jovem
o usuário mais velho
o valor médio das compras por usuário
Utilizando arrow functions e métodos de array.

*/

const desafioExtra = () => {

    let usuarioMaisJovem = usuarios[0];
    let usuarioMaisVelho = usuarios[0];
    let totalComprasUsuario = 0;
    let totalItensComprados = 0;

    usuarios.forEach(usuario => {

        // Mais jovem
        if(usuario.idade < usuarioMaisJovem.idade){
            usuarioMaisJovem = usuario;
        }

        // Mais velho
        if(usuario.idade > usuarioMaisVelho.idade){
            usuarioMaisVelho = usuario;
        }

        // Somar total de compras
        totalComprasUsuario += usuario.compras.length;

        // Somar valores das compras
        totalItensComprados += usuario.compras.reduce((soma, valor) => soma + valor, 0);
    });

    let mediaComprasUsuario = totalItensComprados / totalComprasUsuario;

    console.log("Usuário mais jovem:", usuarioMaisJovem.nome);
    console.log("Usuário mais velho:", usuarioMaisVelho.nome);
    console.log("Média das compras:", mediaComprasUsuario);
}


