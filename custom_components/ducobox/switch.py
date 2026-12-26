from homeassistant.components.switch import SwitchEntity

from .const import NODE_TYPE_BOX
from .entity import DucoSettingEntity

PARALLEL_UPDATES = 1
SWITCHES = (("Energy", "BypassAdaptive", "bypass_adaptive"), ("NightBoost", "Active", "nightboost"))


async def async_setup_entry(hass, entry, async_add_entities):
    main = entry.runtime_data
    box = (main.config.data or {}).get("box", {})
    async_add_entities(
        DucoSwitch(main, node, section, param, key)
        for node in main.nodes if node["devtype"] == NODE_TYPE_BOX
        for section, param, key in SWITCHES if param in box.get(section, {})
    )


class DucoSwitch(DucoSettingEntity, SwitchEntity):
    @property
    def is_on(self):
        return None if self.setting is None else self.setting["Val"] == 1

    async def async_turn_on(self, **kwargs) -> None:
        await self.write(1)

    async def async_turn_off(self, **kwargs) -> None:
        await self.write(0)
