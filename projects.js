(() => {
  const section = document.getElementById('projects');
  if (!section) return;
  section.querySelectorAll('.project-open').forEach(button => {
    const dialog = document.getElementById(button.dataset.project);
    if (!dialog) return;
    button.addEventListener('click', () => { if (!dialog.open) dialog.showModal(); });
    dialog.addEventListener('close', () => button.focus({preventScroll:true}));
    dialog.addEventListener('click', event => {
      if (event.target !== dialog) return;
      const r = dialog.getBoundingClientRect();
      if (event.clientX < r.left || event.clientX > r.right || event.clientY < r.top || event.clientY > r.bottom) dialog.close();
    });
  });
})();
