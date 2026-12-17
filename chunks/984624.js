var i = t(477900),
    l = t(582128),
    s = t(855986),
    a = t(265872),
    r = t(165862),
    o = t(477782),
    c = t(285796),
    u = t(267102),
    d = t(931991),
    A = t(246356),
    h = t(404355),
    m = t(734057),
    g = t(707592),
    C = t(496092),
    x = t(132860),
    f = t(508654),
    p = t(146587);
t.d(
    n,
    {},
    {
        A: function (e) {
            let { channelId: n, onClick: t } = e,
                E = (0, u.Us)(),
                I = (0, f.Qs)(n),
                N = (0, s.bG)([m.A], () => m.A.getChannel(n), [n]),
                { canManageGuildEvent: v } = (0, d.nr)(N),
                j = v(I),
                _ = l.useRef(null);
            if (null == I) return null;
            function S() {
                null != N && (0, x.A)(N) ? (0, g.Py)(N, E) : t();
            }
            function T() {
                null != I && C.default.endEvent(I.id, I.guild_id);
            }
            return j
                ? (0, i.jsx)(a.Y, {
                      targetElementRef: _,
                      renderPopout: (e) => {
                          let { closePopout: n } = e;
                          return (0, i.jsx)(A.A, {
                              children: (0, i.jsx)(r.W, {
                                  "data-menu-migrated": !0,
                                  navId: "exit-options",
                                  onSelect: () => {},
                                  "aria-label": p.intl.string(p.t["K6/mk3"]),
                                  onClose: n,
                                  children: (0, i.jsx)(o.Dr, {
                                      id: "end-voice-event",
                                      color: "danger",
                                      action: T,
                                      label: p.intl.string(p.t.qaYzPA),
                                      leadingAccessory: { type: "icon", icon: c.CircleXIcon },
                                      icon: c.CircleXIcon,
                                  }),
                              }),
                          });
                      },
                      align: "center",
                      position: "top",
                      animation: a.Y.Animation.FADE,
                      children: (e) => {
                          let { onClick: n } = e;
                          return (0, i.jsx)(h.A, {
                              buttonRef: _,
                              label: p.intl.string(p.t["6vrfgt"]),
                              onClick: S,
                              onPopoutClick: n,
                          });
                      },
                  })
                : (0, i.jsx)(h.A, { label: p.intl.string(p.t["6vrfgt"]), onClick: t });
        },
    },
);
