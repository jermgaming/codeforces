import vm from "vm";

const TIMEOUT = 3000;

const BUILTINS = new Set([
  "console", "Math", "JSON", "Date",
  "parseInt", "parseFloat", "isNaN", "isFinite",
  "String", "Number", "Boolean", "Array", "Object",
  "Set", "Map", "Error", "TypeError", "RangeError",
  "SyntaxError", "ReferenceError",
  "undefined", "null", "true", "false", "NaN", "Infinity",
  "global", "globalThis",
  "__fn", "__inputs", "__result",
]);

export function executeSandboxed(
  code: string,
  inputs: unknown[]
): { logs: string[]; error: string | null; result: unknown } {
  const logs: string[] = [];

  const sandbox: Record<string, unknown> = {
    console: {
      log: (...args: unknown[]) => logs.push(args.map(String).join(" ")),
      error: (...args: unknown[]) =>
        logs.push("ERROR: " + args.map(String).join(" ")),
      warn: (...args: unknown[]) =>
        logs.push("WARN: " + args.map(String).join(" ")),
    },
    Math: Object.freeze({ ...Math }),
    JSON,
    Date,
    parseInt: Number.parseInt,
    parseFloat: Number.parseFloat,
    isNaN: Number.isNaN,
    isFinite: Number.isFinite,
    String,
    Number,
    Boolean,
    Array,
    Object,
    Set,
    Map,
    Error,
    TypeError,
    RangeError,
    SyntaxError,
    ReferenceError,
    undefined,
    null: null,
    true: true,
    false: false,
    NaN,
    Infinity,
  };

  try {
    const ctx = vm.createContext(sandbox);

    const script = new vm.Script(code);
    script.runInContext(ctx, { timeout: TIMEOUT });

    const userFn = findUserFunction(sandbox);

    if (!userFn) {
      return {
        logs,
        error: "No function found in your code. Make sure you define a function.",
        result: undefined,
      };
    }

    sandbox.__fn = userFn;
    sandbox.__inputs = inputs;

    const callScript = new vm.Script("__result = __fn(...__inputs);");
    callScript.runInContext(ctx, { timeout: TIMEOUT });

    return { logs, error: null, result: sandbox.__result };
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : String(err);
    return { logs, error: message, result: undefined };
  }
}

function findUserFunction(
  sandbox: Record<string, unknown>
): ((...args: unknown[]) => unknown) | null {
  for (const key of Object.keys(sandbox)) {
    if (!BUILTINS.has(key) && typeof sandbox[key] === "function") {
      return sandbox[key] as (...args: unknown[]) => unknown;
    }
  }
  return null;
}
