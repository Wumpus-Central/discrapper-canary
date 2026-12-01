n.d(t, { A: () => D });
var i = n(477900),
    s = n(582128),
    l = n(503698),
    r = n.n(l),
    a = n(935462),
    o = n(462824),
    c = n(315629),
    u = n(305866),
    d = n(566345),
    m = n(805251),
    E = n(534514),
    I = n(834730),
    f = n(821609),
    g = n(398590),
    h = n(523527),
    A = n(976860),
    p = n(129230),
    N = n(676279),
    _ = n(448645),
    C = n(739053),
    j = n(82498),
    y = n(77528),
    x = n(369805),
    S = n(728666),
    O = n(632150),
    b = n(792656),
    v = n(682901),
    T = n(652215),
    R = n(707328),
    L = n(792996),
    P = n(237790),
    M = n(592551);
function D(e) {
    let t,
        {
            title: n,
            description: l,
            analyticsLocationSection: D,
            upsellViewedTrackingData: w,
            onClose: k,
            onDisplay: U,
            onUpsellClicked: G,
            isEmojiPickerOverlay: F = !1,
            graphic: J,
            useNitroGradient: K = !1,
        } = e;
    s.useEffect(() => {
        (p.default.track(T.HAw.PREMIUM_UPSELL_VIEWED, w),
            (0, C.sq)(T.U7l.PREMIUM_UPSELL_VIEWED, w.location_stack, () =>
                (0, j.uq)(w.type, w.has_premium_stream_fps, w.has_premium_stream_resolution),
            ),
            U?.());
    }, [U, w]);
    let V = (0, y.V)(),
        H = s.useCallback(() => (0, _.LE)(V, v.pe.TIER_2) ?? L.intl.string(L.t.pj0XBN), [V]),
        B = (0, x.A)(v.pe.TIER_2),
        W = (0, S.O9)();
    t = F
        ? (0, N.TM)()
            ? "https://cdn.discordapp.com/assets/content/c0f100da7d39f5e84ae361150c05077f9ca94ea62d0f7dd086ba1aa8fe17ae68.mov"
            : "https://cdn.discordapp.com/assets/content/75e94ffcd07b3b84cdd4305c93b43b3c94bf3ae56ace551f59b8dba7f3616c1c.webm"
        : (0, N.TM)()
          ? "https://cdn.discordapp.com/assets/content/f1a56c8da8561a47006a76435c179b24321640c79e997c64a71ef7a84c960829.mov"
          : "https://cdn.discordapp.com/assets/content/c6188b952b5f1901da6986f4f06d690db24c805dfed5df35db3537ed5efb35a5.webm";
    let z = F || K ? "nitro-pink" : "green";
    return (0, i.jsxs)(i.Fragment, {
        children: [
            (0, i.jsx)(o.p, { onClick: k, isVisible: !0 }),
            (0, i.jsx)(c.h, {
                color: z,
                className: P.kL,
                children: (0, i.jsxs)(u.l, {
                    "aria-label": n,
                    className: P.r3,
                    children: [
                        (0, i.jsxs)("div", {
                            className: P.Qs,
                            children: [
                                (0, i.jsx)(a.s_, { "data-migration-pending": !0, onClick: k, className: P.b }),
                                (0, i.jsxs)("div", {
                                    className: P.hQ,
                                    children: [
                                        (0, i.jsx)("div", {
                                            className: M.headerGraphic,
                                            children:
                                                J ?? (0, i.jsx)(d.v, { type: "video", src: t, loop: !0, loopAt: 5 }),
                                        }),
                                        null != B && (0, i.jsx)(m.E, { type: { text: B }, variant: "primary" }),
                                        (0, i.jsx)(E.D, {
                                            className: r()(P.DD, { [P.GU]: null != B }),
                                            variant: "heading-xl/semibold",
                                            color: "text-strong",
                                            children: n,
                                        }),
                                        (0, i.jsx)(I.E, {
                                            variant: "body-md/medium",
                                            color: "text-subtle",
                                            className: P.rf,
                                            children: l,
                                        }),
                                    ],
                                }),
                                F &&
                                    W &&
                                    (0, i.jsx)("div", {
                                        className: P.Zr,
                                        children: (0, i.jsx)(O.A, { subtitle: L.intl.string(R.default.BkJYQ5) }),
                                    }),
                            ],
                        }),
                        (0, i.jsx)("div", {
                            className: P.qr,
                            children: (0, i.jsxs)("div", {
                                className: P.UD,
                                children: [
                                    (0, i.jsx)(f.$, {
                                        variant: "secondary",
                                        onClick: function () {
                                            (p.default.track(T.HAw.PREMIUM_PROMOTION_OPENED, {
                                                location_section: D,
                                                location_object: T.ZSU.NAVIGATION_LINK,
                                            }),
                                                G?.(),
                                                (0, h.A)(),
                                                k(),
                                                (0, g.jH)(),
                                                (0, A.pX)(T.BVt.APPLICATION_STORE));
                                        },
                                        text: L.intl.string(L.t.ZnqyZ2),
                                        fullWidth: !0,
                                    }),
                                    (0, i.jsx)(b.A, {
                                        premiumModalAnalyticsLocation: { section: D, object: T.ZSU.BUTTON_CTA },
                                        subscriptionTier: v.pe.TIER_2,
                                        onClick: () => {
                                            (k(), G?.());
                                        },
                                        defaultTextOverride: H(),
                                        fullWidth: !0,
                                    }),
                                ],
                            }),
                        }),
                    ],
                }),
            }),
        ],
    });
}
