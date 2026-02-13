// Bootcamp Blip-Lógica de Programação 
// Larissa Coelho Viera 
//  Escrevendo as classes de um Jogo

//Classe  Heroi 
class heroi {
    constructor(nome,idade,tipo){
        this.nome=nome;
        this.idade=idade;
        this.tipo=tipo;
    }
    // função ataque para definir o tipo de ataque de acordo com o tipo de personagem
    ataque(){
        let ataque="";
        if (this.tipo=="guerreiro"){
           ataque= "espada";
        }
        else if(this.tipo=="mago"){
            ataque="magia";
        }
        else if (this.tipo=="monge"){
            ataque="artes marciais";
        }
        else if(this.tipo=="ninja"){
            ataque="shuriken";
        }
    
    console.log(`O ${this.tipo} atacou usando ${ataque}`);
}

}

// definir um personagem e chamar a funação ataque da classe para ele. 
let heroi1= new heroi("Luz",24,"monge")
heroi1.ataque();