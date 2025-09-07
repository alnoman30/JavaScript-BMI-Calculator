function bmiCalculator(){

    let height = document.getElementById('height');
    let weight = document.getElementById('weight');
    let calculate = document.getElementById('button') ;
    let form = document.getElementById('form');

    let score = document.getElementById('score');
    let result = document.querySelector('.result');


    calculate.addEventListener('click', function(){
       let newHeight = parseFloat(height.value);
       let newWeight = parseFloat(weight.value);
       
       newHeight = newHeight / 100;
       let sqrHeight  = newHeight * newHeight;
       let bmi = newWeight / sqrHeight;

       score.textContent = bmi.toFixed(2);
       result.style.display = 'block';
       if(score.textContent < 18.6){
        score.style.backgroundColor = '#fffa65';

       } else if(score.textContent < 24.9){
        score.style.backgroundColor = '#32ff7e';
       } else {
        score.style.backgroundColor = '#ff3838';
       }
       
    })


    form.addEventListener('submit',function(e){
        e.preventDefault();
    })
}

bmiCalculator()