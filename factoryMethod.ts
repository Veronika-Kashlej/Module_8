abstract class Animal {
  abstract say(): void;
}

class Lion extends Animal {
  say() {
    console.log("RRRrrr..");
  }
}

class Cat extends Animal {
  say() {
    console.log("Mew");
  }
}

abstract class AnimalCreator {
  abstract createAnimal(): Animal;

  makeSound() {
    const animal = this.createAnimal();
    animal.say();
  }
}

class LionCreator extends AnimalCreator {
  createAnimal() {
    return new Lion();
  }
}

class CatCreator extends AnimalCreator {
  createAnimal() {
    return new Cat();
  }
}

function makeSound(creator: AnimalCreator) {
  creator.makeSound();
}

makeSound(new CatCreator());
makeSound(new LionCreator());
