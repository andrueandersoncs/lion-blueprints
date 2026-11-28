import { readFileSync } from "node:fs";
import { run } from "@lionlang/core/evaluation/evaluate";
import { encodeWire } from "@lionlang/core/evaluation/wire";
import { LogicDatabase } from "@lionlang/core/logic/database";
import {
  createProofEnvelope,
  generateSigningKeyPair,
  type SigningKeyPair,
  verifyProofEnvelope,
} from "@lionlang/core/logic/envelope";
import { safeStdlib } from "@lionlang/core/modules";
import { Effect } from "effect";

export { encodeWire, LogicDatabase };

let cachedKp: Promise<SigningKeyPair> | undefined;

export const getKeyPair = (): Promise<SigningKeyPair> => {
  cachedKp ??= Effect.runPromise(generateSigningKeyPair());
  return cachedKp;
};

export const loadJson = (absPath: string): unknown =>
  JSON.parse(readFileSync(absPath, "utf8")) as unknown;

export const runLion = async <T = unknown>(
  program: unknown,
  db: LogicDatabase = new LogicDatabase()
): Promise<T> =>
  (await Effect.runPromise(
    run(program as never, safeStdlib, { database: db })
  )) as T;

export const signAndVerify = async (opts: {
  readonly database: LogicDatabase;
  readonly issuer: string;
  readonly proof?: unknown;
  readonly query: unknown;
  readonly result: unknown;
}) => {
  const keyPair = await getKeyPair();
  const envelope = await Effect.runPromise(
    createProofEnvelope({
      database: opts.database,
      issuer: opts.issuer,
      keyPair,
      proof: opts.proof,
      query: opts.query,
      result: opts.result,
    })
  );
  const verification = await Effect.runPromise(
    verifyProofEnvelope(envelope, keyPair.publicKeyJwk)
  );
  return { envelope, verification };
};
