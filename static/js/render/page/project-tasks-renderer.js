export function populateTaskTab(manager, project) {
    console.log("POPULATE TASK TAB");
    const table = document.querySelector(".task-table");

    const allTasks = {
        "functional": [...project.functionalRequirements],
        "technical": [...project.technicalRequirements],
        "deliverable": [...project.deliverables],
        "criteria": [...project.completionCriteria],
        "standard": [...project.projectStandards],
        "stretch": [...project.stretchGoals],
        "test": [...project.testCases]
    }
    
    for (const [taskType, entries] of Object.entries(allTasks)) {
        entries.forEach(entry => {
            table.appendChild(createTableEntry(taskType, entry));
        })
    }
}

function createTableEntry(taskType, taskData) {
    const entryElement = document.createElement("div");
    entryElement.className = "task-entry";

    entryElement.appendChild(createEntrySelect(taskData));
    entryElement.appendChild(createEntryInfo(taskType, taskData));
    entryElement.dataset.taskType = taskType;
    entryElement.dataset.taskId = taskData.id;

    return entryElement;
}

function createEntrySelect(taskData) {

    function setSelectValue(select, status) {
        if (status === "Complete") {
            select.value = "complete";
            select.classList.add("task-entry__select--complete");
        } else if (status === "In Progress") {
            select.value = "in-progress";
            select.classList.add("task-entry__select--in-progress");
        } else {
            select.value = "not-started";
            select.classList.add("task-entry__select--not-started");
        }
    }

    function createSelectOption(value, inner) {
        return Object.assign(document.createElement("option"), {
            value: value,
            textContent: inner
        })
    }

    const container = document.createElement("div");
    container.className = "task-entry__select-container";

    const selectElement = document.createElement("select");
    selectElement.className = "task-entry__select";
    selectElement.appendChild(createSelectOption("complete", "Complete"));
    selectElement.appendChild(createSelectOption("in-progress", "In Progress"));
    selectElement.appendChild(createSelectOption("not-started", "Not Started"));
    
    setSelectValue(selectElement, taskData.status);

    container.appendChild(selectElement);

    return container;
}

function createEntryInfo(taskType, taskData) {

    function getTaskTypeDisplayName(taskType) {
        const taskTypeTable = {
            "functional": "Functional",
            "technical": "Technical",
            "deliverable": "Deliverable",
            "criteria": "Criteria",
            "standard": "Standard",
            "stretch": "Stretch Goal",
            "test": "Test Case"
        }

        return taskTypeTable[taskType];
    }

    const container = document.createElement("div");
    container.className = "task-entry__info-container";
    
    const heading = document.createElement("div");
    heading.className = "task-entry__info-heading";

    heading.appendChild(Object.assign(document.createElement("div"), {
        className: `task-entry__type-badge task-entry__type-badge--${taskType}`,
        textContent: getTaskTypeDisplayName(taskType)
    }))

    heading.appendChild(Object.assign(document.createElement("p"), {
        className: "task-entry__id",
        textContent: taskData.id
    }))

    heading.appendChild(Object.assign(document.createElement("p"), {
        className: "task-entry__name",
        textContent: taskData.name
    }))

    container.appendChild(heading);

    container.appendChild(Object.assign(document.createElement("p"), {
        className: "task-entry__description",
        textContent: taskData?.description ?? ""
    }))

    return container;
}