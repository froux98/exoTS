import {Fruit} from "./Fruit";

let fruitSelector = document.querySelector('#fruitSelect');
let button : HTMLButtonElement | null = document.querySelector('#addBtn');
let list : HTMLLIElement | null = document.querySelector('#fruitList');
let count  = document.querySelector('#counter');

let countFruit = 0


button?.addEventListener('click', (): void => {
    let select : HTMLSelectElement | null =  document.querySelector('select');
    let value  = select?.value

    let addListFruit : HTMLLIElement = document.createElement('li');
    list?.insertAdjacentElement('afterend', addListFruit)
    console.log(addListFruit);
    if (typeof value === "string") {
        addListFruit.textContent = value
    }
   countFruit++

    let updatecount : HTMLDivElement | null = document.createElement('p');
    updatecount.innerHTML = ' Total : ' + countFruit + ' Fruits';
    count?.insertAdjacentElement('afterend', updatecount);

 let fruit = new Fruit(addListFruit.textContent)
    console.log(fruit.describe());

 if (value === value){

 }
})