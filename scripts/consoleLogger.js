
document.addEventListener('DOMContentLoaded', function() {
  
    document.addEventListener('formValid', function(event) {
        const formData = event.detail;
        console.clear();

        console.log('ДАННЫЕ ФОРМЫ', 'font-weight: bold; font-size: 14px; color: #4CAF50;');
        console.log('='.repeat(40));
        console.log('ФИО:', formData.fullname);
        console.log('Телефон:', formData.phone);
        console.log('Email:', formData.email);
        console.log('Сообщение:', formData.message);
        console.log('='.repeat(40));
        console.log('Отправлено:', new Date().toLocaleString());
    });
});