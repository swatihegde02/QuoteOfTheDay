const quotes = [
  "The best way to predict the future is to invent it. – Alan Kay",
  "Do what you can, with what you have, where you are. – Theodore Roosevelt",
  "Stay hungry, stay foolish. – Steve Jobs",
  "Success is not final, failure is not fatal: It is the courage to continue that counts. – Winston Churchill",
  "Believe you can and you're halfway there. – Theodore Roosevelt"
];

function newQuote() {
  const randomIndex = Math.floor(Math.random() * quotes.length);
  document.getElementById("quote").innerText = quotes[randomIndex];
}
