var t = l(477900),
    i = l(582128),
    r = l(192308),
    o = l(509434),
    a = l(307301),
    u = l(954040),
    d = l(165862),
    c = l(477782),
    s = l(212613),
    p = l(342384),
    A = l(129230),
    x = l(957565),
    j = l(998218),
    P = l(692848),
    f = l(771855),
    g = l(403777),
    C = l(993401),
    b = l(652215),
    I = l(146587);
l.d(
    n,
    {},
    {
        A: function (e) {
            let { user: n, closePopout: l, variant: m, hideIcon: v = !1, ...h } = e,
                k = i.useRef(null),
                { application: _, selectedChannel: y, showOpenAppButton: D, isVisible: S } = (0, f.A)(n),
                E = n.id,
                R = i.useCallback(() => {
                    null != _ &&
                        (D
                            ? ((0, s.hg)(_.id),
                              (0, r.Oo)((0, g.n1)(E, y?.guild_id)),
                              l?.(),
                              A.default.track(b.HAw.APP_PROFILE_OPEN_APP_BUTTON_CLICKED, { application_id: _.id }))
                            : (0, P.o)({ applicationId: _.id, ..._ }));
                }, [_, D, E, y?.guild_id, l]),
                F = D ? I.intl.string(I.t["Cia+A8"]) : I.intl.string(I.t.NgXl3C);
            if (null == _ || !S) return null;
            let { customInstallUrl: O } = _,
                B = null == O || j.A.isDiscordUrl(O) ? a.PlusSmallIcon : o.LinkExternalSmallIcon,
                N = D || v ? void 0 : B;
            return x.p5
                ? (0, t.jsx)(u.Y, {
                      targetElementRef: k,
                      renderPopout: (e) => {
                          let { closePopout: n } = e;
                          return (0, t.jsx)(d.W, {
                              "data-menu-migrated-auto": !0,
                              navId: "user-bot-profile-add-app",
                              onClose: n,
                              "aria-label": I.intl.string(I.t.dbkxVm),
                              onSelect: void 0,
                              children: (0, t.jsx)(c.rX, {
                                  children: (0, t.jsx)(c.Dr, {
                                      id: "copy",
                                      label: I.intl.string(I.t.XWDihq),
                                      action: () => (0, x.C)((0, p.V)(_)),
                                  }),
                              }),
                          });
                      },
                      children: (e) => {
                          let { onClick: n, ...l } = e;
                          return (0, t.jsx)(C.FD, {
                              buttonRef: k,
                              action: "PRESS_ADD_APP",
                              text: F,
                              icon: N,
                              onContextMenu: n,
                              onClick: R,
                              variant: m,
                              ...l,
                              ...h,
                          });
                      },
                  })
                : (0, t.jsx)(C.FD, {
                      action: "PRESS_ADD_APP",
                      text: F,
                      icon: N,
                      onClick: R,
                      variant: m ?? "primary",
                      ...h,
                  });
        },
    },
);
