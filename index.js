// alert("I Am Linked")

// LOOPS

for(let i=0;i<5;i++){
    console.log(i)
}

for(let i=0;i<5;i++){
    console.log("Hello WOrld", i)
} 

// WHILE LOOPS

for(let i=1;i<=100;i=i+2){
    console.log(i)
}

let j=1;
while(j<=100){
    console.log(j)
    j=j+2;
}

let name =prompt("Enter You Name:")
console.log(name)

while (name.length<3){
    name=prompt("Enter Your Coreect Name:")
}

// ARRays

let username = ["Ali", "Zeeshan", "Wasif", "Ahsan", "Haris"];
console.log(username)
console.log(username[2])
console.log(username.length)

// End
username.push("Kashan");
username.push("Hassan");
username.push("Pakistan");

//start
username.unshift("Laptop");
username.unshift("Wire");

// End Remove
username.pop();

// Start Remove
username.shift();

console.log(username)


let ages =[12, 13, 14, 15, 16, 17, 18, 19, 20];

for (let i = 0; i < ages.length; i++){
    console.log(ages[i]);
}

// Arrow Functions == Name Less Functions 

let greet=() => {
    console.log("Greetings");
};

greet()


    function pagestack(fucn1){
            fucn1();
    }

    pagestack(()  => {
        console.log("This is Arrow Function");
    });

    function pages(fucn2){
            fucn2();
    }

        pages(() => {
            console.log("This is another arrow fucntion");
        });

// Mapping

ages.map((ag) => {
    console.log(ag * 5);
});

let refineAges = ages.map((ag) => {
    return ag + 10;
});

console.log(refineAges);

// Filter

let eligibleAges = ages.filter((ag) => {
    if (ag >=18){
        return ag;
    }
});

console.log(ages);
console.log(eligibleAges);



// objects

let student={
    name:"Ali",
    courses:["Maths", "English", "Urdu"],
    age:20,
    isGraduated:true,
    carInfo: {
        name: "Honda"
    }
}
console.log(student);
console.log(student.name);
student.name = "Zeeshan";
student.institute = "saylani";
console.log(student.courses);
console.log(student.carInfo.name);


let car = {
    name:"Honda",
    color: "Black",
    varient: 476,
    import: 2004,

}

console.log(car);

