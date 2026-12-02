n.d(t, { A: () => O });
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
    g = n(287809),
    x = n(448645),
    S = n(192308),
    E = n(939249),
    y = n(404374),
    C = n(694080),
    A = n(82498),
    I = n(734057),
    b = n(309010),
    N = n(129230),
    v = n(652215),
    T = n(792996),
    k = n(845210);
function _() {
    (0, S.mM)(async () => {
        let { default: e } = await Promise.all([n.e(235257), n.e(66920)]).then(n.bind(n, 220763));
        return (t) => (0, l.jsx)(e, { ...t });
    });
}
function j(e) {
    let { className: t, iconOnly: n } = e,
        r = (0, o.bG)([b.Ay, I.A], () => {
            let e = I.A.getChannel(b.Ay.getChannelId());
            return e?.isPrivate() ? v.liQ.DM_CHANNEL : v.liQ.GUILD_CHANNEL;
        }),
        { analyticsLocations: a } = (0, f.Ay)(m.A.PREMIUM_UPSELL);
    return (
        i.useEffect(() => {
            (N.default.track(v.HAw.PREMIUM_UPSELL_VIEWED, {
                type: "longer messages inline",
                location: { location_page: r, location_section: v.JJy.CHANNEL_TEXT_AREA },
                location_stack: a,
            }),
                (0, C.sq)(v.U7l.PREMIUM_UPSELL_VIEWED, a, () => (0, A.uq)("longer messages inline")));
        }, [r, a]),
        n
            ? (0, l.jsx)(E.D, {
                  className: k.e7,
                  onClick: () => _(),
                  children: (0, l.jsx)(u.m, {
                      text: T.intl.string(T.t["+eFIjX"]),
                      position: "top",
                      children: (0, l.jsx)(c.NitroWheelIcon, { size: "md", color: "currentColor", className: k.M2 }),
                  }),
              })
            : (0, l.jsxs)("div", {
                  className: s()(k.zr, t),
                  children: [
                      (0, l.jsx)(c.NitroWheelIcon, { size: "md", className: k.M2, color: y.k0.PREMIUM_TIER_2 }),
                      (0, l.jsx)(d.E, {
                          className: k.Qq,
                          variant: "body-sm/normal",
                          children: T.intl.format(T.t.BNAIBU, { onLearnMore: _ }),
                      }),
                  ],
              })
    );
}
var R = n(263582),
    w = n(412028);
function O(e) {
    let { type: t, textValue: n, maxCharacterCount: i, showRemainingCharsAfterCount: r, className: S } = e,
        E = (0, o.bG)([g.default], () => x.Ay.canUseIncreasedMessageLength(g.default.getCurrentUser())),
        y = (0, p.A)(),
        C = i ?? y,
        A = r ?? i ?? y / 10,
        I = n.length,
        b = null != t.upsellLongMessages && (I ?? 0) > 2e3 && E,
        N = null != t.upsellLongMessages && !E,
        v = C - I,
        k = v > A;
    (0, a.$)({ currentLength: I, maxLength: C, message: T.intl.string(T.t.c2Jqed) });
    let _ =
            0 === v
                ? T.intl.string(T.t.tU6YQ7)
                : v > 0
                  ? T.intl.formatToPlainString(T.t.qH8uFW, { count: v })
                  : T.intl.string(T.t.YSRIqa),
        { analyticsLocations: O } = (0, f.Ay)(m.A.CHARACTER_COUNT),
        { isVisible: L } = (0, R.A)({ type: t, textValue: n, maxCharacterCount: i, showRemainingCharsAfterCount: r });
    if (!L) return null;
    let P = v >= 0;
    return (0, l.jsx)(f.f5, {
        value: O,
        children: (0, l.jsxs)("div", {
            className: s()(S, w.Dq),
            children: [
                (0, l.jsxs)("div", {
                    className: w.SW,
                    children: [
                        b && P
                            ? (0, l.jsx)(u.m, {
                                  text: T.intl.formatToPlainString(T.t.vcvHa0, { maxLength: C }),
                                  position: "top",
                                  children: (0, l.jsx)(c.NitroWheelIcon, {
                                      size: "md",
                                      color: "currentColor",
                                      className: w.y,
                                  }),
                              })
                            : null,
                        k
                            ? null
                            : (0, l.jsx)(u.m, {
                                  text: _,
                                  position: "top",
                                  children: (0, l.jsx)(d.E, {
                                      variant: "body-sm/semibold",
                                      tabularNumbers: !0,
                                      "aria-hidden": !0,
                                      color: P ? "text-default" : "text-feedback-critical",
                                      children: v,
                                  }),
                              }),
                    ],
                }),
                (0, l.jsx)(h.A, { "aria-live": "polite", children: T.intl.format(T.t.qH8uFW, { count: v }) }),
                N && !k
                    ? (0, l.jsx)(j, { className: w.UX, iconOnly: t.upsellLongMessages?.iconOnly || !1, remaining: v })
                    : null,
            ],
        }),
    });
}
