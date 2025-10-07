# K6 Load Testing Project

## Project Structure

```
K6-Load-Testing/
├── tests/
│   └── scenarios/
│       └── homepage-browse.js    # Homepage & category browse test
├── config/
│   └── test-config.js           # Centralized test configuration
├── utils/
│   └── helpers.js               # Reusable utility functions
├── data/                        # Test data files (CSV, JSON)
├── reports/                     # Generated test reports
│   ├── results.json            # Raw test results
│   └── summary.html            # HTML report
├── package.json                # Dependencies
└── README.md                   # Project documentation
```

## Quick Start

### Prerequisites
- K6 installed (v0.45.0+)
- Node.js (for package management)

### Installation
```bash
npm install
```

### Running Tests
```bash
# Run homepage browse test
k6 run tests/scenarios/homepage-browse.js

# Run with custom output
k6 run --out json=reports/results.json tests/scenarios/homepage-browse.js
```

## Test Scenarios

### Homepage Browse Test
- **File:** `tests/scenarios/homepage-browse.js`
- **Load Pattern:** 1→50 users over 2min, sustain 3min, ramp down 30s
- **APIs Tested:**
  - Homepage loading
  - Category search (electronics)
  - Featured products API
- **Success Criteria:**
  - 95th percentile < 2s
  - Error rate < 1%

## Configuration

All test settings are centralized in `config/test-config.js`:
- Load patterns
- Performance thresholds  
- API endpoints

## Reports

HTML reports are automatically generated in `reports/` folder after each test run.