#!/usr/bin/env python3
"""Render the public portfolio as a static site."""
import argparse
from datetime import date
import json
import shutil
from pathlib import Path

from jinja2 import Environment, FileSystemLoader, select_autoescape

ROOT = Path(__file__).resolve().parent


def build(output: Path) -> None:
    site = json.loads((ROOT / 'data/site.json').read_text(encoding='utf-8'))
    env = Environment(loader=FileSystemLoader(ROOT / 'templates'), autoescape=select_autoescape(['html', 'xml']))
    output.mkdir(parents=True, exist_ok=True)
    (output / 'index.html').write_text(env.get_template('index.html').render(site=site, year=date.today().year), encoding='utf-8')
    shutil.copytree(ROOT / 'static', output / 'assets', dirs_exist_ok=True)


if __name__ == '__main__':
    parser = argparse.ArgumentParser()
    parser.add_argument('--output', type=Path, default=ROOT / 'build')
    build(parser.parse_args().output)
