n.d(t, { gE: () => w, p7: () => F, n8: () => I });
var l = n(477900),
    r = n(582128),
    a = n(855986),
    i = n(477782),
    s = n(403581),
    d = n(793574),
    u = n(688810),
    o = n(917445),
    c = n(287809),
    y = n(245175),
    m = n(708645),
    f = n(609425),
    E = n(834730),
    h = n(646514),
    x = n(913563),
    p = n(898985),
    v = n(16371),
    _ = n(873909),
    g = n(146587),
    N = n(770342);
function j(e) {
    let { displayNameStyles: t } = e,
        { name: n } = (0, p._)(t.effectId),
        r = g.intl.string((0, x.A)(t.fontId));
    return (0, l.jsxs)("div", {
        className: N.nM,
        children: [
            (0, l.jsx)("div", {
                className: N.Vs,
                "aria-hidden": !0,
                children: (0, l.jsx)(E.E, {
                    variant: "body-lg/semibold",
                    color: "none",
                    children: (0, l.jsx)(v.A, { userName: "Gg", displayNameStyles: t }),
                }),
            }),
            (0, l.jsxs)("div", {
                className: N.Qq,
                children: [
                    (0, l.jsx)(E.E, {
                        variant: "body-sm/semibold",
                        color: "text-default",
                        children: g.intl.format(_.default.DC7gJB, { fontName: r, effectName: n }),
                    }),
                    (0, l.jsxs)("div", {
                        className: N.VA,
                        children: [
                            (0, l.jsx)(s.NitroWheelIcon, { size: "xs", color: h.A.colors.TEXT_SUBTLE }),
                            (0, l.jsx)(E.E, {
                                variant: "body-xs/normal",
                                color: "text-subtle",
                                children: g.intl.string(_.default.M4qsJL),
                            }),
                        ],
                    }),
                ],
            }),
        ],
    });
}
var A = n(805251),
    O = n(32014);
function L() {
    return (0, l.jsxs)("div", {
        className: O.w,
        children: [
            (0, l.jsx)(E.E, {
                variant: "body-sm/medium",
                color: "text-muted",
                children: g.intl.string(_.default.NJLgMs),
            }),
            (0, l.jsx)(A.E, { type: "beta", variant: "primary" }),
        ],
    });
}
var M = n(259065);
function b(e, t, n) {
    let l = (0, m.uh)(),
        i = (0, f.A)({ userId: e.id, guildId: t }),
        { analyticsLocations: s } = (0, u.Ay)(n),
        d = (0, a.bG)([c.default], () => c.default.getCurrentUser()?.id),
        E = !(0, y.rA)(l, y.yw.OFF) && null != i;
    r.useEffect(() => {
        E && null != d && (0, o.A)(d, void 0, { waitForRefetch: !1 }).catch(() => {});
    }, [E, d]);
    let h = r.useCallback(() => {
        null != i && (0, M.L)({ analyticsLocations: s, tryOnDisplayNameStyles: i, tryOnStyleOwner: e });
    }, [s, i, e]);
    return { placement: l, tryOnDisplayNameStyles: i, openTryOnEditor: h };
}
function F(e, t) {
    let { placement: n, tryOnDisplayNameStyles: r, openTryOnEditor: a } = b(e, t, d.A.USER_PROFILE_OVERFLOW_MENU);
    return (0, y.rA)(n, y.yw.TOP_LEVEL_MENU_ITEM) && null != r
        ? (0, l.jsx)(i.Dr, {
              id: "try-display-name-style",
              label: g.intl.string(_.default.NJLgMs),
              badge: { type: "beta", variant: "primary" },
              leadingAccessory: { type: "icon", icon: s.NitroWheelIcon },
              action: a,
          })
        : null;
}
function w(e, t) {
    let { placement: n, tryOnDisplayNameStyles: r, openTryOnEditor: a } = b(e, t, []);
    return (0, y.rA)(n, y.yw.TOP_LEVEL_MENU_ITEM) && null != r
        ? (0, l.jsx)(i.Dr, {
              id: "try-display-name-style",
              label: g.intl.string(_.default.NJLgMs),
              leadingAccessory: { type: "icon", icon: s.NitroWheelIcon },
              action: a,
          })
        : null;
}
function I(e, t) {
    let n = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
        r = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : d.A.USER_PROFILE_OVERFLOW_MENU,
        { placement: a, tryOnDisplayNameStyles: s, openTryOnEditor: u } = b(e, t, r);
    return (0, y.rA)(a, y.yw.SUBMENU) && null != s
        ? (0, l.jsxs)(l.Fragment, {
              children: [
                  (0, l.jsx)(i.Dr, {
                      id: "try-display-name-style-header",
                      navigable: !1,
                      render: () => (0, l.jsxs)(l.Fragment, { children: [n, (0, l.jsx)(L, {})] }),
                  }),
                  (0, l.jsx)(i.Dr, {
                      id: "try-display-name-style-row",
                      navigable: !0,
                      keepItemStyles: !0,
                      render: () => (0, l.jsx)(j, { displayNameStyles: s }),
                      action: u,
                  }),
              ],
          })
        : null;
}
