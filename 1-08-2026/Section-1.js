// Q1

// Output:
// [Function: a]
// 10

// Function declarations are hoisted before var.
// So first console prints the function.
// Later a becomes 10, so second console prints 10.

console.log(a)

var a=10

function a(){
    console.log("Hello")
}

console.log(a)



// Q2

// Output:
// undefined
// Harsh

// fn() is called without the object.
// So this becomes undefined.
// obj.getName() is called using obj.
// So this refers to obj.

let obj={
    name:"Harsh",

    getName(){
        return this.name
    }
}

const fn=obj.getName

console.log(fn())
console.log(obj.getName())



// Q3

// Output:
// 5
// 5
// 5
// 5
// 5

// var has function scope.
// All callbacks use the same i.
// After loop ends, i becomes 5.

for(var i=0;i<5;i++){
    setTimeout(()=>{
        console.log(i)
    },100)
}

// Fix without changing var

// Output:
// 0
// 1
// 2
// 3
// 4

for(var j=0;j<5;j++){
    (function(x){
        setTimeout(()=>{
            console.log(x)
        },100)
    })(j)
}



// Q4

// Output:
// John

// Object.freeze() makes the object read-only.
// So changing the name has no effect.

const usr={
    name:"John"
}

Object.freeze(usr)

usr.name="Harsh"

console.log(usr.name)



// Q5

// Output:
// true
// false
// true
// false

// []==false
// [] becomes ""
// false becomes 0
// "" becomes 0
// So 0==0 which is true.

console.log([]==false)

// === checks value and type.
// Array and Boolean are different types.

console.log([]===false)

// null and undefined are equal only with ==

console.log(null==undefined)

// === checks type also.

console.log(null===undefined)
