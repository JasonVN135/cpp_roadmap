import Task from './task.js';
import TestCaseTask from './test-case-task.js';

/**
 * Represents a project in the curriculum
 */
export default class Project {

    /**
     * Create a new project.
     * 
     * @param {Object<string, Object>} data Data contain information about the project
     */
    constructor(data = {}) {
        this.id = data.id;
        this.name = data.name;
        this.status = data.status;
        this.difficulty = data.difficulty;
        this.phase = data.phase;
        this.objective = data.objective;
        this.technicalConcepts = data.technicalConcepts;
        this.functionalRequirements = this.createTasks(data.functionalRequirements, "functional");
        this.technicalRequirements = this.createTasks(data.technicalRequirements, "technical");
        this.deliverables = this.createTasks(data.deliverables, "deliverable");
        this.completionCriteria = this.createTasks(data.completionCriteria, "criteria");
        this.projectStandards = this.createTasks(data.projectStandards, "standard");
        this.stretchGoals = this.createTasks(data.stretchGoals, "stretch");
        this.developmentNotes = data.developmentNotes;
        this.sharedPreconditions = data.sharedPreconditions;
        this.testCases = this.createTestCases(data.testCases);

        this.taskTable = {
            "functional": this.functionalRequirements,
            "technical": this.technicalRequirements,
            "deliverables": this.deliverables,
            "criteria": this.completionCriteria,
            "standard": this.projectStandards,
            "stretch": this.stretchGoals,
            "test": this.testCases
        }
    }

    update() {
        const completeCount = this.getRequirementsCompleted();
        const reqCount = this.getRequirementCount();
        const inProgressCount = this.getRequirementInProgressCount();

        if (completeCount == reqCount) {
            this.status = "Complete";
            return;
        } else if (completeCount + inProgressCount > 0) {
            this.status = "In Progress";
            return;
        } else {
            this.status = "Not Started";
            return;
        }
    }

    updateTaskStatus(taskId, status) {

        const statusMap = {
            "complete": "Complete",
            "in-progress": "In Progress",
            "not-started": "Not Started"
        }

        const newStatus = statusMap[status];

        if (!newStatus) return false;

        const task = this.getTask(taskId);

        if (!task) return false;

        task.status = newStatus;
        this.update();

        return true;
    }

    createTasks(data, taskType) {
        const tasks = [];
        data.forEach(element => {
            tasks.push(new Task(element, taskType));
            
        });
        return tasks;

    }

    createTestCases(data) {
        const tasks = [];
        data.forEach(element => {
            tasks.push(new TestCaseTask(element));
        })
        return tasks;
    }

    getTask(taskId) {
        const taskList = [
            ...this.functionalRequirements,
            ...this.technicalRequirements,
            ...this.deliverables,
            ...this.completionCriteria,
            ...this.projectStandards,
            ...this.stretchGoals,
            ...this.testCases
        ].filter((entry) => entry.id === taskId);

        if (taskList.length === 1) {
            return taskList[0];
        }
        return null;
    }

    getTaskCount(taskType = "all", status = null) {
        const allTasks = Object.values(this.taskTable).flat();
        const sameTypeList = []

        const taskTypes = {
            "required": ["functional", "technical", "deliverable", "criteria", "standard"],
            "core": ["functional", "technical", "deliverable", "criteria"]
        }

        let filteringTypes = taskType;

        // Create our expected types list
        if (taskType === "all") {
            filteringTypes = null;
        }
        else if (taskTypes[taskType]) {
            filteringTypes = taskTypes[taskType];
        }
        else if (!Array.isArray(taskType)) {
            filteringTypes = [taskType];
        }

        return allTasks.filter((task) => {
            const matchType = filteringTypes === null || filteringTypes.includes(task.type);
            const matchStatus = status === null || task.status === status;

            return matchType && matchStatus;
        }).length;

    }

    // Method name (no function keyword needed)
    getRequirementCount() {
        const count =
            this.getCoreRequirementCount() +
            Object.keys(this.projectStandards).length;
        return count;
    }

    getRequirementInProgressCount() {
        const inProgressCount = [
            ...this.functionalRequirements,
            ...this.technicalRequirements,
            ...this.deliverables,
            ...this.completionCriteria,
            ...this.projectStandards,
        ].filter((entry) => entry.status === "In Progress").length;
        return inProgressCount;
    }

    getRequirementsCompleted() {
        const completedCount = [
            ...this.functionalRequirements,
            ...this.technicalRequirements,
            ...this.deliverables,
            ...this.completionCriteria,
            ...this.projectStandards,
        ].filter((entry) => entry.status === "Complete").length;
        return completedCount;
    }

    getCoreRequirementCount() {
        const count = [
            ...this.functionalRequirements,
            ...this.technicalRequirements,
            ...this.deliverables,
            ...this.completionCriteria,
        ].length;
        return count;
    }

    getCoreRequirementsCompleted() {
        const completedCount = [
            ...this.functionalRequirements,
            ...this.technicalRequirements,
            ...this.deliverables,
            ...this.completionCriteria,
        ].filter((entry) => entry.status === "Complete").length;
        return completedCount;
    }

    getStretchGoalCount() {
        return this.stretchGoals.length;
    }

    getStretchGoalsCompleted() {
        return this.stretchGoals.filter(
            (entry) => entry.status === "Complete",
        ).length;
    }

    getTestCaseCount() {
        return this.testCases.length;
    }

    getTestCasesCompleted() {
        return this.testCases.filter(
            (entry) => entry.status === "Complete",
        ).length;
    }

    getProjectStandardCount() {
        return this.projectStandards.length;
    }

    getProjectStandardsCompleted() {
        return this.projectStandards.filter(
            (entry) => entry.status === "Complete"
        ).length;
    }

    getNextTask(count, exclude = []) {
        const tasks = [];

        // Helper: Alternate functional and technical tasks
        const addAlternatingTasks = (status) => {
            const functional = this.functionalRequirements.filter(
                (entry) =>
                    entry.status === status && !exclude.includes(entry.id),
            );

            const technical = this.technicalRequirements.filter(
                (entry) =>
                    entry.status === status && !exclude.includes(entry.id),
            );

            for (let i = 0; i < Math.max(functional.length, technical.length); i++) {
                if (functional.length > technical.length) {
                    if (functional[i]) {
                        tasks.push(functional[i])
                        };
                    if (technical[i]) {
                        tasks.push(technical[i]);
                    }
                }
                else {
                    if (technical[i]) {
                        tasks.push(technical[i])
                        };
                    if (functional[i]) {
                        tasks.push(functional[i]);
                    }
                }
            }
        };


        // Helper: Add remaining task categories in order
        const addRemainingTasks = (status) => {
            const remaining = [
                ...this.deliverables,
                ...this.completionCriteria,
                ...this.projectStandards,
                ...this.stretchGoals
            ];

            tasks.push(...remaining.filter((entry) => (
                entry.status === status && !exclude.includes(entry.id)
            )));
        };

        // 1. Functional / Technical - In Progress
        addAlternatingTasks("In Progress");

        // 2. Remaining categories - In Progress
        addRemainingTasks("In Progress");

        // 3. Functional / Technical - Not Started
        addAlternatingTasks("Not Started");

        // 4. Remaining categories - Not Started
        addRemainingTasks("Not Started");

        return tasks.slice(0, count);
    }

    getRemainingTaskCount() {
        const notCompleteCount = [
            ...this.functionalRequirements,
            ...this.technicalRequirements,
            ...this.deliverables,
            ...this.completionCriteria,
            ...this.projectStandards,
            ...this.stretchGoals,
            ...this.testCases
        ].filter((entry) => entry.status !== "Complete").length;
        return notCompleteCount;
    }
}
