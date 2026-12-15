(n.r(t), n.d(t, { default: () => A }));
var l = n(477900),
    r = n(582128),
    s = n(165862),
    o = n(477782),
    a = n(265872),
    i = n(306471),
    u = n(538064),
    d = n(734057),
    c = n(287809),
    p = n(859708),
    f = n(863629),
    h = n(492428),
    g = n(160676),
    v = n(146587),
    m = n(189252),
    x = n(786574),
    C = n(728951),
    j = n(949091);
function b(e) {
    let t,
        { onClose: n } = e,
        r = (0, C.x)(),
        a = (0, x.N)(r, u.Ft),
        i = (0, j.A)(),
        m =
            null == (t = (0, h.R)() ? c.default.getCurrentUser() : void 0)
                ? null
                : (0, l.jsx)(o.Dr, {
                      id: "cap-capture",
                      label: v.intl.string(g.default.sAGd6q),
                      action: () => {
                          if (!(0, h.R)()) return;
                          (0, u.Jt)({ displayTools: !1 });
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
    return (0, l.jsxs)(s.W, {
        "data-menu-migrated": !0,
        onSelect: () => {},
        navId: "devtools-popout",
        variant: "fixed",
        onClose: n,
        "aria-label": "DevTools Actions",
        children: [a, (0, l.jsxs)(o.rX, { "aria-label": "Playgrounds", children: [i, m] })],
    });
}
function A(e) {
    let { focusSectionProps: t } = e,
        [n, s] = r.useState(!1),
        [o, d] = r.useState(0),
        c = r.useRef(null);
    function p(e) {
        (clearTimeout(o),
            d(
                setTimeout(() => {
                    s(e);
                }, 100),
            ));
    }
    return (0, l.jsx)("div", {
        onMouseEnter: () => p(!0),
        onMouseLeave: () => p(!1),
        children: (0, l.jsx)(a.Y, {
            targetElementRef: c,
            shouldShow: n,
            animation: a.Y.Animation.NONE,
            position: "bottom",
            align: "right",
            autoInvert: !1,
            onRequestOpen: () => s(!0),
            onRequestClose: () => s(!1),
            renderPopout: () => (0, l.jsx)(b, { onClose: () => s(!1) }),
            children: (e, n) => {
                let { isShown: r } = n;
                return (0, l.jsx)(m.A, {
                    ref: c,
                    onClick: () => (0, u.Ft)(),
                    icon: i.StaffBadgeIcon,
                    "aria-label": "DevTools",
                    selected: r,
                    ...t,
                });
            },
        }),
    });
}
