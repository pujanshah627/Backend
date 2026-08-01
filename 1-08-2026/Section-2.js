// Q1
// Reverse Every Word
// Input:
// Hello JavaScript World
// Output:
// olleH tpircSavaJ dlroW

function rev(str){
    let arr=str.split(" ")
    let ans=[]

    for(let i=0;i<arr.length;i++){
        let t=""
        for(let j=arr[i].length-1;j>=0;j--){
            t+=arr[i][j]
        }
        ans.push(t)
    }

    return ans.join(" ")
}

console.log(rev("Hello JavaScript World"))



// Q2

// Remove Duplicate Characters

// Input:
// programming

// Output:
// progamin

// Without using Set

function rem(str){
    let ans=""

    for(let i=0;i<str.length;i++){
        if(!ans.includes(str[i])){
            ans+=str[i]
        }
    }

    return ans
}

console.log(rem("programming"))



// Q3

// Custom map()

Array.prototype.myMap=function(cb){
    let ans=[]

    for(let i=0;i<this.length;i++){
        ans.push(cb(this[i],i,this))
    }

    return ans
}

let arr=[1,2,3,4]

let res=arr.myMap(function(x){
    return x*2
})

console.log(res)



// Q4

// Flatten Array

// Input:
// [1,[2,[3,[4,[5]]]]]

// Output:
// [1,2,3,4,5]

// Without using flat()

function flat(arr){
    let ans=[]

    function go(a){
        for(let i=0;i<a.length;i++){
            if(Array.isArray(a[i])){
                go(a[i])
            }else{
                ans.push(a[i])
            }
        }
    }

    go(arr)

    return ans
}

console.log(flat([1,[2,[3,[4,[5]]]]]))



// Q5

// Deep Clone

// Works for nested objects and arrays

function clone(obj){
    if(obj===null||typeof obj!=="object"){
        return obj
    }

    let cp

    if(Array.isArray(obj)){
        cp=[]
    }else{
        cp={}
    }

    for(let k in obj){
        cp[k]=clone(obj[k])
    }

    return cp
}

let o1={
    name:"Harsh",
    age:20,
    add:{
        city:"Ahmedabad"
    },
    marks:[10,20,30]
}

let o2=clone(o1)

o2.add.city="Surat"
o2.marks[0]=100

console.log("Original Object")
console.log(o1)

console.log("Cloned Object")
console.log(o2)
