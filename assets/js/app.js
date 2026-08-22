const cl=console.log;

const bookForm = document.getElementById("bookForm")
const bookList = document.getElementById("bookList")
const bookControl = document.getElementById("bookControl")
const bookbtnadd = document.getElementById("bookbtnadd")
const bookbtnupdate = document.getElementById("bookbtnupdate")

let bookArr = [
    {
        bookName:"Harry Potter",
        bookId: "1"
    },
    {
        bookName:"The Alchemist",
        bookId:"2"
    },
    {
        bookName:"Atomic Habits",
        bookId:"3"
    },
    {
        bookName:"Rich Dad Poor Dad",
        bookId:"4"
    }
];

//read

function oncreatebookList(arr){
    let result =""
    arr.forEach((ele)=>{
        result +=`<li class="list-group-item d-flex justify-content-between align-items-center bg-info" id=${ele.bookId}>
                            <strong>${ele.bookName}</strong>
                            <div>
                                <i onClick="editBook(this)" class="fa-solid fa-pen-to-square fa-2x text-secondary" role="button"></i>
                                <i onClick="deleteBook(this)" class="fa-solid fa-trash fa-2x text-danger" role="button"></i>
                            </div>
                        </li>`
    })
    bookList.innerHTML = result;
}
oncreatebookList(bookArr)

//create

function onaddbook(eve){
    eve.preventDefault()
    let bookObj={
        bookName:bookControl.value,
        bookId:Date.now().toString()
    }
    bookArr.push(bookObj)
    bookForm.reset()
    let li = document.createElement('li')
    li.className = 'list-group-item d-flex justify-content-between align-items-center bg-info'
    li.setAttribute('id', bookObj.bookId)
    li.innerHTML = `<strong>${bookObj.bookName}</strong>
                            <div>
                                <i onClick="editBook(this)
                                " class="fa-solid fa-pen-to-square fa-2x text-secondary" role="button"></i>
                                <i onClick="deleteBook(this)" class="fa-solid fa-trash fa-2x text-danger" role="button"></i>
                            </div>`
    bookList.append(li)
}

//edit 

function editBook(ele){
    let EDIT_ID = ele.closest('li').id;
    let editObj = bookArr.find(t=>t.bookId === EDIT_ID)
    bookControl.value = editObj.bookName
    bookbtnadd.classList.add('d-none')
    bookbtnupdate.classList.remove('d-none')
    bookbtnupdate.setAttribute("EDIT_ID", EDIT_ID)
}

//delete

function deleteBook(ele){
    let REMOVE_ID = ele.closest('li').id;
    let getconfirmation = confirm(`Are you sure, you want to remove id ${REMOVE_ID}`)
    if(getconfirmation){
        let getIndex = bookArr.findIndex(s=>s.bookId === REMOVE_ID);
        bookArr.splice(getIndex, 1)
        ele.closest('li').remove()
    }
    
}

//update 

function onupdatebook(){
    let UPDATE_ID = this.getAttribute("EDIT_ID");
    this.removeAttribute("EDIT_ID");
    let updateObj={
        bookName:bookControl.value,
        bookId:UPDATE_ID
    }
    let getInd = bookArr.findIndex(e=>e.bookId === UPDATE_ID);
    bookArr[getInd]=updateObj
    cl(bookArr[getInd]=updateObj)
    document.getElementById(UPDATE_ID).querySelector('strong').innerHTML = updateObj.bookName
    bookForm.reset()
    bookbtnadd.classList.remove('d-none')
    bookbtnupdate.classList.add('d-none')
}

bookForm.addEventListener("submit", onaddbook)
bookbtnupdate.addEventListener("click", onupdatebook)






