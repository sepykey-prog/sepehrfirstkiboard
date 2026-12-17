function writetext(letter) {
    document.getElementById("texts").value+= letter;
}
function backspace() {
    var text = document.getElementById("texts");
    text.value=text.value.slice(0,-1)
}
function cleartext() {
    document.getElementById("texts").value="";
}
var big = false;
var fa = false;
function changeshift() {
    big = !big;

    if (big == true) {
        document.getElementById("shift").style.backgroundColor = "rgb(222, 107, 0)";
    }
    else {
        document.getElementById("shift").style.backgroundColor = "rgb(66, 66, 66)";
    }
}

function changelanguage() {
    fa =!fa;
    var keys = document.querySelectorAll(".b");
    for(var i = 0; i<keys.length; i++){
        if(fa == true){
            keys[i].innerHTML = keys[i].dataset.fa;
        }
        else{
            keys[i].innerHTML = keys[i].dataset.en;
        }
    }
}
function writetext(letter,persian) {
    if(fa== true){
        letter = persian
    }
    else if (big == true){
        letter = letter.toUpperCase();
    }
    else {
        letter = letter.toLowerCase();
    }
    document.getElementById("texts").value+=letter;
}
if(fa == true){
    document.getElementById("texts").style.direction = "rtl";
}
else{
     document.getElementById("texts").style.direction = "ltr";
}