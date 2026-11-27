# Files

Open a folder's files, see what your actors changed, and edit: a text file edited plain, any other file
shown (an image, a PDF, a sound, a video), and which actors changed which files lately, and where in a file, shown
with their avatars. Its agents keep editing with their own tools; it shows what they did, and `files_open` shows you a
file. Any agent of the group may use it.

An app of [Galaxia](https://github.com/szeighami/Galaxia) (`app.toml`: what it is, its tools, what it may do). Its
backend is the Python package `galaxia_files` (`python -m galaxia_files.backend`), its panel `panel/`.

## Install

From Galaxia's Apps page, or:

```sh
ag apps install https://github.com/szeighami/galaxia-files
```

Galaxia shows what the app may do and asks before it installs it.

## Develop

A venv with Galaxia and this app installed (Python 3.11 or newer), and the browser tests' Node packages (Node 22,
pnpm through corepack):

```sh
python3 -m venv .venv && . .venv/bin/activate
pip install "galaxia[dashboard] @ git+https://github.com/szeighami/Galaxia"   # or: pip install -e "../Galaxia[dashboard]"
pip install -e .                                # galaxia-fileedit with it, at the tag pyproject.toml pins
corepack pnpm install --frozen-lockfile
corepack pnpm exec playwright install chromium firefox webkit
```

Galaxia installed with `-e` from a checkout builds its dashboard's page when the dashboard first starts; build it once
before the browser tests: `python -m application_layer.server.page_build`. Its file editing is
[galaxia-fileedit](https://github.com/szeighami/galaxia-fileedit)'s, a library at a tag (pyproject.toml), fetched from
its private repository with your git access to GitHub; to change the two together, install a clone of it over the tag:
`pip install -e ../galaxia-fileedit`. To try the app in a dashboard of your own, add the folder holding this one to
`AG_APPS_PATH` and restart the dashboard.

## Test

With the venv active (Galaxia's `application_layer/testing/README.md` says how each works):

```sh
python -m unittest discover -s tests                                           # its Python tests
python -m galaxia_app.conformance --app . -- python -m galaxia_files.backend   # its backend against the protocol
python -m application_layer.testing.lint_panels --served \
  "/api/fileedit/=$(python -c 'import galaxia_fileedit; print(galaxia_fileedit.PANEL)')"   # its panel, linted
corepack pnpm e2e                                                              # its browser tests: Chromium, Firefox, WebKit
```

`corepack pnpm e2e --project=firefox` runs one engine; `GALAXIA_E2E_PORT` sets the test dashboard's port.

## CI

`.github/workflows/tests.yml` runs all of these on each pull request and push to `main` (and by hand, against a
Galaxia branch if given). Galaxia's repository is private, so CI checks it out with a deploy key:

1. `ssh-keygen -t ed25519 -N "" -C galaxia-files-ci -f galaxia_deploy_key`
2. In szeighami/Galaxia, Settings > Deploy keys: add `galaxia_deploy_key.pub`, read-only.
3. Here, Settings > Secrets and variables > Actions: a secret `GALAXIA_DEPLOY_KEY` holding `galaxia_deploy_key` (the
   private key). Then delete both files.

galaxia-fileedit's repository is private too, so pip fetches it with a deploy key of its own (git's `url.insteadOf`
turns its URL into SSH for the run):

4. The same three steps for szeighami/galaxia-fileedit: a key (`-C galaxia-files-ci-fileedit -f
   galaxia_fileedit_deploy_key`), its `.pub` a read-only deploy key there, its private key here as the secret
   `GALAXIA_FILEEDIT_DEPLOY_KEY`.

Galaxia depends on ag (szeighami/ag, private too), which pip fetches over SSH as Galaxia is installed, so CI
has a deploy key of it as well, the same way:

5. `ssh-keygen -t ed25519 -N "" -C galaxia-files-ag-ci -f ag_deploy_key`
6. In szeighami/ag, Settings > Deploy keys: add `ag_deploy_key.pub`, read-only.
7. Here, Settings > Secrets and variables > Actions: a secret `AG_DEPLOY_KEY` holding `ag_deploy_key` (the private
   key). Then delete both files.

With any of the three secrets missing, a run says so in a notice and runs no tests.
