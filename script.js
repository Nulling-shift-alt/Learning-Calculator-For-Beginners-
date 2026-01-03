const show = document.getElementById("show");

function hgf(input){
    show.value += input;
}

function cld(){
    show.value = "";
}

function caleq(){
    try{
        show.value = eval(show.value);
    }
    catch(error){
        show.value = "Error";
    }
}
