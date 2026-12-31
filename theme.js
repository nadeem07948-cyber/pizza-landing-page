// يطبّق الوضع المحفوظ قبل رسم الصفحة حتى لا تومض بالأبيض
try {
  if (localStorage.getItem('pizza-theme') === 'dark') document.documentElement.dataset.theme = 'dark';
} catch (error) {}
