import express from 'express';
const app = express();
const prompt = 5000;

app.get('/', (req, res) => {
  res.send('Hello, World!');
});

app.listen(prompt, () => {
    console.log(`Server is running at http://localhost:${prompt}`);
})
