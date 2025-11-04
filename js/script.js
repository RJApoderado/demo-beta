// ───── Load header.html into index.html ─────
fetch('header.html')
  .then(response => response.text())
  .then(data => {
    document.getElementById('header-placeholder').innerHTML = data;

    // ───── Attach dropdown container logic after header loads ─────
    document.querySelectorAll('.dropdown-toggle').forEach(toggle => {
      toggle.addEventListener('click', () => {
        const targetId = toggle.getAttribute('data-target');
        const targetContainer = document.getElementById(targetId);
        const isVisible = targetContainer.style.display === 'block';

        // Hide all containers
        document.querySelectorAll('.dropdown-container').forEach(container => {
          container.style.display = 'none';
        });

        // Toggle selected container
        targetContainer.style.display = isVisible ? 'none' : 'block';
      });
    });

    // ───── Optional: Close containers when clicking outside ─────
    document.addEventListener('click', (e) => {
      if (
        !e.target.closest('.dropdown-toggle') &&
        !e.target.closest('.dropdown-container')
      ) {
        document.querySelectorAll('.dropdown-container').forEach(container => {
          container.style.display = 'none';
        });
      }
    });
  })
  .catch(error => console.error('Header load error:', error));

// ───── Load footer.html into index.html ─────
fetch('footer.html')
  .then(response => response.text())
  .then(data => {
    document.getElementById('footer-placeholder').innerHTML = data;
  })
  .catch(error => console.error('Footer load error:', error));
  