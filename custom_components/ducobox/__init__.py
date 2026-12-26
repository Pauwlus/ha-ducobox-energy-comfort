
from homeassistant.config_entries import ConfigEntry
from homeassistant.core import HomeAssistant
from homeassistant.helpers import device_registry as dr, area_registry as ar, entity_registry as er
from .const import DOMAIN, PLATFORMS, CONF_HOST, CONF_SCAN_INTERVAL, OPTION_AREAS
from .api import DucoClient
from .coordinator import DucoConfigCoordinator, DucoCoordinator
from .frontend import async_register_card
from .helpers import build_base_unique

async def async_setup_entry(hass: HomeAssistant, entry: ConfigEntry) -> bool:
    await async_register_card(hass)
    host = entry.data[CONF_HOST]
    scan_interval = entry.data.get(CONF_SCAN_INTERVAL) or 30
    client = DucoClient(hass, host)
    coordinator = DucoCoordinator(hass, entry, client, scan_interval)
    await coordinator.async_config_entry_first_refresh()

    # a failing settings request must not block the measurements
    coordinator.config = DucoConfigCoordinator(hass, entry, coordinator)
    await coordinator.config.async_refresh()
    entry.runtime_data = coordinator

    device_reg = dr.async_get(hass); area_reg = ar.async_get(hass)
    area_map = entry.options.get(OPTION_AREAS, {}) if entry.options else {}

    for node in coordinator.nodes:
        node_id = node["node"]
        devtype = node.get("devtype") or "NODE"
        location = node.get("location") or f"Node {node_id}"
        info = coordinator.data.get(node_id, {})
        base_unique = build_base_unique(str(info.get('devtype') or devtype), info.get('subtype'), node_id, info.get('serial'))
        device_name = f"DucoBox - {node_id}" if devtype.upper()=="BOX" else f"DucoBox node - {location}"
        identifiers = {(DOMAIN, f"device-{base_unique}")}
        device = device_reg.async_get_or_create(config_entry_id=entry.entry_id, identifiers=identifiers, name=device_name, manufacturer="DUCO", model=devtype)
        area_id = area_map.get(f"{devtype}-{node_id}")
        if area_id and area_reg.async_get_area(area_id):
            device_reg.async_update_device(device.id, area_id=area_id)

    await hass.config_entries.async_forward_entry_setups(entry, PLATFORMS)

    # remove the empty duplicate BOX device that versions up to 0.2.7 created
    entity_reg = er.async_get(hass)
    for device in dr.async_entries_for_config_entry(device_reg, entry.entry_id):
        if str(device.model).upper() == "BOX" and not er.async_entries_for_device(entity_reg, device.id, include_disabled_entities=True):
            device_reg.async_remove_device(device.id)
    return True

async def async_unload_entry(hass: HomeAssistant, entry: ConfigEntry) -> bool:
    return await hass.config_entries.async_unload_platforms(entry, PLATFORMS)
