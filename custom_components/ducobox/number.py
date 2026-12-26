from homeassistant.components.number import NumberDeviceClass, NumberEntity, NumberMode

from .const import NODE_TYPE_BOX, NODE_TYPE_UCCO2, NODE_TYPE_UCRH, NODE_TYPE_VLV
from .entity import DucoSettingEntity

PARALLEL_UPDATES = 1


async def async_setup_entry(hass, entry, async_add_entities):
    main = entry.runtime_data
    data = main.config.data or {}
    zones = max(1, sum(n["devtype"] == NODE_TYPE_VLV for n in main.nodes))
    entities = []
    for node in main.nodes:
        if node["devtype"] == NODE_TYPE_BOX:
            energy = data.get("box", {}).get("Energy", {})
            entities += [DucoNumber(main, node, "Energy", f"ComfortTempZone{z}", f"comfort_temp_zone{z}", "°C", 10, NumberDeviceClass.TEMPERATURE)
                         for z in range(1, zones + 1) if f"ComfortTempZone{z}" in energy]
            if "StartTemp" in data.get("box", {}).get("NightBoost", {}):
                entities.append(DucoNumber(main, node, "NightBoost", "StartTemp", "nightboost_start_temp", "°C", 1, NumberDeviceClass.TEMPERATURE))
        for devtype, param, key, unit in ((NODE_TYPE_UCCO2, "CO2Setpoint", "co2_setpoint", "ppm"), (NODE_TYPE_UCRH, "RHSetpoint", "rh_setpoint", "%")):
            if node["devtype"] == devtype and param in data.get(node["node"], {}):
                entities.append(DucoNumber(main, node, None, param, key, unit, 1))
    async_add_entities(entities)


class DucoNumber(DucoSettingEntity, NumberEntity):
    _attr_mode = NumberMode.BOX

    def __init__(self, main, node, section, param, key, unit, scale, device_class=None):
        super().__init__(main, node, section, param, key)
        self._scale = scale  # raw value = shown value * scale
        self._attr_native_unit_of_measurement = unit
        self._attr_device_class = device_class

    def _limit(self, name, default):
        return (self.setting or {}).get(name, default) / self._scale

    @property
    def native_min_value(self):
        return self._limit("Min", 0)

    @property
    def native_max_value(self):
        return self._limit("Max", 100 * self._scale)

    @property
    def native_step(self):
        return self._limit("Inc", 1)

    @property
    def native_value(self):
        return None if self.setting is None else self.setting["Val"] / self._scale

    async def async_set_native_value(self, value: float) -> None:
        await self.write(round(value * self._scale))
