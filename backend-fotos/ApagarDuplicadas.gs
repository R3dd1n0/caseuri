/**
 * ApagarDuplicadas.gs — limpa a pasta "Oficial - Festa" depois de copiar as
 * fotos da fotografa.
 *
 * Como usar: cole num projeto do Apps Script (script.google.com), escolha a
 * função "apagarDuplicadas" e clique em Executar. Autorize o acesso ao Drive.
 * Na primeira vez deixe SO_SIMULAR = true: o script só lista o que apagaria.
 * Depois mude para false e rode de novo.
 *
 * O que ele manda para a lixeira (dá para restaurar por 30 dias):
 *  1) As cópias feitas à mão, "Cópia de Em Familia Fotografia-N.jpg". Todas
 *     têm exatamente o mesmo tamanho do original da fotografa, e as fotos
 *     já estão na pasta com o nome novo (Felipe-Mariana_Jantar_024 a 699).
 *  2) Sete prévias (Felipe-Mariana_Jantar_003, 005, 012, 013, 016, 019 e 022)
 *     que são a mesma foto de uma que a fotografa mandou, em resolução menor.
 *     Só vai para a lixeira se o arquivo for pequeno (menos de 4 MB).
 *
 * As outras prévias (001, 002, 004, 006 a 011, 014, 015, 017, 018, 020, 021
 * e 023) ficam: não há par idêntico entre as fotos da fotografa (algumas
 * são versões em preto e branco, outras são recortes ou não foram enviadas).
 */
var PASTA_FESTA = '1hBiJ2Zp9sUhR77QFFN0FzcGKyG52Sy0z';
var SO_SIMULAR = true; // mude para false para apagar de verdade

var PREVIAS_DUPLICADAS = [
  'Felipe-Mariana_Jantar_003.jpg',
  'Felipe-Mariana_Jantar_005.jpg',
  'Felipe-Mariana_Jantar_012.jpg',
  'Felipe-Mariana_Jantar_013.jpg',
  'Felipe-Mariana_Jantar_016.jpg',
  'Felipe-Mariana_Jantar_019.jpg',
  'Felipe-Mariana_Jantar_022.jpg'
];

function apagarDuplicadas() {
  var it = DriveApp.getFolderById(PASTA_FESTA).getFiles();
  var copias = 0, previas = 0, mantidas = 0;
  while (it.hasNext()) {
    var f = it.next();
    var nome = f.getName();
    var apagar = false;
    if (nome.indexOf('Cópia de Em Familia Fotografia-') === 0) {
      apagar = true; copias++;
    } else if (PREVIAS_DUPLICADAS.indexOf(nome) >= 0 && f.getSize() < 4 * 1024 * 1024) {
      apagar = true; previas++;
    } else {
      mantidas++;
    }
    if (apagar) {
      Logger.log((SO_SIMULAR ? '[simulação] ' : 'Lixeira: ') + nome);
      if (!SO_SIMULAR) f.setTrashed(true);
    }
  }
  Logger.log('Cópias à mão: ' + copias + ' | prévias duplicadas: ' + previas +
             ' | mantidas na pasta: ' + mantidas +
             (SO_SIMULAR ? '  (SIMULAÇÃO: nada foi apagado)' : ''));
}
