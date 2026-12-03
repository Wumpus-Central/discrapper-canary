n.d(t, { A: () => W });
var l = n(477900),
    i = n(582128),
    r = n(503698),
    s = n.n(r),
    a = n(14877),
    o = n(855986),
    u = n(866665),
    c = n(403581),
    d = n(834730),
    h = n(140735),
    m = n(793574),
    f = n(688810),
    p = n(135621),
    g = n(968969),
    x = n(287809),
    S = n(463057),
    E = n(192308),
    y = n(939249),
    C = n(404374),
    A = n(694080),
    I = n(82498),
    b = n(734057),
    v = n(309010),
    N = n(129230),
    T = n(331322),
    k = n(465794),
    j = n(326616),
    _ = n(652215),
    R = n(682901),
    w = n(792996),
    O = n(38134);
function M(e) {
    let { className: t, onLearnMore: n } = e,
        i = (0, j.A)({ location: "message_length_banner_cta", fallback: w.intl.string(w.t.pj0XBN) });
    return (0, l.jsx)("div", {
        className: s()(O.v, t),
        children: (0, l.jsxs)(T.B, {
            direction: "horizontal",
            align: "center",
            gap: 16,
            children: [
                (0, l.jsx)(d.E, {
                    variant: "body-sm/normal",
                    className: O.Q,
                    children: w.intl.format(w.t.dDIU0a, { onLearnMore: n }),
                }),
                (0, l.jsx)(k.A, {
                    size: "sm",
                    subscriptionTier: R.pe.TIER_2,
                    premiumModalAnalyticsLocation: { section: _.JJy.CHANNEL_TEXT_AREA },
                    buttonTextOverride: i,
                }),
            ],
        }),
    });
}
var P = n(845210);
function L() {
    (0, E.mM)(async () => {
        let { default: e } = await Promise.all([n.e(235257), n.e(66920)]).then(n.bind(n, 220763));
        return (t) => (0, l.jsx)(e, { ...t });
    });
}
function D(e) {
    let { className: t, iconOnly: n } = e,
        r = g.at.useConfig({ location: "message_length_composer_banner" }, { autoTrackExposure: !n }),
        a = (0, o.bG)([v.Ay, b.A], () => {
            let e = b.A.getChannel(v.Ay.getChannelId());
            return e?.isPrivate() ? _.liQ.DM_CHANNEL : _.liQ.GUILD_CHANNEL;
        }),
        { analyticsLocations: h } = (0, f.Ay)(m.A.PREMIUM_UPSELL);
    return (i.useEffect(() => {
        (N.default.track(_.HAw.PREMIUM_UPSELL_VIEWED, {
            type: "longer messages inline",
            location: { location_page: a, location_section: _.JJy.CHANNEL_TEXT_AREA },
            location_stack: h,
        }),
            (0, A.sq)(_.U7l.PREMIUM_UPSELL_VIEWED, h, () => (0, I.uq)("longer messages inline")));
    }, [a, h]),
    r && !n)
        ? (0, l.jsx)(M, { className: t, onLearnMore: L })
        : n
          ? (0, l.jsx)(y.D, {
                className: P.e7,
                onClick: () => L(),
                children: (0, l.jsx)(u.m, {
                    text: w.intl.string(w.t["+eFIjX"]),
                    position: "top",
                    children: (0, l.jsx)(c.NitroWheelIcon, { size: "md", color: "currentColor", className: P.M2 }),
                }),
            })
          : (0, l.jsxs)("div", {
                className: s()(P.zr, t),
                children: [
                    (0, l.jsx)(c.NitroWheelIcon, { size: "md", className: P.M2, color: C.k0.PREMIUM_TIER_2 }),
                    (0, l.jsx)(d.E, {
                        className: P.Qq,
                        variant: "body-sm/normal",
                        children: w.intl.format(w.t.BNAIBU, { onLearnMore: L }),
                    }),
                ],
            });
}
var U = n(263582),
    V = n(412028);
function W(e) {
    let { type: t, textValue: n, maxCharacterCount: i, showRemainingCharsAfterCount: r, className: E } = e,
        y = g.at.useConfig({ location: "message_length_composer_layout" }, { autoTrackExposure: !1 }),
        C = (0, o.bG)([x.default], () => S.Ay.canUseIncreasedMessageLength(x.default.getCurrentUser())),
        A = (0, p.A)(),
        I = i ?? A,
        b = r ?? i ?? A / 10,
        v = n.length,
        N = null != t.upsellLongMessages && (v ?? 0) > 2e3 && C,
        T = null != t.upsellLongMessages && !C,
        k = I - v,
        j = k > b;
    (0, a.$)({ currentLength: v, maxLength: I, message: w.intl.string(w.t.c2Jqed) });
    let _ =
            0 === k
                ? w.intl.string(w.t.tU6YQ7)
                : k > 0
                  ? w.intl.formatToPlainString(w.t.qH8uFW, { count: k })
                  : w.intl.string(w.t.YSRIqa),
        { analyticsLocations: R } = (0, f.Ay)(m.A.CHARACTER_COUNT),
        { isVisible: O } = (0, U.A)({ type: t, textValue: n, maxCharacterCount: i, showRemainingCharsAfterCount: r });
    if (!O) return null;
    let M = k >= 0;
    return (0, l.jsx)(f.f5, {
        value: R,
        children: (0, l.jsxs)("div", {
            className: s()(E, V.Dq, { [V.N4]: y && T && !j && !t.upsellLongMessages?.iconOnly }),
            children: [
                (0, l.jsxs)("div", {
                    className: V.SW,
                    children: [
                        N && M
                            ? (0, l.jsx)(u.m, {
                                  text: w.intl.formatToPlainString(w.t.vcvHa0, { maxLength: I }),
                                  position: "top",
                                  children: (0, l.jsx)(c.NitroWheelIcon, {
                                      size: "md",
                                      color: "currentColor",
                                      className: V.y,
                                  }),
                              })
                            : null,
                        j
                            ? null
                            : (0, l.jsx)(u.m, {
                                  text: _,
                                  position: "top",
                                  children: (0, l.jsx)(d.E, {
                                      variant: "body-sm/semibold",
                                      tabularNumbers: !0,
                                      "aria-hidden": !0,
                                      color: M ? "text-default" : "text-feedback-critical",
                                      children: k,
                                  }),
                              }),
                    ],
                }),
                (0, l.jsx)(h.A, { "aria-live": "polite", children: w.intl.format(w.t.qH8uFW, { count: k }) }),
                T && !j
                    ? (0, l.jsx)(D, { className: V.UX, iconOnly: t.upsellLongMessages?.iconOnly || !1, remaining: k })
                    : null,
            ],
        }),
    });
}
