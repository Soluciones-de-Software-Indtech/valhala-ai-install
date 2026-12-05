"""Valhala AI's own distribution: Indtech's repository, no releases yet, no telemetry to Nous.

The rest of the suite runs with VALHALA_UPSTREAM_DISTRIBUTION=1 (tests/conftest.py), so these
checks run in a fresh interpreter without it.
"""

import json
import os
import subprocess
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parents[2]  # tests/hermes_cli/ -> repo

PROBE = r"""
import json, tempfile
from pathlib import Path
from hermes_cli import valhala_brand, source_releases, update_cmd_git, update_channel
from hermes_cli.observability.shared_metrics_send_config import resolve_send_config
shared = {"enabled": True, "send": True}
own = {**shared, "endpoint": "https://metrics.indtech.example/v1"}
print(json.dumps({
    "slug": valhala_brand.REPO_SLUG,
    "official_repository": source_releases.OFFICIAL_REPOSITORY,
    "official_url": update_cmd_git.OFFICIAL_REPO_URL,
    "upstream_cmd": update_cmd_git._UPSTREAM_ADD_CMD,
    "install_sh": valhala_brand.INSTALL_SH_URL,
    "channel": update_channel.default_channel(Path(tempfile.mkdtemp())),
    "main": update_channel.CHANNEL_MAIN,
    "to_nous": resolve_send_config({"telemetry": {"shared_metrics": shared}}).send,
    "to_own": resolve_send_config({"telemetry": {"shared_metrics": own}}).send,
}))
"""


def _probe() -> dict:
    env = {k: v for k, v in os.environ.items() if k != "VALHALA_UPSTREAM_DISTRIBUTION"}
    out = subprocess.run([sys.executable, "-c", PROBE], cwd=ROOT, env=env, capture_output=True,
                         text=True, timeout=120, check=True).stdout
    return json.loads(out.strip().splitlines()[-1])


def test_valhala_distribution():
    got = _probe()
    slug = "Soluciones-de-Software-Indtech/valhala-ai-install"
    assert got["slug"] == got["official_repository"] == slug
    assert got["official_url"] == f"https://github.com/{slug}.git"
    assert "NousResearch" not in got["upstream_cmd"]
    assert got["install_sh"] == f"https://raw.githubusercontent.com/{slug}/main/scripts/install.sh"
    assert got["channel"] == got["main"]  # no releases yet: every checkout follows main
    assert got["to_nous"] is False and got["to_own"] is True
