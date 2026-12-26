from homeassistant.components.button import ButtonEntity

from .const import NODE_TYPE_BOX
from .entity import DucoSettingEntity

PARALLEL_UPDATES = 1


async def async_setup_entry(hass, entry, async_add_entities):
    main = entry.runtime_data
    energy = (main.config.data or {}).get("box", {}).get("Energy", {})
    async_add_entities(
        DucoFilterReset(main, node, "Energy", "FilterReset", "filter_reset")
        for node in main.nodes if node["devtype"] == NODE_TYPE_BOX and "FilterReset" in energy
    )


class DucoFilterReset(DucoSettingEntity, ButtonEntity):
    async def async_press(self) -> None:
        # the box clears the flag itself, so there is nothing to verify
        await self.write(1, verify=False)
