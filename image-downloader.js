'use strict';
document.body.style.border = "5px solid red";

const selector = '.MMImage-Preview'; // 🔁 Change this to your element's ID or class
console.warn('ree')

new Promise(async (resolve) => {
    let element
    while (!(element = document.querySelector(selector))) await new Promise(r => setTimeout(r, 200))
    resolve(element)
}).then(() => {
    const element = document.querySelector(selector);
    if (!element) {
        console.warn('Element not found for selector:', selector);
    }

    const changeLog = [];

    function logChange(value) {
        if (!changeLog.includes(value)) {
            changeLog.push(value);
            console.log('[LOG]', value);
            console.log(changeLog);
            browser.runtime.sendMessage({
                url: value
        });
        }
    }

    // MutationObserver for content and attribute changes
    const observer = new MutationObserver((mutationsList) => {
        for (const mutation of mutationsList) {
            if (mutation.type === 'attributes' && mutation.attributeName === 'src') {
                const attr = mutation.attributeName;
                logChange(element.getAttribute(attr));
            }
        }
    });

    observer.observe(element, {
        attributes: true,
        childList: true,
        characterData: true,
        subtree: true
    });

    // Input change tracking (if it's an input/textarea/select)
    if (element instanceof HTMLInputElement ||
        element instanceof HTMLTextAreaElement ||
        element instanceof HTMLSelectElement) {

        element.addEventListener('input', () => {
            logChange('input', element.value);
        });
    }

    console.log('✅ Monitoring started. Changes will be logged to the `changeLog` array.');
});