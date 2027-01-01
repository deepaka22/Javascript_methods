// Tasks

// 1. Create an object of 5 person 

// Creating students 


const studentsInfo = [];

function creatingstudentsData (){

    

    for (i=0;i<=5;i++){

        var obj = {}; // object must be created inside the loop. 

         obj["id"] = i+1; //id:0
         obj["name"] = "std"+i // name : std01
         obj["dept"] ="cse"; // dept: "cse"
         obj ["marks"] =  [10*i,20*i,30*i,40*1]; // marks:[0,0,0,40];

        //  console.log(obj);
        studentsInfo.push(obj);        
//{ id: 1, name: 'std0', dept: 'cse', marks: [ 0, 0, 0, 40 ] }
// { id: 2, name: 'std1', dept: 'cse', marks: [ 10, 20, 30, 40 ] }
// { id: 3, name: 'std2', dept: 'cse', marks: [ 20, 40, 60, 40 ] }
// { id: 4, name: 'std3', dept: 'cse', marks: [ 30, 60, 90, 40 ] }
// { id: 5, name: 'std4', dept: 'cse', marks: [ 40, 80, 120, 40 ] }
// { id: 6, name: 'std5', dept: 'cse', marks: [ 50, 100, 150, 40 ] }
       
    }
    
    

 }
    
creatingstudentsData();



//  students data is created
//   [
//   { id: 5, name: 'std51', dept: 'cse', marks: [ 50, 100, 150, 40 ] },
//   { id: 5, name: 'std51', dept: 'cse', marks: [ 50, 100, 150, 40 ] },
//   { id: 5, name: 'std51', dept: 'cse', marks: [ 50, 100, 150, 40 ] },
//   { id: 5, name: 'std51', dept: 'cse', marks: [ 50, 100, 150, 40 ] },
//   { id: 5, name: 'std51', dept: 'cse', marks: [ 50, 100, 150, 40 ] },
//   { id: 5, name: 'std51', dept: 'cse', marks: [ 50, 100, 150, 40 ] }
// ]l

// *********************************************************************************************************************

// 2. Find the total marks obtained

const totalMarks = (studentsInfo) =>{

// using for loop method

     // since total variable changes we use var or let, so we cannot use const. 


    // for (let i=0; i<studentsInfo.length;i++){

    //     let total = 0;

    //     const studentsmark =  studentsInfo[i].marks;

    //     for (let j =0; j<studentsmark.length;j++){

    //         total = total+ studentsmark[j];
            
    //     }

    //    studentsInfo[i]["totalMarks"] = total;
    // }
   
    
// using map and reduce method. 

    studentsInfo.map((ele, index)=>{

        const marks = ele.marks;

      const totalMarksObtained =   marks.reduce((acc, ele)=>{

            return acc + ele;

        },0)

        studentsInfo[index]["totalMarks"] = totalMarksObtained;

        // we can return like this 

        // return  {id:ele.id, name:ele.name, dept:ele.dept, marks:ele.marks, totalMarks: totalMarksObtained }

        // it will return in an array

    })

}


totalMarks(studentsInfo);


// *********************************************************************************************************************

// 3. find the average

const findAverage = (studentsInfo)=>{

    // using Map method

    studentsInfo.map((ele, index)=>{
        const totalMarks = ele.totalMarks;
        const totalSubjects = ele.marks.length;

        const avg = totalMarks/totalSubjects;

        studentsInfo[index]["average"] = avg;

    })

    // using for Method

    // for (let i =0;i<studentsInfo.length;i++){

    //     const totalMarks = studentsInfo[i].totalMarks;
    //     const totalsubject = studentsInfo[i].marks.length;

    //     const avg = totalMarks/totalsubject;

    //     console.log(avg);

    //    studentsInfo[i]["average"] = avg; 



    }
    



findAverage(studentsInfo);

// *********************************************************************************************************************

// 4. find the Grade

const checkGrade = (studentsInfo)=>{

    studentsInfo.map((ele, index)=>{

        var studentsAvergae = ele.average;

        if(studentsAvergae>=50){
    studentsInfo[index]["Grade"] ="Pass";
        }
        else{
    studentsInfo[index]["Grade"] ="Fail";

        }
    })


}

checkGrade(studentsInfo)
console.log(studentsInfo);

// *********************************************************************************************************************