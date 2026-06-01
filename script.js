function getGrade(mark) {

    if (mark >= 95) {
        return "A+";
    }
    else if (mark >= 85) {
        return "A";
    }
    else if (mark >= 80) {
        return "A-";
    }
    else if (mark >= 70) {
        return "B";
    }
    else if (mark >= 60) {
        return "C";
    }
    else if (mark >= 50) {
        return "D";
    }
    else {
        return "F";
    }
}

function calculateGrades() {

    let subjects = [
        "science",
        "math",
        "english",
        "hindi",
        "social",
        "sanskrit"
    ];

    let total = 0;

    for (let subject of subjects) {

        let marks = parseInt(document.getElementById(subject).value);

        if (isNaN(marks) || marks < 0 || marks > 100) {
            alert("Please enter valid marks for all subjects (0-100)");
            return;
        }
        // isNaN - is not a valid number

        total += marks;

        let grade = getGrade(marks);

        document.getElementById(subject + "Grade").innerHTML = grade;

        if (grade === "F") {
            document.getElementById(subject + "Grade").className = "fail";
        }
        else {
            document.getElementById(subject + "Grade").className = "pass";
        }
    }

    let average = total / subjects.length;

    let overallGrade = getGrade(average);

    let overallCell = document.getElementById("overallGrade");

    overallCell.innerHTML = overallGrade;

    if (overallGrade === "F") {
        overallCell.className = "overall-grade fail";
    }
    else {
        overallCell.className = "overall-grade pass";
    }
}