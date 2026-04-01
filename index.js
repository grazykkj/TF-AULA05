import fs from 'fs/promises';
import chalk from 'chalk';


async function main() {
  try {
    console.log(chalk.blue('Iniciando a atividade da Aula 05...'));


    

    try {
      await fs.access('./storage');
      console.log(chalk.yellow('A pasta storage já existe.'));
    } catch {
      await fs.mkdir('./storage');
      console.log(chalk.green('Pasta storage criada com sucesso.'));
    }

  
    

    const content = 'Aula 05 - Manipulação de arquivos com Node.js.\n\nArquivo criado com sucesso durante a atividade final.';

    // Escrevendo no arquivo
    await fs.writeFile('./storage/aula05.txt', content, 'utf8');
    console.log(chalk.green('Arquivo ./storage/aula05.txt criado com sucesso.'));

    // Lendo o conteúdo do arquivo
    const data = await fs.readFile('./storage/aula05.txt', 'utf8');
    console.log(chalk.blue('Conteúdo do arquivo lido:'));
    console.log(chalk.white(data));

    console.log(chalk.green('Atividade finalizada com sucesso!'));

  } catch (error) {
    console.error(chalk.red('Erro durante a execução:'), error);
  }
}

main();