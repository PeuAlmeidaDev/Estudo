let novoNome =[]

function teste() {
    const nomes = ['Ana', 'Clara', 'Maria', 'Maria Clara', 'Joana', 'João', 'João da Silva', 'João da Silva Jr', 'João da Silva Sr', 'João da Silva Jr Sr'];

    novoNome = nomes.forEach((nome) => (nome)); 
    console.log(novoNome);
}

teste();