
/**
 * Create the entire project task element, including select and description.
 * 
 * @param {Object<string, string>} task The task data
 * @param {boolean} hide Boolean to create the element hidden or not 
 * @returns The project task HTML element
 */
export function createTaskElement(task, hide = false) {
    console.log(task);
    const taskElement = document.createElement("div");
    taskElement.className = "project-card__task";

    if (hide) {
        taskElement.classList.add("project-card__task--hide");
    }

    // Store task ID for controller access
    taskElement.dataset.taskId = task.id;

    // Select element
    const select = document.createElement("select");
    select.className = "project-card__task-select";

    select.appendChild(createOption("complete", "Complete"));
    select.appendChild(createOption("in-progress", "In Progress"));
    select.appendChild(createOption("not-started", "Not Started"));

    setSelectValue(select, task.status);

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

/**
 * Update the task's select element to a new status, with correct value and class.
 * 
 * @param {HTMLSelectElement} select the select element
 * @param {string} status the status of the Task's status Data, not the HTML value
 */
function setSelectValue(select, status) {
    if (status === "Complete") {
        select.value = "complete";
        select.classList.add("project-card__task-select--complete");
    } else if (status === "In Progress") {
        select.value = "in-progress";
        select.classList.add("project-card__task-select--in-progress");
    } else {
        select.value = "not-started";
        select.classList.add("project-card__task-select--not-started");
    }
}