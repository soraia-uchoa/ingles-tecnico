alert = ('ingles')
    function BMIcalculator(weight,height) {
        if (weight <= 0 || height <= 0) {
            return "invalid values!";

        }

        let bmi = weight/ (height * height);
            return bmi.toFixed(2); //returns the bmi wich 2 decimal places

    }

function classificadorIMC(bmi) {
    if (bmi < 18.5) return "underweight";
    if (bmi < 25) return "normal weight";
    if (bmi < 30) return "Overweight";
    if (bmi < 35) return "obesity grade I";
    if (bmi < 40) return "obesity grade II";
    return "obesity grade III";
}
let imc = BMIcalculator (80,1.7)
console.log (imc)

console.log(classificadorIMC (imc))