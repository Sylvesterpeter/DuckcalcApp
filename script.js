let display = document.getElementById("display")


function buttonKey(input){
    display.value += input;
}


function clearDisplay(){
    display.value = "";
}

function calculate(){
    display.value = eval(display.value);
        
}


function del(){
    display.value = display.value.toString().slice(0,-1) ;
        
}

function per(){
    display.value %= eval(display.value);
       
}

//  if( display.value = ""){
//             display.value == 'error'
//         }


