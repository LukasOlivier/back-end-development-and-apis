import express from 'express';
import path from 'path';
import { inputCleaner, inputValidator } from './middleware.js';

const app = express();

app.use(express.urlencoded({ extended: true }));
app.use(express.json());

app.get('/', (req, res) => {
  res.redirect('/form');
});

app.use(
  '/form',
  express.static(path.join(import.meta.dirname, 'public'), {
    index: 'index.html',
  })
);

app.post('/submit', inputCleaner, inputValidator, (req, res) => {
  res.json({
    username: req.body.username,
    comment: req.body.comment,
  });
});

app.listen(3000, () => {
  console.log('Server started');
});