"""Serves and loads the bundled DucoBox Airflow Card."""
from pathlib import Path

from homeassistant.components.frontend import add_extra_js_url
from homeassistant.components.http import StaticPathConfig
from homeassistant.core import HomeAssistant
from homeassistant.loader import async_get_integration

from .const import DOMAIN

CARD_URL = "/ducobox_static/ducobox-airflow-card.js"


async def async_register_card(hass: HomeAssistant) -> None:
    if hass.data.get(CARD_URL):
        return
    hass.data[CARD_URL] = True
    integration = await async_get_integration(hass, DOMAIN)
    path = Path(__file__).parent / "frontend" / "ducobox-airflow-card.js"
    await hass.http.async_register_static_paths([StaticPathConfig(CARD_URL, str(path), True)])
    add_extra_js_url(hass, f"{CARD_URL}?v={integration.version}")
