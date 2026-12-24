var r = n(477900),
    i = n(582128),
    l = n(855986),
    a = n(165862),
    o = n(477782),
    s = n(959988),
    u = n(820284),
    c = n(628983),
    d = n(74329),
    h = n(600125),
    m = n(338771),
    f = n(616356),
    p = n(287809),
    g = n(562153),
    A = n(652215),
    v = n(146587);
function b(e, t, n) {
    let r = (0, l.bG)([c.A], () => (null != e ? c.A.getSelectedParticipantId(e.id) : null)),
        a = (0, l.bG)([f.A], () => (null != r ? f.A.getActiveStreamForStreamKey(r) : null), [r]),
        o = (0, l.cf)([p.default], () => n.reduce((e, t) => ((e[t.ownerId] = p.default.getUser(t.ownerId)), e), {}), [
            n,
        ]);
    return i.useMemo(() => {
        if (null == e) return [];
        let r = n.filter((e) => e.ownerId !== t?.id);
        return 1 === r.length && r[0].ownerId === a?.ownerId
            ? []
            : r.map((t) => ({ stream: t, username: g.Ay.getName(e.getGuildId(), e.id, o[t.ownerId]) }));
    }, [o, n, e, a, t?.id]);
}
n.d(
    t,
    {},
    {
        A: function (e) {
            let {
                    channel: t,
                    currentUser: n,
                    activeStreams: i,
                    hideSelfOptions: l = !1,
                    showReportOption: c = !1,
                    handleGoLive: f,
                    onClose: p,
                    onSelect: g,
                    appContext: E = A.BRT.APP,
                    disableChangeWindows: y = !1,
                    onInteraction: I,
                } = e,
                C = i.find((e) => e.ownerId === n?.id) ?? null,
                S = b(t, n, i),
                x = (0, d.A)(C, E),
                w = (0, h.E)({
                    disableChangeWindows: y,
                    stream: C,
                    showReportOption: c,
                    handleGoLive: f,
                    minimal: !0,
                    appContext: E,
                });
            return (0, r.jsx)(u.A, {
                section: A.JJy.CONTEXT_MENU,
                children: (0, r.jsxs)(a.W, {
                    "data-menu-migrated": !0,
                    onSelect: g,
                    navId: "manage-streams",
                    onClose: p,
                    onInteraction: I,
                    "aria-label": null != C ? v.intl.string(v.t.S5anIc) : v.intl.string(v.t.fjBNo1),
                    children: [
                        (0, r.jsx)(o.rX, {
                            children: S.map((e) => {
                                let { stream: t, username: n } = e;
                                return (0, r.jsx)(
                                    o.Dr,
                                    {
                                        id: t.ownerId,
                                        label: v.intl.formatToPlainString(v.t["7rkg+/"], { username: n }),
                                        icon: s.ScreenXIcon,
                                        leadingAccessory: { type: "icon", icon: s.ScreenXIcon },
                                        action: () => (0, m.A)(t),
                                    },
                                    `manage-stream-menu${t.ownerId}`,
                                );
                            }),
                        }),
                        l ? null : w,
                        l ? null : (0, r.jsx)(o.rX, { children: x }),
                    ],
                }),
            });
        },
        T: b,
    },
);
