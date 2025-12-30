const form= document.querySelector('form'); 

form.addEventListener('submit',function(e){
    e.preventDefault();
    const height = parseInt(document.querySelector('#height').value);
    const weight = parseInt(document.querySelector('#weight').value);
    const results = document.querySelector('#results ');
    if(height==''||weight==''||height<0||isNaN(height)||weight<0||isNaN(weight)){
        results.innerHTML= "Please give a valid value";
    }
    else{
        const bmi = (weight/((height*height)/10000)).toFixed(2)
        results.innerHTML = `<span>${bmi}</span>`;
    }
})