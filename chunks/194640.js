n.d(t, { A: () => F });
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
    S = n(448645),
    y = n(192308),
    E = n(939249),
    C = n(404374),
    A = n(694080),
    I = n(82498),
    b = n(734057),
    N = n(309010),
    v = n(129230),
    T = n(331322),
    k = n(465794),
    j = n(326616),
    _ = n(652215),
    R = n(682901),
    O = n(792996),
    w = n(38134);
function P(e) {
    let { className: t, onLearnMore: n } = e,
        i = (0, j.A)({ location: "message_length_banner_cta", fallback: O.intl.string(O.t.pj0XBN) });
    return (0, l.jsx)("div", {
        className: s()(w.v, t),
        children: (0, l.jsxs)(T.B, {
            direction: "horizontal",
            align: "center",
            gap: 16,
            children: [
                (0, l.jsx)(d.E, {
                    variant: "body-sm/normal",
                    className: w.Q,
                    children: O.intl.format(O.t.dDIU0a, { onLearnMore: n }),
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
var L = n(845210);
function M() {
    (0, y.mM)(async () => {
        let { default: e } = await Promise.all([n.e(235257), n.e(66920)]).then(n.bind(n, 220763));
        return (t) => (0, l.jsx)(e, { ...t });
    });
}
function D(e) {
    let { className: t, iconOnly: n } = e,
        r = g.at.useConfig({ location: "message_length_composer_banner" }, { autoTrackExposure: !n }),
        a = (0, o.bG)([N.Ay, b.A], () => {
            let e = b.A.getChannel(N.Ay.getChannelId());
            return e?.isPrivate() ? _.liQ.DM_CHANNEL : _.liQ.GUILD_CHANNEL;
        }),
        { analyticsLocations: h } = (0, f.Ay)(m.A.PREMIUM_UPSELL);
    return (i.useEffect(() => {
        (v.default.track(_.HAw.PREMIUM_UPSELL_VIEWED, {
            type: "longer messages inline",
            location: { location_page: a, location_section: _.JJy.CHANNEL_TEXT_AREA },
            location_stack: h,
        }),
            (0, A.sq)(_.U7l.PREMIUM_UPSELL_VIEWED, h, () => (0, I.uq)("longer messages inline")));
    }, [a, h]),
    r && !n)
        ? (0, l.jsx)(P, { className: t, onLearnMore: M })
        : n
          ? (0, l.jsx)(E.D, {
                className: L.e7,
                onClick: () => M(),
                children: (0, l.jsx)(u.m, {
                    text: O.intl.string(O.t["+eFIjX"]),
                    position: "top",
                    children: (0, l.jsx)(c.NitroWheelIcon, { size: "md", color: "currentColor", className: L.M2 }),
                }),
            })
          : (0, l.jsxs)("div", {
                className: s()(L.zr, t),
                children: [
                    (0, l.jsx)(c.NitroWheelIcon, { size: "md", className: L.M2, color: C.k0.PREMIUM_TIER_2 }),
                    (0, l.jsx)(d.E, {
                        className: L.Qq,
                        variant: "body-sm/normal",
                        children: O.intl.format(O.t.BNAIBU, { onLearnMore: M }),
                    }),
                ],
            });
}
var U = n(263582),
    V = n(412028);
function F(e) {
    let { type: t, textValue: n, maxCharacterCount: i, showRemainingCharsAfterCount: r, className: y } = e,
        E = g.at.useConfig({ location: "message_length_composer_layout" }, { autoTrackExposure: !1 }),
        C = (0, o.bG)([x.default], () => S.Ay.canUseIncreasedMessageLength(x.default.getCurrentUser())),
        A = (0, p.A)(),
        I = i ?? A,
        b = r ?? i ?? A / 10,
        N = n.length,
        v = null != t.upsellLongMessages && (N ?? 0) > 2e3 && C,
        T = null != t.upsellLongMessages && !C,
        k = I - N,
        j = k > b;
    (0, a.$)({ currentLength: N, maxLength: I, message: O.intl.string(O.t.c2Jqed) });
    let _ =
            0 === k
                ? O.intl.string(O.t.tU6YQ7)
                : k > 0
                  ? O.intl.formatToPlainString(O.t.qH8uFW, { count: k })
                  : O.intl.string(O.t.YSRIqa),
        { analyticsLocations: R } = (0, f.Ay)(m.A.CHARACTER_COUNT),
        { isVisible: w } = (0, U.A)({ type: t, textValue: n, maxCharacterCount: i, showRemainingCharsAfterCount: r });
    if (!w) return null;
    let P = k >= 0;
    return (0, l.jsx)(f.f5, {
        value: R,
        children: (0, l.jsxs)("div", {
            className: s()(y, V.Dq, { [V.N4]: E && T && !j && !t.upsellLongMessages?.iconOnly }),
            children: [
                (0, l.jsxs)("div", {
                    className: V.SW,
                    children: [
                        v && P
                            ? (0, l.jsx)(u.m, {
                                  text: O.intl.formatToPlainString(O.t.vcvHa0, { maxLength: I }),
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
                                      color: P ? "text-default" : "text-feedback-critical",
                                      children: k,
                                  }),
                              }),
                    ],
                }),
                (0, l.jsx)(h.A, { "aria-live": "polite", children: O.intl.format(O.t.qH8uFW, { count: k }) }),
                T && !j
                    ? (0, l.jsx)(D, { className: V.UX, iconOnly: t.upsellLongMessages?.iconOnly || !1, remaining: k })
                    : null,
            ],
        }),
    });
}
