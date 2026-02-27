let books = [ 
    { 
        id: 1,                     
        title: "Мастер и Маргарита", 
        author: "Михаил Булгаков",   
        year: 1966,                 
        genres: ["Роман", "Фантастика", "Сатира"],  
        status: "read",            
        rating: 5                  
    }, 
    { 
        id: 2, 
        title: "Преступление и наказание", 
        author: "Федор Достоевский", 
        year: 1866, 
        genres: ["Роман", "Психологический"], 
        status: "read", 
        rating: 4 
    }, 
    { 
        id: 3, 
        title: "1984", 
        author: "Джордж Оруэлл", 
        year: 1949, 
        genres: ["Антиутопия", "Фантастика", "Политика"], 
        status: "read", 
        rating: 5 
    }, 
    { 
        id: 4, 
        title: "Война и мир", 
        author: "Лев Толстой", 
        year: 1869, 
        genres: ["Роман", "Исторический"], 
        status: "reading",         
        rating: 0                  
    }, 
    { 
        id: 5, 
        title: "Гарри Поттер и философский камень", 
        author: "Джоан Роулинг", 
        year: 1997, 
        genres: ["Фэнтези", "Приключения"], 
        status: "planned",         
        rating: 0 
    } 
]; 
 
function saveBooksToStorage() { 
    localStorage.setItem('myLibraryBooks', JSON.stringify(books)); 
} 
 
function loadBooksFromStorage() { 
    const storedBooks = localStorage.getItem('myLibraryBooks'); 
     
    if (storedBooks) { 
        books = JSON.parse(storedBooks); 
    } 
} 
 
loadBooksFromStorage();