i(938796);
var n = i(477900),
    r = i(582128),
    s = i(503698),
    l = i.n(s),
    a = i(665260),
    o = i(314116),
    c = i(404938),
    g = i(150934),
    d = i(192308),
    h = i(687709),
    A = i(138399),
    E = i(47167),
    m = i(143133),
    u = i(12351),
    p = i(386467),
    N = i(928658),
    f = i(226698),
    I = i(994500),
    S = i(287809),
    C = i(628691),
    x = i(636922),
    _ = i(652215),
    T = i(146587),
    v = i(290782),
    M = i(964079),
    P = i(19478);
class b extends r.PureComponent {
    state = { report: !1, resolveFlag: !1 };
    handleDelete = () => {
        let { report: t, resolveFlag: e } = this.state,
            { channel: i, message: n, moderatorReportData: r } = this.props,
            { moderatorReportChannelId: s, isFlagResolved: l } = r ?? {},
            a = !1;
        function o() {
            a ||
                ((a = !0),
                A.A.deleteMessage(i.id, n.id).then(() => {
                    null != s && e && !l && f.A.resolveFlag(s);
                }));
        }
        (t ? (0, N.V2)(n, "message_delete_alert", o, o) : o(), this.props.onClose?.());
    };
    handleToggleReport = (t) => {
        this.setState({ report: t });
    };
    handleToggleResolveFlag = (t) => {
        this.setState({ resolveFlag: t });
    };
    render() {
        let t,
            e,
            { report: i, resolveFlag: r } = this.state,
            { channel: s, message: l, showContextMenuHint: o, moderatorReportData: d, ...h } = this.props,
            A = s.type === _.rbe.GUILD_ANNOUNCEMENT && (0, a.Lt)(l.flags, _.pr7.CROSSPOSTED);
        (o && (t = (0, n.jsx)(u.A, { className: P.Vc, children: T.intl.format(T.t.IxY7E6, {}) })),
            (0, C.AR)(l) &&
                (e = (0, n.jsx)("div", {
                    className: P.Vc,
                    children: (0, n.jsx)(g.S, {
                        label: T.intl.string(T.t.x0jzo9),
                        checked: i,
                        onChange: this.handleToggleReport,
                    }),
                })));
        let E = A ? T.intl.string(T.t["2kHABX"]) : T.intl.string(T.t.AMvpS4),
            N = (0, n.jsxs)(n.Fragment, {
                children: [
                    (0, n.jsx)("div", {
                        className: P.iU,
                        children: (0, n.jsx)(x.A, { channel: s, message: l, disableInteraction: !0 }),
                    }),
                    e,
                    t,
                ],
            });
        if (d?.moderatorReportChannelId != null) {
            let { isFlagResolved: t } = d;
            return (0, n.jsx)(p.A.Provider, {
                value: s.guild_id,
                children: (0, n.jsx)(c.a, {
                    title: T.intl.string(T.t.MWMcg7),
                    subtitle: E,
                    actions: [
                        { variant: "critical-primary", text: T.intl.string(T.t.oyYWHE), onClick: this.handleDelete },
                    ],
                    actionBarInput: t
                        ? void 0
                        : (0, n.jsx)(g.S, {
                              checked: r,
                              label: T.intl.string((0, m.dU)(M.default["8yIKem"], v.default["1q35pq"])),
                              onChange: (t) => this.handleToggleResolveFlag(t),
                          }),
                    ...h,
                    children: N,
                }),
            });
        }
        return (0, n.jsx)(p.A.Provider, {
            value: s.guild_id,
            children: (0, n.jsx)(c.a, {
                title: A ? T.intl.string(T.t.aIz1oV) : T.intl.string(T.t.MWMcg7),
                subtitle: E,
                actions: [
                    { text: T.intl.string(T.t["ETE/oC"]), onClick: h.onClose, variant: "secondary" },
                    { text: T.intl.string(T.t.oyYWHE), onClick: this.handleDelete, variant: "critical-primary" },
                ],
                onClose: h.onClose,
                transitionState: h.transitionState,
                children: N,
            }),
        });
    }
}
i.d(
    e,
    {},
    {
        A: {
            confirmPin: function (t, e) {
                let i,
                    r = (0, E.m1)(t, S.default, I.A);
                ((i = t.isPrivate()
                    ? T.intl.string(T.t.hMRngA)
                    : T.intl.formatToPlainString(T.t["3IRluI"], { channelName: r })),
                    (0, o.A)({
                        title: T.intl.string(T.t.bKMaZX),
                        subtitle: i,
                        confirmText: T.intl.string(T.t.rOQ5BX),
                        variant: "primary",
                        onConfirm: () => {
                            h.A.pinMessage(t, e.id);
                        },
                        cancelText: T.intl.string(T.t["ETE/oC"]),
                        children: (0, n.jsx)("div", {
                            className: P.iU,
                            children: (0, n.jsx)(x.A, {
                                channel: t,
                                message: e,
                                animateAvatar: !1,
                                disableInteraction: !0,
                            }),
                        }),
                    }));
            },
            confirmUnpin: function (t, e) {
                (0, o.A)({
                    title: T.intl.string(T.t.CFF2vL),
                    subtitle: T.intl.string(T.t.NjEPp7),
                    confirmText: T.intl.string(T.t.lAU5jB),
                    variant: "critical",
                    onConfirm: () => {
                        h.A.unpinMessage(t, e.id);
                    },
                    cancelText: T.intl.string(T.t["ETE/oC"]),
                    children: (0, n.jsxs)(n.Fragment, {
                        children: [
                            (0, n.jsx)("div", {
                                className: l()(P.iU, P.YK),
                                children: (0, n.jsx)(x.A, { channel: t, message: e, disableInteraction: !0 }),
                            }),
                            (0, n.jsx)(u.A, { children: T.intl.format(T.t.oCVB3Y, {}) }),
                        ],
                    }),
                });
            },
            confirmDelete: function (t, e) {
                let i = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
                    r = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : void 0;
                (0, d.qf)((s) =>
                    (0, n.jsx)(b, { channel: t, message: e, showContextMenuHint: i, moderatorReportData: r, ...s }),
                );
            },
            confirmEdit: function (t, e, i) {
                (0, o.A)({
                    title: T.intl.string(T.t.aIz1oV),
                    subtitle: T.intl.string(T.t.grBcM8),
                    confirmText: T.intl.string(T.t["cY+Oob"]),
                    variant: "primary",
                    onConfirm: () => {
                        A.A.editMessage(t, e, i);
                    },
                    cancelText: T.intl.string(T.t["ETE/oC"]),
                });
            },
        },
    },
);
