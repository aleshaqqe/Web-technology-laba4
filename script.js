'use strict';

function square(n){
  return n*n;
}


function average(num1,num2){
  return (num1+num2)/2;
}


function welcome(name){
  console.log(`Вітаю, ${name}`);
}


const student= {
  name:'Олексій',
  age:19,
  grades:[90,80,75,79],
  Adult:'',

  information: function(){
    console.log(`Ім'я: ${this.name}\nВік: ${this.age}\nGrades: ${this.grades.join(', ')}`);
  },
  totalGrades: function () {
    const sum = this.grades.reduce((acc, grade) => acc + grade, 0);
    console.log(`Сума оцінок: ${sum}`);
    return sum;
  },

}

function isAdult(){
  if(student.age>18){
    console.log("Вік більше 18 років")
    student.Adult=true;
  }else if(student.age=18){
    console.log("Вік рівно 18 років.")
    student.Adult=true;
  }
  else if(student.age<18 && student.age>0){
    console.log("Вік меньше 18 років.")
    student.Adult=false;
  }else{
    return false;
  }
}

//Виведення інформаціїї на сайт
const div = document.querySelector('.student__information');
div.innerHTML=`<p class=student__information-item>Ім'я студента: ${student.name}</p>
<p class=student__information-item>Вік студента: ${student.age}</p>
<p class=student__information-item>Успішність: ${student.grades.join(', ')}</p>
`
function addGrade() {
  let temp = Number(prompt('Яку оцінку додаємо?'));
  if (isNaN(temp)) {
    temp = 0;
  }

  // додаємо оцінку в масив
  student.grades.push(temp);
  console.log(`Додано нову оцінку: ${temp}`);

  // оновлюємо інформацію на сторінці
  div.innerHTML = `
    <p class="student__information-item">Ім'я студента: ${student.name}</p>
    <p class="student__information-item">Вік студента: ${student.age}</p>
    <p class="student__information-item">Успішність: ${student.grades.join(', ')}</p>
  `;
}
//Виконання тестів
console.log(square(3));
console.log(average(5,900));
welcome('Олексій');
student.information();
isAdult();
student.totalGrades();

