document.addEventListener('DOMContentLoaded', () => {
  const monthlyBtn = document.getElementById('monthlyBtn');
  const yearlyBtn = document.getElementById('yearlyBtn');
  const amounts = document.querySelectorAll('.amount');

  function updatePrices(isYearly) {
    amounts.forEach(amount => {
      const parent = amount.parentElement;
      const targetValue = isYearly 
        ? amount.getAttribute('data-yearly') 
        : amount.getAttribute('data-monthly');

      // Subtle fade effect when switching pricing
      parent.style.opacity = '0';
      setTimeout(() => {
        amount.textContent = targetValue;
        parent.style.opacity = '1';
      }, 150);
    });
  }

  monthlyBtn.addEventListener('click', () => {
    monthlyBtn.classList.add('active');
    yearlyBtn.classList.remove('active');
    updatePrices(false);
  });

  yearlyBtn.addEventListener('click', () => {
    yearlyBtn.classList.add('active');
    monthlyBtn.classList.remove('active');
    updatePrices(true);
  });
});