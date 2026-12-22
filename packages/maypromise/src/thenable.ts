/** [API Reference](https://tai-kun.github.io/maypromise/api-reference#maybe-promise) */
export type MaybePromise<T> = T | Promise<T>;

/** [API Reference](https://tai-kun.github.io/maypromise/api-reference#maybe-promise-like) */
export type MaybePromiseLike<T> = T | PromiseLike<T>;

/** [API Reference](https://tai-kun.github.io/maypromise/api-reference#thenable) */
export interface Thenable {
  /** [API Reference](https://tai-kun.github.io/maypromise/api-reference#thenable-members) */
  // oxlint-disable-next-line typescript/no-explicit-any, quality/no-unknown-returns -- 任意の引数・戻り値を受け入れる Thenable の契約を表すため any と unknown を使用します。
  then(...args: any): unknown;
}

/** [API Reference](https://tai-kun.github.io/maypromise/api-reference#is-thenable) */
export function isThenable(value: unknown): value is Thenable;
/** [API Reference](https://tai-kun.github.io/maypromise/api-reference#is-thenable-generic) */
export function isThenable<T>(value: unknown): value is PromiseLike<T>;
export function isThenable(value: unknown): boolean {
  return (
    ((value !== null && typeof value === "object") || typeof value === "function") &&
    typeof (value as { then?: unknown }).then === "function"
  );
}
