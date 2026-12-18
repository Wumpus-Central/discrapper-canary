var i = t(477900),
    l = t(582128),
    s = t(503698),
    a = t.n(s),
    r = t(855986),
    o = t(646514),
    c = t(831544),
    u = t(834730),
    d = t(534514),
    A = t(104171),
    h = t(47868),
    m = t(986738),
    g = t(394412),
    C = t(859894),
    x = t(931991),
    p = t(426660),
    f = t(576705),
    E = t(233993),
    I = t(19844),
    N = t(505543),
    j = t(146587),
    v = t(269341);
function _(e) {
    let { onClick: n, className: t } = e,
        l = c.MicrophoneIcon;
    return (0, i.jsx)(h.A, {
        iconContainerClassName: a()({ [v.q8]: !1 }),
        icon: (0, i.jsx)(l, { size: "custom", color: "currentColor", className: v.Pz, height: 20, width: 20 }),
        color: o.A.unsafe_rawColors.PRIMARY_700.css,
        title: j.intl.string(j.t["jMLfp/"]),
        description: j.intl.string(j.t["Vd/rEX"]),
        onClick: n,
        className: t,
    });
}
function S(e) {
    let { channel: n } = e,
        { participants: t, usersInSummary: l } = (0, I.A)(n.id);
    return (0, i.jsxs)("div", {
        className: v.P1,
        children: [
            (0, i.jsx)(A.Ay, { className: v.Ip, guildId: n.guild_id, users: l, size: A.DN.SIZE_16 }),
            (0, i.jsx)(u.E, {
                variant: "body-sm/normal",
                color: "text-default",
                children: (function (e) {
                    if (0 === e.length) return "";
                    if (1 === e.length) return j.intl.formatToPlainString(j.t["5ULgaQ"], { first: e[0].userNick });
                    if (2 === e.length)
                        return j.intl.formatToPlainString(j.t.BHK0Op, { first: e[0].userNick, second: e[1].userNick });
                    let n = e.length - 2;
                    return j.intl.formatToPlainString(j.t.T3MT4n, {
                        first: e[0].userNick,
                        second: e[1].userNick,
                        numOthers: n,
                    });
                })(t),
            }),
        ],
    });
}
t.d(
    n,
    {},
    {
        A: function (e) {
            let { channel: n, onContinueClick: t } = e,
                s = (0, r.bG)([f.A], () => f.A.can(E.QY, n), [n]),
                o = n.guild_id,
                { canCreateGuildEvent: c } = (0, x.nr)(n),
                A = (0, N.A)(n.id),
                h = l.useRef(null);
            return (0, i.jsxs)("div", {
                className: v.kL,
                ref: h,
                children: [
                    (0, i.jsx)(p.A, { eventTargetRef: h }),
                    (0, i.jsxs)("div", {
                        className: v.Qs,
                        children: [
                            (0, i.jsxs)("div", {
                                className: v.N1,
                                children: [
                                    (0, i.jsx)(d.D, {
                                        className: v.__invalid_title,
                                        variant: "heading-xxl/medium",
                                        children: j.intl.string(j.t.QGnDLs),
                                    }),
                                    (0, i.jsx)(u.E, {
                                        tag: "div",
                                        className: v.VA,
                                        variant: "heading-lg/medium",
                                        children: j.intl.string(j.t.djfK36),
                                    }),
                                ],
                            }),
                            A ? null : (0, i.jsx)(g.A, { channelId: n.id, showDismiss: !1 }),
                            s ? (0, i.jsx)(C.A, { className: v.fN, channel: n }) : null,
                            c ? (0, i.jsx)(m.A, { className: v.fN, guildId: o }) : null,
                            s ? (0, i.jsx)(_, { className: a()({ [v.fN]: !0 }), onClick: t }) : null,
                            (0, i.jsx)(S, { channel: n }),
                        ],
                    }),
                ],
            });
        },
    },
);
