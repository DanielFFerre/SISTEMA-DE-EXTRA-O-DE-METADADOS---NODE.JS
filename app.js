import fs from 'fs';
import chalk from 'chalk';

function extraiLinks(texto) {
    const regex = /\[([^\]]*)\]\((https?:\/\/[^$#\s].[^\s]*)\)/gm;
    const capturas = [...texto.matchAll(regex)];
    
    return capturas.map(match => ({
        nome: match[1],
        url: match[2]
    }));
}

async function pegaArquivo(caminhoDoArquivo) {
    try {
        const encoding = 'utf-8';
        const texto = await fs.promises.readFile(caminhoDoArquivo, encoding);
        
        const listaLinks = extraiLinks(texto);
        exibeResultado(listaLinks);
        
    } catch (erro) {
        console.error(chalk.bgRed(`Erro: Arquivo não encontrado neste caminho aqui: ${caminhoDoArquivo}`));
    }
}

function exibeResultado(lista) {
    if (lista.length === 0) {
        console.log(chalk.yellow("Nenhum link foi encontrado no arquivo."));
        return;
    }

    console.log(chalk.blue.bold("\n Aqui estão os links dentro do arquivo"));
    lista.forEach(item => {
        console.log(`${chalk.green('Referência:')} ${item.nome} | ${chalk.cyan('Link:')} ${item.url}`);
    });
}

pegaArquivo('./Projeto2_Arquivo.md');