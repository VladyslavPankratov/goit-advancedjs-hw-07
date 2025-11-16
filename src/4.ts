class Key {
  private signature: string;
  constructor() {
    this.signature = Math.random().toString();
  }
  getSignature() { 
    return this.signature;
  }
}

class Person {
  constructor(public name: string, private key: Key) {}
  getKey() {
    return this.key;
  }
}

abstract class House {
  public door: boolean = false;
  protected tenants: Person[] = [];

  constructor(protected key: Key) {}

  comeIn(person: Person): void {
    if (this.door) {
      this.tenants.push(person);
      console.log(`${person.name} entered the house.`);
    } else {
      console.log(`${person.name} can't enter, the door is closed.`);
    }
  }

  abstract openDoor(key: Key): void;
}

class MyHouse extends House {
  openDoor(key: Key): void {
    if (this.key.getSignature() === key.getSignature()) {
      this.door = true;
      console.log("Door is opened.");
    } else {
      console.log("Wrong key, door remains closed.");
    }
  }
}

// Тестування
const key = new Key();
const house = new MyHouse(key);
const person = new Person("Merlin", key);

house.openDoor(person.getKey());
house.comeIn(person);

export {};
