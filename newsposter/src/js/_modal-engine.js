export const initModals = () => {
    const triggers = document.querySelectorAll('.cert-list li');
    const overlay = document.querySelector('.modal-overlay');
    if (!overlay) return;
    triggers.forEach(trigger => {
        trigger.addEventListener('click', () => {
            overlay.style.display = 'flex';
        });
    });
    overlay.addEventListener('click', (e) => {
        if (e.target === overlay) {
            overlay.style.display = 'none';
        }
    });
};
