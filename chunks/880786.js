(n.r(t), n.d(t, { CapThreadToolbar: () => W, default: () => G }));
var r = n(477900),
    o = n(582128),
    a = n(855986),
    i = n(265872),
    l = n(365199),
    s = n(885574),
    _ = n(177953),
    c = n(123292),
    d = n(47167),
    p = n(287074),
    u = n(742589),
    m = n(804227),
    g = n(799704),
    h = n(734057),
    x = n(71393),
    C = n(452275),
    f = n(117157),
    b = n(370172),
    v = n(42409),
    A = n(539233),
    I = n(655130),
    y = n(640527),
    k = n(916630),
    w = n(656435),
    S = n(329418),
    T = n(318081),
    L = n(486075),
    j = n(822382),
    D = n(616252),
    E = n(65600),
    R = n(652215),
    N = n(278946);
function B(e) {
    let { channel: t, label: n } = e,
        a = o.useRef(null),
        [s, _] = o.useState(!1);
    return (0, r.jsx)(i.Y, {
        targetElementRef: a,
        shouldShow: s,
        position: "bottom",
        align: "left",
        animation: i.Y.Animation.NONE,
        onRequestClose: () => _(!1),
        renderPopout: (e) => {
            let { closePopout: n } = e;
            return (0, r.jsx)(T.default, { channel: t, onClose: n });
        },
        children: (e) =>
            (0, r.jsx)(u.A.Icon, {
                ...e,
                ref: a,
                icon: l.MoreHorizontalIcon,
                tooltip: n,
                "aria-label": n,
                "aria-haspopup": "menu",
                selected: s,
                onClick: () => _((e) => !e),
            }),
    });
}
function W(e) {
    let t,
        { channel: n } = e;
    (0, v.Yy)(n.id);
    let i = (0, b.zH)(n.id),
        l = (0, b.CL)(n.id),
        { displayName: c } = (0, y.A)(n.id, (0, d.Ay)(n) ?? ""),
        h =
            ((t = o.useMemo(
                () => (null == n.guild_id ? null : { type: R.I4_.GUILD_CHANNEL, guildId: n.guild_id, channelId: n.id }),
                [n.guild_id, n.id],
            )),
            o.useEffect(() => {
                null != t && null == E.A.getQueryText((0, j.bS)(t)) && D.A.updateSearchQueryText(t, `in:${n.id} `);
            }, [t, n.id]),
            t),
        x = (0, a.bG)([f.Ay], () => f.Ay.getState().panel);
    o.useEffect(() => (0, f.ZB)(n.id), [n.id]);
    let C = (0, a.bG)([g.Ay], () => g.Ay.getSection(n.id) === R.YvQ.MEMBERS, [n.id]);
    return (0, r.jsxs)("div", {
        className: N.o1,
        children: [
            null != l &&
                (0, r.jsx)(b.p_, {
                    pullRequest: l,
                    label: i.length > 1 ? `PRs (${i.length})` : void 0,
                    onShowDetails: i.length > 1 ? () => (0, f.Ni)(n.id) : void 0,
                }),
            (0, r.jsx)(u.A.Icon, {
                icon: s.CircleInformationIcon,
                tooltip: "Details",
                "aria-label": "Details",
                selected: C && "details" === x,
                "aria-expanded": C && "details" === x,
                "aria-controls": `cap-thread-sidebar-${n.id}`,
                onClick: () => (0, f.dv)(n.id, "details"),
            }),
            (0, r.jsx)(p.A, { channel: n }),
            (0, r.jsx)(u.A.Icon, {
                icon: _.GroupIcon,
                tooltip: "Members",
                "aria-label": "Members",
                selected: C && "members" === x,
                "aria-expanded": C && "members" === x,
                onClick: () => (0, f.dv)(n.id, "members"),
            }),
            (0, r.jsx)(B, { channel: n, label: "More" }),
            null != h && (0, r.jsx)(m.Search, { searchContext: h, className: N.$P, placeholder: `Search ${c}` }),
        ],
    });
}
function G(e) {
    let { channel: t, onContextMenu: n } = e,
        { displayName: o, statusEmoji: i } = (0, y.A)(t.id, (0, d.Ay)(t) ?? ""),
        l = (0, b.zH)(t.id),
        s = (0, a.bG)([I.A], () => I.A.getThreadSignals(t.id), [t.id]),
        _ = (0, S.l5)(
            s.status,
            t.isArchivedThread(),
            s.hasMergedPullRequest ??
                l.some((e) => {
                    let { status: t } = e;
                    return "merged" === t;
                }),
        ),
        p = (0, a.bG)([x.A], () => x.A.getGuild(t.guild_id)?.name, [t.guild_id]),
        m = (0, a.bG)([h.A], () => h.A.getChannel(t.parent_id), [t.parent_id]),
        g = (0, d.Ay)(m);
    return (0, r.jsx)(u.A, {
        channelId: t.id,
        hideSearch: !0,
        channelType: t.type,
        className: N.wx,
        guildId: t.guild_id ?? void 0,
        toolbar: (0, r.jsx)(W, { channel: t }),
        "aria-label": "Channel header",
        children: (0, r.jsxs)("div", {
            className: N.DD,
            "data-cap-tour-target": "thread-header",
            children: [
                (0, r.jsx)(C.A, {}),
                (0, r.jsx)(u.A.Title, {
                    wrapperClassName: N.D3,
                    onContextMenu: n,
                    children: (0, r.jsx)("span", {
                        className: N.CB,
                        children: (0, r.jsx)(A.Ay, { channel: t, children: o }),
                    }),
                }),
                (_ !== k.x.UNKNOWN || null != i || s.manualStatus) &&
                    (0, r.jsx)("div", {
                        className: N.h5,
                        onContextMenu: (e) => (0, T.openCapThreadContextMenu)(e, t.id),
                        children: (0, r.jsx)(w.A, { threadId: t.id, status: _, statusEmoji: i, variant: "header" }),
                    }),
                (0, r.jsx)(u.A.Divider, {}),
                (0, r.jsx)("div", {
                    className: N.QF,
                    children: (0, r.jsx)(c.Q, {
                        text: `${p ?? "Server"} \u203A #${g ?? "channel"}`,
                        "aria-label": `Open in server: ${p ?? "Server"}, ${g ?? "channel"}`,
                        textVariant: "body-sm/medium",
                        variant: "secondary",
                        lineClamp: 1,
                        onClick: () => (0, L.openCapThreadInServer)(t),
                    }),
                }),
            ],
        }),
    });
}
