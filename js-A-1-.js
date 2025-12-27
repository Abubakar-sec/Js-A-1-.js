
// Q1 Add two Numbers
const num1 = 10;
const num2 = 5;
const addnums = num1 + num2;
console.log(addnums);  // Output 15

// Q2 Find if the conditions are obeyed or not?
const value1 = 10;
const value2 = 15;
if (value1 < value2) {
  console.log(true);
} else {
  console.log(false);
} // Output true

// Q3.Check the conditions
  let check1 ;
  let check2 ;
  if (check1 % 10 === 0 && check2 % 10 === 0) {
    console.log(true);
  } else if (check1 % 10 !== 0 && check2 % 10 !== 0) {
    console.log(false);
  } else {
    console.log(true);
  }; // guess your Output guys????


// Q4.Find the first digit of a 4 digit number 
  let N = 5555
  let first = Math.floor(N / 1000);
  console.log(first); // Output 5

// Q5.Find the last digit of a 4 digit number 
  let Per = 2511
  let last = Per % 10;
  console.log(last); // Output 1

// Q6.Find the remainder 
  let A = 10
  let B = 5
  let remainder = B % A;
  console.log(remainder); // Output 5

// Q7.Multiply two Numbers 
    let mul1 = 20
    let mul2 = 5 
    let multi = mul1*mul2
    console.log(multi); // Output 100

// Q8. Marks Calculator
  let val1 = 80
  let val2 = 80
  let val3 = 100
  const total = val1 + val2 + val3;
  const average = total / 3;
  console.log("Total Marks:", total); // Output 260
  console.log("Average Marks:", average);
  // Output 86.66666666666667

let textinput = document.getElementById('textinput')
let Show_M_Box = document.querySelector('.showMessageBox')
function showM(){ 
  let text = textinput.value
  if (text==='?') {
    Show_M_Box.innerHTML=text='So execute the code again try next'
  }else if (text==='/') {
    Show_M_Box.innerHTML=text='Khufiya darwaja'
  }else if (text==='$') {
    Show_M_Box.innerHTML=text='Password+> &'
  }else if (text==='&') {
    Show_M_Box.innerHTML=text='sim sim khul ja'
  }else{
    Show_M_Box.innerHTML=text='No Text.....'
  }

}