document.addEventListener('DOMContentLoaded', () => {
  const form = document.getElementById('student-form');
  const message = document.getElementById('form-message');

  if (!form) return;

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    message.textContent = '';

    // Client-side check (the server validates again)
    const name = form.name.value.trim();
    const course = form.course.value.trim();
    const year = parseInt(form.year_level.value, 10);

    if (name === '') {
      message.textContent = 'Name is required.';
      return;
    }
    if (course === '') {
      message.textContent = 'Course is required.';
      return;
    }
    if (isNaN(year) || year < 1 || year > 5) {
      message.textContent = 'Year level must be between 1 and 5.';
      return;
    }

    try {
      const res = await fetch('api/create.php', {
        method: 'POST',
        body: new FormData(form),
      });
      const data = await res.json();

      if (data.success) {
        message.textContent = 'Student added!';
        form.reset();
        // Refresh the table if the Read member exposes a loader
        if (typeof loadStudents === 'function') loadStudents();
      } else {
        // textContent keeps <b>Test</b> as plain text
        message.textContent = (data.errors || [data.error]).join(' ');
      }
    } catch (err) {
      message.textContent = 'Could not reach the server.';
    }
  });
});