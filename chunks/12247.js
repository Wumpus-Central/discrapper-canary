s.d(t, { default: () => z });
var a = s(477900),
    l = s(582128),
    r = s(503698),
    n = s.n(r),
    i = s(115560),
    c = s(76573),
    o = s(991049),
    d = s(280645),
    u = s(952146),
    m = s(360669),
    h = s(530557),
    E = s(617020),
    v = s(331322),
    x = s(289873),
    g = s(683071),
    p = s(109112),
    f = s(939249),
    S = s(834730),
    _ = s(320448),
    j = s(975571),
    A = s(871309),
    I = s(171576),
    C = s(462714),
    b = s(36149),
    R = s(855986),
    y = s(945810),
    V = s(207913),
    N = s(393033);
let k = (0, y.mj)({
    kind: "user",
    name: "2026-08-show-expressive-modal-subtitle-alt",
    defaultConfig: { enabled: !1 },
    variations: { 1: { enabled: !0 } },
});
var M = s(645769),
    w = s(787301),
    G = s(40693),
    L = s(442596);
let T = function (e) {
    let { icon: t, size: s = 24 } = e;
    return (0, a.jsx)("svg", {
        width: s,
        height: s,
        viewBox: "0 0 24 24",
        fill: "currentColor",
        "aria-hidden": !0,
        children: t.paths.map((e) => (0, a.jsx)("path", { d: e.d, fillRule: e.fillRule, clipRule: e.fillRule }, e.d)),
    });
};
var B = s(40449),
    O = s(652215),
    U = s(46742),
    D = s(792996),
    P = s(126106);
let z = function (e) {
    let t,
        s,
        r,
        { transitionState: y, entryPoint: z, onComplete: W, onClose: F, dismissable: X } = e,
        {
            loading: K,
            error: Y,
            methods: $,
            footerMessage: q,
            outageBannerMessage: H,
            refetch: Z,
        } = (function () {
            let [e, t] = l.useState(() => w.A.methodsV2 ?? []),
                [s, a] = l.useState(() => w.A.methodsV2FooterMessage),
                [r, n] = l.useState(() => w.A.methodsV2OutageBannerMessage),
                [i, c] = l.useState(() => null == w.A.methodsV2),
                [o, d] = l.useState(!1),
                u = l.useRef(!0),
                m = l.useCallback(async (e) => {
                    let s = w.A.methodsV2;
                    if (!e && null != s) {
                        (t(s), a(w.A.methodsV2FooterMessage), n(w.A.methodsV2OutageBannerMessage), c(!1), d(!1));
                        return;
                    }
                    (c(!0), d(!1));
                    try {
                        let e = await (0, M.X)();
                        u.current && (t(e.methods), a(e.footerMessage), n(e.outageBannerMessage));
                    } catch {
                        u.current && d(!0);
                    } finally {
                        u.current && c(!1);
                    }
                }, []);
            return (
                l.useEffect(
                    () => (
                        (u.current = !0),
                        m(!1),
                        () => {
                            u.current = !1;
                        }
                    ),
                    [m],
                ),
                {
                    loading: i,
                    error: o,
                    methods: e,
                    footerMessage: s,
                    outageBannerMessage: r,
                    refetch: l.useCallback(() => {
                        m(!0);
                    }, [m]),
                }
            );
        })(),
        Q = (0, C.Z)($),
        J = Q.length > 0,
        ee = l.useCallback(() => {
            (W?.(), F());
        }, [W, F]),
        { rateLimited: et, initiateAgeVerificationV2: es } = (0, G.N)({
            onComplete: ee,
            entryPoint: z,
            onMethodUnavailable: Z,
        }),
        ea = l.useRef(!1),
        [el, er] = l.useState(null),
        en = null != el || et,
        ei = l.useMemo(() => (0, i.A)(), []),
        ec =
            ((t = (0, N.W$)()),
            (s = (0, R.bG)([V.A], () => V.A.getShowExpressiveModalSubtitleAlt())),
            (r = k.useConfig({ location: "age_verification_expressive_v2_modal" }).enabled),
            t ? s : r);
    l.useEffect(() => {
        (0, I.Bs)(ei, I.WU.EXPRESSIVE_V2, z);
    }, [ei, z]);
    let eo = l.useCallback(
        async (e, t) => {
            if (!ea.current) {
                ((0, I.St)(ei, I.WU.EXPRESSIVE_V2, I._7.METHOD_SELECT, e.method), (ea.current = !0), er(t));
                try {
                    await es(e);
                } finally {
                    ((ea.current = !1), er(null));
                }
            }
        },
        [es, ei],
    );
    return (0, a.jsxs)(E.k, {
        transitionState: y,
        onClose: F,
        gradientColor: "blue",
        dismissable: X,
        graphic: {
            type: "image",
            src: "https://cdn.discordapp.com/assets/content/78be134dd5dcecb7d0b26e1aead0c61f79a95c93893a4acc82c9828c87d2165a.svg",
            aspectRatio: "21/9",
        },
        title: (0, b.ST)(z, !0),
        subtitle: (0, b.mK)(
            z,
            () => {
                (A.A.openUrl(j.A.getArticleURL(O.MVz.AGE_VERIFICATION_LEARN_MORE)),
                    (0, I.St)(ei, I.WU.EXPRESSIVE_V2, I._7.LEARN_MORE));
            },
            void 0,
            ec
                ? () => {
                      (A.A.openUrl(B.zS), (0, I.St)(ei, I.WU.EXPRESSIVE_V2, I._7.TRUSTED_PROVIDERS));
                  }
                : void 0,
            !0,
        ),
        children: [
            (0, a.jsx)("div", { "data-expressive-v2-graphic": !0, hidden: !0 }),
            K && (0, a.jsx)(v.B, { direction: "vertical", align: "center", children: (0, a.jsx)(x.y, {}) }),
            !K &&
                J &&
                null != H &&
                (0, a.jsx)("div", {
                    className: P.Ih,
                    children: (0, a.jsx)(g.w, { type: "warning", message: H, role: "status" }),
                }),
            et && (0, a.jsx)("div", { className: P.Ih, children: (0, a.jsx)(L.A, {}) }),
            !K &&
                !J &&
                (0, a.jsx)(g.w, {
                    type: "critical",
                    message: D.intl.string(Y ? U.default.Bkmk4Y : U.default.cR6336),
                    role: "alert",
                    action: { text: D.intl.string(U.default.hDvmYP), onClick: Z },
                }),
            J &&
                (0, a.jsx)(v.B, {
                    direction: "vertical",
                    gap: 8,
                    children: Q.map((e) => {
                        let t,
                            s = (function (e) {
                                switch (e) {
                                    case c.mG.FACIAL_AGE_ESTIMATION:
                                        return o.VideoSelfieIcon;
                                    case c.mG.ID_SELFIE_MATCH:
                                        return d.IdCardIcon;
                                    case c.mG.GOOGLE_WALLET:
                                        return u.GoogleNeutralIcon;
                                    case c.mG.CREDIT_CARD:
                                        return m.CreditCardIcon;
                                    case c.mG.AGE_KEY:
                                        return h.KeyIcon;
                                    default:
                                        return;
                                }
                            })(e.method);
                        t =
                            null != s
                                ? (0, a.jsx)(s, { size: "md", color: "var(--text-strong)" })
                                : null != e.icon
                                  ? (0, a.jsx)(T, { icon: e.icon })
                                  : (0, a.jsx)(p.UnknownGameIcon, { size: "md", color: "var(--text-strong)" });
                        let l = `${e.method}-${e.vendor}`,
                            r = el === l;
                        return (0, a.jsxs)(
                            f.D,
                            {
                                className: n()(P.kZ, { [P.w1]: en }),
                                "aria-busy": r,
                                "aria-disabled": en,
                                onClick: en ? void 0 : () => eo(e, l),
                                children: [
                                    (0, a.jsx)("div", { className: P.zc, children: t }),
                                    (0, a.jsxs)("div", {
                                        className: P.Qq,
                                        children: [
                                            (0, a.jsx)(S.E, {
                                                variant: "body-md/normal",
                                                color: "text-strong",
                                                children: e.title,
                                            }),
                                            (0, a.jsx)("div", {
                                                className: P.h_,
                                                children: (0, a.jsx)(S.E, {
                                                    variant: "body-sm/normal",
                                                    color: "text-muted",
                                                    children: e.description,
                                                }),
                                            }),
                                            null != e.providedBy &&
                                                (0, a.jsx)("div", {
                                                    className: P.Vp,
                                                    children: (0, a.jsx)(S.E, {
                                                        variant: "body-sm/normal",
                                                        color: "text-muted",
                                                        children: e.providedBy,
                                                    }),
                                                }),
                                        ],
                                    }),
                                    r
                                        ? (0, a.jsx)(x.y, { type: x.t.SPINNING_CIRCLE_SIMPLE, className: P.wt })
                                        : (0, a.jsx)(_.ChevronSmallRightIcon, { size: "refresh_sm", className: P.ai }),
                                ],
                            },
                            l,
                        );
                    }),
                }),
            !K &&
                J &&
                null != q &&
                (0, a.jsx)("div", {
                    className: P.qr,
                    children: (0, a.jsx)(S.E, { variant: "body-sm/normal", color: "text-muted", children: q }),
                }),
        ],
    });
};
