import http from 'k6/http'
import { sleep } from 'k6'
import { htmlReport } from 'https://raw.githubusercontent.com/benc-uk/k6-reporter/main/dist/bundle.js'
import { config } from '../../config/test-config.js'
import { validateResponse } from '../../utils/helpers.js'

export const options = {
  stages: config.stages.homepage,
  thresholds: config.thresholds
}

export default function () {
  const homepageResponse = http.get(config.endpoints.homepage)
  validateResponse(homepageResponse, 'Homepage')
  sleep(1)

  const categoryResponse = http.get(config.endpoints.category)
  validateResponse(categoryResponse, 'Category')
  sleep(1)

  const featuredResponse = http.get(config.endpoints.featuredProducts)
  validateResponse(featuredResponse, 'Featured products')
  sleep(1)
}

export function handleSummary (data) {
  return {
    'reports/summary.html': htmlReport(data)
  }
}
