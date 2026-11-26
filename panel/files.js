// The Files app's panel: galaxia-fileedit's (served by its backend from the installed library, /api/fileedit/), its text
// files edited plain (plain.js's part, given to edAdd) -- no live document, no mode, no conflict zone. Its one entry
// (index.html): the rest imported.
import { edAdd } from "/api/fileedit/editor.js";
import { edPlain } from "/api/fileedit/plain.js";
import { edStart } from "/api/fileedit/start.js";

edAdd({ plain: edPlain });
edStart();
