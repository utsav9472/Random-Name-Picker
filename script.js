let Name = document.getElementById("names");
let btn = document.getElementById("add");
let output = document.getElementById("output");
let usernames = [];

btn.addEventListener("click", () => {
    let Username = Name.value;
    usernames.push(Username)
    console.log(usernames)
    Display()
})

function Display() {
    output.innerHTML = "";
    usernames.map((data) => {
        let ul = document.createElement("ul")
        output.append(ul);
        ul.innerHTML += `<li>${data}</li>`
    })
}