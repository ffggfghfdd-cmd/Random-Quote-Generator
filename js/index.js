const quotes = [
     "Be the change that you wish to see in the world.",
    "I'm selfish, impatient and a little insecure. I make mistakes, I am out of control and at times hard to handle. But if you can't handle me at my worst, then you sure as hell don't deserve me at my best." ,
    "So many books, so little time. ",
    "A room without books is like a body without a soul.",
    "If you tell the truth, you don't have to remember anything.",
    "To live is the rarest thing in the world. Most people exist, that is all.",
    "A friend is someone who knows all about you and still loves you.",
    
];

const btn =
document.getElementById("new-quote");
const quoteText =
document.getElementById("quote");

function getRandomeQuote(){
    let randomindex = Math.floor(Math.random()* quotes.length);
    return quotes[randomindex];
}
btn.addEventListener("click", function(){
    let newQuote = getRandomeQuote();
    quoteText.textContent = newQuote;
});