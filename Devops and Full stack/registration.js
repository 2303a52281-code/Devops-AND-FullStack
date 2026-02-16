document.addEventListener('DOMContentLoaded', () => {
    // Initialize EmailJS with your public key
    emailjs.init('YOUR_PUBLIC_KEY'); // Replace with your EmailJS public key

    const form = document.getElementById('registrationForm');

    form.addEventListener('submit', (e) => {
        e.preventDefault();

        // Clear previous errors
        clearErrors();

        // Get form values
        const name = document.getElementById('name').value.trim();
        const phone = document.getElementById('phone').value.trim();
        const email = document.getElementById('email').value.trim();
        const dob = document.getElementById('dob').value;
        const study = document.getElementById('study').value;
        const gender = document.querySelector('input[name="gender"]:checked');
        const interests = document.querySelectorAll('input[name="interests"]:checked');

        let isValid = true;

        // Validate name
        if (!name) {
            showError('nameError', 'Full name is required');
            isValid = false;
        } else if (name.length < 2) {
            showError('nameError', 'Name must be at least 2 characters');
            isValid = false;
        }

        // Validate phone
        const phoneRegex = /^\d{10}$/;
        if (!phone) {
            showError('phoneError', 'Phone number is required');
            isValid = false;
        } else if (!phoneRegex.test(phone)) {
            showError('phoneError', 'Phone number must be 10 digits');
            isValid = false;
        }

        // Validate email
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!email) {
            showError('emailError', 'Email is required');
            isValid = false;
        } else if (!emailRegex.test(email)) {
            showError('emailError', 'Please enter a valid email');
            isValid = false;
        }

        // Validate date of birth
        if (!dob) {
            showError('dobError', 'Date of birth is required');
            isValid = false;
        } else {
            const birthDate = new Date(dob);
            const today = new Date();
            const age = today.getFullYear() - birthDate.getFullYear();
            if (age < 18) {
                showError('dobError', 'You must be at least 18 years old');
                isValid = false;
            }
        }

        // Validate study
        if (!study) {
            showError('studyError', 'Please select your education level');
            isValid = false;
        }

        // Validate gender
        if (!gender) {
            showError('genderError', 'Please select your gender');
            isValid = false;
        }

        if (isValid) {
            // Collect interests
            const selectedInterests = Array.from(interests).map(cb => cb.value);

            // Prepare data for email
            const templateParams = {
                to_email: 'your-email@example.com', // Replace with your email address
                from_name: name,
                from_email: email,
                phone: phone,
                dob: dob,
                study: study,
                gender: gender.value,
                interests: selectedInterests.join(', ')
            };

            // Send email using EmailJS
            emailjs.send('YOUR_SERVICE_ID', 'YOUR_TEMPLATE_ID', templateParams) // Replace with your service and template IDs
                .then((response) => {
                    console.log('Email sent successfully:', response);
                    alert('Registration successful');
                    form.reset();
                }, (error) => {
                    console.error('Email send failed:', error);
                    alert('Registration successful, but email could not be sent. Check console for details.');
                    form.reset();
                });

            // Log the form data
            console.log('Registration submitted:', {
                name,
                phone,
                email,
                dob,
                study,
                gender: gender.value,
                interests: selectedInterests
            });
        }
    });
});

function showError(elementId, message) {
    const errorElement = document.getElementById(elementId);
    errorElement.textContent = message;
}

function clearErrors() {
    const errors = document.querySelectorAll('.error');
    errors.forEach(error => error.textContent = '');
}
