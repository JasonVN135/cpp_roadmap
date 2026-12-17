import Task from './task.js';

/**
 * Represents a task in the project
 */
export default class TestCaseTask extends Task {


    constructor(data = {}) {
        super(data, "test");
        self.sharedPreconditions = data.sharedPreconditions;
        self.preconditions = data.preconditions;
        self.steps = data.steps;
        self.expectedResults = data.expectedResults;
        self.actualResults = data.actualResults;
    }
}
