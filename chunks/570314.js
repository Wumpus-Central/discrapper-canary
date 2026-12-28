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
    j = n(998218),
    P = n(692848),
    f = n(771855),
    g = n(403777),
    C = n(993401),
    I = n(652215),
    b = n(146587);
n.d(
    l,
    {},
    {
        A: function (e) {
            let { user: l, closePopout: n, variant: h, hideIcon: v = !1, ...k } = e,
                m = i.useRef(null),
                { application: _, selectedChannel: D, showOpenAppButton: S, isVisible: E } = (0, f.A)(l),
                R = l.id,
                y = i.useCallback(() => {
                    null != _ &&
                        (S
                            ? ((0, s.hg)(_.id),
                              (0, r.Oo)((0, g.n1)(R, D?.guild_id)),
                              n?.(),
                              p.default.track(I.HAw.APP_PROFILE_OPEN_APP_BUTTON_CLICKED, { application_id: _.id }))
                            : (0, P.o)({ applicationId: _.id, ..._ }));
                }, [_, S, R, D?.guild_id, n]),
                F = S ? b.intl.string(b.t["Cia+A8"]) : b.intl.string(b.t.NgXl3C);
            if (null == _ || !E) return null;
            let { customInstallUrl: N } = _,
                O = null == N || j.A.isDiscordUrl(N) ? a.PlusSmallIcon : o.LinkExternalSmallIcon,
                T = S || v ? void 0 : O;
            return x.p5
                ? (0, t.jsx)(u.Y, {
                      targetElementRef: m,
                      renderPopout: (e) => {
                          let { closePopout: l } = e;
                          return (0, t.jsx)(d.W, {
                              "data-menu-migrated-auto": !0,
                              navId: "user-bot-profile-add-app",
                              onClose: l,
                              "aria-label": b.intl.string(b.t.dbkxVm),
                              onSelect: void 0,
                              children: (0, t.jsx)(c.rX, {
                                  children: (0, t.jsx)(c.Dr, {
                                      id: "copy",
                                      label: b.intl.string(b.t.XWDihq),
                                      action: () => (0, x.C)((0, A.V)(_)),
                                  }),
                              }),
                          });
                      },
                      children: (e) => {
                          let { onClick: l, ...n } = e;
                          return (0, t.jsx)(C.FD, {
                              buttonRef: m,
                              action: "PRESS_ADD_APP",
                              text: F,
                              icon: T,
                              onContextMenu: l,
                              onClick: y,
                              variant: h,
                              ...n,
                              ...k,
                          });
                      },
                  })
                : (0, t.jsx)(C.FD, {
                      action: "PRESS_ADD_APP",
                      text: F,
                      icon: T,
                      onClick: y,
                      variant: h ?? "primary",
                      ...k,
                  });
        },
    },
);
