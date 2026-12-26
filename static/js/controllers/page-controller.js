export function initializeProjectPageController(manager, projectId) {
    const project = manager.getProject(projectId);
    
    setToggleSidebarButton();
    setToggleNoteCreatorButton();
    onContentTabsClick();
    onFilterClickEvent(project);

    const taskSection = document.querySelector("#content-tasks");
    const taskSelects = taskSection.querySelectorAll(".task-entry__select");

    taskSelects.forEach(select => {
        select.addEventListener("change", () => {
            updateTask(manager, projectId, select);
        });
    })

}

/* SIDEBAR EVENTS */
function setToggleSidebarButton() {
    const main = document.querySelector("main");
    const toggleButton = document.getElementById("toggle-sidebar-button");

    toggleButton.addEventListener("click", () => {

        const sidebar = document.getElementById("nav-sidebar");
        if (!sidebar.classList.contains("collapsed")) {
            sidebar.classList.add("collapsed");
            main.classList.add("expand");
            _changeToggleIcon(toggleButton, false);    
        }
        else {
            sidebar.classList.remove("collapsed");
            main.classList.remove("expand");
            _changeToggleIcon(toggleButton, true);
        }

    });
}

function setToggleNoteCreatorButton() {
    const main = document.querySelector("main");
    const createButton = document.getElementById("create-note-button");

    createButton.addEventListener("click", () => {

        const sidebar = document.getElementById("note-sidebar");
        if (!sidebar.classList.contains("collapsed")) {
            sidebar.classList.add("collapsed");
            main.classList.add("expand");
        }
        else {
            sidebar.classList.remove("collapsed");
            main.classList.remove("expand");
        }

    });
}

function _changeToggleIcon(button, opening) {
    const span = button.querySelector(".icon-btn");

    if (opening) {
        button.title = "Collapse Sidebar";
        span.classList.remove("icon-btn--open-sidebar");
        span.classList.add("icon-btn--close-sidebar");
        localStorage.setItem("sidebarState", "open");
    }
    else {
        button.title = "Open Sidebar";
        span.classList.remove("icon-btn--close-sidebar");
        span.classList.add("icon-btn--open-sidebar");
        localStorage.setItem("sidebarState", "closed");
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

function onFilterClickEvent(project) {
    const filterContainer = document.getElementById("task-filters");

    const taskSearch = document.getElementById("task-search");
    taskSearch.addEventListener("input", () => {
        _applyFilter(project);
    });


    /* Task Type Filter */
    const taskTypeFilter = filterContainer.querySelector("#task-type-filter");

    taskTypeFilter.addEventListener("change", () => {
        
        if (taskTypeFilter.value === "none") return;

        taskTypeFilter.classList.add("selecting");
        const clearButton = filterContainer.querySelector(`[data-filter-target="#task-type-filter"]`);
        clearButton.classList.remove("hide");

        _applyFilter(project);
    })

    /* Status Filter */
    const statusFilter = filterContainer.querySelector("#status-filter");

    statusFilter.addEventListener("change", () => {
        if (statusFilter.value === "none") return;

        statusFilter.classList.add("selecting");
        const clearButton = filterContainer.querySelector(`[data-filter-target="#status-filter"]`);
        clearButton.classList.remove("hide");

        _applyFilter(project);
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

            _applyFilter(project);
        });
    })
}

/* TASK SELECT EVENTS */
function updateTask(manager, projectId, select) {
    const project = manager.getProject(projectId);
    const taskElement = select.closest(".task-entry");
    const taskId = taskElement.dataset.taskId;

    // Update the actual project data
    manager.updateTaskStatus(projectId, taskId, select.value);

    // Update select styling
    select.classList.remove(
        "task-select--complete",
        "task-select--in-progress",
        "task-select--not-started"
    );

    select.classList.add(
        `task-select--${select.value}`
    );

    _updateHeaderStatus(manager, projectId);
    _updateProjectNav(manager, projectId);
    _applyFilter(project);

}

function _updateHeaderStatus(manager, projectId) {
    // Header Status
    const project = manager.getProject(projectId);
    const headerSection = document.getElementById(`header-section`);
    
    const statusBadge = headerSection.querySelector(".page-header__status");
    statusBadge.classList.remove(
        "status-badge--complete",
        "status-badge--in-progress",
        "status-badge--not-started"
    )

    if (project.status === "Complete") {
        statusBadge.classList.add("status-badge--complete");
        statusBadge.innerHTML = "Complete";
    }
    else if (project.status === "In Progress") {
        statusBadge.classList.add("status-badge--in-progress");
        statusBadge.innerHTML = "In Progress";
    }
    else {
        statusBadge.classList.add("status-badge--not-started");
        statusBadge.innerHTML = "Not Started";
    }
}

function _updateProjectNav(manager, projectId) {
    
    const project = manager.getProject(projectId);
    const navElement = document.getElementById(`project-${projectId}`);

    const requiredComplete = project.getTaskCount("required", "Complete");
    const requiredCount = project.getTaskCount("required")
    
    // Progress Bar
    const progressFill = navElement.querySelector(".fill");
    progressFill.style.width = ((requiredComplete / requiredCount) * 100) + '%';

    // Progress Count
    const heading = navElement.querySelector(".project-nav-card__progress-heading");
    const span = heading.querySelector("span");
    span.innerHTML = `${requiredComplete} / ${requiredCount}`;

    // Project Status
    const statusBadge = navElement.querySelector(".project-nav-card__status");
    statusBadge.classList.remove(
        "status-badge--complete",
        "status-badge--in-progress",
        "status-badge--not-started"
    )

    if (project.status === "Complete") {
        statusBadge.classList.add("status-badge--complete");
        statusBadge.innerHTML = "Complete";
    }
    else if (project.status === "In Progress") {
        statusBadge.classList.add("status-badge--in-progress");
        statusBadge.innerHTML = "In Progress";
    }
    else {
        statusBadge.classList.add("status-badge--not-started");
        statusBadge.innerHTML = "Not Started";
    }
}

function _applyFilter(project) {
    const taskSearch = document.getElementById("task-search");
    const taskTypeFilter = document.querySelector("#task-type-filter");
    const statusFilter = document.querySelector("#status-filter"); 
    
    const searchValue = taskSearch.value;
    const taskType = taskTypeFilter.value;
    const status = statusFilter.value;

    const taskEntries = document.querySelectorAll(".task-entry");
    taskEntries.forEach(taskElement => {
        const taskId = taskElement.dataset.taskId;
        const taskData = project.getTask(taskId);
        _setTaskVisibility(taskData, taskElement, searchValue, taskType, status);
    });




    

}

function _setTaskVisibility(taskData, taskElement, searchValue, filterTaskType, filterStatus) {

    function hasSearchValue(taskData, searchValue) {

        if (!searchValue) {
            return true;
        }

        if (taskData.id.toLowerCase().includes(searchValue.toLowerCase())) {
            return true;
        }
        if (taskData.name.toLowerCase().includes(searchValue.toLowerCase())) {
            return true;
        }

        if (Object.hasOwn(taskData, "description") && taskData.description.toLowerCase().includes(searchValue.toLowerCase())) {
            return true;
        }
        return false;
    }

    function isTaskType(taskElement, filterTaskType) {
        
        if (filterTaskType === "none") {
            return true;
        }
        
        const elementTaskType = taskElement.dataset.taskType;
        return elementTaskType === filterTaskType;

    }

    function isStatus(taskElement, filterStatus) {

        if (filterStatus === "none") {
            return true;
        }

        const statusElement = taskElement.querySelector(".task-entry__select");
        return (statusElement.value === filterStatus);
    }


    if (
        (hasSearchValue(taskData, searchValue) && 
        isTaskType(taskElement, filterTaskType) && 
        isStatus(taskElement, filterStatus))
    ) {
        taskElement.classList.remove("hide");
    }
    else {
        taskElement.classList.add("hide");
    }

}