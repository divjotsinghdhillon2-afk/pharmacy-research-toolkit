# Functional Testing Report

## Project Information

- Project: Pharmacy Research Toolkit
- Maintainer: Divjot Singh
- Test date: 29 December 2026
- Testing method: Manual functional testing
- Environment: Windows, Google Chrome and Microsoft Excel

## Calculator Test Results

| Calculator | Test Inputs | Expected Result | Actual Result | Status |
|---|---|---|---|---|
| Dilution | 10 mg/mL, 2 mg/mL, 50 mL | 10 mL stock, 40 mL diluent | 10 mL stock, 40 mL diluent | PASS |
| Stock solution mass | 5 mg/mL, 100 mL | 500 mg | 500 mg (0.5 g) | PASS |
| Entrapment efficiency | Total 100 mg, free 15 mg | 85% | 85% | PASS |
| Product recovery | Theoretical 100 g, recovered 80 g | 80% | 80% | PASS |
| Relative centrifugal force | 10 cm, 5000 rpm | 2795 × g | 2795 × g | PASS |
| Sample statistics | 10, 20, 30, 40, 50 | Mean 30, SD 15.811388 | Mean 30, SD 15.811388 | PASS |

## Additional Functional Tests

- Calculation log recorded all six test results: PASS.
- CSV download generated a file containing six calculation records: PASS.
- Excel character encoding: Initially failed; corrected and retested successfully.

## Bug Fix: CSV Character Encoding

### Issue

The multiplication symbol was displayed incorrectly when the exported CSV file was opened in Microsoft Excel.

### Resolution

A UTF-8 byte order mark (BOM) was added to the CSV export implementation in app.js.

### Retest

The RCF calculation was repeated and exported to a new CSV file.

Microsoft Excel displayed 2795 × g correctly.

Status: FIXED AND VERIFIED.

## Test Summary

- Calculator test cases: 6
- Passed: 6
- Failed: 0
- CSV encoding defect: Fixed and retested

## Limitations

These results represent preliminary manual functional tests using selected example inputs.

They do not constitute comprehensive software validation, clinical validation or independent scientific certification.

Automated tests, boundary cases, printing and broader browser compatibility were not assessed during this manual test session.

## Future Testing

- Automated regression tests
- Invalid input and boundary testing
- Mobile browser compatibility
- Accessibility testing
- Additional user feedback

## Maintainer

Divjot Singh
