# Legal Momo MCP Server — Nederlands Recht (`https://www.legalmomo.nl/mcp`)

Officiële, gratis **Model Context Protocol (MCP)** server van [Legal Momo](https://www.legalmomo.nl/open-data/) met realtime toegang tot **984,681 Nederlandse rechterlijke uitspraken** (Rechtspraak.nl) en **33 open CC-BY 4.0 juridische datasets** (waaronder de Faillissements-Monitor Nederland en APV-Monitor).

- **Geen API-sleutel nodig** (gratis binnen 120 req/min fair-use)
- **Transport:** Streamable HTTP (`https://www.legalmomo.nl/mcp`) of stdio-bridge (`npx legalmomo-mcp`)
- **Documentatie & OpenAPI 3.1:** https://www.legalmomo.nl/open-data/

## Direct aansluiten (Claude Desktop / Cursor / ChatGPT / Copilot Studio)

```json
{
  "mcpServers": {
    "legalmomo-nederlands-recht": {
      "type": "http",
      "url": "https://www.legalmomo.nl/mcp"
    }
  }
}
```

## Tools
1. `zoek_jurisprudentie` — Zoek op trefwoord, wetsartikel (`bwb_id` + `art_nr`) of datumrange.
2. `haal_uitspraak` — Haal volledige metadata, beslissing, wetsartikelen en citatienetwerk op voor een exact ECLI-nummer.
3. `faillissement_statistieken` — Actuele CBS-faillissementscijfers (maanden, sectoren, 12 provincies) en Faillissementswet-rechtspraak.
4. `lijst_open_datasets` — Catalogus van alle 33 open CC-BY 4.0 datasets.
