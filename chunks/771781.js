n(667532);
var i = n(882035),
    r = n(158390),
    a = n(121894),
    s = n(855986),
    l = n(620632),
    o = n(451988),
    d = n(73153),
    u = n(715314),
    c = n(45143),
    _ = n(870570),
    E = n(392121),
    f = n(199773),
    A = n(49999),
    h = n(652215);
let I = new r.A(1e3, 6e4),
    p = {},
    m = null;
function g() {
    return {
        candidates: new Map(),
        deferredExclusiveCandidates: new Map(),
        shownFatigableCandidate: null,
        prevFatigableCandidate: null,
        recentlyShown: [],
        currentlyShown: new Set(),
        currentlyShownGroup: new Set(),
        lastWinnerTime: 0,
        postConnectionOpen: !1,
    };
}
let T = (0, i.h)(g),
    S = !1;
function N(e) {
    return {
        ...e,
        candidates: new Map(e.candidates),
        deferredExclusiveCandidates: new Map(e.deferredExclusiveCandidates),
        currentlyShown: new Set(e.currentlyShown),
        currentlyShownGroup: new Set(e.currentlyShownGroup),
    };
}
function C(e, t) {
    return (
        null == t ||
            (null != t.content && e.currentlyShown.delete(t.content),
            null != t.groupName && e.currentlyShownGroup.delete(t.groupName),
            e.shownFatigableCandidate?.content === t.content && (e.shownFatigableCandidate = null)),
        e
    );
}
function O(e, t) {
    let n = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
    if (null == t) return e;
    e.currentlyShown.add(t.content);
    let i = e.recentlyShown.filter((e) => e !== t.content);
    return (
        i.unshift(t.content),
        i.splice(5),
        (e.recentlyShown = i),
        null != t.groupName && e.currentlyShownGroup.add(t.groupName),
        (0, E.a9)(t.content) ||
            ((e.shownFatigableCandidate = t),
            e.prevFatigableCandidate?.content !== t.content &&
                ((e.prevFatigableCandidate = t), (e.lastWinnerTime = new Date().getTime()))),
        t.onAdded?.(n),
        e
    );
}
function R(e) {
    return [...e.currentlyShown].some(E.Uj);
}
function y(e) {
    let t = e.shownFatigableCandidate;
    return (null != t && t.groupName !== A.m.NOTICE_BAR) || R(e);
}
function L(e) {
    let [t] = e.deferredExclusiveCandidates.values();
    return null == t || y(e) ? e : (e.deferredExclusiveCandidates.delete(t.content), O(e, t));
}
function b(e, t) {
    return (e.candidates.delete(t.content), e);
}
function D(e, t) {
    let n = [...e.candidates.keys()].filter((e) => e !== t?.content);
    return O(C(e, e.shownFatigableCandidate), t, n);
}
let v = new o.OC(
    async (e) => {
        let t = m;
        if (((m = null), null == t || t.epoch !== p)) return;
        if ("retry" === t.source && G()) return void I.succeed();
        let n = await (async function (e, t) {
            let n = e.filter(E.K5),
                i = e.filter((e) => !(0, E.K5)(e)).map((e) => ({ content: e, weight: 1 }));
            if (0 === n.length) return { context: t, candidates: i, outcome: "client-only" };
            if (I.pending) return { context: t, candidates: i, outcome: "server-backoff" };
            try {
                let e = await l.Bo.post({
                        url: h.Rsh.DISMISSIBLE_CONTENT_ARBITRATE,
                        body: { candidates: n.map((e) => ({ content: e })) },
                        oldFormErrors: !0,
                        rejectWithError: !0,
                    }),
                    r = (function (e, t) {
                        let n = t.map((e) => e.content),
                            i = n.filter((e, t) => n.indexOf(e) !== t);
                        if (i.length > 0)
                            throw Error(
                                `Duplicate content in dismissible content arbitration response: ${i.join(", ")}`,
                            );
                        let r = n.filter((t) => !e.includes(t));
                        if (r.length > 0)
                            throw Error(
                                `Unexpected content in dismissible content arbitration response: ${r.join(", ")}`,
                            );
                        return t;
                    })(n, e.body.candidates);
                return { context: t, candidates: [...i, ...r], outcome: "server-success" };
            } catch {
                return { context: t, candidates: i, outcome: "server-failure" };
            }
        })(e, t);
        if (n.context.epoch !== p) return;
        if ("retry" === n.context.source && G()) return void I.succeed();
        !(function (e) {
            if (
                (("client-only" === e.outcome || "server-success" === e.outcome) && I.succeed(),
                "server-failure" === e.outcome)
            ) {
                if (x(T.getState())) return I.succeed();
                I.fails >= 3
                    ? I.cancel()
                    : I.fail(() => {
                          U([...T.getState().candidates.keys()], "retry", e.context.epoch);
                      });
            }
        })(n);
        let i = !1;
        ((0, a.r)(() => {
            T.setState((e) => {
                let t = N(e);
                if (R(t)) return t;
                let r = (function (e, t) {
                    let n = t.filter((t) => {
                        let { content: n, weight: i } = t;
                        return e.candidates.has(n) && i > 0;
                    });
                    null !== e.prevFatigableCandidate &&
                        e.candidates.has(e.prevFatigableCandidate.content) &&
                        n.length > 1 &&
                        (n = n.filter((t) => {
                            let { content: n } = t;
                            return n !== e.prevFatigableCandidate?.content;
                        }));
                    let i = n.reduce((e, t) => e + t.weight, 0);
                    if (!Number.isFinite(i) || i <= 0) return;
                    let r = Math.random() * i;
                    for (let t of n) if ((r -= t.weight) < 0) return e.candidates.get(t.content);
                })(t, n.candidates);
                return I.pending && null == r ? t : ((i = null != r), L(D(t, r)));
            });
        }),
            i && w());
    },
    { delay: 250, maxConcurrentInvocations: 1 },
);
function P(e, t) {
    if (0 === e.candidates.size || R(e)) return { state: e, arbitration: { type: "settled" } };
    let n = new Date().getTime() - e.lastWinnerTime > 3e5;
    if (
        null != e.prevFatigableCandidate &&
        e.candidates.has(e.prevFatigableCandidate.content) &&
        null == e.shownFatigableCandidate &&
        !n
    )
        return v.isInvoking()
            ? { state: e, arbitration: null != t ? { type: "request", candidates: [t] } : { type: "unchanged" } }
            : {
                  state: D(
                      e,
                      null != e.prevFatigableCandidate ? e.candidates.get(e.prevFatigableCandidate.content) : void 0,
                  ),
                  arbitration: { type: "settled" },
              };
    return null == e.shownFatigableCandidate || n
        ? v.isPending()
            ? { state: e, arbitration: null != t ? { type: "request", candidates: [t] } : { type: "unchanged" } }
            : x(e)
              ? { state: e, arbitration: { type: "unchanged" } }
              : { state: e, arbitration: { type: "request", candidates: [...e.candidates.keys()] } }
        : { state: e, arbitration: { type: "settled" } };
}
function M(e) {
    let t = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
    ("settled" === e.arbitration.type || ("request" === e.arbitration.type && t) ? w() : t && I.succeed(),
        "request" === e.arbitration.type &&
            (v.isPending() || v.isInvoking() || !(I.fails >= 3) || I.succeed(),
            U(e.arbitration.candidates, "candidate")));
}
function U(e, t) {
    let n = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : p;
    n === p && (v.isPending() || (m = { epoch: n, source: t }), v.queue(e).catch(h.tEg));
}
function w() {
    ((p = {}), (m = null), I.succeed(), v.reset());
}
function G() {
    return x(T.getState());
}
function x(e) {
    if (f.A.upsellBackoffOverridden) return !1;
    let t = new Date().getTime();
    return null == e.shownFatigableCandidate && t - e.lastWinnerTime < 36e5;
}
function k() {
    ((0, a.r)(() => {
        T.setState(() => {
            let e = g();
            return ((e.postConnectionOpen = !0), e);
        });
    }),
        w());
}
class F extends s.Ay.Store {
    static displayName = "DismissibleContentShownStateStore";
    initialize() {
        (this.waitFor(f.A, u.A, _.A), this.syncWith([u.A, _.A], () => this.setHasRequiredAction()));
    }
    setHasRequiredAction() {
        S = (0, c.A)(u.A, _.A);
    }
}
(new F(d.h, { CONNECTION_OPEN: () => k(), LOGOUT: () => k() }),
    n.d(
        t,
        {},
        {
            Ay: function (e, t) {
                return T(e, t);
            },
            Tc: function () {
                return T.getState().postConnectionOpen;
            },
            _0: function () {
                (0, a.r)(() => {
                    T.setState((e) => {
                        let t = N(e);
                        return ((t.prevFatigableCandidate = null), (t.lastWinnerTime = 0), t);
                    });
                });
            },
            dD: function (e) {
                return T.getState().currentlyShown.has(e);
            },
            mB: function (e) {
                return T((t) => t.currentlyShown.has(e));
            },
            oF: function () {
                let e = [...T.getState().currentlyShown].filter((e) => !(0, E.a9)(e)).length;
                return [T.getState().currentlyShown.size, e];
            },
            oo: function (e) {
                let t = (0, E.a9)(e.content),
                    n = null;
                ((0, a.r)(() => {
                    T.setState((i) => {
                        let r = N(i);
                        return S
                            ? r
                            : t
                              ? (0, E.Uj)(e.content) && y(r)
                                  ? (r.deferredExclusiveCandidates.set(e.content, e), r)
                                  : O(r, e)
                              : (n = P((r.candidates.set(e.content, e), r), e.content)).state;
                    });
                }),
                    null != n && M(n));
            },
            pd: function (e, t) {
                let n = null,
                    i = !1,
                    r = !1;
                ((0, a.r)(() => {
                    T.setState((a) => {
                        let s = N(a);
                        s.deferredExclusiveCandidates.delete(e.content);
                        let l = (0, E.Uj)(e.content) && s.currentlyShown.has(e.content);
                        if (t && !s.candidates.has(e.content) && !l) return C(b(s, e), e);
                        i = s.shownFatigableCandidate?.content === e.content;
                        let o = L(C(b(s, e), e));
                        return t ? (n = P(o, null)).state : ((r = i || 0 === o.candidates.size), o);
                    });
                }),
                    null != n ? M(n, i) : r && w());
            },
            rM: G,
            uW: function (e) {
                return T((t) => e.some((e) => t.currentlyShown.has(e)));
            },
        },
    ));
