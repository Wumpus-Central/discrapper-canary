var i = n(477900),
    r = n(582128),
    s = n(503698),
    l = n.n(s),
    a = n(855986),
    o = n(315629),
    c = n(38021),
    d = n(366010),
    u = n(866665),
    h = n(408278),
    C = n(789645),
    A = n(403581),
    E = n(534514),
    _ = n(834730),
    g = n(43990),
    p = n(465794),
    T = n(326616),
    m = n(780964),
    f = n(766075),
    N = n(287809),
    I = n(927578),
    S = n(652215),
    O = n(49999),
    x = n(682901),
    v = n(146587),
    U = n(316632);
let L = (0, i.jsx)(o.h, { color: "nitro-pink", offsetBottom: -1.25, className: U.D7, "aria-hidden": !0 });
function R(e) {
    let { markAsDismissed: t } = e,
        { theme: n } = (0, c.wR)(),
        r = (0, T.A)({ location: "custom_call_sound_cta", fallback: v.intl.string(v.t.pj0XBN) });
    return (0, i.jsx)(p.A, {
        size: "sm",
        variantOverride: (0, d.q)(n) ? "primary" : "overlay-primary",
        subscriptionTier: x.pe.TIER_2,
        buttonTextOverride: r,
        premiumModalAnalyticsLocation: { section: S.JJy.SOUNDBOARD_SOUND_PICKER, object: S.ZSU.BUTTON_CTA },
        onSubscribeModalClose: () => t?.(O.i.PRIMARY),
    });
}
let b = r.memo(function (e) {
    var t;
    let { onClose: n, markAsDismissed: r } = e,
        { theme: s } = (0, c.wR)(),
        o = (0, a.bG)([N.default], () => N.default.getCurrentUser()),
        p =
            (t = o?.premiumType) === x.PremiumTypes.TIER_2
                ? v.intl.string(v.t.jqO5Qn)
                : null == t
                  ? v.intl.string(v.t.f2qjw5)
                  : v.intl.string(v.t.SblICW),
        T = I.Ay.canUseCustomCallSounds(o);
    return (0, i.jsxs)("div", {
        className: l()(U.Sp, { [U.BB]: (0, d.q)(s), [U.Zt]: null != r }),
        children: [
            L,
            null != r
                ? (0, i.jsx)("div", {
                      className: U.VN,
                      children: (0, i.jsx)(u.m, {
                          text: v.intl.string(v.t.cpT0Cq),
                          children: (0, i.jsx)(h.K, {
                              icon: C.XSmallIcon,
                              "aria-label": v.intl.string(v.t.cpT0Cq),
                              size: "sm",
                              variant: "icon-only",
                              onClick: () => r(O.i.DISMISS),
                          }),
                      }),
                  })
                : null,
            (0, i.jsxs)("div", {
                className: U.ex,
                children: [
                    (0, i.jsx)(A.NitroWheelIcon, { size: "xs", color: "currentColor", className: U.ax }),
                    (0, i.jsx)(E.D, {
                        variant: "heading-xs/semibold",
                        color: "text-strong",
                        children: v.intl.string(v.t.dTbAxx),
                    }),
                ],
            }),
            (0, i.jsx)(_.E, { variant: "body-sm/normal", color: "none", className: U.h_, children: p }),
            (0, i.jsx)("div", {
                className: U.lO,
                children: T
                    ? (0, i.jsx)(g.$, {
                          size: "sm",
                          onClick: function () {
                              ((0, f.openUserSettings)(m.WebUserSettings.SOUNDBOARD_CATEGORY), n?.(), r?.(O.i.PRIMARY));
                          },
                          text: v.intl.string(v.t.RzWDqY),
                      })
                    : (0, i.jsx)("div", { className: U.xF, children: (0, i.jsx)(R, { markAsDismissed: r }) }),
            }),
        ],
    });
});
n.d(t, {}, { m: b });
