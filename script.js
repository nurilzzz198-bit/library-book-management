const menuList = document.getElementById("menu");
const formSection = document.getElementById("formSection");
const switchInput = document.getElementById("switchBtn")
const readStatus = document.getElementById("status")

menuList.addEventListener("click", (e) => {
    const item = e.target.closest("li");
    if (item && item.textContent.trim() === "Add") {
        formSection.classList.toggle("active");
    };
})

function updateReadStatus() {
    readStatus.textContent = switchInput.checked
        ? "Sudah Dibaca"
        : "Belum Dibaca";
}


updateReadStatus();

switchInput.addEventListener("change", updateReadStatus);

const booksList = [];

class Books {
    title;
    author_name;
    genre;
    status;
    #id = crypto.randomUUID();

    constructor(title, author_name, genre, status = false, id = crypto.randomUUID()) {
        this.title = title;
        this.author_name = author_name;
        this.genre = genre;
        this.status = status;
        this.#id = id
    };

    get id() {
        return this.#id;
    };

    toJSON() {
        return {
            id: this.#id,
            title: this.title,
            author_name: this.author_name,
            genre: this.genre,
            status: this.status
        };
    };
}

function createDefaultBook() {
    const defaultBook = [];
    const gintama = new Books(
        "gintama",
        "sorachi",
        "comedy",
        true,
    );
    const onePiece = new Books(
        "one piece",
        "oda",
        "adventure",
        true,
    );

    defaultBook.push(gintama, onePiece);
    return defaultBook;
};

function saveToLocalStorage(value) {
    try {
        const ConvertData = JSON.stringify(value);
        localStorage.setItem("lib", ConvertData);
    } catch (error) {
        throw error;
    }
};

function initDataBook() {
    const storageData = localStorage.getItem("lib");
    if (storageData !== null) {
        const parsedData = JSON.parse(storageData);
        booksList.push(...parsedData.map((book) => {
            const newBook = new Books(
                book.title,
                book.author_name,
                book.genre,
                book.status,
                book.id
            )
            return newBook
        }))
    } else {
        const defaultBook = createDefaultBook();
        booksList.push(...defaultBook);
        saveToLocalStorage(booksList);
    };
};




const BookListComponents = document.getElementById("booksList");

function createBookCard(book) {
    const card = document.createElement("div");
    card.className = "card-book";
    card.dataset.id = book.id;
    card.innerHTML = `
         <img src="https://placehold.co/300x200" alt="Sampul buku" />
        <div class="info-book">
            <h3></h3>
            <p></p>
            <p></p>
            <p></p>
        </div>
        <div class="btn">
            <button class="deleteBtn"remove-id="${book.id}"><i class="fa-solid fa-trash-can"></i></button>
            <button class="changeBtn" change-id="${book.id}">${book.status ? '<i class="fa-solid fa-book-open"></i>': '<i class="fa-solid fa-book"></i>'}</button>
        </div>
    `

    const [title, author_name, genre, status,] = card.querySelectorAll(".info-book > *");
    title.textContent = `Judul Buku = ${book.title}`
    author_name.textContent = `Author Buku = ${book.author_name}`
    genre.textContent = `genre Buku = ${book.genre}`
    status.textContent = `Status: ${book.status ? "Sudah Dibaca ✅" : "Belum Dibaca ❎"}`;

    return card;
};

function renderBooks() {
    BookListComponents.replaceChildren(...booksList.map(createBookCard));
}


function addBook(title, author_name, genre, status) {
    if (
        !title.trim() || !author_name.trim() || !genre.trim()
    ) {
        console.log("semua data wajib di isi");
        return;
    };

    const newBook = new Books(
        title.trim(),
        author_name.trim(),
        genre.trim(),
        status
    );

    booksList.push(newBook);
    saveToLocalStorage(booksList);
    renderBooks();
}

const formBook = document.getElementById("formBook");

formBook.addEventListener("submit", (e) => {
    e.preventDefault();

    const item = new FormData(formBook);
    const title = item.get("title");
    const authorName = item.get("author_name");
    const genre = item.get("genre");
    const status = switchInput.checked;

    if (
        !title.trim() || !authorName.trim() || !genre.trim()
    ) {
        console.log("semua data wajib di isi");
        return;
    };

    addBook(title, authorName, genre, status);
    formBook.reset();
    updateReadStatus();
    formSection.classList.remove("active")
})

function removeBook(id) {
    const index = booksList.findIndex((book) => book.id === id);
    if(index < 0){
        return
    }else{
        booksList.splice(index,1);
    }

    saveToLocalStorage(booksList);
    renderBooks();
}

function editStatus(id){
    const book = booksList.find((book) => book.id === id);
    if(!book) return;

    book.status = !book.status;
    saveToLocalStorage(booksList);
    renderBooks();
}

BookListComponents.addEventListener("click" , (e) => {
    const removebtn = e.target.closest(".deleteBtn");
    const changeBtn = e.target.closest(".changeBtn");

    if(removebtn){
        const removeId = removebtn.getAttribute("remove-id");
        removeBook(removeId)
    }else if(changeBtn){
        const changeId = changeBtn.getAttribute("change-id");
        editStatus(changeId)
    }

})

initDataBook();
renderBooks();
updateReadStatus();




