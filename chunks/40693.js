n.d(t, { n: () => O, N: () => T });
var i = n(582128),
    a = n(855986),
    r = n(73153),
    o = n(440121),
    l = n(287809),
    u = n(871309),
    c = n(122289),
    s = n(945810),
    d = n(393033);
let f = (0, s.mj)({
    kind: "user",
    name: "2026-12-age-verification-rate-limit-ux",
    defaultConfig: { enabled: !1 },
    variations: { 1: { enabled: !0 } },
});
var A = n(295972),
    I = n(652215),
    _ = n(835002);
function E() {
    o.A.showFailedToast(_.OB.AGE_VERIFICATION_ERROR, (0, c.Sx)());
}
function h(e) {
    let { onComplete: t, entryPoint: n, shouldShowExpressiveModal: s = !1, onMethodUnavailable: A } = e,
        [h, O] = i.useState(!1),
        T = (0, c.OS)(),
        w = (0, a.bG)([l.default], () => l.default.getCurrentUser()),
        { current: C } = i.useRef(w?.ageVerificationStatus),
        v = i.useCallback(() => {
            r.h.dispatch({ type: "CLOSE_AGE_VERIFICATION_MODAL", status: C });
        }, [C]);
    return {
        loading: h,
        rateLimited: T,
        startVerification: i.useCallback(
            async (e, i) => {
                if ((0, c.lc)()) return void E();
                O(!0);
                try {
                    r.h.dispatch({ type: "INITIATE_AGE_VERIFICATION" });
                    let a = await e(),
                        l = u.A.showAgeVerification({
                            method: i?.method,
                            externalWindow: i?.externalWindow,
                            webviewUrl: a.verification_webview_url,
                            verificationRequestId: a.verification_request_id,
                            verificationVendorName: a.verification_vendor_name,
                            incodeParameters: a.incode_parameters,
                            onComplete: t,
                            onClose: v,
                            onCancel: v,
                            entryPoint: n,
                            shouldShowExpressiveModal: s,
                        });
                    !1 === l && (o.A.showFailedToast(_.OB.AGE_VERIFICATION_ERROR), v());
                } catch (t) {
                    v();
                    let e = (0, c.Nc)(t);
                    null != e && !(0, d.qn)() && f.getConfig({ location: "age_verification_rate_limit" }).enabled
                        ? ((0, c.F3)(e), E())
                        : null != A && t?.body?.code === I.t02.AGE_VERIFICATION_METHOD_UNAVAILABLE
                          ? (o.A.showFailedToast(_.OB.AGE_VERIFICATION_METHOD_UNAVAILABLE), A())
                          : o.A.showFailedToast(_.OB.AGE_VERIFICATION_ERROR);
                } finally {
                    O(!1);
                }
            },
            [t, v, s, n, A],
        ),
    };
}
function O(e) {
    let { onComplete: t, entryPoint: n, shouldShowExpressiveModal: a = !1, classificationId: r = null } = e,
        {
            loading: o,
            rateLimited: l,
            startVerification: u,
        } = h({ onComplete: t, entryPoint: n, shouldShowExpressiveModal: a });
    return {
        loading: o,
        rateLimited: l,
        initiateAgeVerification: i.useCallback(
            (e, t) => u(() => (0, A.uf)({ method: e, classificationId: r ?? void 0, vendor: t })),
            [u, r],
        ),
    };
}
function T(e) {
    let { onComplete: t, entryPoint: n, onMethodUnavailable: a } = e,
        {
            loading: r,
            rateLimited: o,
            startVerification: l,
        } = h({ onComplete: t, entryPoint: n, shouldShowExpressiveModal: !0, onMethodUnavailable: a });
    return {
        loading: r,
        rateLimited: o,
        initiateAgeVerificationV2: i.useCallback((e) => l(() => (0, A.en)(e.method, e.vendor), e), [l]),
    };
}
