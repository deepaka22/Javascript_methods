// Javascript Methods 


// 1. JS string Split method 
//-> converts string to new array of substring. 
//-> has 2 Arguments, .split(arg1, arg2); arg 1- seperator- edha vechi pirikanum nu, and arg2- limit.

var string = "deepak";
console.log(string.split("",2)); //--> ["d","e"];

var string1 = "deepak_Venkatesan";
var newsring1 = string1.split("_");
console.log(newsring1);
console.log(newsring1[0]+ " " +newsring1[1]);

var str = "Thoughts makes life beautiful";
console.log(str.split(" ",2));

var tricky = "goshgoshgoshgoshgoshgoshgoshgo";
//See if you can make this say ["go", "go", "go", "go", "go", "go", "go", "go"
console.log(tricky.split("sh"));

// ********************************************************************************************************

// 2. Array slice() Method - used in array & returs in array (however to slice in string use subStr).
// : slice methods works in array, and return an new array with the elements,
// sliced from the orginal array. - Thundu aakudhal. 
// - It slices what we tell. 
// - Slice method has 2 arguments (start, end);
// start value -> from which array index it needs to be start.
// end value - > runs on array.length value not via index basis, starts with 1;
// it ends with the selection.

var arr = ["apple","mango", "bannnana", "kiwi", "strawberry"];
var array = ["birds", "trees", "fish", "land", "sea", "boats"];
var newarr = arr.slice(1,2); // "mango";
var newarr1 = array.slice(1, 3); // trees, fish
var newarr2 = array.slice(3); // land, sea, boats, - single value () it takes 1st arg as value.(runs on index basis, starts from which index we want)

console.log(newarr1);

// What are two ways of getting the last element of the array only (which is "grass")?

var tricky = ["fire", "water", "ice", "steam", "sand", "grass"];
console.log(tricky.slice(array.length-1)); //1st method
console.log(tricky.slice(5,6)); //2nd method

//array.slice(-1); <--- -1 give us the last array as it starts from the right.
//So how do we get the last two with a negative number?

console.log(tricky.slice(-2,-1));

// How do we get "water", "ice", and "steam" with two negative numbers as the arguments start and end?

console.log(tricky.slice(-5,-2));

// ********************************************************************************************************

// 3. substring method  - string method - used in string and returns string. 
// -Same as slice, however only difference being that it can't accept negative values.

var string = "This is the end of week one";
console.log(string.substring(1,3))//-->"hi"
console.log(string.substring(8))//-->the end of week one. --> takes 1st arg as value.

var string = "Now it's my turn to try it out"
//1. Try to produce only a new string of "out"
console.log(string.substring(27));

// ********************************************************************************************************

//4. substr method - string method - used in string and retrns strings
//- The substr() extracts parts of a string beginning at the character of the specified position, and 
// returns the specified number of characters.
// - substr has 2 arg, (start, length) - start-> linke which index (like array) it needs to be start, however its an string.
// length -> runs on length value not via index basis, starts with 1;

var string = "This is the end of week one";
console.log(string.substr(0,1));//-->T
console.log(string.substr(8));//--> the end of week one -> takes 1st arg as value, starts from 8th postion, and brings the rest. 

var string = "Now it's my turn to try it out";
// 1. Try to produce only a new string of "out
// 2. Try to produce only the last "t" of the entire string using a negative number.
console.log(string.substr(-3))//--> out
console.log(string.substr(-1))//--> out

// ********************************************************************************************************

// Diffrence b/w Slice, substring, and substr

// - slice used to slice elements in arrays and accepts negative values, 
// - substring used to slice elements in string, and does not accepts negative values. 
// - substr used to slice elements in string, and does accept negative values. 

// ********************************************************************************************************
// 4. Reverse method ()- array method - used in array return array
// - The reverse() method reverses the order of an arrayconsole.log($);
// - it has no parameters, it just simply reverses.

var array = ["r", "e", "t", "u", "p", "m", "o", "c"];
console.log(array.reverse()); //o/p-> ["C","o","m","p","u","t","e","r"];

// ********************************************************************************************************
// 5. Join method () - array method - used in array -returns string
// - The join() method joins the elements of an array into a string, and returns complete single string.
// - It has one Argument (separator) -> 

var array = ["r", "e", "t", "u", "p", "m", "o", "c"];
console.log(array.join(" "));// retuvpmoc
console.log(array.join(""));// r,e,t,u,p,m,o,c
console.log(array.join("_"));// r_e_t_u_v_p_m_o_c_

// Here's a challenge. Try to get:
// "r] [e] [t] [u] [p] [m] [o] [c" <--- be sure there are spaces
console.log(array.join("] [")); // 

// Here is your challenge : Take this string: "tnellecxe" and reverse it into a new string "excellent"console.log($);
var splitString = "tnellecxe"
console.log(splitString.split(""));// ["t,"n","e,"l","l","e","c","x","e"];
console.log(splitString.split("").reverse());// ["e,"x","c,"e","l","l","e","n","t"];
console.log(splitString.split("").reverse().join(""));// "excellent";

var string = "today work Great"; // o/p must be  "Great work today
console.log(string.split(" ").reverse().join(" "));


// ********************************************************************************************************

// 6. shift and unshisft method : 
//          //<--------shift                  -------> pop
var array = ["one", "two", "three", "four", "five", "six"]
            //------> unshift                 <------ push

// -shifts manipulate the front of arrays.
// -The shift() method removes the first array element and "shifts" all of the other elements to a 
// lower index
// -Shift returns old array by removing the first element.
// 
var shiftarray= array.shift();
// console.log(array.shift()); // ----o/p-> "one"
console.log(array, shiftarray);// ---> ["two", "three", "four", "five", "six" ], one

// ******************

// unshift method :
// - unshift() add first element in an array. orginal array is affected. 
//-  returns changed array, and length of the array. 
var unshift = array.unshift("one");
console.log(array, unshift); // ["one", "two", "three", "four", "five", "six"], 6

//********************************************************************************************************

//7. pop() and push() - Array metods returns in array. 

// pop: The pop() method removes the last array element. 
// - returns the array element that is "popped off" the end of the array.

var array = ["one", "two", "three", "four", "five", "six"]

console.log(array.pop(), array);// o/p - "six", ["one", "two", "three", "four", "five"]; -> removed last element

// **************

// push method (); 
    // - add the elements in the array's last index. 
    // - returns array.legth if we console. and orginal array is affected. 
console.log(array.push("six"), array); // 7 (array.legth),["one", "two", "three", "four", "five", "six"]  ;

//********************************************************************************************************

// 8. charAt(), indexOf(), lastIndexOf(it take the index) - string methods

// chat At() - method returns the character at a specified index of a string.

var position = "I want to search for positions within this string."
console.log(position.charAt());// i
console.log(position.charAt(0));// i
console.log(position.charAt(15));//h

// *************

// indexOf(arg1, arg2) - returns the index number, the character or word we have passed in the argconsole.log($);
//  arg1 - " charcter to you give to search in the string", arg 2 -> from which index after you want to search the character for. 
var sleep = "I am going to go to sleep after this."
console.log(sleep.indexOf("to",5));

// *************

// lastIndexOf(arg1, arg2); -  the position of the last occurrence of a specified value in a string.
 
console.log(sleep.lastIndexOf("to"));


// Diffrence b/w index of vs last index of, 
// in index method returns the index number of the character which is in the first occurence from start. 
// in last index method it returns the index number of the character which is in last ocurrecnce from end. 

//********************************************************************************************************

// 9. String(), toString(), toFixed(), Number(), parseFloat(), parseInt() - number methods

// 1. Numbers to strings - String(), tostring(), toFixed()
// 2. Strings to number - Number(), parseInt(), ParseFloat();

// toString(); - converts a number to a string
// String(); - converts a number to a string
// toFixed(); - converts a number to a string with a parameter to set number of decimal places

// Number(); - converts a string to a number
// parseInt(); - parses a string and returns a number that is rounded down.
// parseFloat(); - parses a string and returns a number that keeps its decimal places (if it has them)


    // string and tostring (); - converts numbers into strings

    var number = 500;
    console.log(typeof(number)); //o/p--> number
    console.log(number.toString()); // 500
    console.log(typeof(number.toString())) // string;

// ***************    
    // toFixed() - converts numbers into strings with decimal values, arg used to put how many decimals is required. 

        var number = 500;
    console.log(typeof(number)); //o/p--> number
    console.log(number.toFixed(3));  // o/p-> 500.000
         console.log(typeof (number.toFixed(3)));  // o/p-> String
       // if variable has decimal values   
               var number = 500.31;

    console.log(number.toFixed(0));  // o/p-> 500 -> all the decimals will be removed. 

 // ***************    

 // Number methods :
    // Number () -> converts the string value into  number

    var string = "500.21";
    console.log(Number(string)); // o/p -> 500.21(only number string can be used, if 1A o.p NAN)
    console.log(typeof(Number(string))); // o/p -> number

// ***************
  
// parseInt(): converts strings into whole number, does not include any nuumbers after decimal, only whole numbers. 
    var string = "500.21";
    console.log(parseInt(string)); //500 -> type is number
    // console.log($);
    
// parseFloat():  parses string and returns number. 
// Spaces are allowed. Only the first number is returned

 var string = "500.21";
    console.log(parseFloat(string)); //500.21 -> type is number


// Number.isInteger() - Returns true if the argument is an integer 
//Number.isNaN() - Returns true if the argument is NaN
// These methods can only be accessed like Number.isInteger().

//********************************************************************************************************

// Day 8: Math.round(), Math.ceil(), Math.foor(), Math.max(), Math.min()

// Math is a built-in JavaScript object that allows you to perform mathematical tasks on numbers. 

// Math.round();
// The Math.round() method returns the value of a number rounded to the nearest integer

var number = 12.8;
console.log(Math.round(number)) //->13
console.log(Math.round(12.3));// 12

// **************
// Math.ceil() returns a value rounded up to its nearest integer.
// Math.floor() returns a value rounded down to its nearest integer

var ceilnumber = 12.8;
var floornumber = 12.8;

console.log(Math.ceil(ceilnumber)); // 13
console.log(Math.floor(floornumber));//12

// **************
//Math.min() - returns the small number and Math.max() returns the highest number.

var number1 = 10;
var number2 = 20;
var number3= 30;
var numbers = [10, 20, 30];
// console.log(Math.max(number.split("")));
console.log(Math.min(number1, number2, number3));//10
console.log(Math.max(number1, number2, number3));// 30
console.log(...numbers);// 10,20, 30
console.log(Math.max(...numbers));// 30 

//********************************************************************************************************

// 9.  Json.stringfy() vs Json.parse();
// json.stringify() - method transform Js obejcts into JSon objects. 
// json.parse() - method transform JSON objects into JS objects. 

    var object = {name : "deepak", 
                 age : 10,
                 qualifications : "B.E"
    }

    console.log(JSON.stringify(object)); //o/p-> {"name": " deepak", "age" :10};
    let jsonObj = JSON.stringify(object);
    console.log(JSON.parse(jsonObj)); //  o/p -> {name: "deepak", age : 10, }

    

//********************************************************************************************************
// 9. Spread operators - spreads the value in an array and object, and we need to have them in [] or {}

// how can we merge two array's

var arraynumbers = [1,2,3,4,5,6];
var arraynumbers2 = [7,8,9,10];

console.log(arraynumbers, arraynumbers2)//-->[1,2,3,4,5,6],[7,8,9,10]
console.log(arraynumbers + arraynumbers2); //--> 1,2,3,4,5,67,8,9,10
console.log(arraynumbers +"," + arraynumbers2); //--> 1,2,3,4,5,6,7,8,9,10 ---> array is been removed as its added with an string. 


// method 1 - using push method:
for(i=0;i<arraynumbers2.length;i++){
    arraynumbers.push(arraynumbers2[i]);
}
console.log(arraynumbers);//-->[1,2,3,4,5,6,7,8,9,10]

// method 2 - using concat method:
console.log(arraynumbers.concat(arraynumbers2));//-->[1,2,3,4,5,6,7,8,9,10]

//method 3 - spread operators - can be used in arrays & objects.

console.log([...arraynumbers,...arraynumbers2]);// 

var obj1 = {name:"deepak", age:20};
var obj2 = {year:2018, specialization: "B.E Civil engineering"}

console.log({...obj1,...obj2});
//********************************************************************************************************

// 11. Concatination method

// - concat method, concatinates both the elements, to which data type is conacting, the second one 
// will be that data type

var a1 = [1,2,3];
var a2 = "hello";
var a3 = 5

console.log(a2.concat(a1,a3));// "hello, 1,2,35"
console.log(a1.concat(a2,a3));// [1,2,3,"hello",5]

//********************************************************************************************************

// 12. For each method - array method - used in array and returns undefined.
// - The forEach() method executes a provided function once for each array element.
// - It has 3 arguments, (currentValue, index, array) - currentValue -> current value of the array,
// index -> index of the current value, array -> orginal array
// - ForEach () Methods returns undefined, and its main purporse is, getting access of every element in an array, and 
//  updating the external variables. 


var numbers = ["5", "4", "3", "2", "1", "0"];
var newnumbers = [];


numbers.forEach((ele)=>{
    newnumbers.push(ele); // arrary elements will be pushed into the new number, like wise it uses for updating external variables
}) 


console.log(newnumbers);  // ["5", "4", "3", "2", "1", "0"];

// ********

var numbers = [1, 2, 3];

var result = numbers.forEach((num) => {
  console.log( num * 2); // This return value is ignored
});

console.log(result); // undefined

//********************************************************************************************************

// 13. filter method: 
    // - creates a new array from the original array elements that have passed a 
    //   certain condition, leaving out the ones that fail
//     -Simply put, it filters through an array, choosing the ones that pass the test (which is provided by a 
//       function).
    //    - using return inside filter always returns the element which passes the condition only in an array. 


var filterArray = [10,20,30,10,15,49,30, 61,82];
// var  = [];

var filteredArray = filterArray.filter((ele)=>{

    
    return ele>=18;

})

console.log(filteredArray.sort());// o.p--> [20,30,49,30, 61,82]


// What if we wanted to get all the ages between 18 and 60

var filteredArray = filterArray.filter((ele, index)=>{

    if (ele>=18&&ele<=60)
     console.log(index) ;// returns the indexs of the element. 

})

// console.log(filteredArray) // -> [20,30,49,30]

// challenge  filter through it returning all the days of the month that come after the 15th, and return it in this 
// format:
// 22 has an index of 2
// 30 has an index of 5
// 23 has an index of 5

var dayOfTheMonth = ["3", "15", "22", "2", "8", "30", "23"];

var filteredMonth = dayOfTheMonth.filter((ele, index)=>{

    if (ele > 15){
        return (ele + " has an index of " + index )
    }

})

console.log(filteredMonth);

//********************************************************************************************************

// 14. map method
//- method iterates over an array, transforms each element of the array,
// and returns a new array with the transformed values!! This new array is the same size and does not
// discard any element like filter() method does
// -same as Foreach() iterating in every array element. and returns the element in an array. however Foreach does not returns anything. 
// since forEach cannot be stroed in an variable, and it cannot return inside the function like map. 
// - The forEach() method, on the other hand, cannot be returned. This is why we had to
// console.log our answers because once the array elements are mutated, it's done. You can see
// immediately where the use of map() would be a much better tool if you had to do any sort of
// debugging down the road.




var newnumbers = ["0", "1", "2", "3", "4", "5"];

var numbers = [{ name:"deepak",
                 marks: ["0", "1", "2", "3", "4", "5"]}];

// Parameters
// element - the current element being processed in the array
// index - the array index of the current element
// arr - the original array object


var mappedNumbers = numbers.map((ele)=>{
    return ele.marks;
})

console.log(mappedNumbers);

var newnumbersMap = newnumbers.map((ele)=>{
    return ele*2; //If we were to save our method in a new variable, this variable would be a completely new array with our doubled amounts.

})

console.log(newnumbersMap);

// challenge
var numbers = ["9", "16", "25", "400", "900"];
// instead of creating a callback function, pass in the Math.sqrt object method as the parameter
// (getting the square root of each element) and create a new array called squareRootArray

var squareRootArray = numbers.map((ele)=>{
    return Math.sqrt(ele);
})

console.log(squareRootArray); // [3,4,5,20,30]

var squareRootArray = numbers.map(Math.sqrt);

console.log(squareRootArray); // [3,4,5,20,30]

// **********************************************

// Map in array of objects

var people = [
{firstname : "Jimmy", lastname: "Brown", },
 {firstname : "Cindy", lastname: "Malcolm",},
 {firstname : "Timothy", lastname: "Stumps",}

 
]

var newpeople = people.map((ele, index)=>{
    return  index + " : " + ele.firstname + ele.lastname;
})
console.log(newpeople); //o/p--> "[0 : Jimmy Brown", "1 : Cindy Malcolm", "2 : Timothy Stumps]


var peoplemarks = [
{firstname : "Jimmy", lastname: "Brown", marks: [10,20,30,40]},
 {firstname : "Cindy", lastname: "Malcolm",marks: [10,20,30,40]},
 {firstname : "Timothy", lastname: "Stumps", marks: [10,20,30,40]}
]

var addingMarks = peoplemarks.map((ele)=>{

    var mark = ele.marks;

// console.log(ele.marks);
// by consoling the ele.marks we have o/p -> 
// [10,20,30,40]
// [10,20,30,40]
// [10,20,30,40]

// since its in array we can map once again to have the values insude it. 

var updatingMarks = mark.map((ele)=> {
        return ele*2;

    // if we console this we get 
    //0
    // 20
    // 40
    // 60
    // 80
    // however instead of consoling having this value been returned, map will alway return in an new array, 
    // so these elements will be 
    //[20,40,60,80] [20,40,60,80] [20,40,60,80] 
});


return {firstname: ele.firstname, lastname: ele.lastname, marks:updatingMarks};

})

console.log(addingMarks);


//********************************************************************************************************

// 15. Reduce method()
 // - The reduce() method executes a function for each value of the array, from left to right, and
// reduces the array to a single value. 
    // Parameters
// 1. accumulator - accumulates all of the callbacks' returned values (required). value is taken from 0th index of an array/ we can provide the intial value. 
// 2. element - value of the current element (required)
// 3. index - index of the current element (optional
// 4. arr - the original array object (optional)

var numbers = [0, 1, 2, 3, 4, 5, 6];

var accumulated_values = numbers.reduce((acc, element)=>{
        return acc+element;
})

console.log(accumulated_values); //o/p-->21


var accumulated_values = numbers.reduce((acc, element)=>{
        return acc+element;
},8 // initial value - acts as accumulator value and adds with the element
)

console.log(accumulated_values); //o/p-->29

// *************************

var population = [
 {
 state: 'California',
 pops: 39780000,
 },
 {
 state: 'Virginia',
 pops: 8412000,
 },
 {
 state: 'Florida',
 pops: 20610000,
 },
 {
 state: 'Maine',
 pops: 1331000,
 }]

 var totalpopulation = population.reduce((acc, ele)=>{
    
    return acc + ele.pops;
c
 },0)

 console.log(totalpopulation); //op->70133000. 

 //********************************************************************************************************

//  Creating objects 

 var students = [];

 function creatingstudentsData (){

   

    for (i=0;i<=5;i++){

         var obj = {};
         
         obj["id"] = i; //id:0
         obj["name"] = "std"+i+1 // name : std01
        obj["dept"] ="cse"; // dept: "cse"
        obj ["marks"] =  [10*i,20*i,30*i,40*1]; // marks:[0,0,0,40];
        students.push(obj);
    }

    console.log(students);


 }

 creatingstudentsData();

 console.log(students);

//  ***********************


 var object = {};

 object["name"] = "deepak";
 object["dept"] ="cse";
 object["height"]="4.6";
'12'
 console.log(object);

//  ***********************

 var name = "gopi";
 var college = "Peri";
 var year = 2018;

 console.log({name, college, year});


// *********************************************************************************************************************

// object Destructuring

 function objectDestructuring (object) {

    var {name,  age, address} = object;
    var {area, doorNo} = address;

    console.log(name, age, address, area, doorNo);

 }

 objectDestructuring({name:"Deepak venkatesan", age :18, address:{area:"perambur", doorNo:38}})


 // *********************************************************************************************************************
