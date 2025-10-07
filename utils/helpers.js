import { check } from "k6";

export function validateResponse(response, name) {
  return check(response, {
    [`${name} status is 200`]: (r) => r.status === 200,
    [`${name} response time < 2s`]: (r) => r.timings.duration < 2000,
  });
}

export function logTestInfo(testName, endpoint) {
  console.log(`Running ${testName} test on: ${endpoint}`);
}