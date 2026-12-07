export default class Project {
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
        }
        else if (inProgressCount > 0) {
            this.status = "In Progress";
            return;
        }
        else {
            this.status = "Not Started";
            return;
        }
        


    }

    // Method name (no function keyword needed)
    getRequirementCount() {
        const count = this.getCoreRequirementCount() + Object.keys(this.projectStandards).length;
        return count;
    }

    getRequirementInProgressCount() {
        const inProgressCount = [
            ...this.functionalRequirements,
            ...this.technicalRequirements,
            ...this.deliverables,
            ...this.completionCriteria,
            ...this.projectStandards
        ].filter(entry => entry.status === "In Progress").length;
        return inProgressCount;
    }

    getRequirementsCompleted() {
        const completedCount = [
            ...this.functionalRequirements,
            ...this.technicalRequirements,
            ...this.deliverables,
            ...this.completionCriteria,
            ...this.projectStandards
        ].filter(entry => entry.status === "Complete").length;
        return completedCount;
    }

    getCoreRequirementCount() {
        const count = [
            ...this.functionalRequirements,
            ...this.technicalRequirements,
            ...this.deliverables,
            ...this.completionCriteria
        ].length;
        return count;
    }

    getCoreRequirementsCompleted() {
        const completedCount = [
            ...this.functionalRequirements,
            ...this.technicalRequirements,
            ...this.deliverables,
            ...this.completionCriteria
        ].filter(entry => entry.status === "Complete").length;
        return completedCount;
    }

    getStretchGoalCount() {
        return this.stretchGoals.length;
    }

    getStretchGoalsCompleted() {
        return Object.keys(this.stretchGoals).filter(entry => entry.status === "Complete").length;
    }

    getTestCaseCount() {
        return this.testCases.length;
    }

    getTestCasesCompleted() {
        return Object.keys(this.testCases).filter(entry => entry.status === "Complete").length;
    }

    getProjectStandardCount() {
        return this.projectStandards.length;
    }

    getProjectStandardsCompleted() {
        return Object.keys(this.projectStandards).filter(entry => entry.status === "Complete").length; 
    }

}