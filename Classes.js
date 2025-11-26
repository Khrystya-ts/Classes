class Student {
    name;
    weight;
    height;
    age;

    constructor(name, height, weight, age){
        this.name = name;
        this.height = height
        this.weight = weight;
        this.age = age;
    }

    getName() {
        return this.name;
    }
}

//Владу тут повезло)

const student1 = new Student('Stas', 70, 170, 17);
const student2 = new Student('Dima', 68, 180, 16);
const student3 = new Student('Vlad', 50, 168, 12);
const student4 = new Student('Arsen', 100, 184, 18);

console.log(student1);
console.log(student2);
console.log(student3);
console.log(student4);
