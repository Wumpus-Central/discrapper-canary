let i;
var r = n(506774),
    a = n(574332),
    s = n(254160),
    l = n(626584),
    o = n(299091),
    d = n(21599),
    c = n(555456),
    u = n(652215);
let _ = "MessageInviteFailedLookups",
    E = new l.A("resolveMessageInvite"),
    A = null,
    f = new Map(),
    h = new Map(),
    I = new Map(),
    p = new Set(),
    m = new Set();
function g() {
    if (null != i || 0 === m.size) return;
    let e = S();
    if (100 - e.length - f.size <= 0 && e.length < 100) return;
    let t = e.length < 100 ? 0 : e[0] + 36e5;
    i = setTimeout(
        () => {
            if (((i = void 0), Date.now() < (0, c.z)())) return void g();
            let e = 100 - S().length - f.size;
            for (let t of m) {
                if (e <= 0) break;
                (e--, m.delete(t), t());
            }
            g();
        },
        Math.min(0x7fffffff, Math.max(0, Math.max((0, c.z)(), t) - Date.now())),
    );
}
function T(e) {
    (m.delete(e), 0 === m.size && null != i && (clearTimeout(i), (i = void 0)));
}
function S() {
    let e = Date.now() - 36e5;
    for (let [t, n] of I) n <= e && I.delete(t);
    if (null == A) {
        let t = r.w.get(_);
        A = Array.isArray(t)
            ? t.filter((t) => "number" == typeof t && Number.isFinite(t) && t > e).sort((e, t) => e - t)
            : [];
    } else if (A.length > 0 && A[0] <= e) {
        let t = 1;
        for (; t < A.length && A[t] <= e;) t++;
        A = A.slice(t);
    }
    return A;
}
function N(e, t) {
    return new Promise((n) => {
        let i = { inviteKey: e, finish: () => r(!0) };
        function r(e) {
            (p.delete(i), t?.removeEventListener("abort", a), n(e));
        }
        function a() {
            r(!1);
        }
        t?.aborted ? n(!1) : (p.add(i), t?.addEventListener("abort", a, { once: !0 }));
    });
}
function C(e) {
    let t = h.get(e);
    if (null != t) {
        for (let e of t) if (!e.signal?.aborted) return e;
    }
}
function O() {
    if (0 === p.size) return;
    let e = S().length,
        t = 100 - e - f.size,
        n = Date.now() < (0, c.z)(),
        i = new Set();
    for (let r of p) {
        let a = (0, d.m0)(r.inviteKey);
        null != o.A.getInvite(r.inviteKey) || I.has(a) || e >= 100 || n
            ? r.finish()
            : !(t > 0) || f.has(a) || i.has(a) || (t--, i.add(a), r.finish());
    }
}
function R(e) {
    let t = f.get((0, d.m0)(e));
    return t?.inviteKey === e && !t.controller.signal.aborted;
}
function y(e) {
    let t = h.get(e);
    if (null != t) for (let n of t) null == n.onPendingChange || n.signal?.aborted || n.onPendingChange(R(e));
}
function L(e) {
    if (R(e)) return !0;
    let t = (0, d.m0)(e),
        n = S().length;
    return !I.has(t) && n < 100 && Date.now() >= (0, c.z)();
}
function b(e, t, n) {
    if (n?.aborted) return "blocked";
    let i = f.get(e);
    if (!i?.controller.signal.aborted && null != o.A.getInvite(t)) return "cached";
    let r = S().length;
    return I.has(e) || r >= 100 || Date.now() < (0, c.z)()
        ? "blocked"
        : null != i
          ? N(t, n)
          : r + f.size < 100
            ? "reserved"
            : N(t, n);
}
n.d(
    t,
    {},
    {
        Gz: L,
        WL: function (e, t, n, i) {
            let l,
                p = new AbortController(),
                N =
                    null == i
                        ? void 0
                        : (e) => {
                              if (l !== e) {
                                  l = e;
                                  try {
                                      i(e);
                                  } catch {
                                      E.error("Message invite pending listener failed");
                                  }
                              }
                          },
                D = (function (e, t) {
                    let n = h.get(e) ?? new Set();
                    function i() {
                        let t = f.get((0, d.m0)(e));
                        t?.inviteKey !== e || t.controller.signal.aborted || null != C(e) || t.controller.abort();
                    }
                    return (
                        h.set(e, n),
                        n.add(t),
                        t.signal?.addEventListener("abort", i, { once: !0 }),
                        () => {
                            (t.signal?.removeEventListener("abort", i), n.delete(t), 0 === n.size && h.delete(e), i());
                        }
                    );
                })(e, { signal: p.signal, extraOptions: t, onPendingChange: N });
            function v() {
                return !p.signal.aborted;
            }
            async function P() {
                let t;
                if (v()) {
                    if ((T(P), N?.(L(e)), v())) {
                        try {
                            t = await (async function (e, t) {
                                let n = (0, d.m0)(e),
                                    i = b(n, e, t);
                                for (; i instanceof Promise;) {
                                    if (!(await i)) return !1;
                                    ("blocked" === (i = b(n, e, t)) || "cached" === i) && (O(), g());
                                }
                                if ("reserved" !== i) return "cached" === i;
                                let l = { controller: new AbortController(), inviteKey: e };
                                (f.set(n, l), y(e));
                                try {
                                    return await (0, s.qF)(
                                        async () => {
                                            let t = C(e);
                                            if (null == t) return !1;
                                            if (null != o.A.getInvite(e)) return !0;
                                            if (Date.now() < (0, c.z)()) return !1;
                                            let {
                                                invite: i,
                                                status: s,
                                                rateLimitedLocally: d,
                                                cancelled: E,
                                            } = await a.Ay.resolveInvite(e, void 0, {
                                                ...t.extraOptions,
                                                signal: l.controller.signal,
                                                failImmediatelyWhenRateLimited: !0,
                                            });
                                            if (E) return !1;
                                            if (null == i && !d && null != s && 0 !== s) {
                                                let t, i;
                                                ((t = S()),
                                                    (i = Date.now()),
                                                    (A = [...t, i]),
                                                    t.length > 0 && i < t[t.length - 1] && A.sort((e, t) => e - t),
                                                    r.w.set(_, A));
                                                let a = o.A.getInvite(e)?.state;
                                                (404 === s || a === u.elq.BANNED) && I.set(n, Date.now());
                                            }
                                            return !0;
                                        },
                                        l.controller.signal,
                                        !1,
                                    );
                                } catch (e) {
                                    if (l.controller.signal.aborted) return !1;
                                    throw e;
                                } finally {
                                    (f.delete(n), y(e), O(), g());
                                }
                            })(e, p.signal);
                        } catch {
                            v() && N?.(R(e));
                            return;
                        }
                        !v() || (N?.(R(e)), v() && (n?.(t), !v() || t || I.has((0, d.m0)(e)) || (m.add(P), g())));
                    }
                }
            }
            return (
                P(),
                () => {
                    (p.abort(), D(), T(P));
                }
            );
        },
    },
);
