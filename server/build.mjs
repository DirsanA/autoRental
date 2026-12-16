import path from "node:path";
import { fileURLToPath } from "node:url";
import ts from "typescript";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const tsconfigPath = path.join(__dirname, "tsconfig.json");

const configFile = ts.readConfigFile(tsconfigPath, ts.sys.readFile);
if (configFile.error) {
  console.error(ts.flattenDiagnosticMessageText(configFile.error.messageText, "\n"));
  process.exit(1);
}

const parsedConfig = ts.parseJsonConfigFileContent(
  configFile.config,
  ts.sys,
  __dirname,
);

const program = ts.createProgram(parsedConfig.fileNames, parsedConfig.options);
const syntacticDiagnostics = program.getSyntacticDiagnostics();

if (syntacticDiagnostics.length > 0) {
  const formatHost = {
    getCanonicalFileName: (f) => f,
    getCurrentDirectory: ts.sys.getCurrentDirectory,
    getNewLine: () => ts.sys.newLine,
  };
  console.error(ts.formatDiagnosticsWithColorAndContext(syntacticDiagnostics, formatHost));
  process.exit(1);
}

const emitResult = program.emit();
if (emitResult.emitSkipped) {
  console.error("TypeScript emit was skipped.");
  process.exit(1);
}

console.log(`Built ${parsedConfig.fileNames.length} server files into ${parsedConfig.options.outDir ?? "dist"}.`);
