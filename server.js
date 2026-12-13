
const express = require("express");
const path = require("path");

const app = express();
const PORT = 3000;

app.use(express.json());
app.use(express.static(__dirname));

app.get("/", (req, res) => {
    res.sendFile(path.join(__dirname, "index.html"));
});

// FAQ questions and answers
const faqs = [
    {
        question: "hello",
        answer: "Hello! Welcome to our FAQ Chatbot."
    },
    {
        question: "your name",
        answer: "I am an FAQ Chatbot."
    },
    {
        question: "how are you",
        answer: "I am fine! Thank you for asking."
    },
    {
        question: "what is your purpose",
        answer: "I help users find answers to frequently asked questions."
    },
    {
        question: "what is coding",
        answer: "Coding is the process of writing instructions for computers."
    },
    {
        question: "what is html",
        answer: "HTML is used to create the structure of web pages."
    },
    {
        question: "what is css",
        answer: "CSS is used to style and design web pages."
    },
    {
        question: "what is javascript",
        answer: "JavaScript makes websites interactive."
    },
    {
        question: "thank you",
        answer: "You're welcome! Have a great day."
    },
    {
        question: "bye",
        answer: "Goodbye! Visit again."
    }
];

// Chat route
app.post("/chat", (req, res) => {

    const userQuestion = req.body.question;

    if (!userQuestion || !userQuestion.trim()) {
        return res.status(400).json({
            answer: "Please enter a question."
        });
    }

    const question = userQuestion.toLowerCase();

    const result = faqs.find(faq =>
        question.includes(faq.question)
    );

    if (result) {
        res.json({ answer: result.answer });
    } else {
        res.json({
            answer: "Sorry, I don't know that answer. Please ask another question."
        });
    }
});

app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});
