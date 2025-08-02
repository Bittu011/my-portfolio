const express = require('express');
const bodyParser = require('body-parser');
const fs = require('fs');
const path = require('path');
const serverless = require('serverless-http');

const app = express();
const router = express.Router();

router.use(bodyParser.json());
router.use(express.static(path.join(__dirname, '../public')));

const dbPath = path.join(__dirname, 'db.json');

// Helper function to read data from db.json
const readData = () => {
    return JSON.parse(fs.readFileSync(dbPath));
};

// Helper function to write data to db.json
const writeData = (data) => {
    fs.writeFileSync(dbPath, JSON.stringify(data, null, 2));
};

// API endpoints
router.get('/posts', (req, res) => {
    res.json(readData().posts);
});

router.get('/posts/:id', (req, res) => {
    const post = readData().posts.find(p => p.id === parseInt(req.params.id));
    if (post) {
        res.json(post);
    } else {
        res.status(404).send('Post not found');
    }
});

router.post('/posts', (req, res) => {
    const data = readData();
    const newPost = { id: Date.now(), ...req.body };
    data.posts.push(newPost);
    writeData(data);
    res.status(201).json(newPost);
});

router.put('/posts/:id', (req, res) => {
    const data = readData();
    const index = data.posts.findIndex(p => p.id === parseInt(req.params.id));
    if (index !== -1) {
        data.posts[index] = { ...data.posts[index], ...req.body };
        writeData(data);
        res.json(data.posts[index]);
    } else {
        res.status(404).send('Post not found');
    }
});

router.delete('/posts/:id', (req, res) => {
    const data = readData();
    data.posts = data.posts.filter(p => p.id !== parseInt(req.params.id));
    writeData(data);
    res.status(204).send();
});

app.use('/.netlify/functions/server', router);

module.exports.handler = serverless(app);
