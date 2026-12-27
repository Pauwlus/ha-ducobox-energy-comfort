# Changelog

Add a section `## <version>` for every new version in `manifest.json`. The release workflow uses it as the release notes.

## 0.9.1
- Switch card: new option `size: small` for a card about half as large.

## 0.9.0
- New DucoBox Switch Card: the Duco control switch, linked to a CO₂ or humidity sensor, with a countdown.
- Ventilation select entities expose node details as attributes.
- Releases are created automatically from the manifest version.

## 0.8.2
- Heat recovery is calculated on the supply side again; values above 100 % are shown as `> 100 %`.
- Filter time remaining is shown in days.

## 0.8.0
- Settings: filter reset, comfort temperature, bypass, night boost and CO₂/humidity setpoints.
