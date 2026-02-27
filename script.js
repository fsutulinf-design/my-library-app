document.addEventListener('DOMContentLoaded', function() { 
    // eslint-disable-next-line no-undef
    loadBooksFromStorage(); 
     
    initApp(); 
}); 
 
function initApp() { 
    renderBooks(); 
     
    updateStats(); 
     
    setupEventListeners(); 
} 
 
function setupEventListeners() { 
    const bookForm = document.getElementById('book-form'); 
    bookForm.addEventListener('submit', handleAddBook); 
     
    const clearBtn = document.getElementById('clear-form'); 
    clearBtn.addEventListener('click', clearForm); 
     
    const filterStatus = document.getElementById('filter-status'); 
    filterStatus.addEventListener('change', renderBooks); 
     
    const searchInput = document.getElementById('search'); 
    searchInput.addEventListener('input', renderBooks); 
     
    const genreTags = document.querySelectorAll('.genre-tag'); 
    genreTags.forEach(tag => { 
        tag.addEventListener('click', function() { 
            this.classList.toggle('active'); 
        }); 
    }); 
     
    const stars = document.querySelectorAll('.star'); 
    stars.forEach(star => { 
        star.addEventListener('click', function() { 
            const value = parseInt(this.getAttribute('data-value')); 
            setRating(value); 
        }); 
    }); 
} 
 
function handleAddBook(event) { 
    event.preventDefault(); 
     
    const title = document.getElementById('title').value.trim(); 
    const author = document.getElementById('author').value.trim(); 
    const year = document.getElementById('year').value; // может быть пустым 
     
    const status = document.querySelector('input[name="status"]:checked').value; 
     
    const rating = parseInt(document.getElementById('rating').value); 
     
    const selectedGenres = []; 
    document.querySelectorAll('.genre-tag.active').forEach(tag => { 
        // textContent получает текстовое содержимое элемента 
        selectedGenres.push(tag.textContent); 
    }); 
     
    const customGenre = document.getElementById('custom-genre').value.trim(); 
    if (customGenre && !selectedGenres.includes(customGenre)) { 
        selectedGenres.push(customGenre); 
    } 
     
    if (!title || !author) { 
        // alert показывает всплывающее окно с сообщением 
        alert('Пожалуйста, заполните обязательные поля: Название и Автор'); 
        return; 
    } 
 
    if (window.editingBookId) { 
        // eslint-disable-next-line no-undef
        const bookIndex = books.findIndex(book => book.id === window.editingBookId); 
         
        if (bookIndex !== -1) { 
            // eslint-disable-next-line no-undef
            books[bookIndex] = { 
                id: window.editingBookId,
                title: title, 
                author: author, 
                year: year || 'Не указан', 
                genres: selectedGenres.length > 0 ? selectedGenres : ['Без жанра'], 
                status: status, 
                rating: rating || 0  
            }; 
             
            window.editingBookId = null; 
             
            const submitBtn = document.querySelector('#book-form button[type="submit"]'); 
            submitBtn.innerHTML = '<i class="fas fa-save"></i> Добавить в библиотеку'; 
             
            // eslint-disable-next-line no-undef
            saveBooksToStorage(); 
            renderBooks(); 
            updateStats(); 
            clearForm(); 
            showMessage('Книга успешно обновлена!', 'success'); 
            return; 
        } 
    } 
     
    const newBook = { 
        id: Date.now(), 
        title: title, 
        author: author, 
        year: year || 'Не указан', 
        genres: selectedGenres.length > 0 ? selectedGenres : ['Без жанра'], 
        status: status, 
        rating: rating 
    }; 
     
    // eslint-disable-next-line no-undef
    books.push(newBook); 
     
    // eslint-disable-next-line no-undef
    saveBooksToStorage(); 
     
    renderBooks(); 
     
    updateStats(); 
     
    clearForm(); 
     
    showMessage('Книга успешно добавлена в библиотеку!', 'success'); 
} 
 
function clearForm() { 
    document.getElementById('book-form').reset(); 
     
    document.getElementById('rating').value = 0; 
     
    document.querySelectorAll('.genre-tag.active').forEach(tag => { 
        tag.classList.remove('active'); 
    }); 
     
    document.querySelectorAll('.star').forEach(star => { 
        star.classList.remove('active'); 
    }); 
     
    document.querySelector('input[name="status"][value="planned"]').checked = true; 
} 
 
function setRating(value) { 
    const stars = document.querySelectorAll('.star'); 
    const ratingInput = document.getElementById('rating'); 
     
    stars.forEach(star => star.classList.remove('active')); 
     
    for (let i = 0; i < value; i++) { 
        stars[i].classList.add('active'); 
    } 
     
    ratingInput.value = value; 
} 
 
function renderBooks() { 
    const bookList = document.getElementById('book-list'); 
     
    const filterStatus = document.getElementById('filter-status').value; 
    const searchQuery = document.getElementById('search').value.toLowerCase(); 
     
    // eslint-disable-next-line no-undef
    let filteredBooks = books; 
     
    if (filterStatus !== 'all') { 
        filteredBooks = filteredBooks.filter(book => book.status === filterStatus); 
    } 
     
    if (searchQuery) { 
        filteredBooks = filteredBooks.filter(book =>  
             book.title.toLowerCase().includes(searchQuery) ||  
            book.author.toLowerCase().includes(searchQuery) 
        ); 
    } 
     
    if (filteredBooks.length === 0) { 
        bookList.innerHTML = ` 
            <div class="empty-state"> 
                <i class="fas fa-search fa-3x"></i> 
                <h3>Книги не найдены</h3> 
                <p>Попробуйте изменить параметры поиска или фильтра</p> 
            </div> 
        `; 
        return; 
    } 
     
    let booksHTML = ''; 
     
    filteredBooks.forEach(book => { 
        let starsHTML = ''; 
        for (let i = 1; i <= 5; i++) { 
            if (i <= book.rating) { 
                starsHTML += '<span class="star active">★</span>'; 
            } else { 
                starsHTML += '<span class="star">★</span>'; 
            } 
        } 
         
        let genresHTML = ''; 
        book.genres.forEach(genre => { 
            // Для каждого жанра создаем span с классом book-genre 
            genresHTML += `<span class="book-genre">${genre}</span>`; 
        }); 
         
        // eslint-disable-next-line no-useless-assignment
        let statusText = ''; 
        // eslint-disable-next-line no-useless-assignment
        let statusClass = ''; 
        if (book.status === 'planned') { 
            statusText = 'Запланирована'; 
            statusClass = 'status-planned'; 
        } else if (book.status === 'reading') { 
            statusText = 'Читаю сейчас'; 
            statusClass = 'status-reading'; 
        } else { 
            statusText = 'Прочитана'; 
            statusClass = 'status-read'; 
        } 
         
        booksHTML += ` 
            <div class="book-card ${book.status}"> 
                <h3 class="book-title">${book.title}</h3> 
                <div class="book-author"> 
                    <i class="fas fa-user-edit"></i> ${book.author} 
                </div> 
                <div class="book-meta"> 
                    <span><i class="fas fa-calendar-alt"></i> ${book.year}</span> 
                    <span><i class="fas fa-tag"></i> ${book.genres.length} жанра</span> 
                </div> 
                <div class="book-genres"> 
                    ${genresHTML} 
                </div> 
                <div class="book-rating"> 
                    ${starsHTML} 
                </div> 
                <span class="book-status ${statusClass}"> 
                    ${statusText} 
                </span> 
                <div class="book-actions"> 
                    <!-- Кнопка редактирования с вызовом функции editBook --> 
                    <!-- onclick - обработчик события клика --> 
                    <!-- ${book.id} - передаем ID книги в функцию --> 
                    <button class="btn-icon btn-edit" onclick="editBook(${book.id})"> 
                        <i class="fas fa-edit"></i> 
                    </button> 
                    <!-- Кнопка удаления с вызовом функции deleteBook --> 
                    <button class="btn-icon btn-delete" 
onclick="deleteBook(${book.id})"> 
                        <i class="fas fa-trash-alt"></i> 
                    </button> 
                </div> 
            </div> 
        `; 
    }); 
     
    bookList.innerHTML = booksHTML; 
} 
 
// eslint-disable-next-line no-unused-vars
function deleteBook(bookId) { 
    if (confirm('Вы уверены, что хотите удалить эту книгу из библиотеки?')) { 
        // eslint-disable-next-line no-undef
        const bookIndex = books.findIndex(book => book.id === bookId); 
         
        if (bookIndex !== -1) { 
            // eslint-disable-next-line no-undef
            books.splice(bookIndex, 1); 
             
            // eslint-disable-next-line no-undef
            saveBooksToStorage(); 
             
            renderBooks(); 
             
            updateStats(); 
             
            showMessage('Книга удалена из библиотеки', 'info'); 
        } 
    } 
} 
 
// eslint-disable-next-line no-unused-vars
function editBook(bookId) { 
    const book = book.find(b => b.id === bookId); 
     
    if (!book) return; 
     
    document.getElementById('title').value = book.title; 
    document.getElementById('author').value = book.author; 
    document.getElementById('year').value = book.year; 
     
    document.querySelector(`input[name="status"][value="${book.status}"]`).checked = 
true; 
     
    setRating(book.rating); 
     
    document.querySelectorAll('.genre-tag.active').forEach(tag => { 
        tag.classList.remove('active'); 
    }); 
     
    book.genres.forEach(genre => { 
        const genreTag = [...document.querySelectorAll('.genre-tag')] 
            .find(tag => tag.textContent === genre); 
        if (genreTag) { 
            genreTag.classList.add('active'); 
        } 
    }); 
     
    const nonStandardGenres = book.genres.filter(genre =>  
        ![...document.querySelectorAll('.genre-tag')] 
            .map(t => t.textContent).includes(genre) 
    ); 
    if (nonStandardGenres.length > 0) { 
        document.getElementById('custom-genre').value = nonStandardGenres.join(', '); 
    } 
     
    window.editingBookId = bookId; 
     
    const submitBtn = document.querySelector('#book-form button[type="submit"]'); 
    submitBtn.innerHTML = '<i class="fas fa-save"></i> Сохранить изменения'; 
     
    document.querySelector('.sidebar').scrollIntoView({ behavior: 'smooth' }); 
     
    showMessage('Редактируйте книгу и сохраните изменения', 'info'); 
} 
 
function updateStats() { 
    // eslint-disable-next-line no-undef
    const totalBooks = books.length; 
     
    // eslint-disable-next-line no-undef
    const readBooks = books.filter(book => book.status === 'read').length; 
     
    // eslint-disable-next-line no-undef
    const plannedBooks = books.filter(book => book.status === 'planned').length; 
     
    document.getElementById('total-books').textContent = totalBooks; 
    document.getElementById('read-books').textContent = readBooks; 
    document.getElementById('planned-books').textContent = plannedBooks; 
} 
 
function showMessage(text, type = 'info') { 
    const messageEl = document.createElement('div'); 
     
    messageEl.className = `message message-${type}`; 
     
    messageEl.innerHTML = ` 
        <i class="fas fa-${type === 'success' ? 'check-circle' : 'info-circle'}"></i> 
        <span>${text}</span> 
    `; 
     
    messageEl.style.cssText = ` 
        position: fixed;           /* Фиксированное позиционирование */ 
        top: 20px;                 /* 20px от верха */ 
        right: 20px;               /* 20px справа */ 
        background: ${type === 'success' ? '#d4edda' : '#d1ecf1'}; /* Цвет фона в 
зависимости от типа */ 
        color: ${type === 'success' ? '#155724' : '#0c5460'};     /* Цвет текста */ 
        padding: 15px 20px;        /* Внутренние отступы */ 
        border-radius: var(--border-radius); /* Скругленные углы */ 
        box-shadow: var(--box-shadow); /* Тень */ 
        display: flex;             /* Flexbox для выравнивания */ 
        align-items: center;       /* Центрирование по вертикали */ 
        gap: 10px;                 /* Расстояние между иконкой и текстом */ 
        z-index: 1000;             /* Поверх всех элементов */ 
        animation: slideIn 0.3s ease; /* Анимация появления */ 
    `; 
     
    document.body.appendChild(messageEl); 
     
    setTimeout(() => { 
        messageEl.style.animation = 'slideOut 0.3s ease'; 
         
        // Удаляем элемент после завершения анимации 
        setTimeout(() => { 
             
            if (messageEl.parentNode) { 
                 
                messageEl.parentNode.removeChild(messageEl); 
            } 
        }, 300);  
    }, 3000);  
} 
 
 
// eslint-disable-next-line no-undef
testStars(); 
 
const style = document.createElement('style'); 
 
style.textContent = ` 
    /* Анимация появления сообщения */ 
    @keyframes slideIn { 
        from { 
            transform: translateX(100%); /* Начинаем за пределами справа */ 
            opacity: 0;                  /* Полностью прозрачный */ 
        } 
        to { 
            transform: translateX(0);    /* Конечная позиция */ 
            opacity: 1;                  /* Полностью непрозрачный */ 
        } 
    } 
     
    /* Анимация исчезновения сообщения */ 
    @keyframes slideOut { 
        from { 
            transform: translateX(0);    /* Начинаем с текущей позиции */ 
            opacity: 1;                  /* Полностью непрозрачный */ 
        } 
        to { 
            transform: translateX(100%); /* Уезжаем за пределы справа */ 
            opacity: 0;                  /* Полностью прозрачный */ 
        } 
    } 
`; 
 
document.head.appendChild(style);