---
name: maypromise
description: "Use when handling synchronous values, Promises, and Thenables with maypromise. Covers MaybePromise, MaybePromiseLike, Thenable, the isThenable type guard, and safe sync/async branching best practices."
---

# maypromise

## Overview

`maypromise` is a lightweight package that provides TypeScript types and the `isThenable` type guard for working with synchronous values, `Promise` instances, and `Thenable` objects. It is ESM-only (`"type": "module"`), sets `"sideEffects": false`, and works in Node.js `>=22.0.0` and browsers.

Use it in callbacks and utilities that accept or return both synchronous and asynchronous values when you want to branch without unnecessarily wrapping synchronous paths in a `Promise`.

## Installation

```sh
npm i maypromise
```

## Imports

The package root exposes only named exports. Default imports cannot be used.

```ts
import { isThenable } from "maypromise";
import type { MaybePromise, MaybePromiseLike, Thenable } from "maypromise";
```

## Basic Usage

```ts
import { isThenable } from "maypromise";
import type { MaybePromiseLike } from "maypromise";

function double(input: MaybePromiseLike<number>): MaybePromiseLike<number> {
  if (isThenable(input)) {
    return input.then((value) => value * 2);
  }

  return input * 2;
}
```

When `input` is a synchronous `number`, `double` returns a `number` synchronously; when `input` is a Thenable, it chains the continuation via `then`.

## Types

```ts
export type MaybePromise<T> = T | Promise<T>;

export type MaybePromiseLike<T> = T | PromiseLike<T>;

export interface Thenable {
  then(...args: any): unknown;
}
```

- `MaybePromise<T>`: Represents either a synchronous value `T` or a standard `Promise<T>`.
- `MaybePromiseLike<T>`: Represents either a synchronous value `T` or a `PromiseLike<T>`. Use this when you also want to accept custom Promise-compatible objects.
- `Thenable`: Minimal interface representing an object with a callable `then` method.

## `isThenable` Specification

```ts
export function isThenable(value: unknown): value is Thenable;
export function isThenable<T>(value: unknown): value is PromiseLike<T>;
```

- Returns `true` when `value` is a non-null object or a function with `typeof value.then === "function"`, and `false` otherwise.
- Functions that have a `then` method also return `true`, matching the Promises/A+ thenable check.
- Without a type argument, it narrows `value` to `Thenable`. With a type argument `<T>`, it narrows `value` to `PromiseLike<T>`.

## Best Practices

### 1. Branch with `isThenable` instead of `await` when preserving synchronous paths

Using an `async` function or unconditionally calling `Promise.resolve()` always introduces at least one microtask, even for synchronous values. On hot paths or synchronous cache hits, branch with `isThenable` and return synchronous values directly to avoid unnecessary async overhead.

```ts
function getOrCompute<T>(
  cache: Map<string, T>,
  key: string,
  compute: () => MaybePromiseLike<T>,
): MaybePromiseLike<T> {
  if (cache.has(key)) {
    return cache.get(key)!;
  }

  const result = compute();
  if (isThenable(result)) {
    return Promise.resolve(result).then((resolved) => {
      cache.set(key, resolved);
      return resolved;
    });
  }

  cache.set(key, result);
  return result;
}
```

### 2. Avoid using the generic `isThenable<T>` overload on untrusted `unknown` values

At runtime, `isThenable<T>(value)` only checks that a `then` function exists; it does not validate that the value fulfills `PromiseLike` semantics or resolves to `T`. Unless the resolved type is already guaranteed by surrounding types such as `MaybePromiseLike<T>`, use the non-generic `isThenable(value)` overload, resolve it with `Promise.resolve(value)`, and validate the resolved value afterward.

Recommended:

```ts
async function readUserName(raw: unknown): Promise<string> {
  const resolved = isThenable(raw) ? await Promise.resolve(raw) : raw;
  if (typeof resolved !== "string") {
    throw new TypeError("Expected a string");
  }

  return resolved;
}
```

Avoid:

```ts
async function readUserName(raw: unknown): Promise<string> {
  if (isThenable<string>(raw)) {
    return await raw;
  }

  throw new TypeError("Expected a string");
}
```

### 3. Prefer `MaybePromiseLike<T>` for callback return types

In library APIs that accept user callbacks, accepting `MaybePromiseLike<T>` rather than `MaybePromise<T>` allows callers to pass custom Promise-compatible classes (such as `NinjaPromise`) in addition to native `Promise` instances. Use `MaybePromise<T>` when you want to constrain a library's own return type to standard `Promise` instances.
