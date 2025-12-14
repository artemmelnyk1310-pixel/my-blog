// app js
const express = require('express');
const app = express();
const port = 3000;

// Дозволяємо серверу обробляти JSON дані
app.use(express.json());
// Сервер роздаватиме статичні файли (наш HTML/JS фронтенд) з папки public
app.use(express.static('public'));

// Зберігання даних "in memory" (в масиві), як дозволено для 56 балів 
let posts = [
    { id: 1, title: "Приклад поста", description: "Опис першого поста", author: "Адмін" }
];

// 1. Отримати всі пости (Read) 
app.get('/api/posts', (req, res) => {
    res.json(posts);
});

// 2. Створити новий пост (Create) 
app.post('/api/posts', (req, res) => {
    const newPost = {
        id: Date.now(), // Генеруємо унікальний ID
        title: req.body.title,         // [cite: 15]
        description: req.body.description, // [cite: 16]
        author: req.body.author        // [cite: 16]
    };
    posts.push(newPost);
    res.status(201).json(newPost);
});

// 3. Видалити пост (Remove) 
app.delete('/api/posts/:id', (req, res) => {
    const id = parseInt(req.params.id);
    posts = posts.filter(post => post.id !== id);
    res.json({ message: "Post deleted" });
});

// 4. Редагувати пост (Edit) 
app.put('/api/posts/:id', (req, res) => {
    const id = parseInt(req.params.id);
    const postIndex = posts.findIndex(p => p.id === id);
    
    if (postIndex > -1) {
        posts[postIndex] = { ...posts[postIndex], ...req.body };
        res.json(posts[postIndex]);
    } else {
        res.status(404).json({ message: "Post not found" });
    }
});

app.listen(port, () => {
    console.log(`Сервер запущено на http://localhost:${port}`);
});