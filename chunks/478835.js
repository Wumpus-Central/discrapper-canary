n.d(t, { A: () => m });
var i = n(477900);
n(582128);
var r = n(892491),
    a = n(192308),
    s = n(73153),
    l = n(80556),
    o = n(287809),
    d = n(171576);
let c = (0, n(945810).mj)({
    kind: "user",
    name: "2026-06-age-verification-incode",
    defaultConfig: { enabled: !1 },
    variations: { 1: { enabled: !0 } },
});
function u(e) {
    return c.getConfig({ location: e }).enabled;
}
var _ = n(36149),
    E = n(895595),
    A = n(40449);
function f(e) {
    if (null != e) return (0, _.Sr)(e) ? r.F.LIGHTBOX : void 0;
}
function h(e) {
    var t;
    let { entryPoint: r, onClose: s, onComplete: o, onCancel: d, incodeParameters: c } = e,
        u = (t = c?.method) === A.VF.FACIAL_AGE_ESTIMATION || t === A.VF.ID_VERIFICATION ? c.method : null,
        _ =
            null != c && null != u
                ? {
                      apiUrl: c.api_url,
                      sessionToken: c.session_token,
                      consentId: c.consent_id,
                      interviewId: c.interview_id,
                  }
                : null;
    (0, a.mM)(
        async () => {
            let { default: e } = await Promise.all([
                n.e(589302),
                n.e(877556),
                n.e(553588),
                n.e(168267),
                n.e(201596),
                n.e(871220),
                n.e(728431),
                n.e(300559),
                n.e(371583),
                n.e(454048),
                n.e(257709),
                n.e(188941),
                n.e(600607),
                n.e(384794),
                n.e(87109),
                n.e(88470),
            ]).then(n.bind(n, 311360));
            return (t) =>
                null != _ && null != u
                    ? (0, i.jsx)(e, {
                          initialSession: _,
                          initialMethod: u,
                          entryPoint: r,
                          onComplete: o,
                          onCancel: d,
                          ...t,
                      })
                    : (0, i.jsx)(e, { pickerMode: !0, entryPoint: r, onComplete: o, onCancel: d, ...t });
        },
        { modalKey: A.SW, onCloseCallback: s, backdropStyle: f(r), Layer: l.Ay },
    );
}
function I(e) {
    let { onClose: t, entryPoint: r, webviewUrl: s, verificationVendorName: o, incodeParameters: d, ...c } = e;
    if (o === A.XM.INCODE && u(r))
        return (
            !!(
                null != d &&
                ["api_url", "session_token", "interview_id", "consent_id"].every(
                    (e) => "string" == typeof d[e] && d[e].length > 0,
                )
            ) &&
            (h({ entryPoint: r, onClose: t, onComplete: c.onComplete, onCancel: c.onCancel, incodeParameters: d }), !0)
        );
    return (
        null != s &&
        ((0, a.mM)(
            async () => {
                let { default: e } = await Promise.all([n.e(300559), n.e(918024), n.e(324947)]).then(n.bind(n, 662558));
                return (t) => (0, i.jsx)(e, { webviewUrl: s, entryPoint: r, ...c, ...t });
            },
            { modalKey: A.SW, onCloseCallback: t, backdropStyle: f(r), Layer: l.Ay, dismissable: !1 },
        ),
        !0)
    );
}
function p(e, t) {
    (0, a.mM)(
        async () => {
            let { default: e } = await Promise.all([n.e(787813), n.e(409609)]).then(n.bind(n, 475376));
            return (t) => (0, i.jsx)(e, { ...t });
        },
        { modalKey: A.NC, backdropStyle: f(e), Layer: l.Ay, onCloseCallback: t },
    );
}
let m = {
    showAgeVerification: I,
    showAgeVerificationGetStartedModal: function (e) {
        let { onClose: t, entryPoint: r } = e;
        if (u(r)) {
            let e = o.default.getCurrentUser()?.ageVerificationStatus;
            function d() {
                s.h.dispatch({ type: "CLOSE_AGE_VERIFICATION_MODAL", status: e });
            }
            (s.h.dispatch({ type: "INITIATE_AGE_VERIFICATION" }),
                h({
                    entryPoint: r,
                    onClose: () => {
                        (d(), t?.());
                    },
                    onComplete: () => {},
                    onCancel: d,
                }));
            return;
        }
        (async () => {
            (await (0, E.L)(r))
                ? p(r, t)
                : (0, a.mM)(
                      async () => {
                          let { default: e } = await Promise.all([
                              n.e(32039),
                              n.e(454048),
                              n.e(257709),
                              n.e(253729),
                              n.e(637038),
                              n.e(774542),
                              n.e(748582),
                              n.e(87109),
                              n.e(404833),
                              n.e(107186),
                              n.e(252175),
                              n.e(65436),
                          ]).then(n.bind(n, 12247));
                          return (t) => (0, i.jsx)(e, { ...t, entryPoint: r });
                      },
                      { modalKey: A.NC, backdropStyle: f(r), Layer: l.Ay, onCloseCallback: t },
                  );
        })();
    },
    showManualReviewWebview: function (e, t) {
        return I({
            webviewUrl: e,
            verificationVendorName: A.XM.K_ID,
            entryPoint: d.q1.MANUAL_REVIEW,
            shouldShowExpressiveModal: !0,
            onComplete: () => {},
            onClose: t,
        });
    },
    showManualReviewDecidedTeenModal: function (e) {
        let { teenAgeRange: t, decidedPassed: r } = e;
        (0, a.mM)(
            async () => {
                let { default: e } = await Promise.all([n.e(787813), n.e(272647)]).then(n.bind(n, 986362));
                return (n) => (0, i.jsx)(e, { ...n, teenAgeRange: t, decidedPassed: r });
            },
            { modalKey: A.xO },
        );
    },
    showManualReviewPendingModal: function () {
        (0, a.mM)(
            async () => {
                let { default: e } = await Promise.all([n.e(787813), n.e(492758)]).then(n.bind(n, 174453));
                return (t) => (0, i.jsx)(e, { ...t });
            },
            { modalKey: A.v7 },
        );
    },
    showManualReviewFallbackModal: p,
    openUrl: function (e) {
        window.open(e, "_blank");
    },
};
