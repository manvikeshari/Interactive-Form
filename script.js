document.addEventListener('DOMContentLoaded', () => {
    const form = document.getElementById('registrationForm');
    const name = document.getElementById('name');
    const email = document.getElementById('email');
    const phone = document.getElementById('phone');
    const password = document.getElementById('password');
    const successMessage = document.getElementById('successMessage');

    const showError = (input, message) => {
        const formGroup = input.parentElement;
        input.classList.remove('success');
        input.classList.add('error');
        formGroup.classList.add('error');
        const errorElement = formGroup.querySelector('.error-message');
        errorElement.innerText = message;
    };

    const showSuccess = (input) => {
        const formGroup = input.parentElement;
        input.classList.remove('error');
        input.classList.add('success');
        formGroup.classList.remove('error');
        const errorElement = formGroup.querySelector('.error-message');
        errorElement.innerText = '';
    };

    const checkName = () => {
        if (name.value.trim() === '') {
            showError(name, 'Name is required');
            return false;
        } else if (name.value.trim().length < 2) {
            showError(name, 'Name must be at least 2 characters');
            return false;
        }
        showSuccess(name);
        return true;
    };

    const checkEmail = () => {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (email.value.trim() === '') {
            showError(email, 'Email is required');
            return false;
        } else if (!emailRegex.test(email.value.trim())) {
            showError(email, 'Please enter a valid email address');
            return false;
        }
        showSuccess(email);
        return true;
    };

    const checkPhone = () => {
    
        const phoneRegex = /^[\+]?[(]?[0-9]{3}[)]?[-\s\.]?[0-9]{3}[-\s\.]?[0-9]{4,6}$/;
        if (phone.value.trim() === '') {
            showError(phone, 'Phone number is required');
            return false;
        } else if (!phoneRegex.test(phone.value.trim())) {
            showError(phone, 'Please enter a valid phone number');
            return false;
        }
        showSuccess(phone);
        return true;
    };

    const checkPassword = () => {
        const passwordRegex = /^(?=.*\d)[A-Za-z\d@$!%*?&]{8,}$/;
        if (password.value === '') {
            showError(password, 'Password is required');
            return false;
        } else if (!passwordRegex.test(password.value)) {
            showError(password, 'Password must be at least 8 characters and contain a number');
            return false;
        }
        showSuccess(password);
        return true;
    };

    const inputs = [
        { element: name, validator: checkName },
        { element: email, validator: checkEmail },
        { element: phone, validator: checkPhone },
        { element: password, validator: checkPassword }
    ];

    inputs.forEach(inputObj => {

        inputObj.element.addEventListener('blur', inputObj.validator);
        
        inputObj.element.addEventListener('input', () => {
            
            if (inputObj.element.classList.contains('error')) {
                inputObj.validator();
            }
        });
    });

    form.addEventListener('submit', (e) => {
        e.preventDefault(); 

        const isNameValid = checkName();
        const isEmailValid = checkEmail();
        const isPhoneValid = checkPhone();
        const isPasswordValid = checkPassword();

        const isFormValid = isNameValid && isEmailValid && isPhoneValid && isPasswordValid;

        if (isFormValid) {

            form.style.display = 'none';
            successMessage.classList.remove('hidden');
            
        }
    });
});