function myFunction()   {
    document.getElementById("demo").innerHTML = '<p> I learned most of the materials here: <a href="https://www.w3schools.com/">W3Schools</a></p>';
}


function myFunction2()   {
        const d= new Date();

        const days = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];

        const months = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];

        const dayOfWeek = days[d.getDay()];
        const month = months[d.getMonth()];
        const day = d.getDate();
        const year = d.getFullYear();
        document.getElementById("demo2").innerHTML = `${dayOfWeek}, ${month} ${day}, ${year}`;
 }


        let currentTheme = "style1";
        function toggleTheme() {
           const themeLink = document.getElementById("themeStylesheet");
           if (currentTheme === "style1") {
              themeLink.href = "style2.css";
              currentTheme = "style2";
            }   
            else {
               themeLink.href = "style1.css";
               currentTheme = "style1";
            }
        }
   
    function HideRow2() {
        var x = document.getElementById("row2");
        if (x.style.display === "none") {
            x.style.display = "table";
        } 
        else {
            x.style.display = "none";
        }
    }

    function HideRow3() {
        var x = document.getElementById("row3");
        if (x.style.display === "none") {
            x.style.display = "table";
        } 
        else {
            x.style.display = "none";
        }
    }
    function HideRow4() {
        var x = document.getElementById("row4");
        if (x.style.display === "none") {
            x.style.display = "table";
        } 
        else {
            x.style.display = "none";
        }
    }