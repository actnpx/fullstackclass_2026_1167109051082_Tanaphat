document.addEventListener('DOMContentLoaded', function () {
    const contactForm = document.getElementById('contactForm');

    if (!contactForm) return;

    contactForm.addEventListener('submit', function (event) {
        // ป้องกันไม่ให้หน้าเว็บรีเฟรชก่อนตรวจสอบเสร็จ
        event.preventDefault();

        const nameInput = document.getElementById('name');
        const emailInput = document.getElementById('email');
        const subjectInput = document.getElementById('subject');
        const messageInput = document.getElementById('message');

        const name = nameInput.value.trim();
        const email = emailInput.value.trim();
        const subject = subjectInput.value.trim();
        const message = messageInput.value.trim();

        // ตรวจสอบว่ากรอกข้อมูลครบทุกช่องหรือไม่
        if (name === '' || email === '' || subject === '' || message === '') {
            alert('กรุณากรอกข้อมูลให้ครบถ้วนทุกช่อง');
            return;
        }

        // ตรวจสอบรูปแบบอีเมลเบื้องต้น
        const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailPattern.test(email)) {
            alert('กรุณากรอกรูปแบบอีเมลให้ถูกต้อง');
            emailInput.focus();
            return;
        }

        // กรอกครบถ้วนและถูกต้องแล้ว
        alert('ส่งข้อความเสร็จสิ้น');
        contactForm.reset();
    });
});
