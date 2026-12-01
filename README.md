# Komfovent C5 Card for Home Assistant

[![GitHub Release](https://img.shields.io/github/release/gabrio79/lovelace-komfovent-c5-card.svg?style=flat-square)](https://github.com/gabrio79/lovelace-komfovent-c5-card/releases)
[![HACS](https://img.shields.io/badge/HACS-Custom-orange.svg?style=flat-square)](https://hacs.xyz/docs/faq/custom_repositories)
[![License](https://img.shields.io/github/license/gabrio79/lovelace-komfovent-c5-card.svg?style=flat-square)](LICENSE)

A native, responsive, animated SVG Lovelace card (`custom:komfovent-c5-card`) to monitor a **Komfovent C5** ventilation unit (AHU/VMC) in Home Assistant — designed to pair with [siku2/hass-komfovent-c5](https://github.com/siku2/hass-komfovent-c5).

### Light Theme
![Komfovent C5 Card — Light Theme](https://raw.githubusercontent.com/gabrio79/lovelace-komfovent-c5-card/main/images/preview-light.png)

### Dark Theme
![Komfovent C5 Card — Dark Theme](https://raw.githubusercontent.com/gabrio79/lovelace-komfovent-c5-card/main/images/preview-dark.png)

### Filter Alert & Active Post-Heater
![Komfovent C5 Card — Filter Alert & Post-Heater](https://raw.githubusercontent.com/gabrio79/lovelace-komfovent-c5-card/main/images/preview-filter-alert.png)

## Features

- **100% Vector (SVG):** Crisp scaling across phones, tablets, and desktops with zero distortion.
- **Theme-Aware:** Automatically adapts to Home Assistant light and dark themes using CSS variables.
- **Hardware-Accelerated Animations:** Smooth CSS rotations for supply/exhaust fans and the rotary heat exchanger, proportional to live speeds.
- **Filter Status Indicators:** Displays outdoor and extract filter clogging (`%` with progressive fill) or binary clean/dirty status with color thresholds and alert indicator.
- **Multi-Language (i18n):** Automatically follows Home Assistant's language (`en`, `it`, `de` included via `translations/*.json`), with optional manual `language` override.
- **Zero External Dependencies:** No `card-mod` or external raster images required.

---

## Installation

### Option 1: Home Assistant Marketplace / HACS (Recommended)

[![Open your Home Assistant instance and open a repository inside the Home Assistant Community Store.](https://my.home-assistant.io/badges/hacs_repository.svg)](https://my.home-assistant.io/redirect/hacs_repository/?owner=gabrio79&repository=lovelace-komfovent-c5-card&category=plugin)

1. Open **HACS** in Home Assistant.
2. Click the three dots (top right) → **Custom repositories**.
3. Add `https://github.com/gabrio79/lovelace-komfovent-c5-card` with category **Dashboard** (or **Lovelace / Plugin**).
4. Search for **Komfovent C5 Card** and click **Download**.
5. Reload your browser (`Ctrl + F5` or `Cmd + Shift + R`).

### Option 2: Manual Installation

1. Download `komfovent-c5-card.js` from the [latest release](https://github.com/gabrio79/lovelace-komfovent-c5-card/releases/latest) and copy it to `/config/www/komfovent-c5-card.js`.
2. In Home Assistant, go to **Settings → Dashboards → ⋮ → Resources → Add Resource**:
   - **URL:** `/local/komfovent-c5-card.js`
   - **Resource Type:** `JavaScript Module`
3. Hard-refresh your browser.

---

## Dashboard YAML Configuration

```yaml
type: vertical-stack
cards:
  - type: custom:komfovent-c5-card
    title: Komfovent AHU
    # Temperatures
    t_outdoor: sensor.komfovent_outdoor_temperature
    t_supply: sensor.komfovent_supply_temperature
    t_extract: sensor.komfovent_extract_temperature
    t_exhaust: sensor.komfovent_exhaust_temperature
    # Setpoints
    set_supply: sensor.komfovent_supply_temperature_setpoint
    set_extract: sensor.komfovent_extract_temperature_setpoint
    # Airflow
    flow_supply: sensor.komfovent_supply_airflow
    flow_extract: sensor.komfovent_extract_airflow
    # Fans
    fan_supply: sensor.komfovent_supply_fan_level
    fan_extract: sensor.komfovent_extract_fan_level
    # Heat Exchanger
    rotor: sensor.komfovent_heat_exchanger_level
    efficiency: sensor.komfovent_heat_exchanger_efficiency
    # Auxiliaries
    heater: sensor.komfovent_electric_heater_level
    aqi: sensor.komfovent_air_quality_level
    # Filters (supports % impurity sensors OR binary_sensor.*_filter_dirty)
    filter_outdoor: sensor.komfovent_outdoor_air_filter_impurity
    filter_extract: sensor.komfovent_extract_air_filter_impurity

  - type: entities
    title: AHU Operations & Controls
    show_header_toggle: false
    entities:
      - entity: switch.komfovent_ahu_power
        name: Unit Power
        icon: mdi:power
      - entity: select.komfovent_operation_mode
        name: Operating Mode
        icon: mdi:tune-vertical
      - entity: select.komfovent_temperature_control_mode
        name: Temperature Control
        icon: mdi:thermometer-auto
      - type: divider
      - entity: sensor.komfovent_active_alarms
        name: Active Alarms
        icon: mdi:alert-circle-outline
```

---

## Configuration Reference

| Parameter | Type | Required | Description |
| :--- | :--- | :--- | :--- |
| `title` | string | Optional | Header title shown at top of the card |
| `language` | string | Optional | Language override (`en`, `it`, `de`). Defaults to Home Assistant's active locale |
| `t_outdoor` | entity_id | Optional | Outdoor air temperature intake (°C) |
| `t_supply` | entity_id | Optional | Supply air temperature into rooms (°C) |
| `t_extract` | entity_id | Optional | Extract air temperature from rooms (°C) |
| `t_exhaust` | entity_id | Optional | Exhaust air temperature blown outside (°C) |
| `set_supply` | entity_id | Optional | Supply temperature setpoint (°C) |
| `set_extract` | entity_id | Optional | Extract temperature setpoint (°C) |
| `flow_supply` | entity_id | Optional | Supply airflow rate (m³/h) |
| `flow_extract` | entity_id | Optional | Extract airflow rate (m³/h) |
| `fan_supply` | entity_id | Optional | Supply fan speed percentage (0–100%) |
| `fan_extract` | entity_id | Optional | Extract fan speed percentage (0–100%) |
| `rotor` | entity_id | Optional | Rotary exchanger speed percentage (0–100%) |
| `efficiency` | entity_id | Optional | Heat recovery efficiency percentage (%) |
| `heater` | entity_id | Optional | Electric/water heater level percentage (%) |
| `aqi` | entity_id | Optional | Air Quality Index / VOC sensor reading |
| `filter_outdoor` | entity_id | Optional | Outdoor air filter impurity (%) or binary dirty status (`on`/`off`) |
| `filter_extract` | entity_id | Optional | Extract air filter impurity (%) or binary dirty status (`on`/`off`) |

> **Filter color thresholds:** Green (`< 60%` or `OK`), Orange (`60–79%`), Red with alert dot (`≥ 80%` or `Dirty`).

---

## Bonus: Telegram Alerts Package

A ready-to-use Home Assistant package for Telegram alerts on active/cleared alarms and dirty filters is included in [`packages/komfovent_c5_telegram_alerts.yaml`](./packages/komfovent_c5_telegram_alerts.yaml).

---

## Translations

UI labels are maintained as JSON files under [`translations/`](./translations/) (`en.json`, `it.json`, `de.json`) and bundled into `komfovent-c5-card.js` so the card remains a zero-dependency single-file HACS/Marketplace plugin.

To add a new language:
1. Copy `translations/en.json` to `translations/<lang>.json` and translate the values.
2. Run `node scripts/sync-translations.mjs` to sync the bundle.
3. Open a pull request.
