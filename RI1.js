const faccao =[
    {nome: "Minuteman", objetivo: "Proteger a população da commonwealth", HQ: "Castle", SPECIAL: {forca: 5, percipcao: 7, resistencia: 6, carisma: 9, inteligencia: 4, agilidade: 7, sorte: 7}}, //São os camponeses que cansaram do tomar na cara e decidiram se proteger e ajudar os outros
    {nome: "Brotherhood of Steel", objetivo: "Adiquirir toda a tecnologia da commonwealth", HQ: "Boston Airport", SPECIAL: {forca: 9, percipcao: 5, resistencia: 8, carisma: 5, inteligencia: 7, agilidade: 7, sorte: 5}}, //Paramilitares loucos por controle
    {nome: "Rail Road", objetivo: "Libertar os synths do Instituto", HQ: " Old North Church", SPECIAL: {forca: 3, percipcao: 8, resistencia: 7, carisma: 6, inteligencia: 6, agilidade: 7, sorte: 9}}, //Espiões que só estam vivos por conta do tunel escondido da loja de dounats
    {nome: "Raiders", objetivo: "Lootear", HQ: "Descentralizados", SPECIAL: {forca: 6, percipcao: 3, resistencia: 8, carisma: 4, inteligencia: 3, agilidade: 7, sorte: 6}}, //Tipocos bandidos de jogos
    {nome: "Raider (Nuka World)", objetivo: "controlar a commonwealth", HQ: "Nuka World", SPECIAL: {forca: 7, percipcao: 4, resistencia: 6, carisma: 4, inteligencia: 4, agilidade: 6, sorte: 6}}, //Bandidos num parque de diversão de refrigerante
    {nome: "Gunners", objetivo: "Ganhar a vida como mercenarios", HQ: "Descentralizados", SPECIAL: {forca: 7, percipcao: 7, resistencia: 6, carisma: 5, inteligencia: 5, agilidade: 5, sorte: 5}}, //Mercenarios/Bandidos paramilitares
    {nome: "Institute", objetivo: "Salvar, melhorar e controlar a huminadade", HQ: "Em baixo do CIT (Commonwealth Institute of Technology)", SPECIAL: {forca: 7, percipcao: 6, resistencia: 7, carisma: 3, inteligencia: 9, agilidade: 8, sorte: 6}}, //Cientistas com rei na barriga

    // S.P.E.C.I.A.L (0 a 10)
    // Strength = força: Poder de combate da facção
    // Perception = Percipção: O quanto consegue ver e se adaptar a mudanças na situação
    // Endurace = resistencia: Poder defensivo e de sobrevivencia da facção
    // Charisma = Carisma: O quão facil a faccao consegue convencer outros
    // Intelligence = Inteligência: Poder tecnologico e estrátegico da facção
    // Agility = Agilidade: O quão rapido consegue agir
    // Luck = Sorte: O quão cagada é a facção
]

for (let x = 0; x < faccao.length; x++) {
    for (let y = x+1; y < faccao.length; y++){

        if (faccao[x].SPECIAL.forca > faccao[y].SPECIAL.forca) 
            console.log(faccao[x].nome+ " tem mais forca que " + faccao[y].nome +"\n");
        else if (faccao [y].SPECIAL.forca > faccao [x].SPECIAL.forca)
            console.log(faccao[y].nome + " tem mais forca que " + faccao[x].nome +"\n");        
        if (faccao[x].SPECIAL.percipcao > faccao[y].SPECIAL.percipcao)
            console.log(faccao[x].nome +" tem mais percipcao que " + faccao[y].nome +"\n");
        else if (faccao[y].SPECIAL.percipcao > faccao[x].SPECIAL.percipcao)
            console.log(faccao[y].nome +"tem mais percipcao que " + faccao[x].nome +"\n");
        if (faccao[x].SPECIAL.resistencia > faccao[y].SPECIAL.resistencia)
            console.log(faccao[x].nome +"tem mais resistente que " + faccao[y].nome +"\n");
        else if (faccao[y].SPECIAL.resistencia > faccao[x].SPECIAL.resistencia)
            console.log(faccao[y].nome +" tem mais resistente que " + faccao[x].nome +"\n");
        if (x==3 && y==4)
            console.log("Fallout > Marvel\n");
        if (faccao[x].SPECIAL.carisma > faccao[y].SPECIAL.carisma)
            console.log(faccao[x].nome +"tem mais carisma que " + faccao[y].nome +"\n");
        else if (faccao[y].SPECIAL.carisma > faccao[x].SPECIAL.carisma)
            console.log(faccao[y].nome +" tem mais carisma que " + faccao[x].nome +"\n");        
        if (faccao[x].SPECIAL.inteligencia > faccao[y].SPECIAL.inteligencia)
            console.log(faccao[x].nome +"tem mais inteligencia que " + faccao[y].nome +"\n");
        else if (faccao[y].SPECIAL.inteligencia > faccao[x].SPECIAL.inteligencia)
            console.log(faccao[y].nome +" tem mais inteligencia que " + faccao[x].nome +"\n");
        if (faccao[x].SPECIAL.agilidade > faccao[y].SPECIAL.agilidade)
            console.log(faccao[x].nome +"tem mais agilidade que " + faccao[y].nome +"\n");
        else if (faccao[y].SPECIAL.agilidade > faccao[x].SPECIAL.agilidade)
            console.log(faccao[y].nome +" tem mais agilidade que " + faccao[x].nome +"\n");
        if (faccao[x].SPECIAL.sorte > faccao[y].SPECIAL.sorte)
            console.log(faccao[x].nome +"tem mais sorte que " + faccao[y].nome +"\n");
        else if (faccao[y].SPECIAL.sorte > faccao[x].SPECIAL.sorte)
            console.log(faccao[y].nome +" tem mais sorte que " + faccao[x].nome +"\n");
    }
}