from homeassistant.components.select import SelectEntity
from homeassistant.exceptions import HomeAssistantError
from homeassistant.helpers.update_coordinator import CoordinatorEntity

from .const import BYPASS_MODES, DOMAIN, NODE_TYPE_BOX, VENTILATION_STATES
from .entity import DucoSettingEntity
from .helpers import build_base_unique

PARALLEL_UPDATES = 1


async def async_setup_entry(hass, entry, async_add_entities):
    coordinator = entry.runtime_data
    for node in coordinator.nodes:
        async_add_entities([DucoVentilationSelect(coordinator, node)])
        if node["devtype"] == NODE_TYPE_BOX and "BypassMode" in (coordinator.config.data or {}).get("box", {}).get("Energy", {}):
            async_add_entities([DucoBypassSelect(coordinator, node, "Energy", "BypassMode", "bypass_mode")])


class DucoVentilationSelect(CoordinatorEntity, SelectEntity):
    _attr_has_entity_name = True
    _attr_name = "Ventilatiestand"
    _attr_icon = "mdi:fan"
    _attr_options = VENTILATION_STATES

    def __init__(self, coordinator, node):
        super().__init__(coordinator)
        self._node_id = node["node"]
        info = coordinator.data.get(self._node_id, {})
        base_unique = build_base_unique(
            str(node["devtype"]).upper(),
            info.get("subtype") or node.get("subtype"),
            self._node_id,
            info.get("serial") or node.get("serial"),
        )
        self._attr_unique_id = f"{base_unique}_ventilation_state"
        self._attr_device_info = {"identifiers": {(DOMAIN, f"device-{base_unique}")}}

    @property
    def current_option(self):
        state = str(self.coordinator.data.get(self._node_id, {}).get("state", "")).upper()
        return state if state in VENTILATION_STATES else None

    @property
    def extra_state_attributes(self):
        """Node details used by the DucoBox switch card."""
        info = self.coordinator.data.get(self._node_id, {})
        settings = (self.coordinator.config.data or {}) if hasattr(self.coordinator, "config") else {}
        timeout = settings.get(self._node_id, {}).get("ManualTimeout")
        return {
            "node": self._node_id,
            "node_type": str(info.get("devtype", "")).upper(),
            **{key: info.get(key) for key in ("asso", "cntdwn", "endtime", "actl", "trgt", "co2", "rh")},
            "manual_timeout": timeout.get("Val") if isinstance(timeout, dict) else None,  # minutes
        }

    async def async_select_option(self, option: str) -> None:
        try:
            await self.coordinator.client.set_ventilation_state(self._node_id, option)
        except Exception as err:
            raise HomeAssistantError(f"Ventilatiestand instellen mislukt: {err}") from err
        await self.coordinator.async_request_refresh()


class DucoBypassSelect(DucoSettingEntity, SelectEntity):
    _attr_options = BYPASS_MODES

    @property
    def current_option(self):
        value = (self.setting or {}).get("Val")
        return BYPASS_MODES[value] if value in (0, 1, 2) else None

    async def async_select_option(self, option: str) -> None:
        await self.write(BYPASS_MODES.index(option))
