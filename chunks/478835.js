n.d(t, { A: () => m });
var i = n(477900);
n(582128);
var r = n(892491),
    a = n(192308),
    s = n(73153),
    l = n(80556),
    o = n(287809),
    d = n(171576);
let u = (0, n(945810).mj)({
    kind: "user",
    name: "2026-06-age-verification-incode",
    defaultConfig: { enabled: !1 },
    variations: { 1: { enabled: !0 } },
});
function c(e) {
    return u.getConfig({ location: e }).enabled;
}
var _ = n(36149),
    E = n(895595),
    f = n(40449);
function A(e) {
    if (null != e) return (0, _.Sr)(e) ? r.F.LIGHTBOX : void 0;
}
function h(e) {
    var t;
    let { entryPoint: r, onClose: s, onComplete: o, onCancel: d, incodeParameters: u } = e,
        c = (t = u?.method) === f.VF.FACIAL_AGE_ESTIMATION || t === f.VF.ID_VERIFICATION ? u.method : null,
        _ =
            null != u && null != c
                ? {
                      apiUrl: u.api_url,
                      sessionToken: u.session_token,
                      consentId: u.consent_id,
                      interviewId: u.interview_id,
                  }
                : null;
    (0, a.mM)(
        async () => {
            let { default: e } = await Promise.all([
                n.e(877556),
                n.e(553588),
                n.e(168267),
                n.e(201596),
                n.e(871220),
                n.e(728431),
                n.e(300559),
                n.e(371583),
                n.e(600607),
                n.e(384794),
                n.e(87109),
                n.e(88470),
            ]).then(n.bind(n, 311360));
            return (t) =>
                null != _ && null != c
                    ? (0, i.jsx)(e, {
                          initialSession: _,
                          initialMethod: c,
                          entryPoint: r,
                          onComplete: o,
                          onCancel: d,
                          ...t,
                      })
                    : (0, i.jsx)(e, { pickerMode: !0, entryPoint: r, onComplete: o, onCancel: d, ...t });
        },
        { modalKey: f.SW, onCloseCallback: s, backdropStyle: A(r), Layer: l.Ay },
    );
}
function I(e) {
    let { onClose: t, entryPoint: r, webviewUrl: s, verificationVendorName: o, incodeParameters: d, ...u } = e;
    if (o === f.XM.INCODE && c(r))
        return (
            !!(
                null != d &&
                ["api_url", "session_token", "interview_id", "consent_id"].every(
                    (e) => "string" == typeof d[e] && d[e].length > 0,
                )
            ) &&
            (h({ entryPoint: r, onClose: t, onComplete: u.onComplete, onCancel: u.onCancel, incodeParameters: d }), !0)
        );
    return (
        null != s &&
        ((0, a.mM)(
            async () => {
                let { default: e } = await Promise.all([n.e(300559), n.e(918024), n.e(324947)]).then(n.bind(n, 662558));
                return (t) => (0, i.jsx)(e, { webviewUrl: s, entryPoint: r, ...u, ...t });
            },
            { modalKey: f.SW, onCloseCallback: t, backdropStyle: A(r), Layer: l.Ay, dismissable: !1 },
        ),
        !0)
    );
}
function p(e, t) {
    (0, a.mM)(
        async () => {
            let { default: e } = await Promise.all([n.e(831085), n.e(409609)]).then(n.bind(n, 475376));
            return (t) => (0, i.jsx)(e, { ...t });
        },
        { modalKey: f.NC, backdropStyle: A(e), Layer: l.Ay, onCloseCallback: t },
    );
}
let m = {
    showAgeVerification: I,
    showAgeVerificationGetStartedModal: function (e) {
        let { onClose: t, entryPoint: r } = e;
        if (c(r)) {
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
                              n.e(637038),
                              n.e(774542),
                              n.e(748582),
                              n.e(87109),
                              n.e(107186),
                              n.e(252175),
                              n.e(125395),
                          ]).then(n.bind(n, 877790));
                          return (t) => (0, i.jsx)(e, { ...t, entryPoint: r });
                      },
                      { modalKey: f.NC, backdropStyle: A(r), Layer: l.Ay, onCloseCallback: t },
                  );
        })();
    },
    showManualReviewWebview: function (e, t) {
        return I({
            webviewUrl: e,
            verificationVendorName: f.XM.K_ID,
            entryPoint: d.q1.MANUAL_REVIEW,
            onComplete: () => {},
            onClose: t,
        });
    },
    showManualReviewDecidedTeenModal: function (e) {
        let { teenAgeRange: t, decidedPassed: r } = e;
        (0, a.mM)(
            async () => {
                let { default: e } = await Promise.all([n.e(831085), n.e(272647)]).then(n.bind(n, 986362));
                return (n) => (0, i.jsx)(e, { ...n, teenAgeRange: t, decidedPassed: r });
            },
            { modalKey: f.xO },
        );
    },
    showManualReviewPendingModal: function () {
        (0, a.mM)(
            async () => {
                let { default: e } = await Promise.all([n.e(831085), n.e(492758)]).then(n.bind(n, 174453));
                return (t) => (0, i.jsx)(e, { ...t });
            },
            { modalKey: f.v7 },
        );
    },
    showManualReviewFallbackModal: p,
    openUrl: function (e) {
        window.open(e, "_blank");
    },
};
