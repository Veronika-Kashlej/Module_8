class Animal {
  say() {}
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

class AnimalCreator {
  createAnimal() {}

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

function makeSound(creator) {
  creator.makeSound();
}

makeSound(new CatCreator());
makeSound(new LionCreator());
