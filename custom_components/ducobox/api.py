
from typing import Any, Dict, List
import logging
from yarl import URL
from homeassistant.core import HomeAssistant
from homeassistant.helpers.aiohttp_client import async_get_clientsession

_LOGGER = logging.getLogger(__name__)

class DucoClient:
    def __init__(self, hass: HomeAssistant, host: str) -> None:
        self._hass = hass
        self._host = host.rstrip('/')
        self._session = async_get_clientsession(hass)
    def _url(self, path: str) -> URL:
        base = self._host
        if not base.startswith("http://") and not base.startswith("https://"):
            base = f"http://{base}"
        return URL(base) / path.lstrip('/')
    async def fetch_node_info(self, node: int) -> Dict[str, Any]:
        url = self._url("nodeinfoget")
        async with self._session.get(url, params={"node": node}, timeout=10) as resp:
            _LOGGER.debug("DucoBox API: GET %s?node=%s -> %s", str(url), node, resp.status)
            resp.raise_for_status()
            try:
                data = await resp.json(content_type=None)
            except Exception:
                text = await resp.text(); data = self._parse_kv(text)
        devtype = str(data.get("devtype") or "UNKN").upper()
        data["devtype"] = devtype
        return data
    async def fetch_box_info(self) -> Dict[str, Any]:
        url = self._url("boxinfoget")
        async with self._session.get(url, timeout=10) as resp:
            _LOGGER.debug("DucoBox API: GET %s -> %s", str(url), resp.status)
            resp.raise_for_status()
            try:
                data = await resp.json(content_type=None)
            except Exception:
                text = await resp.text(); data = self._parse_kv(text)
        data.setdefault("devtype","BOX")
        return data
    async def set_ventilation_state(self, node: int, state: str) -> None:
        url = self._url("nodesetoperstate")
        async with self._session.get(url, params={"node": node, "value": state}, timeout=10) as resp:
            resp.raise_for_status()
    async def _get(self, path: str, params: dict | None = None):
        async with self._session.get(self._url(path), params=params, timeout=10) as resp:
            _LOGGER.debug("DucoBox API: GET %s %s -> %s", path, params, resp.status)
            resp.raise_for_status()
            return await resp.json(content_type=None) if path.endswith("configget") else await resp.text()
    async def fetch_box_config(self) -> Dict[str, Any]:
        return await self._get("boxconfigget")
    async def fetch_node_config(self, node: int) -> Dict[str, Any]:
        return await self._get("nodeconfigget", {"node": node})
    async def set_box_config(self, section: str, param: str, value: int) -> None:
        await self._get("boxconfigset", {"mod": section, "para": param, "value": value})
    async def set_node_config(self, node: int, param: str, value: int) -> None:
        await self._get("nodeconfigset", {"node": node, "para": param, "value": value})
    def _parse_kv(self, text: str) -> Dict[str, Any]:
        data: Dict[str, Any] = {}
        for line in text.splitlines():
            if '=' in line:
                k,v = line.split('=',1); data[k.strip()] = v.strip()
        return data
    async def fetch_node_list(self) -> List[int]:
        """Node numbers known to the box; empty when /nodelist is not supported."""
        try:
            async with self._session.get(self._url("nodelist"), timeout=10) as resp:
                resp.raise_for_status()
                data = await resp.json(content_type=None)
            return sorted({int(n) for n in data["nodelist"]})
        except Exception as ex:
            _LOGGER.debug("DucoBox: nodelist not available: %s", ex)
            return []
    async def discover_nodes(self, start: int = 1, end: int = 100) -> List[Dict[str, Any]]:
        """Use /nodelist; scan the range only when the box does not offer it."""
        numbers = await self.fetch_node_list() or range(start, end+1)
        nodes: List[Dict[str, Any]] = []
        for node in numbers:
            try:
                info = await self.fetch_node_info(node)
            except Exception as ex:
                _LOGGER.debug("DucoBox: node %s fetch failed: %s", node, ex)
                continue
            devtype = str(info.get("devtype", "UNKN")).upper()
            location = (info.get("location") or info.get("room") or "").strip()
            if devtype == "UNKN":
                _LOGGER.debug("DucoBox: node %s not present (UNKN devtype)", node)
                continue
            if len(location) < 2:
                location = f"Node {node}"
            nodes.append({
                "node": node,
                "devtype": devtype,
                "subtype": info.get("subtype"),
                "serial": info.get("serial") or info.get("serialnb"),
                "location": location,
            })
        return nodes
