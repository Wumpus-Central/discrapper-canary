(n.r(t), n.d(t, { default: () => j }));
var r = n(477900),
    l = n(582128),
    o = n(165862),
    a = n(477782),
    i = n(265872),
    u = n(306471),
    s = n(538064),
    d = n(734057),
    c = n(287809),
    p = n(863629),
    h = n(492428),
    f = n(160676),
    m = n(792996),
    g = n(189252),
    v = n(786574),
    C = n(728951),
    x = n(949091);
function b(e) {
    let t,
        { onClose: n } = e,
        l = (0, C.x)(),
        i = (0, v.N)(l, s.Ft),
        u = (0, x.A)(),
        g =
            null == (t = (0, h.R)() ? c.default.getCurrentUser() : void 0)
                ? null
                : (0, r.jsx)(a.Dr, {
                      id: "cap-capture",
                      label: m.intl.string(f.default.sAGd6q),
                      action: () => {
                          if (!(0, h.R)()) return;
                          (0, s.Jt)({ displayTools: !1 });
                          let e = p.M.getState();
                          null != e.userId
                              ? e.stop()
                              : requestAnimationFrame(() => {
                                    let n;
                                    if (c.default.getCurrentUser()?.id !== t.id || !(0, h.R)()) return;
                                    let r = d.A.getChannel(
                                        ((n = Array.from(document.querySelectorAll("[data-cap-capture-composer]"))
                                            .reverse()
                                            .find((e) => {
                                                let t = e.querySelector('[contenteditable="true"]');
                                                if (null == t) return !1;
                                                let n = t.getBoundingClientRect();
                                                return (
                                                    n.width > 0 &&
                                                    n.height > 0 &&
                                                    e.contains(
                                                        document.elementFromPoint(
                                                            n.x + n.width / 2,
                                                            n.y + n.height / 2,
                                                        ),
                                                    )
                                                );
                                            })),
                                        n?.dataset.capCaptureComposer),
                                    );
                                    e.start(null == r ? null : { channelId: r.id, guildId: r.guild_id }, t.id);
                                });
                      },
                  });
    return (0, r.jsxs)(o.W, {
        "data-menu-migrated": !0,
        onSelect: () => {},
        navId: "devtools-popout",
        variant: "fixed",
        onClose: n,
        "aria-label": "DevTools Actions",
        children: [i, (0, r.jsxs)(a.rX, { "aria-label": "Playgrounds", children: [u, g] })],
    });
}
function j(e) {
    let { focusSectionProps: t } = e,
        [n, o] = l.useState(!1),
        [a, d] = l.useState(0),
        c = l.useRef(null);
    function p(e) {
        (clearTimeout(a),
            d(
                setTimeout(() => {
                    o(e);
                }, 100),
            ));
    }
    return (0, r.jsx)("div", {
        onMouseEnter: () => p(!0),
        onMouseLeave: () => p(!1),
        children: (0, r.jsx)(i.Y, {
            targetElementRef: c,
            shouldShow: n,
            animation: i.Y.Animation.NONE,
            position: "bottom",
            align: "right",
            autoInvert: !1,
            onRequestOpen: () => o(!0),
            onRequestClose: () => o(!1),
            renderPopout: () => (0, r.jsx)(b, { onClose: () => o(!1) }),
            children: (e, n) => {
                let { isShown: l } = n;
                return (0, r.jsx)(g.A, {
                    ref: c,
                    onClick: () => (0, s.Ft)(),
                    icon: u.StaffBadgeIcon,
                    "aria-label": "DevTools",
                    selected: l,
                    ...t,
                });
            },
        }),
    });
}
