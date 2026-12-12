# Changelog

All notable changes to this project will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [v1.1.1] - 2026-12-12

### Fixed
- Escape non-numeric efficiency entity state before rendering in SVG to prevent markup injection from untrusted entity values.

## [v1.1.0] - 2026-12-02

### Added
- Multi-language support (`en`, `it`, `de`) driven by JSON source files in `translations/*.json`, automatically following Home Assistant's active locale with optional `language` YAML override.
- Zero-dependency sync script (`scripts/sync-translations.mjs`) and CI validation check to keep `translations/*.json` in sync with the single-file bundle `komfovent-c5-card.js`.

## [v1.0.1] - 2026-12-02

### Added
- High-resolution Light, Dark, and Filter Alert preview screenshots in `images/` embedded in `README.md` for Home Assistant Marketplace / HACS catalog compliance.

### Changed
- Cleaned `hacs.json` for Home Assistant Marketplace 2026.11+ compatibility (removed deprecated `render_readme` and conflicting `content_in_root`).
- Improved `<ha-card>` block rendering, dark-mode text contrast inheritance, and spacing between the right supply duct arrow and temperature readouts.

## [v1.0.0] - 2026-12-01

### Added
- Initial standalone HACS plugin release of `komfovent-c5-card` (`Komfovent C5 Card`).
- Dynamic 100% vector SVG schematic for Komfovent C5 AHU/VMC units with animated supply/exhaust fans and rotary heat exchanger.
- Live temperature, setpoint, airflow, efficiency, heater, and AQI readouts.
- Outdoor and extract air filter status indicators (`filter_outdoor` and `filter_extract`) supporting both `%` impurity sensors and binary `Clean`/`Dirty` sensors with progressive fill bar and color thresholds.
- Bonus Home Assistant Telegram notifications package (`packages/komfovent_c5_telegram_alerts.yaml`).
