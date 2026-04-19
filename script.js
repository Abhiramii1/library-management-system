function checkLogin() {
    let isLoggedIn = localStorage.getItem("loggedIn");
    if (!isLoggedIn && !window.location.href.includes("login.html")) {
        window.location.href = "login.html";
    }
}

checkLogin();

function login() {
    let user = document.getElementById("username").value;
    let pass = document.getElementById("password").value;

    if (user === "admin" && pass === "1234") {
        localStorage.setItem("loggedIn", true);
        window.location.href = "index.html";
    } else {
        alert("Invalid Login");
    }
}

function logout() {
    localStorage.removeItem("loggedIn");
    window.location.href = "login.html";
}

let books = JSON.parse(localStorage.getItem("books")) || [];

function saveBooks() {
    localStorage.setItem("books", JSON.stringify(books));
}

function addBook() {
    let name = document.getElementById("bookName");

    if (!name || name.value === "") {
        alert("Enter book name");
        return;
    }

    books.push({
        name: name.value,
        status: "Available"
    });

    saveBooks();
    alert("Book Added!");
    name.value = "";
}

function displayBooks() {
    let list = document.getElementById("bookList");
    if (!list) return;

    list.innerHTML = "";

    books.forEach((book, index) => {
        let li = document.createElement("li");

        li.innerHTML = `
            ${book.name} - ${book.status}
            <div>
                <button onclick="issueBook(${index})">Issue</button>
                <button onclick="returnBook(${index})">Return</button>
                <button onclick="deleteBook(${index})">Delete</button>
            </div>
        `;

        list.appendChild(li);
    });
}

function issueBook(index) {
    if (books[index].status === "Issued") {
        alert("Already Issued");
        return;
    }

    books[index].status = "Issued";
    saveBooks();
    displayBooks();
}

function returnBook(index) {
    books[index].status = "Available";
    saveBooks();
    displayBooks();
}

function deleteBook(index) {
    books.splice(index, 1);
    saveBooks();
    displayBooks();
}

displayBooks();