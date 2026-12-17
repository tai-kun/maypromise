import { test, describe, expectTypeOf } from "vite-plus/test";

import type { Thenable } from "../src/index.js";
import { isThenable } from "../src/index.js";

function noop(): void {}

describe("Promise または Thenable な値の場合", () => {
  test("ネイティブな Promise インスタンスを渡したとき、true を返す", ({ expect }) => {
    // 準備
    const value = Promise.resolve();

    // 実行
    const result = isThenable(value);

    // 検証
    expect(result).toBe(true);
  });

  test("then メソッドを持つプレーンなオブジェクトを渡したとき、true を返す", ({ expect }) => {
    // 準備
    const value = { then: noop };

    // 実行
    const result = isThenable(value);

    // 検証
    expect(result).toBe(true);
  });

  test("then メソッドをプロパティーとして持つ関数を渡したとき、true を返す", ({ expect }) => {
    // 準備
    const value = Object.assign(() => {}, { then: noop });

    // 実行
    const result = isThenable(value);

    // 検証
    expect(result).toBe(true);
  });

  test("then メソッドがクラスのメンバーとして定義されているインスタンスを渡したとき、true を返す", ({
    expect,
  }) => {
    // 準備
    class CustomThenable {
      then(): void {}
    }
    const value = new CustomThenable();

    // 実行
    const result = isThenable(value);

    // 検証
    expect(result).toBe(true);
  });

  test("プロトタイプチェーン上に then メソッドを持つオブジェクトを渡したとき、true を返す", ({
    expect,
  }) => {
    // 準備
    const proto = { then: noop };
    const value: unknown = Object.create(proto);

    // 実行
    const result = isThenable(value);

    // 検証
    expect(result).toBe(true);
  });
});

describe("Thenable ではない値の場合", () => {
  test("null を渡したとき、false を返す", ({ expect }) => {
    // 準備
    const value = null;

    // 実行
    const result = isThenable(value);

    // 検証
    expect(result).toBe(false);
  });

  test("undefined を渡したとき、false を返す", ({ expect }) => {
    // 準備
    const value = undefined;

    // 実行
    const result = isThenable(value);

    // 検証
    expect(result).toBe(false);
  });

  test("プリミティブ値を渡したとき、false を返す", ({ expect }) => {
    // 準備
    const values: unknown[] = [0, "then", true, Symbol()];

    // 実行
    const results = values.map((value) => isThenable(value));

    // 検証
    expect(results).toEqual([false, false, false, false]);
  });

  test("then プロパティーを持たない関数を渡したとき、false を返す", ({ expect }) => {
    // 準備
    const value = noop;

    // 実行
    const result = isThenable(value);

    // 検証
    expect(result).toBe(false);
  });

  test("then プロパティーが関数ではないオブジェクトを渡したとき、false を返す", ({ expect }) => {
    // 準備
    const value = { then: "not a function" };

    // 実行
    const result = isThenable(value);

    // 検証
    expect(result).toBe(false);
  });

  test("then プロパティーを持たない空のオブジェクトを渡したとき、false を返す", ({ expect }) => {
    // 準備
    const value = {};

    // 実行
    const result = isThenable(value);

    // 検証
    expect(result).toBe(false);
  });

  test("通常の配列を渡したとき、false を返す", ({ expect }) => {
    // 準備
    const value: unknown[] = [];

    // 実行
    const result = isThenable(value);

    // 検証
    expect(result).toBe(false);
  });
});

describe("型推論", () => {
  test("isThenable 関数で真と判定されたとき、値の型が Thenable に絞り込まれる", ({ expect }) => {
    // 準備
    const value: unknown = Promise.resolve(42);

    // 実行
    const matched = isThenable(value);

    // 検証
    if (matched) {
      expectTypeOf(value).toEqualTypeOf<Thenable>();
      expectTypeOf(value).not.toEqualTypeOf<PromiseLike<unknown>>();
    } else {
      expect.unreachable();
    }
  });

  test("isThenable 関数に型引数を指定して真と判定されたとき、値の型が PromiseLike に絞り込まれる", ({
    expect,
  }) => {
    // 準備
    const value: unknown = Promise.resolve(42);

    // 実行 & 検証
    if (isThenable<number>(value)) {
      expectTypeOf(value).not.toEqualTypeOf<Thenable>();
      expectTypeOf(value).toEqualTypeOf<PromiseLike<number>>();
    } else {
      expect.unreachable();
    }
  });
});
