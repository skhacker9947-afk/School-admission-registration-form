document.addEventListener("DOMContentLoaded", () => {
    const form = document.getElementById("admissionForm");
    const errorModal = document.getElementById("errorModal");
    const successModal = document.getElementById("successModal");
    const closeErrorModalBtn = document.getElementById("closeErrorModalBtn");
    const closeSuccessModalBtn = document.getElementById("closeSuccessModalBtn");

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

    form.addEventListener("submit", function(event) {
        event.preventDefault();
        const requiredFields = form.querySelectorAll("[required]");
        let isValid = true;

        requiredFields.forEach(field => {
            if (field.type === "checkbox") {
                if (!field.checked) isValid = false;
            } else if (field.value.trim() === "") {
                isValid = false;
            }
        });

        if (!isValid) {
            openModal(errorModal);
            return;
        }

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