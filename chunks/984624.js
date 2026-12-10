var i = t(477900),
    l = t(582128),
    s = t(855986),
    r = t(265872),
    a = t(165862),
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
    p = t(508654),
    f = t(792996);
t.d(
    n,
    {},
    {
        A: function (e) {
            let { channelId: n, onClick: t } = e,
                E = (0, u.Us)(),
                I = (0, p.Qs)(n),
                j = (0, s.bG)([m.A], () => m.A.getChannel(n), [n]),
                { canManageGuildEvent: v } = (0, d.nr)(j),
                N = v(I),
                _ = l.useRef(null);
            if (null == I) return null;
            function T() {
                null != j && (0, x.A)(j) ? (0, g.Py)(j, E) : t();
            }
            function S() {
                null != I && C.default.endEvent(I.id, I.guild_id);
            }
            return N
                ? (0, i.jsx)(r.Y, {
                      targetElementRef: _,
                      renderPopout: (e) => {
                          let { closePopout: n } = e;
                          return (0, i.jsx)(A.A, {
                              children: (0, i.jsx)(a.W, {
                                  "data-menu-migrated": !0,
                                  navId: "exit-options",
                                  onSelect: () => {},
                                  "aria-label": f.intl.string(f.t["K6/mk3"]),
                                  onClose: n,
                                  children: (0, i.jsx)(o.Dr, {
                                      id: "end-voice-event",
                                      color: "danger",
                                      action: S,
                                      label: f.intl.string(f.t.qaYzPA),
                                      leadingAccessory: { type: "icon", icon: c.CircleXIcon },
                                      icon: c.CircleXIcon,
                                  }),
                              }),
                          });
                      },
                      align: "center",
                      position: "top",
                      animation: r.Y.Animation.FADE,
                      children: (e) => {
                          let { onClick: n } = e;
                          return (0, i.jsx)(h.A, {
                              buttonRef: _,
                              label: f.intl.string(f.t["6vrfgt"]),
                              onClick: T,
                              onPopoutClick: n,
                          });
                      },
                  })
                : (0, i.jsx)(h.A, { label: f.intl.string(f.t["6vrfgt"]), onClick: t });
        },
    },
);
