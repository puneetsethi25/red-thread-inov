import { AppError } from '../result/AppError';

interface RequestConfig extends RequestInit {
    params?: Record<string, string>;
}

const BASE_URL = 'https://api.themoviedb.org/3';

export const httpClient = {
    async get<T>(endpoint: string, config: RequestConfig = {}): Promise<T> {
        const { params, ...init } = config;

        let url = endpoint.startsWith('http') ? endpoint : `${BASE_URL}${endpoint}`;

        // Add API Key
        const apiKey = import.meta.env.VITE_TMDB_API_KEY;
        const urlObj = new URL(url);
        if (apiKey) {
            urlObj.searchParams.append('api_key', apiKey);
        }

        if (params) {
            Object.entries(params).forEach(([key, value]) => {
                urlObj.searchParams.append(key, value);
            });
        }

        try {
            const response = await fetch(urlObj.toString(), {
                ...init,
                headers: {
                    'Content-Type': 'application/json',
                    ...init.headers,
                },
            });

            if (!response.ok) {
                throw new AppError(
                    `Request failed with status ${response.status}`,
                    response.status
                );
            }

            const data = await response.json();
            return data as T;
        } catch (error) {
            if (error instanceof AppError) throw error;
            throw new AppError('Network request failed', undefined, error);
        }
    }
};
