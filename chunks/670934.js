let r, i;
n.d(t, {
    Ts: () => m,
    tJ: () =>
        function* e(t) {
            for (let n of t)
                switch ((yield n, n.type)) {
                    case "paragraph":
                    case "strikethrough":
                    case "underline":
                    case "italic":
                    case "bold":
                    case "quote":
                        yield* e(n.value);
                        break;
                    case "spoiler":
                    case "heading":
                    case "subtext":
                        yield* e(n.value.content);
                        break;
                    case "list":
                        for (let t of n.value.items) yield* e(t.content);
                        break;
                    case "link":
                        n.text && (yield* e(n.text));
                }
        },
    qg: () => A,
    IS: () => M,
});
var o = n(378448);
function a() {
    return {
        __proto__: null,
        "./discord_markdown_wasm_bg.js": {
            __proto__: null,
            __wbg_Error_30c8987f7c2ed4e2: function (e, t) {
                return _(Error(p(e >>> 0, t)));
            },
            __wbg_String_8564e559799eccda: function (e, t) {
                let n = b(String(f[t]), r.__wbindgen_export, r.__wbindgen_export2),
                    i = y;
                (c().setInt32(e + 4, i, !0), c().setInt32(e + 0, n, !0));
            },
            __wbg___wbindgen_is_string_90b56bc79aad6f6c: function (e) {
                return "string" == typeof f[e];
            },
            __wbg___wbindgen_throw_41e9ee4f547fc59a: function (e, t) {
                throw Error(p(e >>> 0, t));
            },
            __wbg_new_28744009d011f847: function () {
                return _(new Map());
            },
            __wbg_new_617a8cdb8bb1130e: function () {
                return _({});
            },
            __wbg_new_ee2291f50781bf1d: function () {
                return _([]);
            },
            __wbg_set_6ae97e73113c4f0b: function (e, t, n) {
                return _(f[e].set(f[t], f[n]));
            },
            __wbg_set_6be42768c690e380: function (e, t, n) {
                f[e][w(t)] = w(n);
            },
            __wbg_set_bea140a88be9b277: function (e, t, n) {
                f[e][t >>> 0] = w(n);
            },
            __wbindgen_generic_0000000000000001: function (e) {
                return _(e);
            },
            __wbindgen_generic_0000000000000002: function (e) {
                return _(e);
            },
            __wbindgen_generic_0000000000000003: function (e, t) {
                return _(p(e >>> 0, t));
            },
            __wbindgen_generic_0000000000000004: function (e) {
                return _(BigInt.asUintN(64, e));
            },
            __wbindgen_object_clone_ref: function (e) {
                return _(f[e]);
            },
            __wbindgen_object_drop_ref: function (e) {
                w(e);
            },
        },
    };
}
function _(e) {
    d === f.length && f.push(f.length + 1);
    let t = d;
    return ((d = f[t]), (f[t] = e), t);
}
let s = null;
function c() {
    return (
        (null === s || !0 === s.buffer.detached || (void 0 === s.buffer.detached && s.buffer !== r.memory.buffer)) &&
            (s = new DataView(r.memory.buffer)),
        s
    );
}
let u = null;
function l() {
    return ((null === u || 0 === u.byteLength) && (u = new Uint8Array(r.memory.buffer)), u);
}
let f = Array(1024).fill(void 0);
f.push(void 0, null, !0, !1);
let d = f.length;
function b(e, t, n) {
    if (void 0 === n) {
        let n = I.encode(e),
            r = t(n.length, 1) >>> 0;
        return (
            l()
                .subarray(r, r + n.length)
                .set(n),
            (y = n.length),
            r
        );
    }
    let r = e.length,
        i = t(r, 1) >>> 0,
        o = l(),
        a = 0;
    for (; a < r; a++) {
        let t = e.charCodeAt(a);
        if (t > 127) break;
        o[i + a] = t;
    }
    if (a !== r) {
        (0 !== a && (e = e.slice(a)), (i = n(i, r, (r = a + 3 * e.length), 1) >>> 0));
        let t = l().subarray(i + a, i + r);
        ((a += I.encodeInto(e, t).written), (i = n(i, r, a, 1) >>> 0));
    }
    return ((y = a), i);
}
function w(e) {
    let t = f[e];
    return (e < 1028 || ((f[e] = d), (d = e)), t);
}
let g = new TextDecoder("utf-8", { ignoreBOM: !0, fatal: !0 });
g.decode();
let E = 0;
function p(e, t) {
    return (
        (E += t) >= 0x7ff00000 && ((g = new TextDecoder("utf-8", { ignoreBOM: !0, fatal: !0 })).decode(), (E = t)),
        g.decode(l().subarray(e, e + t))
    );
}
let I = new TextEncoder();
"encodeInto" in I ||
    (I.encodeInto = function (e, t) {
        let n = I.encode(e);
        return (t.set(n), { read: e.length, written: n.length });
    });
let y = 0;
function h(e, t) {
    return ((r = e.exports), (s = null), (u = null), r);
}
n(593034);
let N = !1,
    O = null;
function m() {
    return N
        ? Promise.resolve()
        : (O ??= (async function () {
              return (async function (e) {
                  if (void 0 !== r) return r;
                  (void 0 !== e &&
                      (Object.getPrototypeOf(e) === Object.prototype
                          ? ({ module_or_path: e } = e)
                          : console.warn(
                                "using deprecated parameters for the initialization function; pass a single object instead",
                            )),
                      void 0 === e && (e = new URL(n(775702), n.b)));
                  let t = a();
                  ("string" == typeof e ||
                      ("function" == typeof Request && e instanceof Request) ||
                      ("function" == typeof URL && e instanceof URL)) &&
                      (e = fetch(e));
                  let { instance: i, module: o } = await (async function (e, t) {
                      if ("function" == typeof Response && e instanceof Response) {
                          if (!e.ok)
                              throw Error(`failed to fetch Wasm: ${e.status} ${e.statusText} fetching '${e.url}'`);
                          if ("function" == typeof WebAssembly.instantiateStreaming)
                              try {
                                  return await WebAssembly.instantiateStreaming(e, t);
                              } catch (t) {
                                  if (
                                      (function (e) {
                                          switch (e) {
                                              case "basic":
                                              case "cors":
                                              case "default":
                                                  return !0;
                                          }
                                          return !1;
                                      })(e.type) &&
                                      "application/wasm" !== e.headers.get("Content-Type")
                                  )
                                      console.warn(
                                          "`WebAssembly.instantiateStreaming` failed because your server does not serve Wasm with `application/wasm` MIME type. Falling back to `WebAssembly.instantiate` which is slower. Original error:\n",
                                          t,
                                      );
                                  else throw t;
                              }
                          let n = await e.arrayBuffer();
                          return await WebAssembly.instantiate(n, t);
                      }
                      {
                          let n = await WebAssembly.instantiate(e, t);
                          return n instanceof WebAssembly.Instance ? { instance: n, module: e } : n;
                      }
                  })(await e, t);
                  return h(i, o);
              })({
                  module_or_path: await (async function () {
                      return (i || (i = await (0, o.i)()), i);
                  })(),
              });
          })().then(
              () => {
                  N = !0;
              },
              (e) => {
                  throw ((O = null), e);
              },
          ));
}
function T() {
    if (N) return;
    let e = (i || (i = null), i);
    if (!e)
        throw Error(
            "@discord/markdown-wasm is not initialised. Await init() once before parsing, or hand already-compiled wasm to initSync().",
        );
    (!(function (e) {
        var t = { module: e };
        if (void 0 !== r) return;
        void 0 !== t &&
            (Object.getPrototypeOf(t) === Object.prototype
                ? ({ module: t } = t)
                : console.warn("using deprecated parameters for `initSync()`; pass a single object instead"));
        let n = a();
        (t instanceof WebAssembly.Module || (t = new WebAssembly.Module(t)), h(new WebAssembly.Instance(t, n), t));
    })(e),
        (N = !0));
}
function A(e, t) {
    return (
        T(),
        (function (e, t) {
            try {
                let _ = r.__wbindgen_add_to_stack_pointer(-16),
                    s = b(e, r.__wbindgen_export, r.__wbindgen_export2),
                    u = y;
                r.parse(
                    _,
                    s,
                    u,
                    ((n = t), null == n) ? Number.MAX_SAFE_INTEGER : t >>> 0,
                    ((i = void 0), null == i) ? Number.MAX_SAFE_INTEGER : void 0 >>> 0,
                );
                var n,
                    i,
                    o = c().getInt32(_ + 0, !0),
                    a = c().getInt32(_ + 4, !0);
                if (c().getInt32(_ + 8, !0)) throw w(a);
                return w(o);
            } finally {
                r.__wbindgen_add_to_stack_pointer(16);
            }
        })(e, t)
    );
}
function M(e, t) {
    return (
        T(),
        (function (e, t) {
            try {
                let _ = r.__wbindgen_add_to_stack_pointer(-16),
                    s = b(e, r.__wbindgen_export, r.__wbindgen_export2),
                    u = y;
                r.parseLossless(
                    _,
                    s,
                    u,
                    ((n = t), null == n) ? Number.MAX_SAFE_INTEGER : t >>> 0,
                    ((i = void 0), null == i) ? Number.MAX_SAFE_INTEGER : void 0 >>> 0,
                );
                var n,
                    i,
                    o = c().getInt32(_ + 0, !0),
                    a = c().getInt32(_ + 4, !0);
                if (c().getInt32(_ + 8, !0)) throw w(a);
                return w(o);
            } finally {
                r.__wbindgen_add_to_stack_pointer(16);
            }
        })(e, t)
    );
}
