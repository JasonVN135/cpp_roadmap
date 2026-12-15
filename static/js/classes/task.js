/**
 * Represents a task in the project
 */
export default class Task {


    constructor(data = {}) {
        this.type = data.type;
        this.id = data.id;
        this.name = data.name;
        this.description = data.description;
        this.status = data.status;
    }
}
