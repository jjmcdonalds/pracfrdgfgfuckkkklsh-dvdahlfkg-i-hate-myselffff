function confirm() {
    var levelEntry = Number(document.getElementById("levelno").value);
    switch(levelEntry){
        case 1:
            document.getElementById("difficulty").innerHTML="Level: Easy Mode";
            break;
    case 2:
        document.getElementById("difficulty").innerHTML="Level: Normal Mode";
        break;
    case 3:
        document.getElementById("difficulty").innerHTML="Level: Difficult Mode";
        break;
    default:
        window.alert("Invalid Section Number");
        }


}