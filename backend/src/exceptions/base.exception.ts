export class BaseException {
    status: number;
    message: string;
    details?: object;

    constructor(message: string, status: number = 400, details: object = {}) {
        this.status = status;
        this.message = message;
        this.details = details;
    }
}