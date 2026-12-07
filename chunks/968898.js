var i = n(477900),
    r = n(582128),
    l = n(503698),
    s = n.n(l),
    a = n(855986),
    o = n(646514),
    d = n(834730),
    u = n(939249),
    c = n(866665),
    h = n(625903),
    m = n(952270),
    g = n(31300),
    p = n(788120),
    f = n(604525),
    x = n(391973),
    A = n(684013),
    E = n(964486),
    S = n(83880),
    I = n(373954),
    v = n(810412),
    j = n(302614),
    y = n(887287),
    C = n(119191),
    b = n(581730),
    T = n(481484),
    _ = n(313855),
    w = n(792996),
    N = n(408454);
function R(e, t) {
    let n = r.useRef(e?.showExtrasHintTimestamp),
        [i, l] = r.useState(!1),
        s = (0, T.A)(),
        a = r.useRef(void 0);
    return (
        r.useEffect(() => {
            let i = e?.showExtrasHintTimestamp;
            i !== n.current &&
                ((n.current = i),
                l(!0),
                (a.current = setTimeout(() => {
                    l(!1);
                }, t)));
        }, [t, e?.showExtrasHintTimestamp]),
        (0, E.Ay)(() => {
            let n = e?.showExtrasHintTimestamp;
            return (
                null != n &&
                    Date.now() - n < t &&
                    (l(!0),
                    (a.current = setTimeout(() => {
                        l(!1);
                    }, t))),
                () => {
                    null != a.current && clearTimeout(a.current);
                }
            );
        }),
        i && s
    );
}
n.d(
    t,
    {},
    {
        CS: function (e) {
            let { onClick: t } = e;
            if ((0, T.A)()) return null;
            let n = w.intl.string(w.t["3D5yo/"]);
            return (0, i.jsx)(c.m, {
                text: n,
                "aria-label": n,
                children: (0, i.jsx)(u.D, {
                    className: N.x6,
                    onClick: t,
                    children: (0, i.jsx)(h.SettingsIcon, { size: "xxs", color: o.A.colors.INTERACTIVE_TEXT_ACTIVE }),
                }),
            });
        },
        GQ: function (e) {
            let { widgetId: t, showAllStreams: n } = e,
                r = n ? w.intl.string(w.t.q2B3rh) : w.intl.string(w.t.JKGi6o);
            return (0, T.A)()
                ? null
                : (0, i.jsx)(c.m, {
                      text: r,
                      "aria-label": r,
                      children: (0, i.jsx)(u.D, {
                          className: s()(N.x6, n && N.vu),
                          onClick: function () {
                              (0, x.cC)(t, { showAllStreams: !n });
                          },
                          children: (0, i.jsx)(g.ScreenIcon, {
                              size: "xxs",
                              color: n ? o.A.colors.BACKGROUND_BRAND : o.A.colors.INTERACTIVE_TEXT_ACTIVE,
                          }),
                      }),
                  });
        },
        O0: function (e) {
            let { id: t, pinned: n } = e,
                r = n ? w.intl.string(w.t.cSu80j) : w.intl.string(w.t.cM8Vnm),
                l = (0, T.A)();
            return (0, i.jsx)(c.m, {
                text: r,
                "aria-label": r,
                asContainer: !0,
                children: (0, i.jsx)(u.D, {
                    className: s()(N.x6, n && N.vu),
                    onClick: () => {
                        l || (0, x.v0)(t);
                    },
                    children: (0, i.jsx)(p.PinUprightIcon, {
                        size: "xxs",
                        color: n ? o.A.colors.BACKGROUND_BRAND : o.A.colors.INTERACTIVE_TEXT_ACTIVE,
                    }),
                }),
            });
        },
        Pl: function (e) {
            let { children: t } = e;
            return (0, i.jsx)("div", {
                className: N.oB,
                children: (0, i.jsx)(d.E, { variant: "body-xs/semibold", color: "text-strong", children: t }),
            });
        },
        RE: function (e, t) {
            return R(
                (0, a.bG)([S.A], () => S.A.getWidget(e), [e]),
                t,
            );
        },
        ZY: function (e) {
            let { id: t, interactiveWhenLocked: n } = e,
                r = n ? w.intl.string(_.default.vi88ig) : w.intl.string(_.default.Kd0WGa),
                l = (0, T.A)(),
                d = (0, a.bG)([I.default], () => I.default.disableClickableRegions);
            return l || d
                ? null
                : (0, i.jsx)(c.m, {
                      text: r,
                      "aria-label": r,
                      asContainer: !0,
                      children: (0, i.jsx)(u.D, {
                          className: s()(N.x6, n && N.vu),
                          onClick: () => (0, x.Xg)(t, !n),
                          children: (0, i.jsx)(f.ExperimentalDirectSelectIcon, {
                              size: "xxs",
                              color: n ? o.A.colors.BACKGROUND_BRAND : o.A.colors.INTERACTIVE_TEXT_ACTIVE,
                          }),
                      }),
                  });
        },
        hM: function (e) {
            let { label: t, onClick: n } = e;
            return (0, T.A)()
                ? null
                : (0, i.jsx)(c.m, {
                      text: t,
                      "aria-label": t,
                      children: (0, i.jsx)(u.D, {
                          className: N.x6,
                          onClick: n,
                          children: (0, i.jsx)(m.EyeSlashIcon, {
                              size: "xxs",
                              color: o.A.colors.INTERACTIVE_TEXT_ACTIVE,
                          }),
                      }),
                  });
        },
        we: function (e) {
            let { children: t, widgetId: n } = e,
                r = (0, a.bG)([S.A], () => S.A.getWidget(n), [n]);
            return R(r, 8e3)
                ? (0, i.jsxs)(i.Fragment, {
                      children: [
                          (0, i.jsx)(j.A, {
                              className: N.Z,
                              children: (0, i.jsx)(u.D, {
                                  className: N.SM,
                                  onClick: () => {
                                      null != r &&
                                          (A.A.setInputLocked(!1, y.A.getTargetPID()),
                                          (0, v.YX)(r.type, { type: v.Z5.KEYBIND_HINT, value: v.IP.OVERLAY_UNLOCKED }));
                                  },
                                  children: (0, i.jsx)(d.E, {
                                      variant: "body-xs/semibold",
                                      color: "text-strong",
                                      children: (0, C.sI)((0, b.Jn)(), w.t["1XA04X"], {
                                          useFlexboxLayout: !0,
                                          highlightAdminWarningIfElevated: !1,
                                          keybindClassName: N.P,
                                      }),
                                  }),
                              }),
                          }),
                          (0, i.jsx)("div", { className: N.Xk }),
                      ],
                  })
                : (0, i.jsx)("div", {
                      className: N.oB,
                      children: (0, i.jsx)(d.E, { variant: "body-xs/semibold", color: "text-strong", children: t }),
                  });
        },
    },
);
