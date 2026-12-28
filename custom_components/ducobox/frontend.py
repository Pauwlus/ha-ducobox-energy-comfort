"""Serves and loads the bundled DucoBox cards."""
from pathlib import Path

from homeassistant.components.frontend import add_extra_js_url
from homeassistant.components.http import StaticPathConfig
from homeassistant.core import HomeAssistant
from homeassistant.loader import async_get_integration

from .const import DOMAIN

CARDS = ("ducobox-airflow-card.js", "ducobox-switch-card.js", "ducobox-unit-card.js")
LOADED = "ducobox_cards_loaded"


async def async_register_card(hass: HomeAssistant) -> None:
    if hass.data.get(LOADED):
        return
    hass.data[LOADED] = True
    integration = await async_get_integration(hass, DOMAIN)
    folder = Path(__file__).parent / "frontend"
    await hass.http.async_register_static_paths(
        [StaticPathConfig(f"/ducobox_static/{card}", str(folder / card), True) for card in CARDS]
    )
    for card in CARDS:
        add_extra_js_url(hass, f"/ducobox_static/{card}?v={integration.version}")
