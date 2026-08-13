class Superhero {
    superheroName = "Tony Stark";
    power = "Beam";


    constructor (name) {
        if(name) { 
            this.superheroName = name;
        }
    }

    getVillianName(villianName) {
        console.log("I have to fight with", villianName);
    }

    getName() {
        return this.superheroName;
    }
}

class IronMan extends Superhero {} //this is inheritance but we have to be carefull using inheritance because with class some bad or unused properties will also come

const ironman = new IronMan();

console.log(ironman.getName());
ironman.getVillianName("Thanos")




