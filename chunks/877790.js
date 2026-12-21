a.d(t, { default: () => el });
var n = a(477900),
    i = a(582128),
    l = a(503698),
    r = a.n(l),
    s = a(115560),
    o = a(76573),
    c = a(991049),
    u = a(280645),
    d = a(952146),
    h = a(360669),
    m = a(530557),
    E = a(617020),
    f = a(331322),
    _ = a(289873),
    I = a(683071),
    A = a(109112),
    v = a(939249),
    g = a(834730),
    x = a(320448),
    C = a(975571),
    R = a(478835),
    S = a(171576),
    p = a(462714),
    b = a(36149),
    V = a(855986),
    w = a(945810),
    T = a(207913),
    N = a(393033);
let O = (0, w.mj)({
    kind: "user",
    name: "2026-08-show-expressive-modal-subtitle-alt",
    defaultConfig: { enabled: !1 },
    variations: { 1: { enabled: !0 } },
});
var j = a(645769),
    y = a(787301),
    G = a(73153),
    M = a(440121),
    k = a(287809),
    D = a(620632),
    L = a(110322),
    B = a(146587);
let F = 0,
    U = null,
    P = new Set(),
    W = ["WINDOW_FOCUS", "WINDOW_VISIBILITY_CHANGE", "APP_STATE_UPDATE"];
function q() {
    P.forEach((e) => e());
}
function z() {
    return (
        !(0 === F || F > Date.now()) &&
        ((F = 0), null != U && (clearTimeout(U), (U = null)), W.forEach((e) => G.h.unsubscribe(e, X)), !0)
    );
}
function X() {
    z() && q();
}
function H() {
    return (z() && queueMicrotask(q), F > Date.now());
}
function Y(e) {
    return (
        P.add(e),
        () => {
            P.delete(e);
        }
    );
}
function K() {
    return i.useSyncExternalStore(Y, H);
}
let $ = (0, w.mj)({
    kind: "user",
    name: "2026-12-age-verification-rate-limit-ux",
    defaultConfig: { enabled: !1 },
    variations: { 1: { enabled: !0 } },
});
var Q = a(295972),
    Z = a(652215),
    J = a(835002);
function ee() {
    M.A.showFailedToast(J.OB.AGE_VERIFICATION_ERROR, B.intl.formatToPlainString(L.default.XtOb8Q, {}));
}
function et() {
    return K() ? (0, n.jsx)(I.w, { type: "warning", message: B.intl.string(L.default.ltj4So), role: "status" }) : null;
}
let ea = function (e) {
    let { icon: t, size: a = 24 } = e;
    return (0, n.jsx)("svg", {
        width: a,
        height: a,
        viewBox: "0 0 24 24",
        fill: "currentColor",
        "aria-hidden": !0,
        children: t.paths.map((e) => (0, n.jsx)("path", { d: e.d, fillRule: e.fillRule, clipRule: e.fillRule }, e.d)),
    });
};
var en = a(40449),
    ei = a(126106);
let el = function (e) {
    let t,
        a,
        l,
        { transitionState: w, entryPoint: P, onComplete: Y, onClose: el, dismissable: er } = e,
        {
            loading: es,
            error: eo,
            methods: ec,
            footerMessage: eu,
            outageBannerMessage: ed,
            refetch: eh,
        } = (function () {
            let [e, t] = i.useState(() => y.A.methodsV2 ?? []),
                [a, n] = i.useState(() => y.A.methodsV2FooterMessage),
                [l, r] = i.useState(() => y.A.methodsV2OutageBannerMessage),
                [s, o] = i.useState(() => null == y.A.methodsV2),
                [c, u] = i.useState(!1),
                d = i.useRef(!0),
                h = i.useCallback(async (e) => {
                    let a = y.A.methodsV2;
                    if (!e && null != a) {
                        (t(a), n(y.A.methodsV2FooterMessage), r(y.A.methodsV2OutageBannerMessage), o(!1), u(!1));
                        return;
                    }
                    (o(!0), u(!1));
                    try {
                        let e = await (0, j.X)();
                        d.current && (t(e.methods), n(e.footerMessage), r(e.outageBannerMessage));
                    } catch {
                        d.current && u(!0);
                    } finally {
                        d.current && o(!1);
                    }
                }, []);
            return (
                i.useEffect(
                    () => (
                        (d.current = !0),
                        h(!1),
                        () => {
                            d.current = !1;
                        }
                    ),
                    [h],
                ),
                {
                    loading: s,
                    error: c,
                    methods: e,
                    footerMessage: a,
                    outageBannerMessage: l,
                    refetch: i.useCallback(() => {
                        h(!0);
                    }, [h]),
                }
            );
        })(),
        em = (0, p.Z)(ec),
        eE = em.length > 0,
        { rateLimited: ef, initiateAgeVerificationV2: e_ } = (function (e) {
            let { onComplete: t, entryPoint: a, onMethodUnavailable: n } = e,
                {
                    loading: l,
                    rateLimited: r,
                    startVerification: s,
                } = (function (e) {
                    let { onComplete: t, entryPoint: a, shouldShowExpressiveModal: n = !1, onMethodUnavailable: l } = e,
                        [r, s] = i.useState(!1),
                        o = K(),
                        c = (0, V.bG)([k.default], () => k.default.getCurrentUser()),
                        { current: u } = i.useRef(c?.ageVerificationStatus),
                        d = i.useCallback(() => {
                            G.h.dispatch({ type: "CLOSE_AGE_VERIFICATION_MODAL", status: u });
                        }, [u]);
                    return {
                        loading: r,
                        rateLimited: o,
                        startVerification: i.useCallback(
                            async (e, i) => {
                                if (H()) return void ee();
                                s(!0);
                                try {
                                    G.h.dispatch({ type: "INITIATE_AGE_VERIFICATION" });
                                    let l = await e(),
                                        r = R.A.showAgeVerification({
                                            method: i?.method,
                                            externalWindow: i?.externalWindow,
                                            webviewUrl: l.verification_webview_url,
                                            verificationRequestId: l.verification_request_id,
                                            verificationVendorName: l.verification_vendor_name,
                                            incodeParameters: l.incode_parameters,
                                            onComplete: t,
                                            onClose: d,
                                            onCancel: d,
                                            entryPoint: a,
                                            shouldShowExpressiveModal: n,
                                        });
                                    !1 === r && (M.A.showFailedToast(J.OB.AGE_VERIFICATION_ERROR), d());
                                } catch (t) {
                                    d();
                                    let e = (function (e) {
                                        let { status: t, headers: a, body: n } = e ?? {};
                                        return 429 === t ? ((0, D.mu)(a, n) ?? null) : null;
                                    })(t);
                                    null != e &&
                                    !(0, N.qn)() &&
                                    $.getConfig({ location: "age_verification_rate_limit" }).enabled
                                        ? (!(function (e) {
                                              let t = Date.now() + 1e3 * e;
                                              if (t <= F) return;
                                              let a = 0 !== F;
                                              ((F = t),
                                                  (function e() {
                                                      (null != U && clearTimeout(U),
                                                          (U = setTimeout(
                                                              () => {
                                                                  ((U = null), z() ? q() : 0 !== F && e());
                                                              },
                                                              Math.max(0, F - Date.now()),
                                                          )));
                                                  })(),
                                                  a || W.forEach((e) => G.h.subscribe(e, X)),
                                                  q());
                                          })(e),
                                          ee())
                                        : null != l && t?.body?.code === Z.t02.AGE_VERIFICATION_METHOD_UNAVAILABLE
                                          ? (M.A.showFailedToast(J.OB.AGE_VERIFICATION_METHOD_UNAVAILABLE), l())
                                          : M.A.showFailedToast(J.OB.AGE_VERIFICATION_ERROR);
                                } finally {
                                    s(!1);
                                }
                            },
                            [t, d, n, a, l],
                        ),
                    };
                })({ onComplete: t, entryPoint: a, shouldShowExpressiveModal: !0, onMethodUnavailable: n });
            return {
                loading: l,
                rateLimited: r,
                initiateAgeVerificationV2: i.useCallback((e) => s(() => (0, Q.en)(e.method, e.vendor), e), [s]),
            };
        })({
            onComplete: i.useCallback(() => {
                (Y?.(), el());
            }, [Y, el]),
            entryPoint: P,
            onMethodUnavailable: eh,
        }),
        eI = i.useRef(!1),
        [eA, ev] = i.useState(null),
        eg = null != eA || ef,
        ex = i.useMemo(() => (0, s.A)(), []),
        eC =
            ((t = (0, N.W$)()),
            (a = (0, V.bG)([T.A], () => T.A.getShowExpressiveModalSubtitleAlt())),
            (l = O.useConfig({ location: "age_verification_expressive_v2_modal" }).enabled),
            t ? a : l);
    i.useEffect(() => {
        (0, S.Bs)(ex, S.WU.EXPRESSIVE_V2, P);
    }, [ex, P]);
    let eR = i.useCallback(
        async (e, t) => {
            if (!eI.current) {
                ((0, S.St)(ex, S.WU.EXPRESSIVE_V2, S._7.METHOD_SELECT, e.method), (eI.current = !0), ev(t));
                try {
                    await e_(e);
                } finally {
                    ((eI.current = !1), ev(null));
                }
            }
        },
        [e_, ex],
    );
    return (0, n.jsxs)(E.k, {
        transitionState: w,
        onClose: el,
        gradientColor: "blue",
        dismissable: er,
        graphic: {
            type: "image",
            src: "https://cdn.discordapp.com/assets/content/78be134dd5dcecb7d0b26e1aead0c61f79a95c93893a4acc82c9828c87d2165a.svg",
            aspectRatio: "21/9",
        },
        title: (0, b.ST)(P, !0),
        subtitle: (0, b.mK)(
            P,
            () => {
                (R.A.openUrl(C.A.getArticleURL(Z.MVz.AGE_VERIFICATION_LEARN_MORE)),
                    (0, S.St)(ex, S.WU.EXPRESSIVE_V2, S._7.LEARN_MORE));
            },
            void 0,
            eC
                ? () => {
                      (R.A.openUrl(en.zS), (0, S.St)(ex, S.WU.EXPRESSIVE_V2, S._7.TRUSTED_PROVIDERS));
                  }
                : void 0,
            !0,
        ),
        children: [
            (0, n.jsx)("div", { "data-expressive-v2-graphic": !0, hidden: !0 }),
            es && (0, n.jsx)(f.B, { direction: "vertical", align: "center", children: (0, n.jsx)(_.y, {}) }),
            !es &&
                eE &&
                null != ed &&
                (0, n.jsx)("div", {
                    className: ei.Ih,
                    children: (0, n.jsx)(I.w, { type: "warning", message: ed, role: "status" }),
                }),
            ef && (0, n.jsx)("div", { className: ei.Ih, children: (0, n.jsx)(et, {}) }),
            !es &&
                !eE &&
                (0, n.jsx)(I.w, {
                    type: "critical",
                    message: B.intl.string(eo ? L.default.Bkmk4Y : L.default.cR6336),
                    role: "alert",
                    action: { text: B.intl.string(L.default.hDvmYP), onClick: eh },
                }),
            eE &&
                (0, n.jsx)(f.B, {
                    direction: "vertical",
                    gap: 8,
                    children: em.map((e) => {
                        let t,
                            a = (function (e) {
                                switch (e) {
                                    case o.mG.FACIAL_AGE_ESTIMATION:
                                        return c.VideoSelfieIcon;
                                    case o.mG.ID_SELFIE_MATCH:
                                        return u.IdCardIcon;
                                    case o.mG.GOOGLE_WALLET:
                                        return d.GoogleNeutralIcon;
                                    case o.mG.CREDIT_CARD:
                                        return h.CreditCardIcon;
                                    case o.mG.AGE_KEY:
                                        return m.KeyIcon;
                                    default:
                                        return;
                                }
                            })(e.method);
                        t =
                            null != a
                                ? (0, n.jsx)(a, { size: "md", color: "var(--text-strong)" })
                                : null != e.icon
                                  ? (0, n.jsx)(ea, { icon: e.icon })
                                  : (0, n.jsx)(A.UnknownGameIcon, { size: "md", color: "var(--text-strong)" });
                        let i = `${e.method}-${e.vendor}`,
                            l = eA === i;
                        return (0, n.jsxs)(
                            v.D,
                            {
                                className: r()(ei.kZ, { [ei.w1]: eg }),
                                "aria-busy": l,
                                "aria-disabled": eg,
                                onClick: eg ? void 0 : () => eR(e, i),
                                children: [
                                    (0, n.jsx)("div", { className: ei.zc, children: t }),
                                    (0, n.jsxs)("div", {
                                        className: ei.Qq,
                                        children: [
                                            (0, n.jsx)(g.E, {
                                                variant: "body-md/normal",
                                                color: "text-strong",
                                                children: e.title,
                                            }),
                                            (0, n.jsx)("div", {
                                                className: ei.h_,
                                                children: (0, n.jsx)(g.E, {
                                                    variant: "body-sm/normal",
                                                    color: "text-muted",
                                                    children: e.description,
                                                }),
                                            }),
                                            null != e.providedBy &&
                                                (0, n.jsx)("div", {
                                                    className: ei.Vp,
                                                    children: (0, n.jsx)(g.E, {
                                                        variant: "body-sm/normal",
                                                        color: "text-muted",
                                                        children: e.providedBy,
                                                    }),
                                                }),
                                        ],
                                    }),
                                    l
                                        ? (0, n.jsx)(_.y, { type: _.t.SPINNING_CIRCLE_SIMPLE, className: ei.wt })
                                        : (0, n.jsx)(x.ChevronSmallRightIcon, { size: "refresh_sm", className: ei.ai }),
                                ],
                            },
                            i,
                        );
                    }),
                }),
            !es &&
                eE &&
                null != eu &&
                (0, n.jsx)("div", {
                    className: ei.qr,
                    children: (0, n.jsx)(g.E, { variant: "body-sm/normal", color: "text-muted", children: eu }),
                }),
        ],
    });
};
