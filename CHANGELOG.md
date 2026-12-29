# Changelog

Add a section `## <version>` for every new version in `manifest.json`. The release workflow uses it as the release notes.

## 1.0.3
- Unit card: the logo and filter lettering now follow the perspective of the front, on right and left versions.

## 1.0.2
- Unit card: all five connections are drawn with the same projection as the housing, so the two on the chamfer now sit flat on that face.

## 1.0.1
- Switch card: a sensor linked to the whole box now shows the box target level instead of 0 %.
- Unit card: the logo is part of the drawing; the `logo` option has been removed.

## 0.10.0
- New DucoBox Unit Card: the unit in perspective with all in- and outlets and moving airflow, for right and left versions, 1 or 2 zones, optional m³/h estimate.
- Faster setup: nodes are read from `/nodelist`; the scan of 1 to 100 is only used when the box does not offer it.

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
