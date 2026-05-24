document.addEventListener('DOMContentLoaded', () => {
    const form = document.getElementById('portfolioForm');
    const nameInput = document.getElementById('username');
    const emailInput = document.getElementById('useremail');
    const messageInput = document.getElementById('usermessage');

    const nameError = document.getElementById('nameError');
    const emailError = document.getElementById('emailError');
    const messageError = document.getElementById('messageError');
    const successToast = document.getElementById('successToast');

    form.addEventListener('submit', (e) => {
        e.preventDefault();
        let isFormValid = true;

        // Validar campo Nombre
        if (nameInput.value.trim().length < 3) {
            nameError.style.display = 'block';
            nameInput.style.borderColor = '#e74c3c';
            isFormValid = false;
        } else {
            nameError.style.display = 'none';
            nameInput.style.borderColor = '#333';
        }

        // Validar campo Correo
        const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailPattern.test(emailInput.value.trim())) {
            emailError.style.display = 'block';
            emailInput.style.borderColor = '#e74c3c';
            isFormValid = false;
        } else {
            emailError.style.display = 'none';
            emailInput.style.borderColor = '#333';
        }

        // Validar campo Mensaje
        if (messageInput.value.trim() === "") {
            messageError.style.display = 'block';
            messageInput.style.borderColor = '#e74c3c';
            isFormValid = false;
        } else {
            messageError.style.display = 'none';
            messageInput.style.borderColor = '#333';
        }

        // Lanzamiento de confirmación si todo es correcto
        if (isFormValid) {
            successToast.style.display = 'block';
            form.reset();

            // Quitar el aviso de éxito automáticamente a los 4 segundos
            setTimeout(() => {
                successToast.style.display = 'none';
            }, 4000);
        }
    });
});