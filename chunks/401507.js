n.d(t, { A: () => L });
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
    f = n(834730),
    I = n(821609),
    g = n(398590),
    h = n(523527),
    A = n(976860),
    p = n(129230),
    N = n(676279),
    _ = n(448645),
    C = n(694080),
    j = n(82498),
    y = n(77528),
    x = n(369805),
    S = n(792656),
    O = n(682901),
    b = n(652215),
    v = n(792996),
    T = n(237790),
    R = n(592551);
function L(e) {
    let t,
        {
            title: n,
            description: l,
            analyticsLocationSection: L,
            upsellViewedTrackingData: P,
            onClose: M,
            onDisplay: D,
            onUpsellClicked: w,
            isEmojiPickerOverlay: k = !1,
            graphic: U,
            useNitroGradient: G = !1,
        } = e;
    s.useEffect(() => {
        (p.default.track(b.HAw.PREMIUM_UPSELL_VIEWED, P),
            (0, C.sq)(b.U7l.PREMIUM_UPSELL_VIEWED, P.location_stack, () =>
                (0, j.uq)(P.type, P.has_premium_stream_fps, P.has_premium_stream_resolution),
            ),
            D?.());
    }, [D, P]);
    let F = (0, y.V)(),
        J = s.useCallback(() => (0, _.LE)(F, O.pe.TIER_2) ?? v.intl.string(v.t.pj0XBN), [F]),
        K = (0, x.A)(O.pe.TIER_2);
    return (
        (t = k
            ? (0, N.TM)()
                ? "https://cdn.discordapp.com/assets/content/c0f100da7d39f5e84ae361150c05077f9ca94ea62d0f7dd086ba1aa8fe17ae68.mov"
                : "https://cdn.discordapp.com/assets/content/75e94ffcd07b3b84cdd4305c93b43b3c94bf3ae56ace551f59b8dba7f3616c1c.webm"
            : (0, N.TM)()
              ? "https://cdn.discordapp.com/assets/content/f1a56c8da8561a47006a76435c179b24321640c79e997c64a71ef7a84c960829.mov"
              : "https://cdn.discordapp.com/assets/content/c6188b952b5f1901da6986f4f06d690db24c805dfed5df35db3537ed5efb35a5.webm"),
        (0, i.jsxs)(i.Fragment, {
            children: [
                (0, i.jsx)(o.p, { onClick: M, isVisible: !0 }),
                (0, i.jsx)(c.h, {
                    color: k || G ? "nitro-pink" : "green",
                    className: T.kL,
                    children: (0, i.jsxs)(u.l, {
                        "aria-label": n,
                        className: T.r3,
                        children: [
                            (0, i.jsxs)("div", {
                                className: T.Qs,
                                children: [
                                    (0, i.jsx)(a.s_, { "data-migration-pending": !0, onClick: M, className: T.b }),
                                    (0, i.jsxs)("div", {
                                        className: T.hQ,
                                        children: [
                                            (0, i.jsx)("div", {
                                                className: R.headerGraphic,
                                                children:
                                                    U ??
                                                    (0, i.jsx)(d.v, { type: "video", src: t, loop: !0, loopAt: 5 }),
                                            }),
                                            null != K && (0, i.jsx)(m.E, { type: { text: K }, variant: "primary" }),
                                            (0, i.jsx)(E.D, {
                                                className: r()(T.DD, { [T.GU]: null != K }),
                                                variant: "heading-xl/semibold",
                                                color: "text-strong",
                                                children: n,
                                            }),
                                            (0, i.jsx)(f.E, {
                                                variant: "body-md/medium",
                                                color: "text-subtle",
                                                className: T.rf,
                                                children: l,
                                            }),
                                        ],
                                    }),
                                ],
                            }),
                            (0, i.jsx)("div", {
                                className: T.qr,
                                children: (0, i.jsxs)("div", {
                                    className: T.UD,
                                    children: [
                                        (0, i.jsx)(I.$, {
                                            variant: "secondary",
                                            onClick: function () {
                                                (p.default.track(b.HAw.PREMIUM_PROMOTION_OPENED, {
                                                    location_section: L,
                                                    location_object: b.ZSU.NAVIGATION_LINK,
                                                }),
                                                    w?.(),
                                                    (0, h.A)(),
                                                    M(),
                                                    (0, g.jH)(),
                                                    (0, A.pX)(b.BVt.APPLICATION_STORE));
                                            },
                                            text: v.intl.string(v.t.ZnqyZ2),
                                            fullWidth: !0,
                                        }),
                                        (0, i.jsx)(S.A, {
                                            premiumModalAnalyticsLocation: { section: L, object: b.ZSU.BUTTON_CTA },
                                            subscriptionTier: O.pe.TIER_2,
                                            onClick: () => {
                                                (M(), w?.());
                                            },
                                            defaultTextOverride: J(),
                                            fullWidth: !0,
                                        }),
                                    ],
                                }),
                            }),
                        ],
                    }),
                }),
            ],
        })
    );
}
