(() => {
    'use strict';

    const form = document.getElementById('feedbackForm');
    const nameInput = document.getElementById('userName');
    const nameError = document.getElementById('userNameError');
    const emailInput = document.getElementById('userEmail');
    const emailError = document.getElementById('userEmailError');
    const phoneInput = document.getElementById('userPhone');
    const phoneError = document.getElementById('userPhoneError');
    const topicSelect = document.getElementById('feedbackTopic');
    const messageInput = document.getElementById('userMessage');
    const messageError = document.getElementById('userMessageError');
    const charCountEl = document.getElementById('messageCharCount');
    const consentInput = document.getElementById('feedbackConsent');
    const consentError = document.getElementById('feedbackConsentError');

    const successModal = document.getElementById('successModal');
    const modalContent = document.getElementById('modalContent');
    const modalSummary = document.getElementById('modalSummary');
    const closeModalBtn = document.getElementById('closeModalBtn');

    if (!form || !nameInput || !emailInput || !messageInput || !consentInput || !successModal || !modalContent || !closeModalBtn) {
        return;
    }

    const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
    const MIN_MESSAGE_LENGTH = 10;

    const touched = {
        name: false,
        email: false,
        phone: false,
        message: false,
        consent: false
    };

    let previousActiveElement = null;
    let closeModalTimer = null;

    function setFieldError(inputEl, errorEl, message) {
        if (!inputEl || !errorEl) return;
        const hasError = Boolean(message);
        inputEl.setAttribute('aria-invalid', String(hasError));

        if (inputEl.type !== 'checkbox') {
            inputEl.classList.toggle('border-error', hasError);
            inputEl.classList.toggle('focus:ring-error', hasError);
            inputEl.classList.toggle('border-border', !hasError);
            inputEl.classList.toggle('focus:ring-primary', !hasError);
        }

        errorEl.textContent = message || '';
        errorEl.classList.toggle('hidden', !hasError);
    }

    function resetFieldValidation(inputEl, errorEl) {
        if (!inputEl || !errorEl) return;
        inputEl.removeAttribute('data-valid');
        inputEl.setAttribute('aria-invalid', 'false');
        if (inputEl.type !== 'checkbox') {
            inputEl.classList.remove('border-error', 'focus:ring-error');
            inputEl.classList.add('border-border', 'focus:ring-primary');
        }
        errorEl.textContent = '';
        errorEl.classList.add('hidden');
    }

    function validateName() {
        const value = nameInput.value.trim();
        let errorMessage = '';

        if (!value) {
            errorMessage = 'Будь ласка, введіть ваше ім’я.';
        } else if (value.length < 2) {
            errorMessage = 'Ім’я має містити щонайменше 2 символи.';
        }

        setFieldError(nameInput, nameError, errorMessage);
        if (!errorMessage) nameInput.setAttribute('data-valid', 'true');
        else nameInput.removeAttribute('data-valid');
        return !errorMessage;
    }

    function validateEmail() {
        const value = emailInput.value.trim();
        let errorMessage = '';

        if (!value) {
            errorMessage = 'Будь ласка, введіть електронну пошту.';
        } else if (!EMAIL_REGEX.test(value)) {
            errorMessage = 'Введіть коректну адресу електронної пошти (наприклад, student@example.com).';
        }

        setFieldError(emailInput, emailError, errorMessage);
        if (!errorMessage) emailInput.setAttribute('data-valid', 'true');
        else emailInput.removeAttribute('data-valid');
        return !errorMessage;
    }

    function validatePhone() {
        if (!phoneInput || !phoneError) return true;
        const raw = phoneInput.value.trim();
        if (!raw) {
            resetFieldValidation(phoneInput, phoneError);
            return true;
        }

        const digitsOnly = raw.replace(/\D/g, '');
        let isFormatValid = false;
        let errorMessage = 'Введіть коректний номер телефону (+380...).';

        if (digitsOnly.startsWith('380') && digitsOnly.length === 12) {
            isFormatValid = true;
        } else if (digitsOnly.startsWith('0') && digitsOnly.length === 10) {
            isFormatValid = true;
        } else if (digitsOnly.length > 12) {
            errorMessage = 'Забагато цифр у номері телефону.';
        } else if (digitsOnly.length < 10) {
            errorMessage = 'Номер телефону занадто короткий.';
        }

        if (isFormatValid) {
            phoneInput.value = digitsOnly.length === 10 ? `+38${digitsOnly}` : `+${digitsOnly}`;
            setFieldError(phoneInput, phoneError, '');
            phoneInput.setAttribute('data-valid', 'true');
            return true;
        }

        setFieldError(phoneInput, phoneError, errorMessage);
        phoneInput.removeAttribute('data-valid');
        return false;
    }

    function updateMessageCounter() {
        if (!charCountEl) return;
        const len = messageInput.value.trim().length;
        if (len === 0) {
            charCountEl.textContent = `Мінімум ${MIN_MESSAGE_LENGTH} символів`;
        } else if (len < MIN_MESSAGE_LENGTH) {
            charCountEl.textContent = `${len} / ${MIN_MESSAGE_LENGTH} символів`;
        } else {
            charCountEl.textContent = `${len} символів`;
        }
    }

    function validateMessage() {
        const value = messageInput.value.trim();
        let errorMessage = '';

        if (!value) {
            errorMessage = 'Будь ласка, напишіть текст повідомлення.';
        } else if (value.length < MIN_MESSAGE_LENGTH) {
            errorMessage = `Повідомлення занадто коротке — додайте ще хоча б ${MIN_MESSAGE_LENGTH - value.length} симв.`;
        }

        setFieldError(messageInput, messageError, errorMessage);
        if (!errorMessage) messageInput.setAttribute('data-valid', 'true');
        else messageInput.removeAttribute('data-valid');
        return !errorMessage;
    }

    function validateConsent() {
        const errorMessage = consentInput.checked
            ? ''
            : 'Підтвердіть згоду на обробку звернення.';
        setFieldError(consentInput, consentError, errorMessage);
        return !errorMessage;
    }

    nameInput.addEventListener('input', () => {
        if (touched.name) validateName();
    });
    nameInput.addEventListener('blur', () => {
        touched.name = true;
        validateName();
    });

    emailInput.addEventListener('input', () => {
        if (touched.email) validateEmail();
    });
    emailInput.addEventListener('blur', () => {
        touched.email = true;
        validateEmail();
    });

    if (phoneInput) {
        phoneInput.addEventListener('input', (e) => {
            const cleaned = e.target.value.replace(/[^\d\+\s\(\)\-]/g, '');
            if (e.target.value !== cleaned) {
                e.target.value = cleaned;
            }
            if (touched.phone) validatePhone();
        });
        phoneInput.addEventListener('blur', () => {
            touched.phone = true;
            validatePhone();
        });
    }

    messageInput.addEventListener('input', () => {
        updateMessageCounter();
        if (touched.message) validateMessage();
    });
    messageInput.addEventListener('blur', () => {
        touched.message = true;
        validateMessage();
    });

    consentInput.addEventListener('change', () => {
        touched.consent = true;
        validateConsent();
    });

    function openModal(summaryText) {
        clearTimeout(closeModalTimer);
        previousActiveElement = document.activeElement;

        if (modalSummary && summaryText) {
            modalSummary.textContent = summaryText;
        }

        successModal.classList.remove('hidden');
        successModal.classList.add('flex');
        successModal.setAttribute('aria-hidden', 'false');
        document.body.style.overflow = 'hidden';

        requestAnimationFrame(() => {
            successModal.classList.remove('opacity-0');
            modalContent.classList.remove('scale-95', 'opacity-0');
            closeModalBtn.focus();
        });

        document.addEventListener('keydown', handleModalKeydown);
    }

    function closeModal() {
        clearTimeout(closeModalTimer);

        successModal.classList.add('opacity-0');
        modalContent.classList.add('scale-95', 'opacity-0');
        successModal.setAttribute('aria-hidden', 'true');

        closeModalTimer = setTimeout(() => {
            successModal.classList.add('hidden');
            successModal.classList.remove('flex');
            document.body.style.overflow = '';

            if (previousActiveElement && typeof previousActiveElement.focus === 'function') {
                previousActiveElement.focus();
            }
        }, 300);

        document.removeEventListener('keydown', handleModalKeydown);

        form.reset();
        touched.name = false;
        touched.email = false;
        touched.phone = false;
        touched.message = false;
        touched.consent = false;

        resetFieldValidation(nameInput, nameError);
        resetFieldValidation(emailInput, emailError);
        resetFieldValidation(phoneInput, phoneError);
        resetFieldValidation(messageInput, messageError);
        resetFieldValidation(consentInput, consentError);
        updateMessageCounter();
    }

    function handleModalKeydown(event) {
        if (event.key === 'Escape') {
            closeModal();
        }
        if (event.key === 'Tab') {
            event.preventDefault();
            closeModalBtn.focus();
        }
    }

    closeModalBtn.addEventListener('click', closeModal);
    successModal.addEventListener('click', (event) => {
        if (event.target === successModal) {
            closeModal();
        }
    });

    form.addEventListener('submit', (event) => {
        event.preventDefault();

        touched.name = true;
        touched.email = true;
        touched.phone = true;
        touched.message = true;
        touched.consent = true;

        const isNameValid = validateName();
        const isEmailValid = validateEmail();
        const isPhoneValid = validatePhone();
        const isMessageValid = validateMessage();
        const isConsentValid = validateConsent();

        if (!isNameValid) {
            nameInput.focus();
            return;
        }
        if (!isEmailValid) {
            emailInput.focus();
            return;
        }
        if (!isPhoneValid && phoneInput) {
            phoneInput.focus();
            return;
        }
        if (!isMessageValid) {
            messageInput.focus();
            return;
        }
        if (!isConsentValid) {
            consentInput.focus();
            return;
        }

        const senderName = nameInput.value.trim();
        const senderEmail = emailInput.value.trim();
        const topic = topicSelect ? topicSelect.value : 'Звернення';

        openModal(
            `${senderName}, ми отримали ваше звернення за темою «${topic}» та надішлемо відповідь на ${senderEmail}.`
        );
    });

    updateMessageCounter();
})();