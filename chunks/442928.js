n.d(t, {
    sY: () => h,
    RJ: () => T,
    c$: () => N,
    A: () => I,
    Av: () => p,
    O4: () => A,
    RQ: () => S,
    Wv: () => C,
    DE: () => g,
    wC: () => m,
    AP: () => O,
});
var i = n(73153),
    r = n(181658),
    a = n(195880),
    s = n(46653),
    l = n(21974),
    o = n(620632);
function d(e) {
    return { balance: e.balance, totalBurned: e.total_burned };
}
var u = n(475489);
let c = { failImmediatelyWhenRateLimited: !0 };
var _ = n(422533),
    E = n(164562);
function f(e) {
    return e instanceof r.A ? e : new r.A(e);
}
function A(e) {
    i.h.dispatch({ type: "ORB_VOID_MODAL_OPEN", entrypoint: e });
}
function h() {
    i.h.dispatch({ type: "ORB_VOID_MODAL_CLOSE" });
}
function I() {
    (_.A.hasConsented || (0, l.Qe)("consent_accepted"), i.h.dispatch({ type: "ORB_VOID_CONSENT_GRANT" }));
}
function p() {
    i.h.dispatch({ type: "ORB_VOID_ELEVATOR_MUSIC_HEARD" });
}
function m() {
    i.h.dispatch({ type: "ORB_VOID_SOUND_MUTE_TOGGLE" });
}
function g(e) {
    i.h.dispatch({ type: "ORB_VOID_SOUND_VOLUME_SET", volume: e });
}
async function T() {
    let e = s.default.getId();
    try {
        let t = await (async function () {
            var e;
            let t;
            try {
                t = (await o.Bo.get({ url: u.ir.VOID, ...c, rejectWithError: !1 })).body;
            } catch (e) {
                throw new r.A(e);
            }
            return {
                snapshot: d((e = t).snapshot),
                eligible: e.eligible,
                config: { maxBatchQuantity: e.max_batch_quantity },
            };
        })();
        i.h.dispatch({ type: "ORB_VOID_STATE_FETCH_SUCCESS", userId: e, state: t });
    } catch (t) {
        i.h.dispatch({ type: "ORB_VOID_STATE_FETCH_FAIL", userId: e, error: f(t) });
    }
}
function S(e) {
    let t;
    if (!_.A.canSpend(e)) return null;
    let n = _.A.getDisplayedTotal() ?? 0,
        r = n + e;
    return (
        i.h.dispatch({
            type: "ORB_VOID_CLICK",
            amount: e,
            flushNow: ((t = (0, E.ol)()), 0 === n || (0, E.VL)(t, r) > (0, E.VL)(t, n)),
        }),
        r
    );
}
function N() {
    i.h.dispatch({ type: "ORB_VOID_FLUSH", sinkId: (0, a.m)(), batchTimestamp: new Date().toISOString() });
}
async function C() {
    let e = _.A.getBatchToSend();
    if (null == e) return;
    let t = s.default.getId(),
        { sinkId: n } = e;
    i.h.dispatch({ type: "ORB_VOID_BURN_BEGIN" });
    try {
        let a = await (async function (e) {
            let t;
            try {
                t = (
                    await o.Bo.post({
                        url: u.ir.VOID,
                        body: { sink_id: e.sinkId, quantity: e.quantity, batch_timestamp: e.batchTimestamp },
                        ...c,
                        rejectWithError: !1,
                    })
                ).body;
            } catch (e) {
                throw new r.A(e);
            }
            return d(t.snapshot);
        })(e);
        i.h.dispatch({ type: "ORB_VOID_BURN_SUCCESS", userId: t, sinkId: n, snapshot: a });
    } catch (r) {
        let e = f(r);
        i.h.dispatch({
            type: "ORB_VOID_BURN_FAILURE",
            userId: t,
            sinkId: n,
            retryable: (function (e) {
                let { status: t } = e;
                return null == t || t >= 500 || 429 === t;
            })(e),
            error: e,
        });
    }
}
function O(e) {
    i.h.dispatch({ type: "VIRTUAL_CURRENCY_BALANCE_UPDATE", balance: e });
}
