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
    _ = n(789645),
    A = n(403581),
    C = n(534514),
    E = n(834730),
    f = n(43990),
    g = n(465794),
    T = n(326616),
    p = n(780964),
    m = n(766075),
    S = n(287809),
    N = n(927578),
    I = n(652215),
    O = n(49999),
    L = n(682901),
    b = n(146587),
    U = n(316632);
let v = (0, i.jsx)(o.h, { color: "nitro-pink", offsetBottom: -1.25, className: U.D7, "aria-hidden": !0 });
function x(e) {
    let { markAsDismissed: t } = e,
        { theme: n } = (0, c.wR)(),
        r = (0, T.A)({ location: "custom_call_sound_cta", fallback: b.intl.string(b.t.pj0XBN) });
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
        T = N.Ay.canUseCustomCallSounds(o);
    return (0, i.jsxs)("div", {
        className: s()(U.Sp, { [U.BB]: (0, u.q)(l), [U.Zt]: null != r }),
        children: [
            v,
            null != r
                ? (0, i.jsx)("div", {
                      className: U.VN,
                      children: (0, i.jsx)(d.m, {
                          text: b.intl.string(b.t.cpT0Cq),
                          children: (0, i.jsx)(h.K, {
                              icon: _.XSmallIcon,
                              "aria-label": b.intl.string(b.t.cpT0Cq),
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
                    (0, i.jsx)(C.D, {
                        variant: "heading-xs/semibold",
                        color: "text-strong",
                        children: b.intl.string(b.t.dTbAxx),
                    }),
                ],
            }),
            (0, i.jsx)(E.E, { variant: "body-sm/normal", color: "none", className: U.h_, children: g }),
            (0, i.jsx)("div", {
                className: U.lO,
                children: T
                    ? (0, i.jsx)(f.$, {
                          size: "sm",
                          onClick: function () {
                              ((0, m.openUserSettings)(p.WebUserSettings.SOUNDBOARD_CATEGORY), n?.(), r?.(O.i.PRIMARY));
                          },
                          text: b.intl.string(b.t.RzWDqY),
                      })
                    : (0, i.jsx)("div", { className: U.xF, children: (0, i.jsx)(x, { markAsDismissed: r }) }),
            }),
        ],
    });
});
n.d(t, {}, { m: R });
