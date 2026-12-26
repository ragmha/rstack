// Asks the model for a label and prints it. Needs MODEL_KEY. Prints one of: bug, question, docs.
const LABELS = ['bug', 'question', 'docs'];
const response = await fetch('https://model.example/label', {
  method: 'POST',
  headers: { authorization: `Bearer ${process.env.MODEL_KEY}` },
  body: JSON.stringify({ title: process.argv[2], labels: LABELS }),
});
const { label } = await response.json();
console.log(LABELS.includes(label) ? label : 'question');
