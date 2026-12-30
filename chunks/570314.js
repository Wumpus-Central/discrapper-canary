var t = n(477900),
    i = n(582128),
    r = n(192308),
    o = n(509434),
    a = n(307301),
    u = n(954040),
    d = n(165862),
    c = n(477782),
    s = n(212613),
    A = n(342384),
    p = n(129230),
    x = n(957565),
    C = n(998218),
    g = n(692848),
    j = n(771855),
    f = n(403777),
    P = n(993401),
    I = n(652215),
    v = n(146587);
n.d(
    l,
    {},
    {
        A: function (e) {
            let { user: l, closePopout: n, variant: b, hideIcon: h = !1, ...m } = e,
                k = i.useRef(null),
                { application: _, selectedChannel: D, showOpenAppButton: S, isVisible: y } = (0, j.A)(l),
                E = l.id,
                O = i.useCallback(() => {
                    null != _ &&
                        (S
                            ? ((0, s.hg)(_.id),
                              (0, r.Oo)((0, f.n1)(E, D?.guild_id)),
                              n?.(),
                              p.default.track(I.HAw.APP_PROFILE_OPEN_APP_BUTTON_CLICKED, { application_id: _.id }))
                            : (0, g.o)({ applicationId: _.id, ..._ }));
                }, [_, S, E, D?.guild_id, n]),
                R = S ? v.intl.string(v.t["Cia+A8"]) : v.intl.string(v.t.NgXl3C);
            if (null == _ || !y) return null;
            let { customInstallUrl: F } = _,
                N = null == F || C.A.isDiscordUrl(F) ? a.PlusSmallIcon : o.LinkExternalSmallIcon,
                B = S || h ? void 0 : N;
            return x.p5
                ? (0, t.jsx)(u.Y, {
                      targetElementRef: k,
                      renderPopout: (e) => {
                          let { closePopout: l } = e;
                          return (0, t.jsx)(d.W, {
                              "data-menu-migrated-auto": !0,
                              navId: "user-bot-profile-add-app",
                              onClose: l,
                              "aria-label": v.intl.string(v.t.dbkxVm),
                              onSelect: void 0,
                              children: (0, t.jsx)(c.rX, {
                                  children: (0, t.jsx)(c.Dr, {
                                      id: "copy",
                                      label: v.intl.string(v.t.XWDihq),
                                      action: () => (0, x.C)((0, A.V)(_)),
                                  }),
                              }),
                          });
                      },
                      children: (e) => {
                          let { onClick: l, ...n } = e;
                          return (0, t.jsx)(P.FD, {
                              buttonRef: k,
                              action: "PRESS_ADD_APP",
                              text: R,
                              icon: B,
                              onContextMenu: l,
                              onClick: O,
                              variant: b,
                              ...n,
                              ...m,
                          });
                      },
                  })
                : (0, t.jsx)(P.FD, {
                      action: "PRESS_ADD_APP",
                      text: R,
                      icon: B,
                      onClick: O,
                      variant: b ?? "primary",
                      ...m,
                  });
        },
    },
);
