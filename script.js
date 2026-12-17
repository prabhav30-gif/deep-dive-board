const STORAGE_KEY = "deepdive_board_topics_v1";

const topicForm = document.getElementById("topic-form");
const topicTitleInput = document.getElementById("topic-title");
const topicCategorySelect = document.getElementById("topic-category");
const topicsContainer = document.getElementById("topics-container");

// Starter topic shown only on the very first visit (before anything is saved)
const defaultTopics = [
  {
    id: "sample-pillar-3a",
    title: "Swiss Pillar 3a Rules & Catch-Up Options",
    category: "Work / Reward",
    question: "How do contribution limits and retroactive/catch-up rules affect long-term wealth & reward planning?",
    notes: ""
  }
];

let topics = loadTopics();

let selectedCategory = "All";
const filterButtons = document.querySelectorAll(".filter-btn");

function loadTopics() {
  const saved = localStorage.getItem(STORAGE_KEY);
  if (!saved) {
    return [...defaultTopics];
  }
  try {
    const parsed = JSON.parse(saved);
    return Array.isArray(parsed) ? parsed : [...defaultTopics];
  } catch (err) {
    console.warn("Could not parse saved topics, using defaults.", err);
    return [...defaultTopics];
  }
}

function saveTopics() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(topics));
}

function createTopicCard(topic) {
  const card = document.createElement("article");
  card.className = "topic-card";

  const heading = document.createElement("h3");
  heading.textContent = topic.title;

  const categoryPara = document.createElement("p");
  const categoryStrong = document.createElement("strong");
  categoryStrong.textContent = "Category: ";
  categoryPara.append(categoryStrong, topic.category);

  const questionPara = document.createElement("p");
  const questionStrong = document.createElement("strong");
  questionStrong.textContent = "Key Question: ";
  const questionSpan = document.createElement("span");
  questionSpan.textContent = topic.question;
  questionPara.append(questionStrong, questionSpan);

  const textarea = document.createElement("textarea");
  textarea.placeholder = "Paste notes, links, or takeaways here...";
  textarea.value = topic.notes || "";

  // Save notes automatically whenever you type into the textarea
  textarea.addEventListener("input", () => {
    topic.notes = textarea.value;
    saveTopics();
  });

  const removeBtn = document.createElement("button");
  removeBtn.type = "button";
  removeBtn.textContent = "Remove";
  removeBtn.className = "remove-btn";
  removeBtn.addEventListener("click", () => {
    topics = topics.filter((item) => item.id !== topic.id);
    saveTopics();
    renderTopics();
  });

  card.append(heading, categoryPara, questionPara, textarea, removeBtn);
  return card;
}

function renderTopics() {
  topicsContainer.innerHTML = "";

  const visibleTopics =
    selectedCategory === "All"
      ? topics
      : topics.filter((topic) => topic.category === selectedCategory);

  if (visibleTopics.length === 0) {
    const emptyMsg = document.createElement("p");
    emptyMsg.textContent = `No research topics in "${selectedCategory}" yet.`;
    topicsContainer.appendChild(emptyMsg);
    return;
  }

  visibleTopics.forEach((topic) => {
    const card = createTopicCard(topic);
    topicsContainer.appendChild(card);
  });
}

topicForm.addEventListener("submit", (event) => {
  event.preventDefault();

  const title = topicTitleInput.value.trim();
  const category = topicCategorySelect.value;
  if (!title) return;

  const newTopic = {
    id: `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
    title,
    category,
    question: `What are the core facts, trade-offs, and open questions around "${title}"?`,
    notes: ""
  };

  // Put the newest topic at the front of the list and save
  topics.unshift(newTopic);
  saveTopics();
  renderTopics();

  topicTitleInput.value = "";
  topicTitleInput.focus();
});

filterButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    selectedCategory = btn.dataset.category;

    filterButtons.forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");

    renderTopics();
  });
});
// Initial render on page load
renderTopics();

