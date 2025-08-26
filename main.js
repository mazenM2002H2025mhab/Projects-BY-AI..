// بسيط: تفعيل سنة الفوتر، فتح الفورم، وتحقق من الفورم
document.addEventListener('DOMContentLoaded', function () {
  // سنة الفوتر
  document.getElementById('year').textContent = new Date().getFullYear();

  // mobile toggle
  const mobileToggle = document.getElementById('mobileToggle');
  const menu = document.querySelector('.menu');
  mobileToggle?.addEventListener('click', () => {
    if (menu.style.display === 'flex') menu.style.display = 'none';
    else menu.style.display = 'flex';
  });

  // فتح الفورم من الأزرار
  const openFormBtns = [document.getElementById('open-form'), document.getElementById('open-form-2')];
  openFormBtns.forEach(btn => {
    if (!btn) return;
    btn.addEventListener('click', () => {
      document.getElementById('name').focus();
      // ننتقل لعنصر الفورم
      document.getElementById('leadForm').scrollIntoView({ behavior: 'smooth', block: 'center' });
    });
  });

  // تحقّق بسيط للفورم
  const form = document.getElementById('leadForm');
  const nameInput = document.getElementById('name');
  const emailInput = document.getElementById('email');
  const phoneInput = document.getElementById('phone');
  const formSuccess = document.getElementById('formSuccess');

  function showError(elId, msg) {
    document.getElementById(elId).textContent = msg;
  }
  function clearErrors() {
    showError('nameError', '');
    showError('emailError', '');
    showError('phoneError', '');
    formSuccess.textContent = '';
  }

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    clearErrors();

    let valid = true;
    const nameVal = nameInput.value.trim();
    const emailVal = emailInput.value.trim();
    const phoneVal = phoneInput.value.trim();

    if (nameVal.length < 2) {
      showError('nameError', 'اكتب اسم صحيح على الأقل حرفين');
      valid = false;
    }

    // فحص إيميل بسيط
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(emailVal)) {
      showError('emailError', 'ايميل مش صحيح');
      valid = false;
    }

    // لو عايز فحص موبايل بسيط (مصرى)
    if (phoneVal) {
      const phoneRegex = /^(01)[0-9]{9}$/;
      if (!phoneRegex.test(phoneVal)) {
        showError('phoneError', 'ادخل رقم موبايل مصري صحيح (مثال: 01XXXXXXXXX)');
        valid = false;
      }
    }

    if (!valid) return;

    // محاكاة ارسال البيانات (بدون باكند)
    formSuccess.textContent = 'تم استلام طلبك! هنرد عليك قريبًا.';
    form.reset();

    // هنا ممكن تبعت طلب للباكند عبر fetch لو عندك endpoint:
    /*
    fetch('/api/lead', {
      method: 'POST',
      headers: {'Content-Type':'application/json'},
      body: JSON.stringify({name: nameVal, email: emailVal, phone: phoneVal, message: messageVal})
    }).then(...)
    */
  });

  // زر إعادة
  document.getElementById('resetBtn').addEventListener('click', function () {
    form.reset();
    clearErrors();
  });
});