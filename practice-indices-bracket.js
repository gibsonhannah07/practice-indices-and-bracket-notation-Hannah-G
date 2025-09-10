// Task 1:  Create a multi-dimensional array with nine books and/or movies //
let library = [
    ["National Treasure", "Oceans 11", "Now You See Me"],
    ["The Book Thief", "The Outsiders", "Atomic Habits"],
    ["The Hunger Games", "Curious George", "Amelia Bedelia"]
];

// Task 2: Access and log all the elements in the array using bracket notation with numbers //
console.log(library[0][0]);
console.log(library[0][1]);
console.log(library[0][2]);
console.log(library[1][0]);
console.log(library[1][1]);
console.log(library[1][2]);
console.log(library[2][0]);
console.log(library[2][1]);
console.log(library[2][2]);

// Task 3: Access and log all the elements in the array using bracket notation with variables as indices. Use the variables row and item.//
for (let row = 0; row < 3; row++) {
    for (let item = 0; item < 3; item++) {
        console.log(library[row][item]);
    }
}

// Task 4: Write a loop that prints all the items on the second shelf //
for (let item = 0; item < library[1].length; item++) {
    console.log(library[1][item]);
}


