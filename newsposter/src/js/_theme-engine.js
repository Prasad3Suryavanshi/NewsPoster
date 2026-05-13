export const initTheme = () => {
    const themeBtn = document.querySelector('.theme-toggle');
    if (!themeBtn) return;
    themeBtn.addEventListener('click', () => {
        const body = document.body;
        const currentTheme = body.getAttribute('data-theme');
        const newTheme = currentTheme === 'light' ? 'dark' : 'light';
        body.setAttribute('data-theme', newTheme);
    });
};
