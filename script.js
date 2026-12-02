let display = document.getElementById("display");

function appendfvalue(value){
    if (display.value == "ERROR"){
        display.value = "";
        display.value += value;
    } else {
    display.value += value;
    }
}

function clearDisplay(){
    display.value = "";
}

function deleteLastCharacter(){
    display.value = display.value.slice(0, -1);
}

function calculateResults(){
    try {
        let expression = display.value
            .replace(/÷/g, '/')
            .replace(/x/g, '*')
            .replace(/％/g, '/100');
        display.value = eval(expression);
    } catch (error) {
        display.value = "ERROR";
    }
}

function toggleSign(){
    if(display.value.startsWith('-')){
        display.value = display.value.slice(1);
    } else {
        display.value = '-' + display.value;
    }
}