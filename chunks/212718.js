(n.r(t), n.d(t, { default: () => R }));
var r = n(477900),
    s = n(582128),
    l = n(165862),
    i = n(477782),
    o = n(954040),
    u = n(306471),
    a = n(538064),
    d = n(734057),
    c = n(287809),
    p = n(859708),
    f = n(863629),
    h = n(492428),
    g = n(64064),
    v = n(146587),
    m = n(189252),
    C = n(786574),
    _ = n(676719),
    x = n(949091);
function E(e) {
    let t,
        { onClose: n } = e,
        s = (0, _.x)(),
        o = (0, C.N)(s, a.Ft),
        u = (0, x.A)(),
        m =
            null == (t = (0, h.R)() ? c.default.getCurrentUser() : void 0)
                ? null
                : (0, r.jsx)(i.Dr, {
                      id: "cap-capture",
                      label: v.intl.string(g.default.sAGd6q),
                      action: () => {
                          if (!(0, h.R)()) return;
                          (0, a.Jt)({ displayTools: !1 });
                          let e = f.M.getState();
                          null != e.userId
                              ? e.stop()
                              : requestAnimationFrame(() => {
                                    if (c.default.getCurrentUser()?.id !== t.id || !(0, h.R)()) return;
                                    let n = d.A.getChannel((0, p.yg)());
                                    e.start(null == n ? null : { channelId: n.id, guildId: n.guild_id }, t.id);
                                });
                      },
                  });
    return (0, r.jsxs)(l.W, {
        "data-menu-migrated": !0,
        onSelect: () => {},
        navId: "devtools-popout",
        variant: "fixed",
        onClose: n,
        "aria-label": "DevTools Actions",
        children: [o, (0, r.jsxs)(i.rX, { "aria-label": "Playgrounds", children: [u, m] })],
    });
}
function R(e) {
    let { focusSectionProps: t } = e,
        [n, l] = s.useState(!1),
        [i, d] = s.useState(0),
        c = s.useRef(null);
    function p(e) {
        (clearTimeout(i),
            d(
                setTimeout(() => {
                    l(e);
                }, 100),
            ));
    }
    return (0, r.jsx)("div", {
        onMouseEnter: () => p(!0),
        onMouseLeave: () => p(!1),
        children: (0, r.jsx)(o.Y, {
            targetElementRef: c,
            shouldShow: n,
            animation: o.Y.Animation.NONE,
            position: "bottom",
            align: "right",
            autoInvert: !1,
            onRequestOpen: () => l(!0),
            onRequestClose: () => l(!1),
            renderPopout: () => (0, r.jsx)(E, { onClose: () => l(!1) }),
            children: (e, n) => {
                let { isShown: s } = n;
                return (0, r.jsx)(m.A, {
                    ref: c,
                    onClick: () => (0, a.Ft)(),
                    icon: u.StaffBadgeIcon,
                    "aria-label": "DevTools",
                    selected: s,
                    ...t,
                });
            },
        }),
    });
}
