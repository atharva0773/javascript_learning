array =["atharva", "singh"]
let s ="atharav    "
// console.log(s.length)

String.prototype.truelength = function(s){
    console.log(`the true length is ${this.trim().length}`)
}


s.truelength()
"ravidubey   ".truelength();
