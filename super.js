class Superhero {
    name = "Peter"
    power = "Web Shooters"

    constructor(villianName, name) {
        this.villianName = villianName;
        this.name = name;
    }

    getVillianName(){
        console.log("I have to Fight", this.villianName);
    }

}

class Spiderman extends Superhero {
    constructor () {
        super("Venom", "spiderman") // super is use to communicate to the parent class, we can send message/values from parent to child classes
    }

    getDetails() {
        console.log(this.name)
        console.log(this.power)
        console.log(this.villianName)
    }

    getVillianNames() {
        super.getVillianName(); //this is called method overriding
        super.getVillianName();
        
    }
}

const spiderman = new Spiderman();

spiderman.getDetails();
spiderman.getVillianNames();
