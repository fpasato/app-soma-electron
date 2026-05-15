

const { app, BrowserWindow } = require('electron');

function criarJanela() {
  const opcoes = {
    width: 800,
    height: 600,
  }

    const janela = new BrowserWindow(opcoes);


    janela.loadFile('index.html');
};

app.whenReady().then(criarJanela)