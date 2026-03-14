// grade-calculator 

let score = prompt("Enter your score(0-100):"); //tell the user to enter a score so the () opens a small box in the browser
 
//so  because the prompt() always returns text (string) you have to convert it to number
//so always convert to number
// convert to number

score = Number(score);         // now this converts "80" to 80 



if (isNaN(score) || score < 0 || score > 100) {                   // nan is to check if the input is valid
    console.log("invalid input. Please enter a number between 0 and 100.");      
}     

if (score >= 70) {
    console.log("Grade: A");
}
else {
    let grade;
    if (score >= 70) {
        grade = "A";
    }
    else if (score >= 60) {
        grade = "B";
    }
    else if (score >= 50) {
        grade = "C";
    }
    else if (score >= 45) {
        grade = "D"
    }
    else if (score >= 40) {
        grade = "E";
    }
    else {
        grade = "F";
    }

    console.log("Your grade using if/else is: " + grade);

    let gradeGroup = Math.floor(score / 10);

    switch (gradeGroup) {

        case 10:
        case 9:
        case 8:
        case 7:
            console.log("Switch Grade: A");
            break;

        case 6:
            console.log("Switch Grade: B");
            break;
                        
        case 5:
            console.log("Switch Grade: C");
                    
        case 4:
            console.log("Switch Grade: C");
            break;

        default:
            console.log("Switch Grade: F");
                        
    }
}


