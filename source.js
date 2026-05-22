function myFunction() {
    var x = document.getElementById("navbar-mobile");
    var y = document.getElementById("overflow")
    if (x.className === "navbar-mobile" && y.className === "overflow") {
        x.className += " responsive";
        y.className += " overlay";
    } else {
        x.className = "navbar-mobile";
        y.className = "overflow"
    }
}   