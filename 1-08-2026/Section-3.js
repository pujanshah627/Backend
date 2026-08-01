// Q1

// Predict the Output
// Output:
// Start
// End
// Promise
// Timeout

// Explanation:
// Synchronous code runs first.
// Promise callbacks (microtasks) run next.
// setTimeout callbacks (macrotasks) run last.

console.log("Start")

setTimeout(()=>{
    console.log("Timeout")
},0)

Promise.resolve().then(()=>{
    console.log("Promise")
})

console.log("End")



// Q2

// delay(ms)

// Example:
// await delay(3000)
// console.log("Done")

function delay(ms){
    return new Promise(function(res){
        setTimeout(res,ms)
    })
}

async function run(){
    console.log("Waiting...")

    await delay(3000)

    console.log("Done")
}

run()



// Q3

// myPromiseAll()

function myPromiseAll(arr){
    return new Promise(function(res,rej){

        let ans=[]
        let cnt=0

        if(arr.length===0){
            res(ans)
            return
        }

        for(let i=0;i<arr.length;i++){

            Promise.resolve(arr[i]).then(function(val){

                ans[i]=val
                cnt++

                if(cnt===arr.length){
                    res(ans)
                }

            }).catch(function(err){
                rej(err)
            })

        }

    })
}

let p1=Promise.resolve(10)
let p2=Promise.resolve(20)
let p3=Promise.resolve(30)

myPromiseAll([p1,p2,p3]).then(function(ans){
    console.log(ans)
})



// Q4

// Run all requests together
// Return data only after every request completes

function fetchUsers(){
    return new Promise(function(res){
        setTimeout(function(){
            res(["John","Alice"])
        },1000)
    })
}

function fetchPosts(){
    return new Promise(function(res){
        setTimeout(function(){
            res(["Post 1","Post 2"])
        },1500)
    })
}

function fetchComments(){
    return new Promise(function(res){
        setTimeout(function(){
            res(["Good","Nice"])
        },800)
    })
}

async function getData(){

    let ans=await Promise.all([
        fetchUsers(),
        fetchPosts(),
        fetchComments()
    ])

    console.log(ans)
}

getData()
