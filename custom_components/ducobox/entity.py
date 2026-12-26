"""Base class for the DucoBox settings (boxconfig and nodeconfig)."""
from homeassistant.const import EntityCategory
from homeassistant.exceptions import HomeAssistantError
from homeassistant.helpers.update_coordinator import CoordinatorEntity

from .const import DOMAIN
from .helpers import build_base_unique


class DucoSettingEntity(CoordinatorEntity):
    _attr_has_entity_name = True
    _attr_entity_category = EntityCategory.CONFIG

    def __init__(self, main, node, section, param, key):
        """section is the boxconfig section, or None for a node setting."""
        super().__init__(main.config)
        self._client = main.client
        self._node_id = node["node"]
        self._section, self._param = section, param
        info = main.data.get(self._node_id, {})
        base = build_base_unique(node["devtype"], info.get("subtype") or node.get("subtype"), self._node_id, info.get("serial") or node.get("serial"))
        self._attr_translation_key = key
        self._attr_unique_id = f"{base}_cfg_{key}"
        self._attr_device_info = {"identifiers": {(DOMAIN, f"device-{base}")}}

    @property
    def setting(self):
        """The {Val, Min, Inc, Max} block of this setting, or None."""
        data = self.coordinator.data or {}
        if self._section:
            return data.get("box", {}).get(self._section, {}).get(self._param)
        return data.get(self._node_id, {}).get(self._param)

    @property
    def available(self):
        return super().available and self.setting is not None

    async def write(self, value: int, verify: bool = True) -> None:
        try:
            if self._section:
                await self._client.set_box_config(self._section, self._param, value)
            else:
                await self._client.set_node_config(self._node_id, self._param, value)
        except Exception as err:
            raise HomeAssistantError(f"Could not set {self._param}: {err}") from err
        await self.coordinator.async_refresh()
        if verify and (self.setting or {}).get("Val") != value:
            raise HomeAssistantError(f"The DucoBox did not accept {self._param} = {value}")
