document.addEventListener("DOMContentLoaded", () => {
    const form = document.getElementById("admissionForm");
    const mobileInput = document.getElementById("mobile");
    const errorModal = document.getElementById("errorModal");
    const errorMessage = document.getElementById("errorMessage"); 
    const successModal = document.getElementById("successModal");
    const closeErrorModalBtn = document.getElementById("closeErrorModalBtn");
    const closeSuccessModalBtn = document.getElementById("closeSuccessModalBtn");

    // Mobile box mein sirf numbers allow karna
    if (mobileInput) {
        mobileInput.addEventListener("input", function() {
            this.value = this.value.replace(/[^0-9]/g, "");
            if (this.value.length === 10) {
                this.style.borderColor = "";
            }
        });
    }

    // Input karte hi unki red border hatane ke liye loop
    form.querySelectorAll("input, select, textarea").forEach(input => {
        input.addEventListener("input", function() {
            if (this.value.trim() !== "") {
                this.style.borderColor = "";
            }
        });
    });

    function openModal(modalElement) {
        modalElement.style.display = "flex";
        setTimeout(() => {
            const card = modalElement.querySelector('.modal-card');
            if (card) card.classList.add('popup-animate');
        }, 10);
    }

    function closeModal(modalElement) {
        const card = modalElement.querySelector('.modal-card');
        if (card) card.classList.remove('popup-animate');
        setTimeout(() => {
            modalElement.style.display = "none";
        }, 220);
    }

    // Submit Validation Controller
    form.addEventListener("submit", function(event) {
        event.preventDefault();
        const requiredFields = form.querySelectorAll("[required]");
        let isValid = true;
        let errors = []; // Saari galtiyan isme English me save hongi

        // Pehle sabhi purani red borders clear karein
        form.querySelectorAll("input, select, textarea").forEach(el => el.style.borderColor = "");

        requiredFields.forEach(field => {
            // Label tag se input field ka asli naam nikalne ke liye
            const label = form.querySelector(`label[for="${field.id}"]`);
            const fieldName = label ? label.textContent.replace('*', '').trim() : "Required field";

            if (field.type === "checkbox") {
                if (!field.checked) {
                    isValid = false;
                    // 🚀 CHANGED TO ENGLISH
                    errors.push("Please check the declaration checkbox.");
                }
            } else if (field.value.trim() === "") {
                isValid = false;
                field.style.borderColor = "#ef4444"; 
                // 🚀 CHANGED TO ENGLISH
                errors.push(`"${fieldName}" is required.`); 
            }
        });

        // Mobile validation (10 Digits strict match)
        if (mobileInput && mobileInput.value.trim() !== "" && mobileInput.value.trim().length !== 10) {
            isValid = false;
            mobileInput.style.borderColor = "#ef4444";
            // 🚀 CHANGED TO ENGLISH
            errors.push("Mobile Number must be exactly 10 digits.");
        }

        // Agar koi bhi field khali ya galat hai
        if (!isValid) {
            if (errorMessage) {
                errorMessage.innerHTML = errors.join("<br>");
                errorMessage.style.color = "#4b5563";
                errorMessage.style.lineHeight = "1.6";
                errorMessage.style.fontSize = "14px";
                errorMessage.style.marginTop = "12px";
            }
            openModal(errorModal);
            return;
        }

        // Agar sab sahi hai
        openModal(successModal);
        form.reset();
    });

    closeErrorModalBtn.addEventListener("click", () => closeModal(errorModal));
    closeSuccessModalBtn.addEventListener("click", () => closeModal(successModal));

    window.addEventListener("click", (event) => {
        if (event.target === errorModal) closeModal(errorModal);
        if (event.target === successModal) closeModal(successModal);
    });
});
