import readlineSync from "readline-sync";
import chalk from "chalk";

const personagens = [
  { nome: "Mario", velocidade: 4, manobrabilidade: 3, poder: 3, pontos: 0 },
  { nome: "Peach", velocidade: 3, manobrabilidade: 4, poder: 2, pontos: 0 },
  { nome: "Yoshi", velocidade: 2, manobrabilidade: 4, poder: 3, pontos: 0 },
  { nome: "Bowser", velocidade: 5, manobrabilidade: 2, poder: 5, pontos: 0 },
  { nome: "Luigi", velocidade: 3, manobrabilidade: 4, poder: 4, pontos: 0 },
  { nome: "Donkey Kong", velocidade: 2, manobrabilidade: 2, poder: 5, pontos: 0 },
];

function escolherPersonagem(jogador) {
  console.log(chalk.yellow(`\n🎮 Escolha o personagem do ${jogador} 🍄`));

  personagens.forEach((p, i) => {
    console.log(`${i + 1}. ${p.nome} (Vel: ${p.velocidade}, Man: ${p.manobrabilidade}, Pod: ${p.poder})`);
  });

  let escolha;
  do {
    escolha = readlineSync.questionInt("Digite o número do personagem: ");
  } while (escolha < 1 || escolha > personagens.length);

  return { ...personagens[escolha - 1] };
}

async function rollDice() {
  return Math.floor(Math.random() * 6) + 1;
}

async function getRandomBlock() {
  const random = Math.random();
  if (random < 0.33) return "Reta";
  if (random < 0.66) return "Curva";
  return "Confronto";
}

async function logRollResult(CharacterName, block, diceResult, attribute) {
  console.log(`${CharacterName} 🎲 rolou um dado de ${block} ${diceResult} + ${attribute} = ${diceResult + attribute}`);
}

function getRandomAttack() {
  const attacks = [
    { nome: "Casco 🐢", dano: 1 },
    { nome: "Bomba 💣", dano: 2 },
  ];
  return attacks[Math.floor(Math.random() * attacks.length)];
}

function getTurboBonus() {
  return Math.random() < 0.4;
}

async function playRaceEngine(character1, character2) {
  for (let round = 1; round <= 5; round++) {
    console.log(chalk.cyanBright(`\n🏁🚨 Início da rodada ${round}!\n`));

    const block = await getRandomBlock();
    console.log(chalk.magentaBright(`🛣️ Bloco sorteado: ${block}\n`));

    const diceResult1 = await rollDice();
    const diceResult2 = await rollDice();

    let totalTestSkill1 = 0;
    let totalTestSkill2 = 0;

    if (block === "Reta") {
      totalTestSkill1 = character1.velocidade + diceResult1;
      totalTestSkill2 = character2.velocidade + diceResult2;

      await logRollResult(character1.nome, "velocidade", diceResult1, character1.velocidade);
      await logRollResult(character2.nome, "velocidade", diceResult2, character2.velocidade);
    } 
    else if (block === "Curva") {
      totalTestSkill1 = character1.manobrabilidade + diceResult1;
      totalTestSkill2 = character2.manobrabilidade + diceResult2;

      await logRollResult(character1.nome, "manobrabilidade", diceResult1, character1.manobrabilidade);
      await logRollResult(character2.nome, "manobrabilidade", diceResult2, character2.manobrabilidade);
    } 
    else if (block === "Confronto") {
      console.log(chalk.redBright(`\n⚔️ Confronto entre ${character1.nome} e ${character2.nome}!`));

      const powerResult1 = character1.poder + diceResult1;
      const powerResult2 = character2.poder + diceResult2;

      await logRollResult(character1.nome, "poder", diceResult1, character1.poder);
      await logRollResult(character2.nome, "poder", diceResult2, character2.poder);

      if (powerResult1 > powerResult2) {
        const ataque = getRandomAttack();
        const dano = Math.min(ataque.dano, character2.pontos);
        character2.pontos -= dano;
        console.log(chalk.red(`💥 ${character1.nome} usou ${ataque.nome}! ${character2.nome} perdeu ${dano} ponto(s)!`));

        if (getTurboBonus()) {
          character1.pontos++;
          console.log(chalk.green(`⚡ ${character1.nome} ganhou um TURBO! (+1 ponto)`));
        }

      } else if (powerResult2 > powerResult1) {
        const ataque = getRandomAttack();
        const dano = Math.min(ataque.dano, character1.pontos);
        character1.pontos -= dano;
        console.log(chalk.red(`💥 ${character2.nome} usou ${ataque.nome}! ${character1.nome} perdeu ${dano} ponto(s)!`));

        if (getTurboBonus()) {
          character2.pontos++;
          console.log(chalk.green(`⚡ ${character2.nome} ganhou um TURBO! (+1 ponto)`));
        }

      } else {
        console.log(chalk.gray("🤝 Empate no confronto! Ninguém perde pontos.\n"));
      }
    }

    if (totalTestSkill1 > totalTestSkill2) {
      console.log(chalk.greenBright(`🏆 ${character1.nome} marcou um ponto!\n`));
      character1.pontos++;
    } else if (totalTestSkill2 > totalTestSkill1) {
      console.log(chalk.greenBright(`🏆 ${character2.nome} marcou um ponto!\n`));
      character2.pontos++;
    }

    console.log(chalk.gray("----------------------------------------\n"));
  }
}

async function declareWinner(character1, character2) {
  console.log(chalk.yellowBright(`\n🏁🚨 Fim da corrida entre ${character1.nome} e ${character2.nome}!\n`));
  console.log(chalk.whiteBright(`📊 Placar final: ${character1.nome}: ${character1.pontos} x ${character2.pontos}: ${character2.nome}\n`));

  if (character1.pontos > character2.pontos) {
    console.log(chalk.greenBright(`🏆 ${character1.nome} é o grande vencedor!\n`));
  } else if (character2.pontos > character1.pontos) {
    console.log(chalk.greenBright(`🏆 ${character2.nome} é o grande vencedor!\n`));
  } else {
    console.log(chalk.gray(`🤝 A corrida terminou em empate!\n`));
  }
}

(async function main() {
  console.log(chalk.blue.bold(`🏎️ Bem-vindo ao simulador de corridas do Mario Kart!`));

  const player1 = escolherPersonagem("Jogador 1");
  const player2 = escolherPersonagem("Jogador 2");

  console.log(chalk.blueBright(`\n🏁 Corrida entre ${player1.nome} e ${player2.nome} está prestes a começar!\n`));

  await playRaceEngine(player1, player2);
  await declareWinner(player1, player2);
})();
