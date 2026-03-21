---
name: boot-md
description: "Run BOOT.md on gateway startup"
homepage: https://docs.entitytron.ai/automation/hooks#boot-md
metadata:
  {
    "entitytron":
      {
        "emoji": "🚀",
        "events": ["gateway:startup"],
        "requires": { "config": ["workspace.dir"] },
        "install": [{ "id": "bundled", "kind": "bundled", "label": "Bundled with EntityTron" }],
      },
  }
---

# Boot Checklist Hook

Runs `BOOT.md` at gateway startup for each configured agent scope, if the file exists in that
agent's resolved workspace.
