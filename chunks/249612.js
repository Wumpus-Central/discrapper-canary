(n.d(t, { bg: () => m, FW: () => p, RH: () => I }), n(134528), n(947204));
var i,
    r = (((i = {}).AD_ATTRIBUTION_KIT = "aak"), i),
    a = n(626584),
    s = n(692184),
    l = n(929482),
    o = n(620632),
    d = n(856383),
    c = n(652215);
let u = { [r.AD_ATTRIBUTION_KIT]: { viewThroughSpec: { kind: r.AD_ATTRIBUTION_KIT } } },
    _ = new a.A("IosAttribution"),
    E = new Map();
function A(e, t) {
    return E.get(e) === t;
}
function f(e, t) {
    A(e, t) && E.delete(e);
}
function h(e) {
    null != e && (0, l.bg)(e).catch(() => {});
}
function I(e) {
    let { impressionId: t, metadataSealed: n, framework: i } = e,
        r = { framework: i, token: null, signAbort: new AbortController(), registration: Promise.resolve() };
    (E.set(t, r),
        (r.registration = (async function (e) {
            let { impressionId: t, metadataSealed: n, framework: i, impression: r } = e,
                a = u[i]?.viewThroughSpec;
            if (null == a) {
                (_.warn(`No strategy for ${i}; impression ${t} is unattributed`),
                    (0, s.$8)(s.vI.NO_FRAMEWORK, i),
                    f(t, r));
                return;
            }
            let I = await (async function (e) {
                let { metadataSealed: t, impressionId: n, specs: i, signal: r } = e;
                try {
                    return (
                        (
                            await o.Bo.post({
                                url: c.Rsh.ADS_IOS_ATTRIBUTION_SIGN_PAYLOAD,
                                body: { metadata_sealed: t, impression_id: n, specs: i },
                                failImmediatelyWhenRateLimited: !0,
                                rejectWithError: !0,
                                timeout: 5e3,
                                signal: r,
                            })
                        ).body.payloads ?? null
                    );
                } catch (e) {
                    return (d.A.captureException(e, { tags: { app_context: "ios_attribution" } }), null);
                }
            })({ metadataSealed: n, impressionId: t, specs: [a], signal: r.signAbort.signal });
            if (!A(t, r)) return;
            let p = null != I ? (I.at(0)?.payload ?? null) : null;
            if (null == p) {
                ((0, s.$8)(s.vI.SIGN_FAILED, i, t), E.delete(t));
                return;
            }
            let m = await (0, l.EO)(t, i, JSON.stringify(p));
            if (!A(t, r)) return void h(m);
            if (null == m) {
                ((0, s.$8)(s.vI.NO_TOKEN, i, t), E.delete(t));
                return;
            }
            ((0, s.$8)(s.vI.REGISTERED, i, t), (r.token = m));
        })({ impressionId: t, metadataSealed: n, framework: i, impression: r }).catch(() => {
            f(t, r);
        })));
}
async function p(e) {
    let { impressionId: t } = e,
        n = (0, l.BU)();
    if (null == n || null == u[n]) return;
    let i = await (async function (e) {
        let t = E.get(e);
        return null == t
            ? (_.warn(`No tracked impression for ${e} at click time; store sheet will be unattributed`),
              (0, s.y9)(s.s5.NO_IMPRESSION, (0, l.BU)(), e),
              null)
            : (null == t.token && (await t.registration), A(e, t) && null != t.token)
              ? ((0, s.y9)(s.s5.ATTRIBUTED, t.framework, e), t.token)
              : (_.warn(`Impression ${e} not registered natively in time; store sheet will be unattributed`),
                (0, s.y9)(s.s5.NOT_READY, t.framework, e),
                null);
    })(t);
    return null != i ? { impressionToken: i } : void 0;
}
function m(e) {
    let t = E.get(e);
    null != t && (E.delete(e), t.signAbort.abort(), h(t.token));
}
