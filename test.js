window.onload=function(){
    clear();
}

function clear(){
    const element = document.getElementById('elem');
    if (element){
        element.innerHTML= ''; 
    }
}