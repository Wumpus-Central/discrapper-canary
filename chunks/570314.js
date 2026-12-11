var i = n(477900),
    l = n(582128),
    r = n(192308),
    a = n(509434),
    o = n(307301),
    d = n(265872),
    u = n(165862),
    c = n(477782),
    s = n(212613),
    p = n(342384),
    A = n(129230),
    P = n(957565),
    g = n(998218),
    C = n(692848),
    b = n(771855),
    f = n(403777),
    x = n(993401),
    _ = n(652215),
    h = n(146587);
n.d(
    t,
    {},
    {
        A: function (e) {
            let { user: t, closePopout: n, variant: I, hideIcon: j = !1, ...k } = e,
                v = l.useRef(null),
                { application: D, selectedChannel: S, showOpenAppButton: m, isVisible: E } = (0, b.A)(t),
                R = t.id,
                O = l.useCallback(() => {
                    null != D &&
                        (m
                            ? ((0, s.hg)(D.id),
                              (0, r.Oo)((0, f.n1)(R, S?.guild_id)),
                              n?.(),
                              A.default.track(_.HAw.APP_PROFILE_OPEN_APP_BUTTON_CLICKED, { application_id: D.id }))
                            : (0, C.o)({ applicationId: D.id, ...D }));
                }, [D, m, R, S?.guild_id, n]),
                y = m ? h.intl.string(h.t["Cia+A8"]) : h.intl.string(h.t.NgXl3C);
            if (null == D || !E) return null;
            let { customInstallUrl: F } = D,
                T = null == F || g.A.isDiscordUrl(F) ? o.PlusSmallIcon : a.LinkExternalSmallIcon,
                U = m || j ? void 0 : T;
            return P.p5
                ? (0, i.jsx)(d.Y, {
                      targetElementRef: v,
                      renderPopout: (e) => {
                          let { closePopout: t } = e;
                          return (0, i.jsx)(u.W, {
                              "data-menu-migrated-auto": !0,
                              navId: "user-bot-profile-add-app",
                              onClose: t,
                              "aria-label": h.intl.string(h.t.dbkxVm),
                              onSelect: void 0,
                              children: (0, i.jsx)(c.rX, {
                                  children: (0, i.jsx)(c.Dr, {
                                      id: "copy",
                                      label: h.intl.string(h.t.XWDihq),
                                      action: () => (0, P.C)((0, p.V)(D)),
                                  }),
                              }),
                          });
                      },
                      children: (e) => {
                          let { onClick: t, ...n } = e;
                          return (0, i.jsx)(x.FD, {
                              buttonRef: v,
                              action: "PRESS_ADD_APP",
                              text: y,
                              icon: U,
                              onContextMenu: t,
                              onClick: O,
                              variant: I,
                              ...n,
                              ...k,
                          });
                      },
                  })
                : (0, i.jsx)(x.FD, {
                      action: "PRESS_ADD_APP",
                      text: y,
                      icon: U,
                      onClick: O,
                      variant: I ?? "primary",
                      ...k,
                  });
        },
    },
);
