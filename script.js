 function calculateGrade() {
      let attendance = parseFloat(document.getElementById("attendance").value);
      let quiz = parseFloat(document.getElementById("quiz").value);
      let exam = parseFloat(document.getElementById("exam").value);

      if (isNaN(attendance) || isNaN(quiz) || isNaN(exam) || isNaN(lecture)) {
          document.getElementById("result").innerText = "Please enter all your grades!";
        return;
      }

     
let finalGrade =(attendance * 0.25) + (quiz * 0.25) + (exam * 0.50);

      
    document.getElementById("average").innerText = "Your Final Grade is: " + finalGrade;
 }