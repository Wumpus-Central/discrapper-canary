var i = n(477900),
    r = n(582128),
    l = n(503698),
    s = n.n(l),
    a = n(855986),
    o = n(315629),
    c = n(38021),
    u = n(366010),
    d = n(866665),
    h = n(408278),
    C = n(789645),
    A = n(403581),
    _ = n(534514),
    E = n(834730),
    f = n(43990),
    g = n(465794),
    p = n(326616),
    T = n(780964),
    m = n(766075),
    S = n(287809),
    N = n(927578),
    I = n(652215),
    O = n(49999),
    L = n(682901),
    b = n(146587),
    v = n(316632);
let U = (0, i.jsx)(o.h, { color: "nitro-pink", offsetBottom: -1.25, className: v.D7, "aria-hidden": !0 });
function x(e) {
    let { markAsDismissed: t } = e,
        { theme: n } = (0, c.wR)(),
        r = (0, p.A)({ location: "custom_call_sound_cta", fallback: b.intl.string(b.t.pj0XBN) });
    return (0, i.jsx)(g.A, {
        size: "sm",
        variantOverride: (0, u.q)(n) ? "primary" : "overlay-primary",
        subscriptionTier: L.pe.TIER_2,
        buttonTextOverride: r,
        premiumModalAnalyticsLocation: { section: I.JJy.SOUNDBOARD_SOUND_PICKER, object: I.ZSU.BUTTON_CTA },
        onSubscribeModalClose: () => t?.(O.i.PRIMARY),
    });
}
let R = r.memo(function (e) {
    var t;
    let { onClose: n, markAsDismissed: r } = e,
        { theme: l } = (0, c.wR)(),
        o = (0, a.bG)([S.default], () => S.default.getCurrentUser()),
        g =
            (t = o?.premiumType) === L.PremiumTypes.TIER_2
                ? b.intl.string(b.t.jqO5Qn)
                : null == t
                  ? b.intl.string(b.t.f2qjw5)
                  : b.intl.string(b.t.SblICW),
        p = N.Ay.canUseCustomCallSounds(o);
    return (0, i.jsxs)("div", {
        className: s()(v.Sp, { [v.BB]: (0, u.q)(l), [v.Zt]: null != r }),
        children: [
            U,
            null != r
                ? (0, i.jsx)("div", {
                      className: v.VN,
                      children: (0, i.jsx)(d.m, {
                          text: b.intl.string(b.t.cpT0Cq),
                          children: (0, i.jsx)(h.K, {
                              icon: C.XSmallIcon,
                              "aria-label": b.intl.string(b.t.cpT0Cq),
                              size: "sm",
                              variant: "icon-only",
                              onClick: () => r(O.i.DISMISS),
                          }),
                      }),
                  })
                : null,
            (0, i.jsxs)("div", {
                className: v.ex,
                children: [
                    (0, i.jsx)(A.NitroWheelIcon, { size: "xs", color: "currentColor", className: v.ax }),
                    (0, i.jsx)(_.D, {
                        variant: "heading-xs/semibold",
                        color: "text-strong",
                        children: b.intl.string(b.t.dTbAxx),
                    }),
                ],
            }),
            (0, i.jsx)(E.E, { variant: "body-sm/normal", color: "none", className: v.h_, children: g }),
            (0, i.jsx)("div", {
                className: v.lO,
                children: p
                    ? (0, i.jsx)(f.$, {
                          size: "sm",
                          onClick: function () {
                              ((0, m.openUserSettings)(T.WebUserSettings.SOUNDBOARD_CATEGORY), n?.(), r?.(O.i.PRIMARY));
                          },
                          text: b.intl.string(b.t.RzWDqY),
                      })
                    : (0, i.jsx)("div", { className: v.xF, children: (0, i.jsx)(x, { markAsDismissed: r }) }),
            }),
        ],
    });
});
n.d(t, {}, { m: R });
