const STORAGE_KEY = "triptales_stories_v1";

const DEFAULT_STORIES = [
  {
    id: "seed-1",
    title: "Cherry Blossoms Along the Philosopher's Path",
    location: "Kyoto, Japan",
    story:
      "We arrived just after sunrise before the canal path filled with footsteps. Pale pink petals drifted across the water while small wooden shops began sliding open their shutters for morning tea.\n\nAt the end of the path, a quiet temple garden smelled of damp stone and cedar. We sat on the wooden veranda watching light move through the leaves until the city slowly woke up.",
    createdAt: "2026-04-06T07:30:00.000Z"
  },
  {
    id: "seed-2",
    title: "Slow Afternoon in an Olive Grove",
    location: "Val d'Orcia, Italy",
    story:
      "A warm breeze carried the scent of rosemary up the gravel road. We spent two unhurried hours sketching the hills and sharing fresh bread under silvery-green olive branches.\n\nWhen the sun dipped behind the ridge, the whole valley turned soft gold and sage, and every bell from the nearby hilltown echoed across the fields.",
    createdAt: "2026-05-18T15:10:00.000Z"
  }
];

function loadStories() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw === null) {
      return [...DEFAULT_STORIES];
    }
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [...DEFAULT_STORIES];
  } catch {
    return [...DEFAULT_STORIES];
  }
}

function saveStories(stories) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(stories));
  } catch {
    // Ignore storage quota or private-mode errors so the app remains usable.
  }
}

function formatDate(isoString) {
  const date = new Date(isoString);
  if (Number.isNaN(date.getTime())) {
    return "";
  }
  return date.toLocaleDateString(undefined, {
    year: "numeric",
    month: "short",
    day: "numeric"
  });
}

function buildMetaElement(item) {
  const meta = document.createElement("div");
  meta.className = "story-meta";

  if (item.location) {
    const locationBadge = document.createElement("span");
    locationBadge.className = "story-location";
    locationBadge.textContent = item.location;
    meta.appendChild(locationBadge);
  }

  const timeEl = document.createElement("time");
  timeEl.className = "story-date";
  timeEl.dateTime = item.createdAt;
  timeEl.textContent = formatDate(item.createdAt);
  meta.appendChild(timeEl);

  return meta;
}

function initComposerPage() {
  const storyForm = document.getElementById("story-form");
  if (!storyForm) {
    return;
  }

  const titleInput = document.getElementById("story-title");
  const locationInput = document.getElementById("story-location");
  const bodyInput = document.getElementById("story-body");
  const titleError = document.getElementById("title-error");
  const storyError = document.getElementById("story-error");
  const formFeedback = document.getElementById("form-feedback");

  function clearValidationErrors() {
    titleError.textContent = "";
    storyError.textContent = "";
    titleInput.classList.remove("input-invalid");
    bodyInput.classList.remove("input-invalid");
  }

  function validateStory(title, story) {
    clearValidationErrors();
    let isValid = true;

    if (title.trim() === "") {
      titleError.textContent = "Please enter a title for your travel story.";
      titleInput.classList.add("input-invalid");
      isValid = false;
    }

    if (story.trim() === "") {
      storyError.textContent = "Please write your travel story before posting.";
      bodyInput.classList.add("input-invalid");
      isValid = false;
    }

    return isValid;
  }

  storyForm.addEventListener("submit", (event) => {
    event.preventDefault();
    formFeedback.textContent = "";

    const title = titleInput.value;
    const location = locationInput.value.trim();
    const story = bodyInput.value;

    if (!validateStory(title, story)) {
      if (title.trim() === "") {
        titleInput.focus();
      } else {
        bodyInput.focus();
      }
      return;
    }

    const stories = loadStories();
    const newStory = {
      id: `story-${Date.now()}`,
      title: title.trim(),
      location,
      story: story.trim(),
      createdAt: new Date().toISOString()
    };

    stories.unshift(newStory);
    saveStories(stories);

    storyForm.reset();
    clearValidationErrors();

    formFeedback.textContent = "Story saved! ";
    const viewLink = document.createElement("a");
    viewLink.href = `story.html?id=${encodeURIComponent(newStory.id)}`;
    viewLink.textContent = "Read it now";

    const separator = document.createTextNode(" or ");

    const allLink = document.createElement("a");
    allLink.href = "stories.html";
    allLink.textContent = "view all saved stories";

    formFeedback.append(viewLink, separator, allLink, document.createTextNode("."));
  });

  titleInput.addEventListener("input", () => {
    if (titleInput.value.trim() !== "") {
      titleError.textContent = "";
      titleInput.classList.remove("input-invalid");
    }
  });

  bodyInput.addEventListener("input", () => {
    if (bodyInput.value.trim() !== "") {
      storyError.textContent = "";
      bodyInput.classList.remove("input-invalid");
    }
  });
}

function initStoriesPage() {
  const storiesList = document.getElementById("stories-list");
  const storyCount = document.getElementById("story-count");
  if (!storiesList || !storyCount) {
    return;
  }

  let stories = loadStories();

  function renderEmptyState() {
    const emptyBox = document.createElement("div");
    emptyBox.className = "empty-state";

    const message = document.createElement("p");
    message.textContent = "No saved travel stories yet. Write your first adventure!";

    const writeBtn = document.createElement("a");
    writeBtn.href = "index.html";
    writeBtn.className = "btn-primary";
    writeBtn.textContent = "Write a Story";

    emptyBox.append(message, writeBtn);
    storiesList.appendChild(emptyBox);
  }

  function createStoryCard(item) {
    const storyUrl = `story.html?id=${encodeURIComponent(item.id)}`;
    const article = document.createElement("article");
    article.className = "story-card";

    const cardLink = document.createElement("a");
    cardLink.className = "story-card-link";
    cardLink.href = storyUrl;

    const meta = buildMetaElement(item);

    const heading = document.createElement("h2");
    heading.className = "story-title";
    heading.textContent = item.title;

    const excerpt = document.createElement("p");
    excerpt.className = "story-excerpt";
    excerpt.textContent = item.story;

    cardLink.append(meta, heading, excerpt);

    const footer = document.createElement("div");
    footer.className = "story-footer";

    const readLink = document.createElement("a");
    readLink.className = "read-more-link";
    readLink.href = storyUrl;
    readLink.textContent = "Read full story \u2192";

    const deleteButton = document.createElement("button");
    deleteButton.type = "button";
    deleteButton.className = "btn-delete";
    deleteButton.textContent = "Remove";
    deleteButton.setAttribute("aria-label", `Remove story: ${item.title}`);
    deleteButton.addEventListener("click", () => {
      stories = stories.filter((entry) => entry.id !== item.id);
      saveStories(stories);
      renderStories();
    });

    footer.append(readLink, deleteButton);
    article.append(cardLink, footer);

    return article;
  }

  function renderStories() {
    storiesList.innerHTML = "";
    const total = stories.length;
    storyCount.textContent = total === 1 ? "1 saved story" : `${total} saved stories`;

    if (total === 0) {
      renderEmptyState();
      return;
    }

    stories.forEach((item) => {
      storiesList.appendChild(createStoryCard(item));
    });
  }

  renderStories();
}

function initSingleStoryPage() {
  const fullStoryContainer = document.getElementById("full-story");
  if (!fullStoryContainer) {
    return;
  }

  const params = new URLSearchParams(window.location.search);
  const storyId = params.get("id");
  const stories = loadStories();
  const storyItem = stories.find((entry) => entry.id === storyId);

  if (!storyItem) {
    const notFound = document.createElement("div");
    notFound.className = "empty-state";

    const msg = document.createElement("p");
    msg.textContent = "We couldn't find that travel story. It may have been removed.";

    const backBtn = document.createElement("a");
    backBtn.href = "stories.html";
    backBtn.className = "btn-primary";
    backBtn.textContent = "Browse Saved Stories";

    notFound.append(msg, backBtn);
    fullStoryContainer.appendChild(notFound);
    return;
  }

  document.title = `${storyItem.title} — TripTales`;

  const article = document.createElement("article");
  article.className = "full-story-card";

  const meta = buildMetaElement(storyItem);

  const heading = document.createElement("h1");
  heading.className = "full-story-title";
  heading.textContent = storyItem.title;

  const body = document.createElement("p");
  body.className = "full-story-body";
  body.textContent = storyItem.story;

  const actions = document.createElement("div");
  actions.className = "full-story-actions";

  const writeAnother = document.createElement("a");
  writeAnother.href = "index.html";
  writeAnother.className = "read-more-link";
  writeAnother.textContent = "Write another story \u2192";

  const deleteButton = document.createElement("button");
  deleteButton.type = "button";
  deleteButton.className = "btn-delete";
  deleteButton.textContent = "Remove story";
  deleteButton.addEventListener("click", () => {
    const updated = loadStories().filter((entry) => entry.id !== storyItem.id);
    saveStories(updated);
    window.location.href = "stories.html";
  });

  actions.append(writeAnother, deleteButton);
  article.append(meta, heading, body, actions);
  fullStoryContainer.appendChild(article);
}

initComposerPage();
initStoriesPage();
initSingleStoryPage();
