export function initializeProjectPageController(manager, project) {
    setToggleSidebarButton();
    onContentTabsClick();
    onFilterClickEvent();
}

/* SIDEBAR EVENTS */
function setToggleSidebarButton() {
    const toggleButton = document.getElementById("toggle-sidebar-button");

    toggleButton.addEventListener("click", () => {

        const sidebar = document.getElementById("sidebar");
        
        if (!sidebar.classList.contains("hide")) {

            _changeToggleIcon(toggleButton, false);    
        }
        else {
            _changeToggleIcon(toggleButton, true);
        }
        sidebar.classList.toggle("hide");

        const main = document.querySelector("main");
        main.classList.toggle("expand");
    });
}

function _changeToggleIcon(button, opening) {
    const span = button.querySelector(".icon-btn");

    if (opening) {
        button.title = "Collapse Sidebar";
        span.classList.remove("icon-btn--open-sidebar");
        span.classList.add("icon-btn--close-sidebar");
    }
    else {
        button.title = "Open Sidebar";
        span.classList.remove("icon-btn--close-sidebar");
        span.classList.add("icon-btn--open-sidebar");
    }
}

/* TABS EVENTS */
function onContentTabsClick() {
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

/* FILTER EVENTS */

function onFilterClickEvent() {
    const filterContainer = document.getElementById("task-filters");

    /* Task Type Filter */
    const taskTypeFilter = filterContainer.querySelector("#task-type-filter");

    taskTypeFilter.addEventListener("change", () => {
        
        if (taskTypeFilter.value === "none") return;

        taskTypeFilter.classList.add("selecting");
        const clearButton = filterContainer.querySelector(`[data-filter-target="#task-type-filter"]`);
        clearButton.classList.remove("hide");
    })

    /* Status Filter */
    const statusFilter = filterContainer.querySelector("#status-filter");

    statusFilter.addEventListener("change", () => {
        console.log(statusFilter);
        if (statusFilter.value === "none") return;

        statusFilter.classList.add("selecting");
        const clearButton = filterContainer.querySelector(`[data-filter-target="#status-filter"]`);
        console.log(clearButton);
        clearButton.classList.remove("hide");
    });


    /* Clear Buttons */
    const clearButtons = filterContainer.querySelectorAll('[data-filter-target]');
    clearButtons.forEach(button => {
        button.addEventListener("click", () => {
            const filterTarget = document.querySelector(button.dataset.filterTarget);
            filterTarget.value = "none";
            filterTarget.classList.remove("selecting");
            button.classList.add("hide");
            filterTarget.dispatchEvent(new Event("change", { bubbles: true }));
        });
    })
}