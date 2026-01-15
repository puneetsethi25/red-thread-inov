export interface UiState<T> {
    status: 'idle' | 'loading' | 'success' | 'error';
    data?: T;
    error?: string;
}
