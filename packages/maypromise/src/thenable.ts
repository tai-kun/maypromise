/**
 * 同期的な値、または Promise のいずれかであることを表す型です。
 *
 * @template T 解決される値の型です。
 */
export type MaybePromise<T> = T | Promise<T>;

/**
 * 同期的な値、または Promise のような非同期的な値のいずれかであることを表す型です。
 *
 * @template T 解決される値の型です。
 */
export type MaybePromiseLike<T> = T | PromiseLike<T>;

/**
 * then メソッドを持つオブジェクト（Thenable オブジェクト）のインターフェースです。
 */
export interface Thenable {
  /**
   * Promise の連鎖を継続するためのコールバック関数を受け取ります。
   *
   * @param args 任意の引数です。
   * @returns 任意の戻り値です。
   */
  // oxlint-disable-next-line typescript/no-explicit-any, quality/no-unknown-returns -- 任意の引数・戻り値を受け入れる Thenable の契約を表すため any と unknown を使用します。
  then(...args: any): unknown;
}

/**
 * 指定された値が Thenable（then メソッドを持つオブジェクトまたは関数）であるかどうかを判定します。
 *
 * @param value 判定対象の値です。
 * @returns 値が Thenable であれば true、そうでなければ false を返します。
 */
export function isThenable(value: unknown): value is Thenable;
/**
 * 指定された値が PromiseLike であるかどうかを判定します。
 *
 * この関数は、then メソッドが PromiseLike を返すことを前提とする場合に使用されます。判定対象の値が本当に PromiseLike であるかどうか検証するためには、追加の独自検証が必要です。
 *
 * @template T 解決される値の型です。
 * @param value 判定対象の値です。
 * @returns 値が PromiseLike であれば true、そうでなければ false を返します。
 */
export function isThenable<T>(value: unknown): value is PromiseLike<T>;
export function isThenable(value: unknown): boolean {
  return (
    ((value !== null && typeof value === "object") || typeof value === "function") &&
    typeof (value as { then?: unknown }).then === "function"
  );
}
