document.getElementById('year').textContent = new Date().getFullYear();

const form = document.getElementById('contact-form');
const status = document.getElementById('form-status');

form.addEventListener('submit', async (e) => {
  e.preventDefault();
  status.textContent = 'Илгээж байна...';
  const data = new FormData(form);

  // Formspree эсвэл өөр үйлчилгээ ашиглахын тулд доорх endpoint-ыг соль
  const endpoint = 'https://formspree.io/f/mkgknroe'

  try {
    const res = await fetch(endpoint, {
      method: 'POST',
      body: data,
      headers: { Accept: 'application/json' },
    });
    if (res.ok) {
      status.textContent = 'Мессеж амжилттай илгээлээ. Баярлалаа!';
      form.reset();
    } else {
      const json = await res.json();
      status.textContent = json?.error || 'Алдаа гарлаа. Дахин оролдоно уу.';
    }
  } catch (err) {
    status.textContent = 'Сүлжээний алдаа. Интернет холболтоо шалгана уу.';
  }
});
