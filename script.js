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

    var object = {name : "deepak", 
                 age : 10,
                 qualifications : "B.E"
    }

    console.log(JSON.stringify(object)); //o/p-> {"name": " deepak", "age" :10};
    let jsonObj1 = JSON.stringify(object);
    console.log(JSON.parse(jsonObj)); //  o/p -> {name: "deepak", age : 10, }
    

//********************************************************************************************************