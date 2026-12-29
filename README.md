# DucoBox Energy Comfort for Home Assistant

A custom integration for DucoBox Energy Comfort heat recovery ventilation units with a Duco Communication Print (local network interface). It reads every node in your Duco system, lets you set the ventilation state, and ships with three dashboard cards: [airflow](#airflow-card), [unit](#unit-card) and [switch](#switch-card).

![DucoBox Airflow Card](docs/images/09-airflow-card.png)

On a narrow card, such as on a phone, the layout changes to portrait:

<img src="docs/images/10-airflow-card-phone.png" alt="Airflow card on a phone" width="320">

## Features

- **Automatic discovery** of all nodes (from `/nodelist`, otherwise by scanning 1 to 100): box, zones (valves), CO₂ sensors, humidity sensors and other node types.
- **Sensors** for every node, with units, device classes and long-term statistics where applicable.
- **Ventilation control**: a select entity per node with all eight operating states.
- **Settings**: filter reset, comfort temperature, bypass, night boost and CO₂/humidity setpoints.
- **DucoBox Switch Card**: the Duco control switch on your dashboard, with a countdown.
- **DucoBox Airflow Card**: four airflows, temperatures, heat recovery, fans, bypass and zones.
- **DucoBox Unit Card**: the unit in perspective with all connections, for right and left versions.
- All cards are installed together with the integration.
- **Local polling** over HTTP. No cloud account is used.
- One device per node, with area assignment during setup.
- Entities become *unavailable* when the box cannot be reached, and setup is retried automatically.

## Requirements

- DucoBox Energy Comfort with a Duco Communication Print, reachable from Home Assistant.
- Home Assistant 2024.8 or newer (minimum not verified; developed and tested with 2026.12).

The local Duco API uses plain HTTP without authentication. Do not expose the box to the internet.

## Installation

### 1. Download the integration

**Marketplace (recommended)**

1. Open **Settings → Marketplace** and choose **Add from link**.
2. Enter `https://github.com/Pauwlus/ha-ducobox-energy-comfort`.
3. Download **DucoBox**.
4. Restart Home Assistant.

![DucoBox in the Marketplace](docs/images/01-marketplace.png)

On Home Assistant versions before 2026.11, use HACS: **⋮ → Custom repositories**, category *Integration*.

**Manual**

Copy `custom_components/ducobox` into the `custom_components` folder of your Home Assistant configuration and restart.

### 2. Add the integration

Go to **Settings → Devices & services → Add integration** and search for **DucoBox**. Choose *DucoBox* (custom integration), not *Duco*.

![Search for DucoBox](docs/images/02-add-integration.png)

### 3. Connect to your box

| Field | Description |
|---|---|
| Hostname or IP | For example `ducobox.localdomain` or `192.168.1.50`, without `http://` |
| Friendly device name | Name of the hub |
| Scan interval | Polling interval in seconds (default 30) |

![Connection settings](docs/images/03-connect.png)

The integration now scans for nodes. This can take a while.

### 4. Assign areas

Choose an area for each discovered node (shown as type and node number).

![Assign areas](docs/images/04-assign-areas.png)

Home Assistant then shows the new devices. You can finish this step with **Skip and finish**.

![Devices created](docs/images/05-devices-created.png)

> Areas chosen in step 4 are applied again at every restart. If you later move such a device to another area in Home Assistant, it is moved back.

### 5. Check the result

![Integration page](docs/images/06-integration-page.png)

![DucoBox device page](docs/images/07-device-page.png)

The screenshots use demo data.

## Devices and entities

| Node type | Device | Sensors | Control |
|---|---|---|---|
| `BOX` | Ventilation unit | `actl`, `trgt`, `snsr`, `state`, `mode`, plus all values in the box's `EnergyInfo` and `EnergyFan` data | Ventilation state |
| `VLV` | Zone / valve | `actl`, `trgt`, `snsr`, `state`, `mode` | Ventilation state |
| `UCCO2` | CO₂ sensor | `temp`, `co2`, `snsr` | Ventilation state |
| `UCRH` | Humidity sensor | `temp`, `rh`, `snsr` | Ventilation state |
| Other | Other nodes | `actl`, `trgt`, `snsr` when reported | Ventilation state |

Sensors are only created for values your system actually reports.

### Sensor reference

| Sensor | Meaning | Unit |
|---|---|---|
| `TempODA` | Outdoor air temperature (into the unit) | °C |
| `TempSUP` | Supply air temperature (to the home) | °C |
| `TempETA` | Extract air temperature (from the home) | °C |
| `TempEHA` | Exhaust air temperature (to outside) | °C |
| `temp` | Temperature at a sensor node | °C |
| `co2` | CO₂ concentration | ppm |
| `rh` | Relative humidity | % |
| `trgt` / `actl` | Target and actual ventilation level | % |
| `snsr` | Sensor-driven ventilation demand | % |
| `state` / `mode` | Operating state and mode as reported by the box | |
| `SupplyFanPwmPercentage`, `ExhaustFanPwmPercentage` | Fan drive level (percent) | raw value |
| `SupplyFanSpeed`, `ExhaustFanSpeed` | Fan speed (rpm) | raw value |
| `BypassStatus`, `BypassRequestedTemp` | Bypass data, passed through unchanged | raw value |
| `FilterRemainingTime` | Time left on the filters | days |
| `FrostProt…` and others | Passed through unchanged | raw value |

The four box temperatures are converted from tenths of a degree.

### Ventilation state

Each node has a select entity (currently labelled **Ventilatiestand**, Dutch for ventilation state).

| Option | Meaning |
|---|---|
| `AUTO` | Automatic, demand controlled |
| `MAN1`, `MAN2`, `MAN3` | Manual level 1-3, temporary. Ends after the node's `ManualTimeout` |
| `CNT1`, `CNT2`, `CNT3` | Manual level 1-3, stays until changed |
| `EMPT` | Empty house (away) |

Sensor nodes report no state of their own, so their select shows *unknown*.

Automation example (check the entity ID in your system):

```yaml
action: select.select_option
target:
  entity_id: select.ducobox_node_zone_1_downstairs_ventilatiestand
data:
  option: MAN3
```

## Settings

These entities appear under **Configuration** on the device page. An entity is only created when your box reports the setting.

| Device | Setting | Entity type | Values |
|---|---|---|---|
| Box | Filter reset | button | Press after replacing the filters |
| Box | Comfort temperature zone 1 / 2 | number | 10.0 to 25.5 °C (limits come from the box) |
| Box | Bypass mode | select | Automatic, Closed, Open |
| Box | Bypass adaptive | switch | On / off |
| Box | Night boost | switch | On / off |
| Box | Night boost start temperature | number | °C |
| CO₂ sensor | CO₂ setpoint | number | ppm |
| Humidity sensor | Humidity setpoint | number | % |

Zone 2 is only shown when your system has two zones. Night boost months and times are set on the Duco web page.

Settings are read every 10 minutes and directly after a change, so a change made on the Duco web page can take up to 10 minutes to appear. After each change the integration reads the value back and shows an error if the box did not accept it.

> These write to your ventilation unit. Calibration, frost protection, network and Modbus settings are deliberately not exposed. The bypass mode values (0 = automatic, 1 = closed, 2 = open) and the CO₂/humidity setpoint commands have not been confirmed on real hardware; check the result on the Duco web page the first time.

## Airflow card

The card is part of the integration, so no dashboard resource is needed. Edit a dashboard, select **Add card**, open the **By card** tab and search for **DucoBox**.

![Add the card](docs/images/08-add-card.png)

It shows:

- Exhaust air (EHA) and extract air (ETA) at the top, outdoor air (ODA) and supply air (SUP) at the bottom, around the DucoBox. Moving dots show the airflow; their speed follows the fan percentage.
- Indicative heat recovery: `(SUP − ODA) / (ETA − ODA) × 100 %`. Shown only when extract air is at least 3 °C warmer than outdoor air and the result is not negative; otherwise `---`. A result above 100 % is shown as `> 100 %`.
- Supply and exhaust fan (percentage and rpm) and the raw bypass value.
- All zones, detected automatically, with level and state.

### Responsive layout

The card adapts to its **own width**, not the screen size, so it also works in a narrow dashboard column.

| Card width | Layout |
|---|---|
| 560 px and wider | Zones next to SUP |
| Narrower | Zones below SUP, indicators in three columns |

Use `layout: wide` or `layout: portrait` to fix the layout.

Click a value to open the entity. Renaming entities does not break the card. The card is available in English and Dutch.

### Card options

All options are optional. `zones`, `entities` and `colors` are available in YAML only.

```yaml
type: custom:ducobox-airflow-card
device_id: abc123          # required if you have more than one DucoBox
language: en               # en or nl
layout: auto               # auto, wide or portrait
animation: true
compact: false
show_zones: true
show_fans: true
show_bypass: true
show_efficiency: true
zones:                     # in node order
  - name: Downstairs
    icon: sofa
entities:                  # override: oda, sup, eta, eha, supfan, exhfan, suprpm, exhrpm, bypass
  oda: sensor.outdoor_temperature
colors:                    # oda, sup, eta, eha
  oda: "#38a8f5"
```

## Unit card

The unit in perspective with EHA, ODA, ETA and SUP1/SUP2 and moving airflow. Add it with **Add card → By card → DucoBox Unit Card**.

![Unit card](docs/images/13-unit-card.svg)

It shows:

- The temperature at every connection and the indicative heat recovery (same formula as the airflow card).
- For SUP1 and SUP2: zone name, valve level and state. Zone 1 is the valve with the lowest node number.
- Moving dots; their speed follows the fan percentage (EHA, ODA, ETA) or the valve level (SUP1, SUP2).

The box reports one supply temperature, so SUP1 and SUP2 show the same value. With one zone there is a single supply connection, labelled `SUP`. Click a circle to open its temperature entity.

### Card options

All options are optional. In the visual editor you can set `device_id`, `orientation`, `zones`, `language` and `animation`; the others are YAML only.

```yaml
type: custom:ducobox-unit-card
device_id: abc123          # required if you have more than one DucoBox
orientation: right         # right (default) or left
zones: auto                # auto, 1 or 2
language: nl               # en or nl
animation: true
zone_names:                # in node order
  - Downstairs
  - Bedrooms
entities:                  # override: oda, sup, eta, eha, supfan, exhfan, level
  oda: sensor.outdoor_temperature
colors:                    # oda, sup, eta, eha
  oda: "#38a8f5"
```

### Airflow in m³/h

The Duco data read by this integration has no airflow in m³/h. There are two ways to show it:

```yaml
flow_max:                  # estimate: m³/h at 100 %, from your commissioning report
  sup1: 150
  sup2: 120
  eta: 250
flow_entities:             # your own sensors in m³/h: oda, eha, eta, sup1, sup2
  sup1: sensor.my_sup1_flow
```

An estimate is shown with `≈` and assumes airflow is proportional to the percentage: SUP1/SUP2 use the valve level of the zone, ETA uses the box target level. Verify it with an airflow meter. A sensor in `flow_entities` wins over the estimate. With one zone the key for the supply is `sup1`.

## Switch card

The Duco control switch, linked to one CO₂ or humidity sensor. Add one card per sensor: **Add card → By card → DucoBox Switch Card**.

![Switch cards](docs/images/11-switch-card.png)

With **size: small** the card is about half as large. In a sections dashboard two small cards fit side by side; in other layouts use a horizontal stack.

![Small switch cards](docs/images/12-switch-card-small.png)

The card controls the zone or box the sensor is associated with (`asso`). A CO₂ sensor shows CO₂, a humidity sensor shows humidity.

The link is read from the box, so there is nothing to configure. A sensor in a wet room is usually linked to the whole box; the card then controls the box, which drives all zones, and **Level** shows the target level of the box.

| Action | Result |
|---|---|
| Tap low, medium or high | Temporary level (`MAN1`-`MAN3`), for the node's `ManualTimeout` |
| Press and hold (about 1 second) | Permanent level (`CNT1`-`CNT3`) |
| Press and hold low again while permanently low | Away (`EMPT`, whole home) |
| Tap AUTO | Automatic |
| Tap any level while permanent, or anything while away | Back to automatic |

Colours: white is automatic or temporary, magenta is permanent, cyan is away. During a temporary level a ring and timer count down. The box reports `cntdwn` only at each poll, so the card counts down in between; `cntdwn` is assumed to be in seconds.

```yaml
type: custom:ducobox-switch-card
device_id: abc123        # the CO2 or humidity sensor device
name: Bedroom            # optional
size: normal             # normal or small (half size)
language: en             # en or nl
show_countdown: true
show_sensor: true
show_level: true
allow_away: true
```

## Releases

`.github/workflows/release.yml` publishes a release `v<version>` whenever the version in `manifest.json` changes on `main`, so Marketplace shows that version number.

## Updating

Update through the Marketplace (or replace the folder), restart Home Assistant and hard-refresh your browser (Ctrl+F5). Close and reopen the mobile app.

Upgrading from 0.2.x: existing entity IDs are kept. The empty duplicate box device is removed. Obsolete box entities such as `co2` or `rh` may remain as unavailable and can be deleted.

## Troubleshooting

| Problem | What to check |
|---|---|
| Settings are missing | Open `http://<host>/boxconfigget`, then reload the integration |
| Cannot connect | Open `http://<host>/boxinfoget` from a computer on the same network |
| A new node is missing | Reload the integration or restart Home Assistant |
| Card is not listed | Use the **By card** tab, hard-refresh, or try a private window |
| *Custom element doesn't exist* | Check that the card file, for example `/ducobox_static/ducobox-unit-card.js`, opens on your Home Assistant address |
| Change host or scan interval | Remove the integration and add it again |

For debug logging, add to `configuration.yaml`:

```yaml
logger:
  logs:
    custom_components.ducobox: debug
```

## License

MIT License

```
Copyright (c) 2025 Pauwlus

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.
```

*This is a community project and is not affiliated with or endorsed by DUCO.*
