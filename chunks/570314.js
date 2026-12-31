var t = l(477900),
    i = l(582128),
    r = l(192308),
    o = l(509434),
    a = l(307301),
    u = l(954040),
    d = l(165862),
    c = l(477782),
    s = l(212613),
    A = l(342384),
    p = l(129230),
    f = l(957565),
    x = l(998218),
    C = l(692848),
    P = l(771855),
    g = l(403777),
    j = l(993401),
    I = l(652215),
    v = l(146587);
l.d(
    n,
    {},
    {
        A: function (e) {
            let { user: n, closePopout: l, variant: b, hideIcon: m = !1, ...h } = e,
                k = i.useRef(null),
                { application: _, selectedChannel: O, showOpenAppButton: S, isVisible: D } = (0, P.A)(n),
                y = n.id,
                E = i.useCallback(() => {
                    null != _ &&
                        (S
                            ? ((0, s.hg)(_.id),
                              (0, r.Oo)((0, g.n1)(y, O?.guild_id)),
                              l?.(),
                              p.default.track(I.HAw.APP_PROFILE_OPEN_APP_BUTTON_CLICKED, { application_id: _.id }))
                            : (0, C.o)({ applicationId: _.id, ..._ }));
                }, [_, S, y, O?.guild_id, l]),
                R = S ? v.intl.string(v.t["Cia+A8"]) : v.intl.string(v.t.NgXl3C);
            if (null == _ || !D) return null;
            let { customInstallUrl: B } = _,
                F = null == B || x.A.isDiscordUrl(B) ? a.PlusSmallIcon : o.LinkExternalSmallIcon,
                N = S || m ? void 0 : F;
            return f.p5
                ? (0, t.jsx)(u.Y, {
                      targetElementRef: k,
                      renderPopout: (e) => {
                          let { closePopout: n } = e;
                          return (0, t.jsx)(d.W, {
                              "data-menu-migrated-auto": !0,
                              navId: "user-bot-profile-add-app",
                              onClose: n,
                              "aria-label": v.intl.string(v.t.dbkxVm),
                              onSelect: void 0,
                              children: (0, t.jsx)(c.rX, {
                                  children: (0, t.jsx)(c.Dr, {
                                      id: "copy",
                                      label: v.intl.string(v.t.XWDihq),
                                      action: () => (0, f.C)((0, A.V)(_)),
                                  }),
                              }),
                          });
                      },
                      children: (e) => {
                          let { onClick: n, ...l } = e;
                          return (0, t.jsx)(j.FD, {
                              buttonRef: k,
                              action: "PRESS_ADD_APP",
                              text: R,
                              icon: N,
                              onContextMenu: n,
                              onClick: E,
                              variant: b,
                              ...l,
                              ...h,
                          });
                      },
                  })
                : (0, t.jsx)(j.FD, {
                      action: "PRESS_ADD_APP",
                      text: R,
                      icon: N,
                      onClick: E,
                      variant: b ?? "primary",
                      ...h,
                  });
        },
    },
);
