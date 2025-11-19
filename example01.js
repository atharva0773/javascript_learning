function x(){
    for(let i=1;i<6;i++){
        setTimeout(() => {
        console.log(i)            
        }, i*9000);
    
    }
    console.log("hey i am learning js")

}
x();

// Using let creates a new i for each iteration, so each timer “remembers” its own value.

// If you used var, all timers would share the same i (final value 6) and print 6 five times.

a();
c();

function a(){
    console.log("a is called")
}


var c =function b(){
    console.log("b is called")
}
// Function declarations are hoisted completely → safe to call early.

// Function expressions are hoisted as variables → cannot call before assignment.