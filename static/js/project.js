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

    // Method name (no function keyword needed)
    getRequirementCount() {
        let count = 0;
        count += Object.keys(this.functionalRequirements).length;
        count += Object.keys(this.technicalRequirements).length;
        count += Object.keys(this.deliverables).length;
        count += Object.keys(this.completionCriteria).length;
        count += Object.keys(this.projectStandards).length;
        console.log(count);
        return count;
    }

    getRequirementsCompleted() {

    }
}