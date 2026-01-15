export const BASE_URL = 'http://localhost:3000';

export const API_PATHS = {
    AUTH: {
        REGISTER: '/api/v1/school/register',
        LOGIN: '/api/v1/school/login',
        PROFILE: '/api/v1/school/profile',
        UPDATE: '/api/v1/school/update',
        DELETE: '/api/v1/school/delete',
        UPLOAD: '/api/v1/school/upload'
    },
    STUDENT: {
        CREATE_STUDENT: '/api/v1/student/addstudent',
        GET_ALL_STUDENT: '/api/v1/student/getstudent'
    }
};