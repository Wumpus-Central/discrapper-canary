var i = t(477900),
    l = t(582128),
    r = t(192308),
    a = t(509434),
    o = t(307301),
    d = t(265872),
    u = t(165862),
    c = t(477782),
    s = t(212613),
    A = t(342384),
    p = t(129230),
    P = t(957565),
    g = t(998218),
    x = t(692848),
    f = t(771855),
    C = t(403777),
    _ = t(993401),
    b = t(652215),
    h = t(792996);
t.d(
    n,
    {},
    {
        A: function (e) {
            let { user: n, closePopout: t, variant: m, hideIcon: j = !1, ...I } = e,
                v = l.useRef(null),
                { application: k, selectedChannel: D, showOpenAppButton: E, isVisible: S } = (0, f.A)(n),
                R = n.id,
                O = l.useCallback(() => {
                    null != k &&
                        (E
                            ? ((0, s.hg)(k.id),
                              (0, r.Oo)((0, C.n1)(R, D?.guild_id)),
                              t?.(),
                              p.default.track(b.HAw.APP_PROFILE_OPEN_APP_BUTTON_CLICKED, { application_id: k.id }))
                            : (0, x.o)({ applicationId: k.id, ...k }));
                }, [k, E, R, D?.guild_id, t]),
                y = E ? h.intl.string(h.t["Cia+A8"]) : h.intl.string(h.t.NgXl3C);
            if (null == k || !S) return null;
            let { customInstallUrl: F } = k,
                U = null == F || g.A.isDiscordUrl(F) ? o.PlusSmallIcon : a.LinkExternalSmallIcon,
                G = E || j ? void 0 : U;
            return P.p5
                ? (0, i.jsx)(d.Y, {
                      targetElementRef: v,
                      renderPopout: (e) => {
                          let { closePopout: n } = e;
                          return (0, i.jsx)(u.W, {
                              "data-menu-migrated-auto": !0,
                              navId: "user-bot-profile-add-app",
                              onClose: n,
                              "aria-label": h.intl.string(h.t.dbkxVm),
                              onSelect: void 0,
                              children: (0, i.jsx)(c.rX, {
                                  children: (0, i.jsx)(c.Dr, {
                                      id: "copy",
                                      label: h.intl.string(h.t.XWDihq),
                                      action: () => (0, P.C)((0, A.V)(k)),
                                  }),
                              }),
                          });
                      },
                      children: (e) => {
                          let { onClick: n, ...t } = e;
                          return (0, i.jsx)(_.FD, {
                              buttonRef: v,
                              action: "PRESS_ADD_APP",
                              text: y,
                              icon: G,
                              onContextMenu: n,
                              onClick: O,
                              variant: m,
                              ...t,
                              ...I,
                          });
                      },
                  })
                : (0, i.jsx)(_.FD, {
                      action: "PRESS_ADD_APP",
                      text: y,
                      icon: G,
                      onClick: O,
                      variant: m ?? "primary",
                      ...I,
                  });
        },
    },
);
