export default class ProjectCardUI {

    /**
     * 
     * @param {HTMLElement} element 
     */
    constructor(manager, project, element) {
        this.manager = manager;
        this.project = project;
        this.element = element;

        this.header = element.querySelector(".project-card__header");

        this.content = element.querySelector(".project-card__content");
        this.subtitle = this.content.querySelector(".project-card__subtitle");
        this.description = this.content.querySelector(".project-card__description");

        this.progressSection = this.content.querySelector(".project-card__progress");
        this.progressBar = this.progressSection.querySelector(".progress-bar");

        this.breakdownSection = this.content.querySelector(".project-card__breakdown-stats");

        this.taskSection = this.content.querySelector(".project-card__tasks");

        this.navButton = this.content.querySelector(".project-card__navigation-button");
        this.navButton.addEventListener("click", () => {
            window.location.href = `project.html?id=${project.id}`;
        })
        this.loadBaseInfo();
    }

    loadBaseInfo() {
        const title = this.header.querySelector(".project-card__title");
        if (this.project.id <= 9) {
            title.innerHTML = `Project 0${this.project.id} - ${this.project.name}`;
        } else {
            title.innerHTML = `Project ${this.project.id} - ${this.project.name}`;
        }

        // Retrieve phase here.
        const phaseData = this.manager.phases[this.project.phase];
        this.subtitle.innerHTML = phaseData.name;
        this.description.innerHTML = this.project.objective;

        this._populateTasks();

        this.update();
        

    }

    update() {
        this._updateStatus();
        this._updateProgress();
        this._updateBreakdown();
    }

    _updateStatus() {
        const span = this.header.querySelector(".project-card__status");

        span.classList.remove(
            "status-badge--complete",
            "status-badge--in-progress",
            "status-badge--not-started"
        );

        if (this.project.status === "Complete") {
            span.classList.add("status-badge--complete");
            span.innerHTML = "Complete";
        } else if (this.project.status === "In Progress") {
            span.classList.add("status-badge--in-progress");
            span.innerHTML = "In Progress";
        } else {
            span.classList.add("status-badge--not-started");
            span.innerHTML = "Not Started";
        }
    }

    _updateProgress() {
        const span = this.progressSection.querySelector("span");
        const completeCount = this.project.getTaskCount("required", "Complete");
        const totalCount = this.project.getTaskCount("required");
        span.innerHTML = `${completeCount} / ${totalCount}`;

        const fill = this.progressBar.querySelector(".fill");
        fill.style.width = (completeCount / totalCount) * 100 + "%";
    }

    _updateBreakdown() {
        function updateBreakdownArticle(section, name, complete, total) {

            const breakdownStat = section.querySelector(`.project-card__breakdown-stat--${name}`);
            const value = breakdownStat.querySelector(".project__breakdown-value");
            value.innerHTML = `${complete} / ${total}`;
        }

        updateBreakdownArticle(this.breakdownSection, "core", this.project.getTaskCount("core", "Complete"), this.project.getTaskCount("core"));

        updateBreakdownArticle(this.breakdownSection,"standards", this.project.getTaskCount("standard", "Complete"), this.project.getTaskCount("standard"));

        updateBreakdownArticle(this.breakdownSection,"test", this.project.getTaskCount("test", "Complete"), this.project.getTaskCount("test"));

        updateBreakdownArticle(this.breakdownSection,"stretch", this.project.getTaskCount("stretch", "Complete"), this.project.getTaskCount("stretch"));
        
    }

    _populateTasks() {
        const header = this.taskSection.querySelector("h2");
    

        const incompleteCount = this.project.getRemainingTaskCount();

        header.innerHTML =
            incompleteCount === 0 ? "All Tasks Completed" : "Upcoming Tasks";

        const tasks = this.project.getNextTask(3);

        tasks.forEach((task) => {
            this.taskSection.appendChild(this.createTaskElement(task));
        });
    }

    /**
     * Create the entire project task element, including select and description.
     * 
     * @param {Object<string, string>} task The task data
     * @param {boolean} hide Boolean to create the element hidden or not 
     * @returns The project task HTML element
     */
    createTaskElement(task, hide = false) {

        /**
         * 
         * Create an individual option element for the select.
         * 
         * @param {string} value The value of the option
         * @param {string} text The displayed text
         * @returns 
         */
        function createOption(value, text) {
            const option = document.createElement("option");
            option.value = value;
            option.textContent = text;
            return option;
        }

        const taskElement = document.createElement("div");
        taskElement.className = "project-card__task";

        if (hide) {
            taskElement.classList.add("project-card__task--hide");
        }

        // Store task ID for controller access
        taskElement.dataset.taskId = task.id;

        // Select element
        const select = document.createElement("select");
        select.className = "project-card__task-select task-select";

        select.appendChild(createOption("complete", "Complete"));
        select.appendChild(createOption("in-progress", "In Progress"));
        select.appendChild(createOption("not-started", "Not Started"));

        this.setSelectValue(select, task.status);

        taskElement.appendChild(select);

        // Task information
        const infoElement = document.createElement("div");
        infoElement.className = "project-card__task-info";

        const idElement = document.createElement("p");
        idElement.className = "project-card__task-id";
        idElement.textContent = task.id;

        infoElement.appendChild(idElement);

        const descriptionElement = document.createElement("p");
        descriptionElement.className = "project-card__task-description";
        descriptionElement.textContent = task.name;

        infoElement.appendChild(descriptionElement);

        taskElement.appendChild(infoElement);


        return taskElement;
    }

    /**
     * Update the task's select element to a new status, with correct value and class.
     * 
     * @param {HTMLSelectElement} select the select element
     * @param {string} status the status of the Task's status Data, not the HTML value
     */
    setSelectValue(select, status) {
        if (status === "Complete") {
            select.value = "complete";
            select.classList.add("task-select--complete");
        } else if (status === "In Progress") {
            select.value = "in-progress";
            select.classList.add("task-select--in-progress");
        } else {
            select.value = "not-started";
            select.classList.add("task-select--not-started");
        }
    }

    // Handles task select changes
    updateTask(select) {
        const taskElement = select.closest(".project-card__task");
        const taskId = taskElement.dataset.taskId;

        // Update the actual project data
        this.manager.updateTaskStatus(this.project.id, taskId, select.value);

        // Update select styling
        select.classList.remove(
            "task-select--complete",
            "task-select--in-progress",
            "task-select--not-started"
        );

        select.classList.add(
            `task-select--${select.value}`
        );

        // Only remove completed tasks
        if (select.value !== "complete") return;

        // Begin collapse animation
        taskElement.classList.add("project-card__task--hide");

        // Populate next task, but hidden
        const taskList = this.element.querySelector(".project-card__tasks");
        const displayedTaskIds = Array.from(
            taskList.querySelectorAll(".project-card__task")
        ).map(task => task.dataset.taskId);
        
        this.populateNextTask(displayedTaskIds, 1);
        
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

    populateNextTask(excludeIds = [], count = 1) {
        const projectElement = document.querySelector(`#project-${this.project.id}`);
        const taskList = projectElement.querySelector(".project-card__tasks");

        // Retrieve next task
        const nextTask = this.project.getNextTask(count, excludeIds);
        if (!nextTask) return;

        // Create and append new task
        nextTask.forEach(task => {
            const taskElement = this.createTaskElement(task, true);

            taskList.appendChild(taskElement);

            // Force browser to calculate initial layout
            taskElement.offsetHeight;

            // Expand on next animation frame
            requestAnimationFrame(() => {
                taskElement.classList.remove("project-card__task--hide");
            });
        })
    }

    resetDisplayedTasks() {
        const taskElements = this.element.querySelectorAll(".project-card__task");
        taskElements.forEach(taskElement => {
            const taskId = taskElement.dataset.taskId;
            const select = taskElement.querySelector(".project-card__task-select");

            this.manager.updateTaskStatus(this.project.id, taskId, "not-started");

            // Update select styling
            select.classList.remove(
                "task-select--complete",
                "task-select--in-progress",
                "task-select--not-started"
            );

            select.classList.add(
                `task-select--not-started`
            );
            
            // Begin collapse animation
            taskElement.classList.add("project-card__task--hide");
        });
        
        this.populateNextTask([], 3);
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
}