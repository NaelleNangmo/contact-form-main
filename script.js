document.addEventListener('DOMContentLoaded', function() {
            const form = document.getElementById('contactForm');
            const successMessage = document.getElementById('successMessage');
            
            // Fonction pour valider un champ
            function validateField(field, errorElement, validationFn) {
                const value = field.value.trim();
                const isValid = validationFn(value);
                
                if (!isValid) {
                    errorElement.style.display = 'block';
                    field.style.borderColor = 'var(--red)';
                } else {
                    errorElement.style.display = 'none';
                    field.style.borderColor = 'var(--grey-500)';
                }
                
                return isValid;
            }
            
            // Fonctions de validation
            function validateRequired(value) {
                return value !== '';
            }
            
            function validateEmail(value) {
                if (value === '') return false;
                const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
                return emailRegex.test(value);
            }
            
            function validateQueryType() {
                const queryTypeSelected = document.querySelector('input[name="queryType"]:checked');
                const errorElement = document.getElementById('queryTypeError');
                
                if (!queryTypeSelected) {
                    errorElement.style.display = 'block';
                    return false;
                } else {
                    errorElement.style.display = 'none';
                    return true;
                }
            }
            
            function validateConsent() {
                const consentChecked = document.getElementById('consent').checked;
                const errorElement = document.getElementById('consentError');
                
                if (!consentChecked) {
                    errorElement.style.display = 'block';
                    return false;
                } else {
                    errorElement.style.display = 'none';
                    return true;
                }
            }
            
            // Validation en temps réel
            document.getElementById('firstName').addEventListener('blur', function() {
                validateField(this, document.getElementById('firstNameError'), validateRequired);
            });
            
            document.getElementById('lastName').addEventListener('blur', function() {
                validateField(this, document.getElementById('lastNameError'), validateRequired);
            });
            
            document.getElementById('email').addEventListener('blur', function() {
                validateField(this, document.getElementById('emailError'), validateEmail);
            });
            
            document.getElementById('message').addEventListener('blur', function() {
                validateField(this, document.getElementById('messageError'), validateRequired);
            });
            
            const queryTypeRadios = document.querySelectorAll('input[name="queryType"]');
            queryTypeRadios.forEach(radio => {
                radio.addEventListener('change', validateQueryType);
            });
            
            document.getElementById('consent').addEventListener('change', validateConsent);
            
            // Soumission du formulaire
            form.addEventListener('submit', function(e) {
                e.preventDefault();
                
                // Valider tous les champs
                const isFirstNameValid = validateField(
                    document.getElementById('firstName'), 
                    document.getElementById('firstNameError'), 
                    validateRequired
                );
                
                const isLastNameValid = validateField(
                    document.getElementById('lastName'), 
                    document.getElementById('lastNameError'), 
                    validateRequired
                );
                
                const isEmailValid = validateField(
                    document.getElementById('email'), 
                    document.getElementById('emailError'), 
                    validateEmail
                );
                
                const isQueryTypeValid = validateQueryType();
                
                const isMessageValid = validateField(
                    document.getElementById('message'), 
                    document.getElementById('messageError'), 
                    validateRequired
                );
                
                const isConsentValid = validateConsent();
                
                // Si tout est valide, afficher le message de succès
                if (isFirstNameValid && isLastNameValid && isEmailValid && 
                    isQueryTypeValid && isMessageValid && isConsentValid) {
                    
                    successMessage.style.display = 'block';
                    form.reset();
                    
                    // Masquer le message après 5 secondes
                    setTimeout(() => {
                        successMessage.style.display = 'none';
                    }, 5000);
                }
            });
        });