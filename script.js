 let books = JSON.parse(localStorage.getItem("books")) || [];
        let authors = JSON.parse(localStorage.getItem("authors")) || [];
        displayBooks();
        function addBook() {
            let bookInput = document.getElementById("addBook").value.toUpperCase();
            let authorInput = document.getElementById("addAuthor").value.toUpperCase();
            let bookInfo =
             { book: bookInput, 
                author: authorInput };
            if (!bookInput || !authorInput) {
                document.getElementById("warning").style.display = "block";
            }
            else {
                document.getElementById("warning").style.display = "none";
                books.push(bookInfo);
                localStorage.setItem("books", JSON.stringify(books));
                localStorage.setItem("authors", JSON.stringify(authors));
                document.getElementById("addBook").value = "";
                document.getElementById("addAuthor").value = "";
                displayBooks();
            }
        }

        function displayBooks() {
            let bookList = document.getElementById("bookList");
            bookList.innerHTML = "<h3>Book List:</h3><ol>";
            for (let i = 0; i < books.length; i++) {
                bookList.innerHTML += `<br>
                <li >${books[i].book} by ${books[i].author}</li>
                <button onclick="removeBook(${i})" style="background-color: crimson;">Remove</button>
                <button onclick="editBook(${i})" style="background-color: skyblue;">Edit</button>
                <input type="checkbox" id="bookCheckbox${i}" style="margin-left: 19px;" onclick="markAsRead(${i})">
                <br>`;
            }
            bookList.innerHTML += "</ol>";
        }

        function markAsRead(index) {
            let checkbox = document.getElementById(`bookCheckbox${index}`);
            if (checkbox.checked) {
                books[index].read = true;
                alert(`${books[index].book} by ${books[index].author} marked as read.`);
                
            } else {
                books[index].read = false;
                alert(`${books[index].book} by ${books[index].author} marked as unread.`);
                checkbox.parentElement.style.textDecoration = "none";
            }
            localStorage.setItem("books", JSON.stringify(books));
        }
  

        function sortBooks() {
            let order = document.getElementById("bookOrder").value;
            if (order === "asc") {
                books.sort();
            } else {
                books.sort().reverse();
            }
            localStorage.setItem("books", JSON.stringify(books));
            localStorage.setItem("authors", JSON.stringify(authors));
            displayBooks();
        }
        
        function removeBook(index) {
            books.splice(index, 1);
            localStorage.setItem("books", JSON.stringify(books));
            localStorage.setItem("authors", JSON.stringify(authors));
            displayBooks();
        }
        function editBook(index) {
            let newBookName = prompt("Edit book name:", books[index].book);
            let newAuthorName = prompt("Edit author name:", books[index].author);
            if (newBookName && newAuthorName) {
                books[index] = { book: newBookName, author: newAuthorName };
                localStorage.setItem("books", JSON.stringify(books));
                localStorage.setItem("authors", JSON.stringify(authors));
                displayBooks();
            }
        }
        function searchItem() {
            let searchTerm = document.getElementById("searchByname").value.toLowerCase();
            let filteredBooks = books.filter(book => book.book.toLowerCase().includes(searchTerm));
            if (!filteredBooks.length) {
                document.getElementById("bookList").innerHTML = "<h3>No books found with that name</h3>";
            } else {
               document.getElementById("bookList").innerHTML = "<h3>Filtered Book List:</h3><ol>";
                for (let i = 0; i < filteredBooks.length; i++) {
                    document.getElementById("bookList").innerHTML += `<br>
                    <li>${filteredBooks[i].book} by ${filteredBooks[i].author}</li>
                    <button onclick="removeBook(${i})" style="background-color: crimson;">Remove</button>
                    <button onclick="editBook(${i})" style="background-color: skyblue;">Edit</button>
                    <br>`;
                }
                document.getElementById("bookList").innerHTML += "</ol>";
            }
        }
        function displayFilteredBooks(filteredBooks) {
            let bookList = document.getElementById("bookList");
            bookList.innerHTML = "<h3>Book List:</h3><ol>";
            for (let i = 0; i < filteredBooks.length; i++) {
                bookList.innerHTML += `<br>
                <li>${filteredBooks[i]}</li>
                <button onclick="removeBook(${i})">Remove</button>
                <button onclick="editBook(${i})">Edit</button>
                <br>`;
            }
            bookList.innerHTML += "</ol>";

            if (filteredBooks.length === 0) {
                bookList.innerHTML = "<h3>No books found with that name</h3>";
            }
        }
        function resetFilter() {
            document.getElementById("searchByname").value = "";
            displayBooks();
        }
       
        function filterByindex() {
            let index = document.getElementById("filterByindex").value-1;
            if (index < 0 || index >= books.length) {
                alert("Invalid index");
                return;
            }
           else {
                let filteredBooks = [books[index]];
              document.getElementById("bookList").innerHTML = "<h3>Filtered Book List:</h3><ol>";
                for (let i = 0; i < filteredBooks.length; i++) {
                    document.getElementById("bookList").innerHTML += `<br>
                    <li>${filteredBooks[i].book} by ${filteredBooks[i].author}</li>
                    <button onclick="removeBook(${i})" style="background-color: crimson;">Remove</button>
                    <button onclick="editBook(${i})" style="background-color: skyblue;">Edit</button>
                    <br>`;
                }
                document.getElementById("bookList").innerHTML += "</ol>";
            }
            document.getElementById("filterByindex").value = "";

        }
       function filterByletter() {
    let filterOption = document.getElementById("filterByletter").value;
    let filtered = [];

    if (filterOption === "all") {
        filtered = books;
    } else if (filterOption === "startsWithA") {
        filtered = books.filter(book => book.book.startsWith("A"));
    } else if (filterOption === "startsWithB") {
        filtered = books.filter(book => book.book.startsWith("B"));
    } else if (filterOption === "startsWithC") {
        filtered = books.filter(book => book.book.startsWith("C"));
    }

    if (filtered.length === 0) {
        document.getElementById("bookList").innerHTML = "<h3>No books found starting with that letter</h3>";
        return;
    }

    document.getElementById("bookList").innerHTML = "<h3>Filtered Book List:</h3><ol>";
    for (let i = 0; i < filtered.length; i++) {
        let originalIndex = books.indexOf(filtered[i]);
        document.getElementById("bookList").innerHTML += `<br>
            <li>${filtered[i].book} by ${filtered[i].author}</li>
            <button onclick="removeBook(${originalIndex})" style="background-color: crimson;">Remove</button>
            <button onclick="editBook(${originalIndex})" style="background-color: skyblue;">Edit</button>
            <br>`;
    }
    document.getElementById("bookList").innerHTML += "</ol>";
    document.getElementById("filterByletter").value = "all";
}

        function searchAuthor() {
            let searchTerm = document.getElementById("searchByauthor").value.toUpperCase();
            let filteredBooks = books.filter(book => book.author.toUpperCase().includes(searchTerm));
            if (!filteredBooks.length) {
                document.getElementById("bookList").innerHTML = "<h3>No books found with that author</h3>";
            } else {
                document.getElementById("bookList").innerHTML = "<h3>Filtered Book List:</h3><ol>";
                for (let i = 0; i < filteredBooks.length; i++) {
                    document.getElementById("bookList").innerHTML += `<br>
                    <li>${filteredBooks[i].book} by ${filteredBooks[i].author}</li>
                    <button onclick="removeBook(${i})" style="background-color: crimson;">Remove</button>
                    <button onclick="editBook(${i})" style="background-color: skyblue;">Edit</button>
                    <br>`;
                }
                document.getElementById("bookList").innerHTML += "</ol>";
            }
            document.getElementById("searchByauthor").value = "";
        }