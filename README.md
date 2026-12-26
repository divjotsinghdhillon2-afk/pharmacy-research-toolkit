# Pharmacy Research Toolkit

A dependency-free, browser-based educational toolkit for pharmacy laboratory calculations. Start with `index.html` (no account, API key or internet needed).

## Features
- Dilution volume and stock solution mass
- Entrapment efficiency and product recovery
- Relative centrifugal force calculator
- Arithmetic mean and sample standard deviation
- On-page calculation log, CSV export and print

## Example
Stock concentration 10 mg/mL, target 2 mg/mL, final volume 50 mL: 10 mL stock; prepare to 50 mL final volume.

## Tests
With Node.js installed, run `npm test` (no dependencies).

## Limitations
Educational/research arithmetic only. No clinical dosing, protocol validation, experimental evidence, stored patient data or safety certification. The tool does not persist records across reloads. Verify assumptions and units before use.

## Contributing
Report incorrect calculations with example inputs, expected result and reasoning. Add a test for each correction. MIT license is proposed in the accompanying LICENSE.

## Status
Initial v0.1.0 prototype; no claim of adoption or external validation.
