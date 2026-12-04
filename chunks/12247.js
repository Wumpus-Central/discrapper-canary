a.d(t, { default: () => P });
var s = a(477900),
    l = a(582128),
    r = a(503698),
    n = a.n(r),
    i = a(115560),
    c = a(76573),
    o = a(991049),
    d = a(280645),
    u = a(952146),
    m = a(360669),
    h = a(530557),
    E = a(617020),
    v = a(331322),
    x = a(289873),
    g = a(683071),
    p = a(109112),
    f = a(939249),
    S = a(834730),
    _ = a(320448),
    A = a(975571),
    I = a(871309),
    j = a(171576),
    C = a(462714),
    b = a(36149),
    R = a(855986),
    y = a(945810),
    V = a(207913),
    N = a(393033);
let k = (0, y.mj)({
    kind: "user",
    name: "2026-08-show-expressive-modal-subtitle-alt",
    defaultConfig: { enabled: !1 },
    variations: { 1: { enabled: !0 } },
});
var M = a(645769),
    w = a(787301),
    G = a(750481);
let L = function (e) {
    let { icon: t, size: a = 24 } = e;
    return (0, s.jsx)("svg", {
        width: a,
        height: a,
        viewBox: "0 0 24 24",
        fill: "currentColor",
        "aria-hidden": !0,
        children: t.paths.map((e) => (0, s.jsx)("path", { d: e.d, fillRule: e.fillRule, clipRule: e.fillRule }, e.d)),
    });
};
var T = a(40449),
    B = a(652215),
    O = a(46742),
    U = a(792996),
    D = a(126106);
let P = function (e) {
    let t,
        a,
        r,
        { transitionState: y, entryPoint: P, onComplete: z, onClose: W, dismissable: F } = e,
        {
            loading: X,
            error: K,
            methods: Y,
            footerMessage: $,
            outageBannerMessage: q,
            refetch: H,
        } = (function () {
            let [e, t] = l.useState(() => w.A.methodsV2 ?? []),
                [a, s] = l.useState(() => w.A.methodsV2FooterMessage),
                [r, n] = l.useState(() => w.A.methodsV2OutageBannerMessage),
                [i, c] = l.useState(() => null == w.A.methodsV2),
                [o, d] = l.useState(!1),
                u = l.useRef(!0),
                m = l.useCallback(async (e) => {
                    let a = w.A.methodsV2;
                    if (!e && null != a) {
                        (t(a), s(w.A.methodsV2FooterMessage), n(w.A.methodsV2OutageBannerMessage), c(!1), d(!1));
                        return;
                    }
                    (c(!0), d(!1));
                    try {
                        let e = await (0, M.X)();
                        u.current && (t(e.methods), s(e.footerMessage), n(e.outageBannerMessage));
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
                    footerMessage: a,
                    outageBannerMessage: r,
                    refetch: l.useCallback(() => {
                        m(!0);
                    }, [m]),
                }
            );
        })(),
        Z = (0, C.Z)(Y),
        Q = Z.length > 0,
        J = l.useCallback(() => {
            (z?.(), W());
        }, [z, W]),
        { initiateAgeVerificationV2: ee } = (0, G.N)({ onComplete: J, entryPoint: P, onMethodUnavailable: H }),
        et = l.useRef(!1),
        [ea, es] = l.useState(null),
        el = null != ea,
        er = l.useMemo(() => (0, i.A)(), []),
        en =
            ((t = (0, N.W$)()),
            (a = (0, R.bG)([V.A], () => V.A.getShowExpressiveModalSubtitleAlt())),
            (r = k.useConfig({ location: "age_verification_expressive_v2_modal" }).enabled),
            t ? a : r);
    l.useEffect(() => {
        (0, j.Bs)(er, j.WU.EXPRESSIVE_V2, P);
    }, [er, P]);
    let ei = l.useCallback(
        async (e, t) => {
            if (!et.current) {
                ((0, j.St)(er, j.WU.EXPRESSIVE_V2, j._7.METHOD_SELECT, e.method), (et.current = !0), es(t));
                try {
                    await ee(e);
                } finally {
                    ((et.current = !1), es(null));
                }
            }
        },
        [ee, er],
    );
    return (0, s.jsxs)(E.k, {
        transitionState: y,
        onClose: W,
        gradientColor: "blue",
        dismissable: F,
        graphic: {
            type: "image",
            src: "https://cdn.discordapp.com/assets/content/78be134dd5dcecb7d0b26e1aead0c61f79a95c93893a4acc82c9828c87d2165a.svg",
            aspectRatio: "21/9",
        },
        title: (0, b.ST)(P, !0),
        subtitle: (0, b.mK)(
            P,
            () => {
                (I.A.openUrl(A.A.getArticleURL(B.MVz.AGE_VERIFICATION_LEARN_MORE)),
                    (0, j.St)(er, j.WU.EXPRESSIVE_V2, j._7.LEARN_MORE));
            },
            void 0,
            en
                ? () => {
                      (I.A.openUrl(T.zS), (0, j.St)(er, j.WU.EXPRESSIVE_V2, j._7.TRUSTED_PROVIDERS));
                  }
                : void 0,
            !0,
        ),
        children: [
            (0, s.jsx)("div", { "data-expressive-v2-graphic": !0, hidden: !0 }),
            X && (0, s.jsx)(v.B, { direction: "vertical", align: "center", children: (0, s.jsx)(x.y, {}) }),
            !X &&
                Q &&
                null != q &&
                (0, s.jsx)("div", {
                    className: D.Ih,
                    children: (0, s.jsx)(g.w, { type: "warning", message: q, role: "status" }),
                }),
            !X &&
                !Q &&
                (0, s.jsx)(g.w, {
                    type: "critical",
                    message: U.intl.string(K ? O.default.Bkmk4Y : O.default.cR6336),
                    role: "alert",
                    action: { text: U.intl.string(O.default.hDvmYP), onClick: H },
                }),
            Q &&
                (0, s.jsx)(v.B, {
                    direction: "vertical",
                    gap: 8,
                    children: Z.map((e) => {
                        let t,
                            a = (function (e) {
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
                            null != a
                                ? (0, s.jsx)(a, { size: "md", color: "var(--text-strong)" })
                                : null != e.icon
                                  ? (0, s.jsx)(L, { icon: e.icon })
                                  : (0, s.jsx)(p.UnknownGameIcon, { size: "md", color: "var(--text-strong)" });
                        let l = `${e.method}-${e.vendor}`,
                            r = ea === l;
                        return (0, s.jsxs)(
                            f.D,
                            {
                                className: n()(D.kZ, { [D.w1]: el }),
                                "aria-busy": r,
                                "aria-disabled": el,
                                onClick: el ? void 0 : () => ei(e, l),
                                children: [
                                    (0, s.jsx)("div", { className: D.zc, children: t }),
                                    (0, s.jsxs)("div", {
                                        className: D.Qq,
                                        children: [
                                            (0, s.jsx)(S.E, {
                                                variant: "body-md/normal",
                                                color: "text-strong",
                                                children: e.title,
                                            }),
                                            (0, s.jsx)("div", {
                                                className: D.h_,
                                                children: (0, s.jsx)(S.E, {
                                                    variant: "body-sm/normal",
                                                    color: "text-muted",
                                                    children: e.description,
                                                }),
                                            }),
                                            null != e.providedBy &&
                                                (0, s.jsx)("div", {
                                                    className: D.Vp,
                                                    children: (0, s.jsx)(S.E, {
                                                        variant: "body-sm/normal",
                                                        color: "text-muted",
                                                        children: e.providedBy,
                                                    }),
                                                }),
                                        ],
                                    }),
                                    r
                                        ? (0, s.jsx)(x.y, { type: x.t.SPINNING_CIRCLE_SIMPLE, className: D.wt })
                                        : (0, s.jsx)(_.ChevronSmallRightIcon, { size: "refresh_sm", className: D.ai }),
                                ],
                            },
                            l,
                        );
                    }),
                }),
            !X &&
                Q &&
                null != $ &&
                (0, s.jsx)("div", {
                    className: D.qr,
                    children: (0, s.jsx)(S.E, { variant: "body-sm/normal", color: "text-muted", children: $ }),
                }),
        ],
    });
};
