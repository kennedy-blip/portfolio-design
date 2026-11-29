# Portfolio replacement (pre-cutover)

The target is a static site built with Python 3.11 and Jinja2. Public portfolio content is in `templates/index.html` and `data/site.json`; `static/` contains the stylesheet derived from the legacy app and the new browser JavaScript. The old React application remains untouched as the rollback reference. The footer year updates in the browser. There is no database or server-side contact endpoint; the legacy contact form simulated delivery, and this replacement explicitly identifies it as a demo.

Install dependencies and build independently:

```sh
python3.11 -m venv .venv
.venv/bin/pip install -r portfolio_site/requirements.txt
.venv/bin/python portfolio_site/build.py
.venv/bin/python -m unittest discover -s portfolio_site/tests -v
npm test
```

The interaction tests use jsdom from the root dev dependencies and read `portfolio_site/build/`, so build first. The legacy CSS was compiled once from the old app's Tailwind stylesheet; the replacement does not need Tailwind at runtime. Generated output and Python packages are ignored.

## Render bridge and outstanding gate

The repository retains the old Vite and React dependencies until the cutover is verified. A Vite build plugin invokes `scripts/build_portfolio.mjs` after the legacy build, installs the pinned Jinja2 dependencies to `.pydeps/`, replaces `dist/` with the Python-generated site, and fails if `python3` is not Python 3.11. The production contract remains `npm ci && ./node_modules/.bin/vite build`, publishing `dist`.

**Not yet validated in Render:** The actual Render Python version and `python3 -m pip` availability must be checked from non-secret build-environment evidence before merging. The clean local build alone is not proof that Render can run this bridge. Once verified and merged, monitor the On Commit deployment and check the live HTML, CSS, JavaScript and interactions; restore the known-good deployment if verification fails. Staging was explicitly waived for this cutover.
