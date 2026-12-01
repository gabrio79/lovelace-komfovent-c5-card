# Changelog

All notable changes to this project will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [v1.0.0] - 2026-12-01

### Added
- Initial standalone HACS plugin release of `komfovent-c5-card` (`Komfovent C5 Card`).
- Dynamic 100% vector SVG schematic for Komfovent C5 AHU/VMC units with animated supply/exhaust fans and rotary heat exchanger.
- Live temperature, setpoint, airflow, efficiency, heater, and AQI readouts.
- Outdoor and extract air filter status indicators (`filter_outdoor` and `filter_extract`) supporting both `%` impurity sensors and binary `Clean`/`Dirty` sensors with progressive fill bar and color thresholds.
- Bonus Home Assistant Telegram notifications package (`packages/komfovent_c5_telegram_alerts.yaml`).
