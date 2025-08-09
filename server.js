import express from 'express';
import cors from 'cors';

const app = express();
const port = 3000;

app.use(cors());
app.use(express.json());

let quotes =[];
let id = 1;

// Test api (Get, Post, Put, Delete) => CRUD
app.get("/", (req, res) => {
    res.send("Hello World!");
});


// Get all quotes
app.get("/api/quotes", (req, res) => {
    res.json(quotes);
})

// Post a new quote
app.post("/api/quotes", (req, res) => {
    const {text} = req.body;

    const newQuote = {id: id++, text};
    quotes.push(newQuote);
    res.status(201).json(newQuote);
})

// Put (Update) a quote
app.put("/api/quotes/:id", (req, res) => {
    const quoteId = parseInt(req.params.id);
    const {text} = req.body;
    const quote = quotes.find(q => q.id === quoteId);

    if(quote){
        quote.text = text;
        res.json(quote);
    } else {
        res.status(404).json({error: "Quote not found"});
    }
})

// Delete a quote

app.delete("/api/quotes/:id", (req, res) => {
    const quoteId = parseInt(req.params.id);
    quotes = quotes.filter(q => q.id !== quoteId);
    res.status(204).send("Deleted"); // No content
})





app.listen(port, () => {
    console.log(`Servers is running on http://localhost:${port}`);
})