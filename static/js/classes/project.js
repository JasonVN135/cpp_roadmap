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
        this.functionalRequirements = data.functionalRequirements;
        this.technicalRequirements = data.technicalRequirements;
        this.deliverables = data.deliverables;
        this.completionCriteria = data.completionCriteria;
        this.projectStandards = data.projectStandards;
        this.stretchGoals = data.stretchGoals;
        this.developmentNotes = data.developmentNotes;
        this.sharedPreconditions = data.sharedPreconditions;
        this.testCases = data.testCases;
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
