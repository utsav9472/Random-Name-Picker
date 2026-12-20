let Name = document.getElementById("names");
let btn = document.getElementById("add");
let output = document.getElementById("output");
let showname = document.getElementById("showname");
let namebtn = document.getElementById("namebtn");

let usernames = [];
// =============================add user in array==================================
btn.addEventListener("click", () => {
    let Username = Name.value.trim();
    if (Username === "") {
        alert("Please enter a name!");
        return;
    }
    usernames.push(Username)
    console.log(usernames)
    Display()
    Name.value = "";
})
// ===============================show array's username ==========================
function Display() {
    output.innerHTML = "";
    usernames.map((data, index) => {
        let ul = document.createElement("ul")
        let Delete = document.createElement("button");
        output.append(ul);
        output.append(Delete);
        Delete.textContent = "Delete";
        ul.innerHTML = `<li>${data}</li>`

        // =================================remove name function=================================
        function Deletename() {
            usernames.splice(index, 1)
            Display()
        }
        Delete.addEventListener("click", Deletename);
    })
}

// ===========================Random name select function =============================

namebtn.addEventListener("click", () => {
    if (usernames.length === 0) {
        alert("Please add names first!");
        return;
    }
    let randomindex = Math.floor(Math.random() * usernames.length)
    let randomname = usernames[randomindex];
    Displayname()
    // ============================Show random name =====================================
    function Displayname() {
        showname.innerHTML = `<h2>Name : ${randomname}</h2>`
    }

})

