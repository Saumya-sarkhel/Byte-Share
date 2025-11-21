// Animation on page load
window.addEventListener("load", () => {
  const sections = document.querySelectorAll("section");
  sections.forEach(sec => sec.classList.remove("visible"));
  setTimeout(() => {
    sections.forEach(sec => sec.classList.add("visible"));
  }, 100);
});

document.getElementById('year').textContent = new Date().getFullYear();

const editor = document.getElementById('editor');

// Toolbar button formatting
const toolbarButtons = document.querySelectorAll('.toolbar button');

function updateToolbarButtons() {
  toolbarButtons.forEach(button => {
    const command = button.getAttribute('data-command');
    if (document.queryCommandState(command)) {
      button.classList.add('active');
    } else {
      button.classList.remove('active');
    }
  });
}

// Update toolbar buttons on keyup, mouseup, and input inside editor
editor.addEventListener('keyup', updateToolbarButtons);
editor.addEventListener('mouseup', updateToolbarButtons);
editor.addEventListener('input', updateToolbarButtons);

// Toolbar button click handlers
toolbarButtons.forEach(button => {
  button.addEventListener('click', () => {
    const command = button.getAttribute('data-command');
    document.execCommand(command, false, null);
    editor.focus(); // Keep focus on editor
    updateToolbarButtons();
  });
});

// Initialize toolbar state on load
updateToolbarButtons();
