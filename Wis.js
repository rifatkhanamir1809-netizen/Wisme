
(async () => {
  const id = new URLSearchParams(
    location.search
  ).get('id');

  const error = document.getElementById('error');

  if (!id) {
    error.textContent = 'Wish link সঠিক নয়।';
    return;
  }

  try {
    const response = await fetch(
      '/.netlify/functions/get-wish?id=' +
      encodeURIComponent(id)
    );

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.error || 'Wish পাওয়া যায়নি');
    }

    document.getElementById('wishTitle').textContent =
      data.to + '-এর জন্য একটি Wish';

    document.getElementById('occasion').textContent =
      data.occasion.toUpperCase();

    document.getElementById('message').textContent =
      data.message;

    document.getElementById('sender').textContent =
      data.from;

    document.title = 'A Wish for ' + data.to + ' — WishMe';

  } catch (e) {
    error.textContent = e.message;
  }
})();
