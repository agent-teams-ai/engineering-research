import {runApplicationCounterexamples} from "./application-counterexamples.js";
import {runManifestCases} from "./manifest-cases.js";

const manifest = await runManifestCases();
const application = runApplicationCounterexamples();
process.stdout.write(`${JSON.stringify({manifest, application}, null, 2)}\n`);
