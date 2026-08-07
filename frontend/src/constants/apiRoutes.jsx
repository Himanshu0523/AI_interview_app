
export const API_BASE_URL = import.meta.env.VITE_API_UPI || 'http://localhost:5173/api';

export const API_ROUTES = {
    AUTH: {
        LOGIN: '/auth/login',
        REGISTER: '/auth/register',
        LOGOUT: '/auth/logout',
        REFRESH_TOKEN: '/auth/refresh'
    },
    INTERVIEW: {
        START: '/interview/start',
        NEXT_QUESTION: '/interview/next',
        SUBMIT_ANSWER: '/interview/answer',
        END: '/interview/end',
        GET_RESULTS: '/interview/results'
    },
    RESUME: {
        UPLOAD: '/resume/upload',
        ANALYZE: '/resume/analyze',
        GET: '/resume'
    },
    REPORT: {
        GET: '/report',
        GET_BY_ID: '/report/:id'
    },
    SPEECH: {
        TRANSCRIBE: '/speech/transcribe',
        SYNTHESIZE: '/speech/synthesize'
    },
};

