
import { createTaskElement } from "../render/home-task-renderer.js";
import { renderDashboard } from "../render/home-dashboard-renderer.js";

export function initializeProjectHomeController(manager) {
    const projects = document.querySelector("#projects");

    // Listen for changes anywhere inside the dashboard
    projects.addEventListener("change", (event) => {
        const select = event.target.closest(
            ".project-card__task-select"
        );

        if (!select) return;

        updateTask(manager, select);
        updateProjectCard(manager, select);
        renderDashboard(manager);
    });
}


// Handles task select changes
function updateTask(manager, select) {
    const taskElement = select.closest(".project-card__task");
    const projectElement = select.closest(".project-card");

    const projectId = projectElement.id.replace("project-", "");
    const taskId = taskElement.dataset.taskId;

    // Update the actual project data
    manager.updateTaskStatus(projectId, taskId, select.value);

    // Update select styling
    select.classList.remove(
        "project-card__task-select--complete",
        "project-card__task-select--in-progress",
        "project-card__task-select--not-started"
    );

    select.classList.add(
        `project-card__task-select--${select.value}`
    );

    // Only remove completed tasks
    if (select.value !== "complete") return;

    // Begin collapse animation
    taskElement.classList.add("project-card__task--hide");

    // Populate next task, but hidden
    const taskList = projectElement.querySelector(".project-card__tasks");
    const displayedTaskIds = Array.from(
        taskList.querySelectorAll(".project-card__task")
    ).map(task => task.dataset.taskId);
    
    populateNextTask(manager, projectId, displayedTaskIds, 1);
    
    const handleTransitionEnd = (event) => {
        // Only respond to height transition
        if (event.propertyName !== "height") return;

        taskElement.removeEventListener(
            "transitionend",
            handleTransitionEnd
        );

        // Remove completed task
        taskElement.remove();

    };

    taskElement.addEventListener(
        "transitionend",
        handleTransitionEnd
    );
}


// Retrieves and displays the next available task
function populateNextTask(manager, projectId, excludeIds = [], count = 1) {
    const projectElement = document.querySelector(`#project-${projectId}`);
    const taskList = projectElement.querySelector(".project-card__tasks");

    // Retrieve next task
    const project = manager.getProject(projectId);
    const nextTask = project.getNextTask(count, excludeIds);
    if (!nextTask) return;

    // Create and append new task
    nextTask.forEach(task => {
        const taskElement = createTaskElement(task, true);

        taskList.appendChild(taskElement);

        // Expand on next animation frame
        requestAnimationFrame(() => {
            taskElement.classList.remove("project-card__task--hide");
        });
    })

}

/**
 * 
 * @param {Manager} manager 
 */
export function resetDisplays(manager) {

    manager.projects.forEach(project => {
        const projectElement = document.querySelector(`#project-${project.id}`);
        // Reset Status Badge
        setStatusBadge(projectElement, project.status);
        
        // Reset Breakdowns
        setBreakdownValue(projectElement, "core", project.getCoreRequirementsCompleted(), project.getCoreRequirementCount());
        setBreakdownValue(projectElement, "standards", project.getProjectStandardsCompleted(), project.getProjectStandardCount());
        setBreakdownValue(projectElement, "stretch", project.getStretchGoalsCompleted(), project.getStretchGoalCount());

        // Reset Progress Bar
        setProgressBar(projectElement, project.getRequirementsCompleted(), project.getRequirementCount());

        // Reset Tasks
        resetDisplayedTasks(manager, projectElement);

    });


    renderDashboard(manager);
}

function updateProjectCard(manager, select) {
    const projectElement = select.closest(".project-card");
    const taskElement = select.closest(".project-card__task");
    const projectId = projectElement.id.replace("project-", "");
    const project = manager.getProject(projectId);
    const taskId = taskElement.dataset.taskId;
    
    // Overall Progress
    setProgressBar(projectElement, project.getRequirementsCompleted(), project.getRequirementCount());

    // Breakdown Stats
    if (taskId.includes("FR") || taskId.includes("TR") || taskId.includes("DE") || taskId.includes("CC")) {
        setBreakdownValue(projectElement, "core", project.getCoreRequirementsCompleted(), project.getCoreRequirementCount());
    }
    else if (taskId.includes("PS")) {
        setBreakdownValue(projectElement, "standards", project.getProjectStandardsCompleted(), project.getProjectStandardCount());
    }
    else if (taskId.includes("SG")) {
        setBreakdownValue(projectElement, "stretch", project.getStretchGoalsCompleted(), project.getStretchGoalCount());
    }

    // Project Status Badge
    setStatusBadge(projectElement, project.status);
    updateTaskHeader(project);
}

function setBreakdownValue(projectElement, stat, complete, total) {
    const statElement = projectElement.querySelector(`.project-card__breakdown-stat--${stat}`);
    const valueElement = statElement.querySelector(".project__breakdown-value");
    valueElement.innerHTML = `${complete} / ${total}`;
}

function setStatusBadge(projectElement, status) {
    const projectStatusElement = projectElement.querySelector(".project-card__status");
    if (status === "Complete") {
        projectStatusElement.className = "project-card__status status-badge status-badge--complete";
        projectStatusElement.innerHTML = "Complete";
    }
    else if (status === "In Progress") {
        projectStatusElement.className = "project-card__status status-badge status-badge--in-progress";
        projectStatusElement.innerHTML = "In Progress";
    }
    else {
        projectStatusElement.className = "project-card__status status-badge status-badge--not-started";
        projectStatusElement.innerHTML = "Not Started";
    }
}

function setProgressBar(projectElement, completed, total) {
    const heading = projectElement.querySelector(".project-card__progress-heading");
    const requirementSpan = heading.querySelector("span");
    requirementSpan.innerHTML = `${completed} / ${total} Requirements`;

    const projectBarFill = projectElement.querySelector(".project-card__progress-bar-fill");
    projectBarFill.style.width = ((completed / total) * 100) + '%';
}

function updateTaskHeader(project) {
    const header = document.querySelector(".dashboard__section-title");
    const incompleteCount = project.getRemainingTaskCount();

    header.innerHTML = (incompleteCount === 0) ? "All Tasks Completed" : "Upcoming Tasks";
}

function resetDisplayedTasks(manager, projectElement) {
    const taskElements = projectElement.querySelectorAll(".project-card__task");
    const projectId = projectElement.id.replace("project-", "");
    taskElements.forEach(taskElement => {
        const taskId = taskElement.dataset.taskId;
        const select = taskElement.querySelector(".project-card__task-select");

        manager.updateTaskStatus(projectId, taskId, "not-started");

        // Update select styling
        select.classList.remove(
            "project-card__task-select--complete",
            "project-card__task-select--in-progress",
            "project-card__task-select--not-started"
        );

        select.classList.add(
            `project-card__task-select--not-started`
        );
        
        // Begin collapse animation
        taskElement.classList.add("project-card__task--hide");
    });
    
    populateNextTask(manager, projectId, [], 3);
    
    taskElements.forEach(taskElement => {
        const handleTransitionEnd = (event) => {
            // Only respond to height transition
            if (event.propertyName !== "height") return;

            taskElement.removeEventListener(
                "transitionend",
                handleTransitionEnd
            );

            // Remove completed task
            taskElement.remove();

        };

        taskElement.addEventListener(
            "transitionend",
            handleTransitionEnd
        );
    });
}