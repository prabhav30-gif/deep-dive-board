// 1. Grab references to key HTML elements using their IDs
const topicForm = document.getElementById("topic-form");
const topicTitleInput = document.getElementById("topic-title");
const topicCategorySelect = document.getElementById("topic-category");
const topicsContainer = document.getElementById("topics-container");

// Helper function to create a new research card element
function createTopicCard(title, category, questionText = "", notesText = "") {
  const card = document.createElement("article");
  card.className = "topic-card";

  // Safe text creation so user input never breaks HTML structure
  const heading = document.createElement("h3");
  heading.textContent = title;

  const categoryPara = document.createElement("p");
  const categoryStrong = document.createElement("strong");
  categoryStrong.textContent = "Category: ";
  categoryPara.append(categoryStrong, category);

  const questionPara = document.createElement("p");
  const questionStrong = document.createElement("strong");
  questionStrong.textContent = "Key Question: ";
  const questionSpan = document.createElement("span");
  questionSpan.textContent =
    questionText || `What are the core facts, trade-offs, and open questions around "${title}"?`;
  questionPara.append(questionStrong, questionSpan);

  const textarea = document.createElement("textarea");
  textarea.placeholder = "Paste notes, links, or takeaways here...";
  textarea.value = notesText;

  const removeBtn = document.createElement("button");
  removeBtn.type = "button";
  removeBtn.textContent = "Remove";
  removeBtn.className = "remove-btn";
  removeBtn.addEventListener("click", () => {
    card.remove();
  });

  card.append(heading, categoryPara, questionPara, textarea, removeBtn);
  return card;
}

// 2. Listen for when the user submits the "Add Topic" form
topicForm.addEventListener("submit", (event) => {
  // Stop the browser from reloading the page on form submit
  event.preventDefault();

  const title = topicTitleInput.value.trim();
  const category = topicCategorySelect.value;

  if (!title) return;

  const newCard = createTopicCard(title, category);
  // Prepend puts the newest research topic first on the board
  topicsContainer.prepend(newCard);

  // Clear the text input and put the cursor back inside for fast entry
  topicTitleInput.value = "";
  topicTitleInput.focus();
});
