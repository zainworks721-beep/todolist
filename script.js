let arr = JSON.parse(localStorage.getItem("list")) || []

let index = null;

let edBotton = document.getElementById("edt")


let list


function check() {

    list = document.getElementById("list-text")

    if (list.value === "") {
        alert("enter a item")
    } else {
        arr.push(list.value)
    }

    localStorage.setItem("list",JSON.stringify(arr))
    console.log(arr)

    list.value = ''

    showtext()

}


function showtext() {

    let listitem = document.getElementById("listitem")

    listitem.innerHTML = ""
    for (let i = 0; i < arr.length; i++) {
        listitem.innerHTML += `<div class = "item"><li> ${arr[i]} <button onclick = "deleted(${i})"> deleted </button>  <button onclick = "edit(${i})"> edit </button> </div> </li>`
    }


}

function deleted(index) {

    arr.splice(index, 1)

   localStorage.setItem("list",JSON.stringify(arr))

    

    showtext()

}

function edit(indexE) {

    list.value = arr[indexE]

    index = indexE

    edBotton.classList.remove("ed")
    
    
    
}





function edma() {
    
    arr[index] = list.value
    
    index = null

     localStorage.setItem("list",JSON.stringify(arr))
    
    edBotton.classList.add("ed")

    list.value = ""

    showtext()



}