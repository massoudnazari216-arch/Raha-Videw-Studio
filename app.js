const promptBox = document.getElementById('prompt');
const counter = document.getElementById('counter');
const notice = document.getElementById('notice');
const styleNames = {cinematic:'سینمایی',animation:'انیمیشن',realistic:'واقع‌گرایانه',social:'شبکه‌های اجتماعی'};
const digits = n => String(n).replace(/\d/g, d => '۰۱۲۳۴۵۶۷۸۹'[d]);

promptBox.addEventListener('input', () => counter.textContent = `${digits(promptBox.value.length)} / ۱۲۰۰`);
document.getElementById('clearPrompt').addEventListener('click', () => {
  promptBox.value = ''; counter.textContent = '۰ / ۱۲۰۰'; promptBox.focus();
});
document.querySelectorAll('input[name="style"]').forEach(input => input.addEventListener('change', () => {
  document.querySelectorAll('.style-option').forEach(el => el.classList.toggle('selected', el.contains(input) && input.checked));
}));
document.querySelectorAll('.idea').forEach(button => button.addEventListener('click', () => {
  promptBox.value = button.dataset.prompt;
  counter.textContent = `${digits(promptBox.value.length)} / ۱۲۰۰`;
  promptBox.scrollIntoView({behavior:'smooth', block:'center'});
  promptBox.focus();
}));
document.getElementById('generate').addEventListener('click', () => {
  const prompt = promptBox.value.trim();
  if (!prompt) {
    notice.hidden = false;
    notice.textContent = 'اول توضیح بده چه ویدئویی می‌خواهی بسازی.';
    promptBox.focus(); return;
  }
  const style = document.querySelector('input[name="style"]:checked').value;
  const duration = document.getElementById('duration').value;
  const ratio = document.getElementById('ratio').value;
  notice.hidden = false;
  notice.textContent = `متنت آماده است. سبک: ${styleNames[style]}، مدت: ${duration} ثانیه، اندازه: ${ratio}. هنوز موتور تولید ویدئو به سایت وصل نشده؛ بعد از انتخاب و راه‌اندازی موتور رایگان، همین دکمه ویدئوی واقعی تولید خواهد کرد.`;
  const saved = JSON.parse(localStorage.getItem('raha_prompts') || '[]');
  saved.unshift({prompt, style, duration, ratio, date:new Date().toLocaleString('fa-IR')});
  localStorage.setItem('raha_prompts', JSON.stringify(saved.slice(0,20)));
});
