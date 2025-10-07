export const config = {
  stages: {
    homepage: [
      { duration: '2m', target: 50 },
      { duration: '3m', target: 50 },
      { duration: '30s', target: 0 }
    ]
  },

  thresholds: {
    http_req_duration: ['p(95)<2000'],
    http_req_failed: ['rate<0.01']
  },

  endpoints: {
    homepage: 'https://www.daraz.pk/',
    category:
      'https://www.daraz.pk/catalog/?_keyori=ss&from=input&q=electronics',
    featuredProducts: 'https://www.daraz.pk/api/featured/products'
  }
}
