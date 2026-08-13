class Superhero {
    superheroName = "Thor"; // this defining of different properties into a single entity or capsulate them into a class is called encapsulation
    power = "Thunder";
    location = "Asgard"


    constructor (name, power, location) {
        console.log("constructor")
        if(name) { 
            this.superheroName = name;
        }
        if(power) {
            this.power = power;
        }
        if(location) {
            this.location = location;
        }
    }

    getName() {
        return this.superheroName;
    }

    getPower() {
        return this.power;
    }

    getLocation() {
        return this.location;
    }
}


const hero = new Superhero();
console.log(hero.getName());
console.log(hero.getPower());
console.log(hero.getLocation());


const hero2 = new Superhero("Peter Parker", "Webs", "Earth");
console.log(hero2.getName());
console.log(hero2.getPower());
console.log(hero2.getLocation());


