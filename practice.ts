class User {
  name: string;
  age: number;
  constructor(name: string, age: number) {
    this.name = name;
    this.age = age;
  }

  checkAge() {
    const calculatedAge: number = 2026 - this.age;
    return `Hello ${this.name.toUpperCase()}. You are ${calculatedAge} years old.`;
  }
}

const user1 = new User('Biraj', 1998);

console.log(user1.checkAge());
