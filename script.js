function createPost(){

const link = document.getElementById("postLink").value
const desc = document.getElementById("postDesc").value

if(link === "" || desc === ""){
alert("Please fill all fields")
return
}

const post = document.createElement("div")
post.className = "post"

post.innerHTML = `
<img src="${link}">
<p>${desc}</p>

<div class="commentSection">
<input type="text" placeholder="Write comment">
<button onclick="addComment(this)">Add</button>
<ul class="commentList"></ul>
</div>
`

document.getElementById("posts").appendChild(post)

document.getElementById("postLink").value=""
document.getElementById("postDesc").value=""
}

function addComment(button){

const commentInput = button.previousElementSibling
const commentText = commentInput.value

if(commentText === ""){
alert("Write a comment")
return
}

const li = document.createElement("li")
li.textContent = commentText

const commentList = button.nextElementSibling
commentList.appendChild(li)

commentInput.value=""
}