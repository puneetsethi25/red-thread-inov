export class AppError extends Error {
    constructor(
        public readonly message: string,
        public readonly statusCode?: number,
        public readonly originalError?: unknown
    ) {
        super(message);
        this.name = 'AppError';
    }
}
