n(321073);
var r = n(582128),
    i = n(506774),
    l = n(513425);
n(891784);
var u = n(886540),
    a = n(233470);
let o = "conjureMoveSettling",
    s = new Map(),
    c = new Set(),
    d = new Set();
function f() {
    for (let e of [...d]) e();
}
function m() {
    return i.w.get(o) ?? {};
}
function h(e, t) {
    let { [e]: n, ...r } = m();
    (null != t && (r[e] = t), 0 === Object.keys(r).length ? i.w.remove(o) : i.w.set(o, r));
}
function g(e, t) {
    return m()[e]?.owner === t.owner;
}
function T(e, t) {
    h(e, { movedAt: t.movedAt, moved: t.moved, owner: t.owner });
}
function w(e) {
    (e.timers.forEach(clearTimeout),
        (e.timers = []),
        null != e.quietTimer && clearTimeout(e.quietTimer),
        (e.quietTimer = null));
}
function y(e, t) {
    s.get(e) === t &&
        (w(t), s.delete(e), c.add(e), g(e, t) && h(e, null), 0 === s.size && l.A.removeChangeListener(q), f());
}
function p(e, t) {
    s.get(e) !== t ||
        t.finishing ||
        ((t.finishing = !0),
        w(t),
        t.timers.push(setTimeout(() => y(e, t), 1e4)),
        (async function (e, t) {
            try {
                await (0, a._b)(e);
            } catch {}
            y(e, t);
        })(e, t));
}
function v(e, t) {
    (t.timers.forEach(clearTimeout),
        (t.timers = [setTimeout(() => p(e, t), Math.max(0, t.movedAt + 3e5 - Date.now()))]),
        null != t.turnStartBy &&
            t.timers.push(
                setTimeout(
                    () => {
                        t.turnSeen || p(e, t);
                    },
                    Math.max(0, t.turnStartBy - Date.now()),
                ),
            ));
}
function A(e) {
    return "assistant" !== e.role || (0, u.B5)(e)
        ? null
        : null != e.turn_id
          ? e.turn_id
          : e.id.startsWith("turn:")
            ? e.id.slice(5)
            : null;
}
function S(e, t) {
    if (!t.watching || t.finishing) return;
    if (
        (t.earlierTurn &&
            null != t.earlierTurns &&
            (function (e, t) {
                let n = l.A.getMessages(e);
                for (let e = n.length - 1; e >= 0; e--) {
                    let r = A(n[e]);
                    if (null != r) {
                        if (t.ids.has(r)) return !1;
                        if (!t.unnamed) return !0;
                        ((t.unnamed = !1), t.ids.add(r));
                        break;
                    }
                }
                return !1;
            })(e, t.earlierTurns) &&
            ((t.earlierTurn = !1),
            (t.earlierTurns = null),
            (t.turnSeen = !0),
            null != t.quietTimer && clearTimeout(t.quietTimer),
            (t.quietTimer = null)),
        l.A.isThinking(e))
    ) {
        (t.earlierTurn || (t.turnSeen = !0), null != t.quietTimer && clearTimeout(t.quietTimer), (t.quietTimer = null));
        return;
    }
    if (!t.earlierTurn && !t.turnSeen) return;
    let n = !(function (e) {
        let t = l.A.getMessages(e);
        for (let e = t.length - 1; e >= 0; e--) {
            let n = t[e];
            if ("assistant" !== n.role || !(0, u.B5)(n)) return !0 === n.settledAsIdle;
        }
        return !1;
    })(e)
        ? 1500
        : 3e4;
    (null == t.quietTimer || t.quietMs !== n) &&
        (null != t.quietTimer && clearTimeout(t.quietTimer),
        (t.quietMs = n),
        (t.quietTimer = setTimeout(() => {
            ((t.quietTimer = null), !t.earlierTurn)
                ? p(e, t)
                : ((t.earlierTurn = !1), (t.earlierTurns = null), (t.turnStartBy = Date.now() + 3e4), v(e, t));
        }, n)));
}
function q() {
    for (let [e, t] of s) S(e, t);
}
function b(e, t, n, r) {
    let i = s.get(e) ?? null;
    null != i && w(i);
    let u = {
        movedAt: t,
        moved: n,
        owner: r,
        watching: !1,
        earlierTurn: !1,
        earlierTurns: null,
        turnSeen: !1,
        turnStartBy: null,
        finishing: !1,
        timers: [],
        quietTimer: null,
        quietMs: 0,
        replaced: i,
    };
    return (0 === s.size && l.A.addChangeListener(q), s.set(e, u), c.delete(e), v(e, u), f(), u);
}
function M(e) {
    return (d.add(e), () => d.delete(e));
}
for (let [e, t] of Object.entries(m())) {
    if (s.has(e) || c.has(e)) continue;
    if ("number" != typeof t?.movedAt || Date.now() - t.movedAt >= 3e5) {
        h(e, null);
        continue;
    }
    let n = b(e, t.movedAt, !0 === t.moved, t.owner);
    ((n.watching = !0), n.moved && (n.turnStartBy = Date.now() + 3e4), v(e, n), S(e, n));
}
n.d(
    t,
    {},
    {
        E8: async function (e, t) {
            let n = s.get(e);
            if (null == n) return;
            ((n.moved = !0), (n.replaced = null), g(e, n) && T(e, n));
            let r = l.A.isThinking(e),
                i = r
                    ? (function (e) {
                          let t = l.A.getMessages(e),
                              n = new Set();
                          for (let e of t) {
                              let t = A(e);
                              null != t && n.add(t);
                          }
                          let r = (0, u.Ji)(t);
                          return { ids: n, unnamed: null == r || null == A(r) };
                      })(e)
                    : null,
                a = !1;
            try {
                a = await t;
            } catch {
                a = !1;
            }
            if (
                !n.finishing &&
                !n.watching &&
                ((n.watching = !0),
                (n.earlierTurn = a && r && l.A.isThinking(e)),
                (n.earlierTurns = n.earlierTurn ? i : null),
                a ? n.earlierTurn || (n.turnStartBy = Date.now() + 3e4) : (n.turnStartBy = Date.now()),
                s.get(e) === n)
            ) {
                if (!a) return void p(e, n);
                (v(e, n), S(e, n));
            }
        },
        MX: function (e) {
            let t = s.get(e);
            if (null == t) return;
            w(t);
            let n = t.replaced,
                r = g(e, t);
            if (null == n) {
                (s.delete(e), r && h(e, null), 0 === s.size && l.A.removeChangeListener(q), f());
                return;
            }
            (s.set(e, n), r && T(e, n), n.finishing) ? y(e, n) : (v(e, n), S(e, n));
        },
        ss: function (e) {
            return r.useSyncExternalStore(M, () =>
                null == e ? null : s.has(e) ? "settling" : c.has(e) ? "settled" : null,
            );
        },
        u6: function (e) {
            let t = Date.now();
            T(e, b(e, t, !1, `${t}:${Math.random()}`));
        },
    },
);
