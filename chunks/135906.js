n.d(i, { default: () => g });
var o = n(477900),
    e = n(165862),
    a = n(477782),
    l = n(46486),
    c = n(657391),
    r = n(855986),
    d = n(138134),
    p = n(928658),
    u = n(734057),
    s = n(146587),
    v = n(652215);
function g(t) {
    var i;
    let n,
        g,
        { onClose: h, onSelect: I, application: y, channelId: j } = t,
        A =
            ((i = v.BRT.POPOUT),
            (n = (0, r.bG)([u.A], () => u.A.getChannel(j))),
            (g = n?.getGuildId()),
            (0, o.jsx)(a.Dr, {
                id: "report-app",
                color: "danger",
                label: s.intl.string(s.t.NgA5vp),
                action: () =>
                    (0, p.r3)({
                        application: y,
                        entrypoint: "activity_ui_popout",
                        contextualGuildId: g ?? void 0,
                        contextualChannelId: n?.id,
                        appContext: i,
                    }),
                icon: d.FlagIcon,
                leadingAccessory: { type: "icon", icon: d.FlagIcon },
            })),
        x = (0, c.A)({
            applicationId: y.id,
            projectId: y.conjureProjectId,
            entryPoint: "activity",
            location: "ActivityPopoutHeaderOverflowMenu",
        }),
        P = (0, l.A)(y.id);
    return (0, o.jsxs)(e.W, {
        "data-menu-migrated": !0,
        navId: "activity-popout-overflow-popout",
        onClose: h,
        onSelect: I,
        "aria-label": s.intl.string(s.t.SS9Y6P),
        children: [
            null != x || null != P ? (0, o.jsxs)(a.rX, { children: [x, P] }) : null,
            (0, o.jsx)(a.rX, { children: A }),
        ],
    });
}
