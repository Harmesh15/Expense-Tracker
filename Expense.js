 let form = document.querySelector('form');
 let input = document.querySelector('#inputval');
 let category = document.querySelector('#select');
 let desc = document.querySelector('#descinput');
 let button = document.querySelector('button');


 form.addEventListener('submit',function(Event){
    Event.preventDefault();
   
    let inputval = input.value;
    let categoryval = category.value;
    let descval = desc.value;

    let object = {
        inputval,
        categoryval,
        descval,
    }

    localStorage.setItem("data",JSON.stringify(object));

    let list = document.createElement('li');

    list.textContent = inputval + "  " + categoryval + "  " + descval ;

    let deleteBtn = document.createElement('button');
    deleteBtn.textContent = "Delete";

    list.appendChild(deleteBtn);

    let editbtn = document.createElement('button');
    editbtn.textContent = "Edit";

    list.appendChild(editbtn);

    let ulList = document.querySelector('.ul-list');
    ulList.append(list);

    console.log(ulList);

 })