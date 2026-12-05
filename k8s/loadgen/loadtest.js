import http from 'k6/http';
import { sleep } from 'k6';

export const options = {
  vus: Number(__ENV.CONCURRENCY || 5),
  duration: __ENV.DURATION || '60s',
};

export default function () {
  http.get(__ENV.TARGET_URL);
  sleep(1);
}
