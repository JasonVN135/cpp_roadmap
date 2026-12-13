export function onContentTabsClick() {
    const tabs = document.querySelectorAll('[data-tab-target]');
    const tabContents = document.querySelectorAll(".tab-content")
    
    tabs.forEach(tab => {


        tab.addEventListener('click', () => {

            tabs.forEach(loopTab => {
                loopTab.classList.remove("active");
            })
            tabContents.forEach(content => {
                content.classList.remove("active");
            });

            tab.classList.add("active");
            const target = document.querySelector(tab.dataset.tabTarget);
            target.classList.add("active");
        });
    });
}