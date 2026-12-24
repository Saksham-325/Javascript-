// Converting the one datatype into another
// converting string to number
let score = "300"
console.log(typeof score) // Output is number

let conversion = Number(score)
console.log(typeof conversion) // Output is number

//Coverting Number to string
let value = 300
console.log(typeof value) // Output is NAN

let convert = String(value)
console.log(typeof convert)

//"33"=>33  string to number
//"33aba"=>NaN   string to number
//true=>1; false=>0 boolean to integer
//0=>false; 1=>true  0,1 to boolean
//"value"=>true; ""=>false   string to boolean and emptystring to boolean