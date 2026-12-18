n.d(t, { A: () => k });
var l = n(477900),
    i = n(582128),
    s = n(503698),
    r = n.n(s),
    o = n(935462),
    a = n(462824),
    c = n(315629),
    u = n(305866),
    d = n(566345),
    m = n(805251),
    f = n(534514),
    g = n(834730),
    h = n(43990),
    E = n(398590),
    p = n(523527),
    I = n(976860),
    A = n(129230),
    y = n(676279),
    x = n(927578),
    S = n(694080),
    C = n(82498),
    _ = n(77528),
    j = n(369805),
    N = n(792656),
    v = n(682901),
    b = n(652215),
    R = n(146587),
    O = n(237790),
    T = n(592551);
function k(e) {
    let t,
        {
            title: n,
            description: s,
            analyticsLocationSection: k,
            upsellViewedTrackingData: L,
            onClose: P,
            onDisplay: w,
            onUpsellClicked: M,
            isEmojiPickerOverlay: D = !1,
            graphic: U,
            useNitroGradient: G = !1,
            fillsPanel: F = !1,
        } = e;
    i.useEffect(() => {
        (A.default.track(b.HAw.PREMIUM_UPSELL_VIEWED, L),
            (0, S.sq)(b.U7l.PREMIUM_UPSELL_VIEWED, L.location_stack, () =>
                (0, C.uq)(L.type, L.has_premium_stream_fps, L.has_premium_stream_resolution),
            ),
            w?.());
    }, [w, L]);
    let K = (0, _.V)(),
        J = i.useCallback(() => (0, x.LE)(K, v.pe.TIER_2) ?? R.intl.string(R.t.pj0XBN), [K]),
        H = (0, j.A)(v.pe.TIER_2);
    return (
        (t = D
            ? (0, y.TM)()
                ? "https://cdn.discordapp.com/assets/content/c0f100da7d39f5e84ae361150c05077f9ca94ea62d0f7dd086ba1aa8fe17ae68.mov"
                : "https://cdn.discordapp.com/assets/content/75e94ffcd07b3b84cdd4305c93b43b3c94bf3ae56ace551f59b8dba7f3616c1c.webm"
            : (0, y.TM)()
              ? "https://cdn.discordapp.com/assets/content/f1a56c8da8561a47006a76435c179b24321640c79e997c64a71ef7a84c960829.mov"
              : "https://cdn.discordapp.com/assets/content/c6188b952b5f1901da6986f4f06d690db24c805dfed5df35db3537ed5efb35a5.webm"),
        (0, l.jsxs)(l.Fragment, {
            children: [
                (0, l.jsx)(a.p, { onClick: P, isVisible: !0 }),
                (0, l.jsx)(c.h, {
                    color: D || G ? "nitro-pink" : "green",
                    className: r()(O.kL, { [O.Uz]: F }),
                    children: (0, l.jsxs)(u.l, {
                        "aria-label": n,
                        className: O.r3,
                        children: [
                            (0, l.jsxs)("div", {
                                className: O.Qs,
                                children: [
                                    (0, l.jsx)(o.s_, { "data-migration-pending": !0, onClick: P, className: O.b }),
                                    (0, l.jsxs)("div", {
                                        className: O.hQ,
                                        children: [
                                            (0, l.jsx)("div", {
                                                className: T.headerGraphic,
                                                children:
                                                    U ??
                                                    (0, l.jsx)(d.v, { type: "video", src: t, loop: !0, loopAt: 5 }),
                                            }),
                                            null != H && (0, l.jsx)(m.E, { type: { text: H }, variant: "primary" }),
                                            (0, l.jsx)(f.D, {
                                                className: r()(O.DD, { [O.GU]: null != H }),
                                                variant: "heading-xl/semibold",
                                                color: "text-strong",
                                                children: n,
                                            }),
                                            (0, l.jsx)(g.E, {
                                                variant: "body-md/medium",
                                                color: "text-subtle",
                                                className: O.rf,
                                                children: s,
                                            }),
                                        ],
                                    }),
                                ],
                            }),
                            (0, l.jsx)("div", {
                                className: O.qr,
                                children: (0, l.jsxs)("div", {
                                    className: O.UD,
                                    children: [
                                        (0, l.jsx)(h.$, {
                                            variant: "secondary",
                                            onClick: function () {
                                                (A.default.track(b.HAw.PREMIUM_PROMOTION_OPENED, {
                                                    location_section: k,
                                                    location_object: b.ZSU.NAVIGATION_LINK,
                                                }),
                                                    M?.(),
                                                    (0, p.A)(),
                                                    P(),
                                                    (0, E.jH)(),
                                                    (0, I.pX)(b.BVt.APPLICATION_STORE));
                                            },
                                            text: R.intl.string(R.t.ZnqyZ2),
                                            fullWidth: !0,
                                        }),
                                        (0, l.jsx)(N.A, {
                                            premiumModalAnalyticsLocation: { section: k, object: b.ZSU.BUTTON_CTA },
                                            subscriptionTier: v.pe.TIER_2,
                                            onClick: () => {
                                                (P(), M?.());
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
