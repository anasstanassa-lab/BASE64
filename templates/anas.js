let text = document.getElementById("inputText")

let result = document.getElementById("outputText")

let encode = document.getElementById("enco")

let decode = document.getElementById("deco")

encode.addEventListener('click' , encoder)
decode.addEventListener('click' , decoder)



 async function encoder(){
   
    const message = text.value;
    

    const response = await fetch('http://127.0.0.1:5000/encoder' , {
        method : "POST",
        headers : { "Content-Type": "application/json" },
        body :JSON.stringify({text : message})  
    });

    const data = await response.json();
    result.value = data.result;
}


 async function decoder(){
   
    const message = text.value;
    

    const response = await fetch('http://127.0.0.1:5000/decoder' , {
        method : "POST",
        headers : { "Content-Type": "application/json" },
        body :JSON.stringify({text : message})  
    });

    const data = await response.json();
    result.value = data.result;
}




