
from homeassistant.components.sensor import SensorDeviceClass, SensorEntity, SensorStateClass
from homeassistant.helpers.update_coordinator import CoordinatorEntity
from .const import DOMAIN, NODE_TYPE_BOX, NODE_TYPE_UCRH, NODE_TYPE_UCCO2, NODE_TYPE_VLV
from .helpers import build_base_unique, sanitize, infer_location

PARALLEL_UPDATES = 0
SENSORS_BY_TYPE = {
    NODE_TYPE_BOX: ("trgt", "actl", "snsr", "state", "mode"),
    NODE_TYPE_UCRH: ("temp", "rh", "snsr"),
    NODE_TYPE_UCCO2: ("temp", "co2", "snsr"),
    NODE_TYPE_VLV: ("trgt", "actl", "snsr", "state", "mode"),
}
UNITS = {"temp": "°C", "co2": "ppm", "rh": "%", "trgt": "%", "actl": "%", "snsr": "%", "FilterRemainingTime": "d"}
# boxinfoget reports these in tenths of a degree
TENTHS = ("TempODA", "TempSUP", "TempETA", "TempEHA")
DEVICE_CLASSES = {
    "temp": SensorDeviceClass.TEMPERATURE,
    "co2": SensorDeviceClass.CO2,
    "rh": SensorDeviceClass.HUMIDITY,
    **{k.lower(): SensorDeviceClass.TEMPERATURE for k in TENTHS},
}

async def async_setup_entry(hass, entry, async_add_entities):
    coordinator = entry.runtime_data
    entities = []

    for node in coordinator.nodes:
        node_id = node.get('node')
        info = (coordinator.data or {}).get(node_id, {})
        devtype = str(info.get("devtype") or node.get("devtype") or "NODE").upper()
        subtype = info.get("subtype") or node.get("subtype")
        serial = info.get("serial") or node.get("serial")
        location = infer_location(info) if info else (node.get("location") or f"Node {node_id}")
        base_unique = build_base_unique(devtype, subtype, node_id, serial)

        keys = []
        if devtype == NODE_TYPE_BOX:
            for cat in ("EnergyInfo", "EnergyFan"):
                if isinstance(info.get(cat), dict):
                    keys.extend(info[cat])
        wanted = SENSORS_BY_TYPE.get(devtype, ("trgt", "actl", "snsr"))
        keys.extend(k for k in wanted if k in info)

        for k in keys:
            entities.append(DucoBoxSensor(coordinator, node_id, devtype, location, base_unique, k))

    async_add_entities(entities)

class DucoBoxSensor(CoordinatorEntity, SensorEntity):
    _attr_has_entity_name = True

    def __init__(self, coordinator, node_id, devtype, location, base_unique, item):
        super().__init__(coordinator)
        self._node_id = node_id
        self._item = item
        self._attr_name = item
        self._attr_unique_id = f"{base_unique}_{sanitize(item)}"
        self._attr_device_class = DEVICE_CLASSES.get(item.lower())
        self._attr_native_unit_of_measurement = "°C" if item in TENTHS else UNITS.get(item)
        if item in TENTHS or item in UNITS:
            self._attr_state_class = SensorStateClass.MEASUREMENT
        device_name = f"DucoBox - {node_id}" if devtype == NODE_TYPE_BOX else f"DucoBox node - {location}"
        self._attr_device_info = {"identifiers": {(DOMAIN, f"device-{base_unique}")}, "manufacturer": "DUCO", "model": devtype, "name": device_name}

    @property
    def native_value(self):
        info = self.coordinator.data.get(self._node_id, {})
        key = self._item
        if key in info:
            return self._convert(info.get(key))
        for cat in ("EnergyInfo", "EnergyFan"):
            cat_dict = info.get(cat)
            if isinstance(cat_dict, dict) and key in cat_dict:
                value = self._convert(cat_dict[key])
                if key in TENTHS and isinstance(value, (int, float)):
                    return value / 10
                return value
        return None

    def _convert(self, v):
        try:
            if isinstance(v, str):
                if v.isdigit(): return int(v)
                return float(v)
            return v
        except Exception: return v
