let Name = document.getElementById("names");
let btn = document.getElementById("add");
let output = document.getElementById("output");
let showname = document.getElementById("showname");
let namebtn = document.getElementById("namebtn");

let usernames = [];

btn.addEventListener("click", () => {
    let Username = Name.value;
    usernames.push(Username)
    console.log(usernames)
    Display(),
    Name.value = "";
})

 function Display () {
    setTimeout( ()=> {
    output.innerHTML = "";
    usernames.map((data, index) => {
        let ul = document.createElement("ul");
        let Delete = document.createElement("button");
        output.append(ul);
        output.append(Delete);
        Delete.textContent = "Delete";
        ul.innerHTML += `<li>${data}</li>`

        function Deletename() {
            usernames.splice(index, 1)
            Display()
        }
        Delete.addEventListener("click", Deletename);
    })
},3000)}

// namebtn.addEventListener("click")

