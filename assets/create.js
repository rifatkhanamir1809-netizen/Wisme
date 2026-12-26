
const form = document.getElementById('wishForm');
const statusBox = document.getElementById('status');
const button = document.getElementById('submitBtn');

form.addEventListener('submit', async (e) => {
  e.preventDefault();

  button.disabled = true;
  button.textContent = 'তৈরি হচ্ছে...';
  statusBox.textContent = '';

  const data = Object.fromEntries(
    new FormData(form).entries()
  );

  try {
    const response = await fetch(
      '/.netlify/functions/create-wish',
      {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(data)
      }
    );

    const result = await response.json();

    if (!response.ok) {
      throw new Error(result.error || 'Wish তৈরি হয়নি');
    }

    location.href =
      '/wish.html?id=' + encodeURIComponent(result.id);

  } catch (error) {
    statusBox.textContent =
      error.message + ' — আবার চেষ্টা করো।';

    button.disabled = false;
    button.textContent = 'আমার Wish তৈরি করো →';
  }
});
