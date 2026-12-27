from datetime import timedelta
import logging

from homeassistant.config_entries import ConfigEntry
from homeassistant.core import HomeAssistant
from homeassistant.helpers.update_coordinator import DataUpdateCoordinator, UpdateFailed

from .api import DucoClient
from .const import NODE_RANGE_START, NODE_RANGE_END

LOGGER = logging.getLogger(__name__)


class DucoCoordinator(DataUpdateCoordinator):
    def __init__(self, hass: HomeAssistant, entry: ConfigEntry, client: DucoClient, scan_interval: int) -> None:
        super().__init__(hass, logger=LOGGER, config_entry=entry, name="DucoBox Coordinator", update_interval=timedelta(seconds=scan_interval))
        self.client = client
        self.nodes = []
        self.data = {}

    async def _async_setup(self) -> None:
        # fails fast (and lets HA retry) when the box is unreachable
        box_info = await self.client.fetch_box_info()
        self.nodes = await self.client.discover_nodes_by_range(NODE_RANGE_START, NODE_RANGE_END)
        if not any(n["devtype"] == "BOX" for n in self.nodes):
            self.nodes.insert(0, {
                "node": 1,
                "devtype": "BOX",
                "subtype": box_info.get("subtype"),
                "serial": box_info.get("serial") or box_info.get("serialnb"),
                "location": box_info.get("location") or "DucoBox",
            })

    async def _async_update_data(self):
        for n in self.nodes:
            node_id = n["node"]
            is_box = n["devtype"] == "BOX"
            if is_box:
                try:
                    info = await self.client.fetch_box_info()
                except Exception as err:
                    raise UpdateFailed(str(err)) from err
            try:
                node_info = await self.client.fetch_node_info(node_id)
            except Exception as err:
                # keep the previous values of this node
                LOGGER.debug("nodeinfoget %s failed: %s", node_id, err)
                if not is_box:
                    continue
                node_info = {}
            if is_box:
                # state, mode, trgt, actl and snsr of the box come from nodeinfoget
                for key, value in node_info.items():
                    info.setdefault(key, value)
            elif node_info["devtype"] == "UNKN":
                continue
            else:
                info = node_info
                info.setdefault("serial", info.get("serialnb"))
            info.setdefault("node", node_id)
            # keep device identifiers equal in __init__, sensor and select
            for key in ("subtype", "serial", "location"):
                if n.get(key) and not info.get(key):
                    info[key] = n[key]
            self.data[node_id] = info
        return self.data


CONFIG_INTERVAL = timedelta(minutes=10)
CONFIG_NODES = {"BOX", "VLV", "UCCO2", "UCRH"}  # setpoints and ManualTimeout


class DucoConfigCoordinator(DataUpdateCoordinator):
    """Settings change rarely, so they are read less often than measurements."""

    def __init__(self, hass: HomeAssistant, entry: ConfigEntry, main: DucoCoordinator) -> None:
        super().__init__(hass, logger=LOGGER, config_entry=entry, name="DucoBox settings", update_interval=CONFIG_INTERVAL)
        self.main = main

    async def _async_update_data(self):
        try:
            data = {"box": await self.main.client.fetch_box_config()}
        except Exception as err:
            raise UpdateFailed(str(err)) from err
        for node in self.main.nodes:
            if node["devtype"] in CONFIG_NODES:
                try:
                    data[node["node"]] = await self.main.client.fetch_node_config(node["node"])
                except Exception as err:
                    LOGGER.debug("nodeconfigget %s failed: %s", node["node"], err)
        return data
