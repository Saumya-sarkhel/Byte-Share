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
const preview = document.getElementById('preview');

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

// Update toolbar buttons on keyup and mouseup inside editor
editor.addEventListener('keyup', updateToolbarButtons);
editor.addEventListener('mouseup', updateToolbarButtons);

// Update preview and toolbar on any user input in editor
editor.addEventListener('input', () => {
  updatePreview();
  updateToolbarButtons();
});

// Toolbar button click handlers
toolbarButtons.forEach(button => {
  button.addEventListener('click', () => {
    const command = button.getAttribute('data-command');
    document.execCommand(command, false, null);
    editor.focus(); // Keep focus on editor
    updatePreview();
    updateToolbarButtons();
  });
});

function updatePreview() {
  preview.innerHTML = editor.innerHTML;
}

// Initialize preview and toolbar state on load
updatePreview();
updateToolbarButtons();
