function showResult(){

    var name = document.getElementById("name").value.trim();
    var obtained = document.getElementById("obtained").value;
    var total = document.getElementById("total").value;

    if(name === "" || obtained === "" || total === ""){
        alert("Please fill all fields");
        return;
    }

    obtained = Number(obtained);
    total = Number(total);

    if(total <= 0 || obtained > total){
        alert("Invalid marks");
        return;
    }

    var percentage = (obtained / total) * 100;

    var grade="", status="", cls="", remark="", emoji="";

    if(percentage >= 80){
        grade="A+";
        status="PASS";
        cls="pass";
        remark="Excellent Performance";
        emoji="🎉";
    }
    else if(percentage >= 70){
        grade="A";
        status="PASS";
        cls="pass";
        remark="Very Good";
        emoji="😃";
    }
    else if(percentage >= 60){
        grade="B";
        status="PASS";
        cls="pass";
        remark="Good";
        emoji="🙂";
    }
    else if(percentage >= 50){
        grade="C";
        status="PASS";
        cls="pass";
        remark="Average";
        emoji="😐";
    }
    else if(percentage >= 40){
        grade="D";
        status="PASS";
        cls="pass";
        remark="Satisfactory";
        emoji="🙂";
    }
    else{
        grade="F";
        status="FAIL";
        cls="fail";
        remark="Needs Improvement";
        emoji="😞";
    }

    document.getElementById("output").innerHTML =
        "<h2>"+emoji+" "+name+"</h2>" +
        "<p>Obtained: "+obtained+"</p>" +
        "<p>Total: "+total+"</p>" +
        "<p><b>Percentage:</b> "+percentage.toFixed(2)+"%</p>" +
        "<p><b>Grade:</b> "+grade+"</p>" +
        "<p><b>Remarks:</b> "+remark+"</p>" +
        "<div class='"+cls+"'>"+status+"</div>";
}