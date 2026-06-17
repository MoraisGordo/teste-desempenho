import http from 'k6/http';
import { check } from 'k6';

export const options = {
    stages: [
        { duration: '1m', target: 50 }, // Ramp-up
        { duration: '2m', target: 50 }, // Platô
        { duration: '30s', target: 0 }, // Ramp-down
    ],

    thresholds: {
        http_req_duration: ['p(95)<500'],
        http_req_failed: ['rate<0.01'],
    },
};

export default function () {
    const response = http.post(
        'http://localhost:3000/checkout/simple'
    );

    check(response, {
        'status 201': (r) => r.status === 201,
    });
}