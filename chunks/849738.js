(n.d(t, {
    oo: () => w,
    Ay: () => Y,
    oF: () => B,
    dD: () => x,
    rM: () => M,
    Tc: () => j,
    pd: () => G,
    _0: () => H,
    uW: () => F,
    mB: () => k,
}),
    n(667532));
var i = n(882035),
    r = n(158390),
    a = n(121894),
    s = n(855986),
    l = n(620632),
    o = n(451988),
    d = n(73153),
    c = n(715314),
    u = n(45143),
    _ = n(870570),
    E = n(392121),
    A = n(199773);
let f = (0, n(945810).mj)({
    name: "2026-12-dcf-skip-rearbitration-on-unchanged-pool-removal",
    kind: "user",
    defaultConfig: { enabled: !1 },
    variations: { 1: { enabled: !0 } },
});
var h = n(652215);
let I = new r.A(1e3, 6e4),
    p = {},
    m = null;
function g() {
    return {
        candidates: new Map(),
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
function R(e, t) {
    return (e.candidates.delete(t.content), e);
}
function y(e, t) {
    let n = [...e.candidates.keys()].filter((e) => e !== t?.content);
    return O(C(e, e.shownFatigableCandidate), t, n);
}
let L = new o.OC(
    async (e) => {
        let t = m;
        if (((m = null), null == t || t.epoch !== p)) return;
        if ("retry" === t.source && M()) return void I.succeed();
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
        if ("retry" === n.context.source && M()) return void I.succeed();
        !(function (e) {
            if (
                (("client-only" === e.outcome || "server-success" === e.outcome) && I.succeed(),
                "server-failure" === e.outcome)
            ) {
                if (U(T.getState())) return I.succeed();
                I.fails >= 3
                    ? I.cancel()
                    : I.fail(() => {
                          v([...T.getState().candidates.keys()], "retry", e.context.epoch);
                      });
            }
        })(n);
        let i = !1;
        ((0, a.r)(() => {
            T.setState((e) => {
                let t = N(e),
                    r = (function (e, t) {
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
                return I.pending && null == r ? t : ((i = null != r), y(t, r));
            });
        }),
            i && P());
    },
    { delay: 250, maxConcurrentInvocations: 1 },
);
function b(e, t) {
    if (0 === e.candidates.size) return { state: e, arbitration: { type: "settled" } };
    let n = new Date().getTime() - e.lastWinnerTime > 3e5;
    if (
        null != e.prevFatigableCandidate &&
        e.candidates.has(e.prevFatigableCandidate.content) &&
        null == e.shownFatigableCandidate &&
        !n
    )
        return L.isInvoking()
            ? { state: e, arbitration: null != t ? { type: "request", candidates: [t] } : { type: "unchanged" } }
            : {
                  state: y(
                      e,
                      null != e.prevFatigableCandidate ? e.candidates.get(e.prevFatigableCandidate.content) : void 0,
                  ),
                  arbitration: { type: "settled" },
              };
    return null == e.shownFatigableCandidate || n
        ? L.isPending()
            ? { state: e, arbitration: null != t ? { type: "request", candidates: [t] } : { type: "unchanged" } }
            : U(e)
              ? { state: e, arbitration: { type: "unchanged" } }
              : { state: e, arbitration: { type: "request", candidates: [...e.candidates.keys()] } }
        : { state: e, arbitration: { type: "settled" } };
}
function D(e) {
    let t = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
    ("settled" === e.arbitration.type || ("request" === e.arbitration.type && t) ? P() : t && I.succeed(),
        "request" === e.arbitration.type &&
            (L.isPending() || L.isInvoking() || !(I.fails >= 3) || I.succeed(),
            v(e.arbitration.candidates, "candidate")));
}
function v(e, t) {
    let n = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : p;
    n === p && (L.isPending() || (m = { epoch: n, source: t }), L.queue(e).catch(h.tEg));
}
function P() {
    ((p = {}), (m = null), I.succeed(), L.reset());
}
function M() {
    return U(T.getState());
}
function U(e) {
    if (A.A.upsellBackoffOverridden) return !1;
    let t = new Date().getTime();
    return null == e.shownFatigableCandidate && t - e.lastWinnerTime < 36e5;
}
function w(e) {
    let t = (0, E.a9)(e.content),
        n = null;
    ((0, a.r)(() => {
        T.setState((i) => {
            let r = N(i);
            return S ? r : t ? O(r, e) : (n = b((r.candidates.set(e.content, e), r), e.content)).state;
        });
    }),
        null != n && D(n));
}
function G(e, t) {
    let n = null,
        i = !1,
        r = !1;
    ((0, a.r)(() => {
        T.setState((a) => {
            let s = N(a);
            if (
                t &&
                !s.candidates.has(e.content) &&
                f.getConfig({ location: "dismissible_content_unchanged_pool_removal" }).enabled
            )
                return C(R(s, e), e);
            if (((i = s.shownFatigableCandidate?.content === e.content), t)) return (n = b(C(R(s, e), e), null)).state;
            {
                let t = C(R(s, e), e);
                return ((r = i || 0 === t.candidates.size), t);
            }
        });
    }),
        null != n ? D(n, i) : r && P());
}
function x(e) {
    return T.getState().currentlyShown.has(e);
}
function k(e) {
    return T((t) => t.currentlyShown.has(e));
}
function F(e) {
    return T((t) => e.some((e) => t.currentlyShown.has(e)));
}
function B() {
    let e = [...T.getState().currentlyShown].filter((e) => !(0, E.a9)(e)).length;
    return [T.getState().currentlyShown.size, e];
}
function V() {
    ((0, a.r)(() => {
        T.setState(() => {
            let e = g();
            return ((e.postConnectionOpen = !0), e);
        });
    }),
        P());
}
function H() {
    (0, a.r)(() => {
        T.setState((e) => {
            let t = N(e);
            return ((t.prevFatigableCandidate = null), (t.lastWinnerTime = 0), t);
        });
    });
}
function j() {
    return T.getState().postConnectionOpen;
}
class W extends s.Ay.Store {
    static displayName = "DismissibleContentShownStateStore";
    initialize() {
        (this.waitFor(A.A, c.A, _.A), this.syncWith([c.A, _.A], () => this.setHasRequiredAction()));
    }
    setHasRequiredAction() {
        S = (0, u.A)(c.A, _.A);
    }
}
function Y(e, t) {
    return T(e, t);
}
new W(d.h, { CONNECTION_OPEN: () => V(), LOGOUT: () => V() });
