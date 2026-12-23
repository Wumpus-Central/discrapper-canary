var l = n(477900),
    s = n(582128),
    a = n(91871),
    r = n.n(a),
    i = n(164636),
    o = n(404938),
    u = n(97808),
    d = n(778712),
    c = n(123292),
    g = n(534514),
    m = n(834730),
    h = n(890497),
    x = n(103557);
n(374084);
var b = n(696451),
    v = n(71393),
    f = n(287809),
    C = n(569944),
    k = n(721228),
    j = n(146587),
    I = n(559357);
n.d(
    t,
    {},
    {
        default: function (e) {
            let { transitionState: t, returnRef: n, onClose: a, guildId: p, welcomeMessage: L, onSave: S } = e,
                [y, Q] = s.useState({ ...L }),
                E = (0, i.bG)([v.A], () => v.A.getGuild(p)),
                H = s.useCallback(
                    (e) => {
                        let t = {};
                        return Promise.resolve(
                            b.Ay.getMembers(p)
                                .filter((n) => {
                                    let l = f.default.getUser(n.userId);
                                    if ((null != l && (t[n.userId] = l), null == E || null == l || !(0, C.c)(E, l)))
                                        return !1;
                                    let s = `${n.nick ?? ""} ${l?.username}`;
                                    return r()(e.toLowerCase(), s.toLowerCase());
                                })
                                .map((e) => ({
                                    id: e.userId,
                                    value: e.userId,
                                    label: e.nick ?? t[e.userId]?.username ?? "",
                                    leading:
                                        null != t[e.userId]
                                            ? (0, l.jsx)(u.Js, {
                                                  size: d._3.SIZE_20,
                                                  src: t[e.userId].getAvatarURL(p, 20),
                                                  "aria-hidden": !0,
                                              })
                                            : void 0,
                                })),
                        );
                    },
                    [p, E],
                ),
                N = s.useCallback(
                    (e) => {
                        Q((t) => ({ ...t, authorIds: null != e ? [e] : [] }));
                    },
                    [Q],
                ),
                w = s.useCallback(
                    (e) => {
                        Q((t) => ({ ...t, message: e ?? "" }));
                    },
                    [Q],
                ),
                A = s.useCallback(() => {
                    (S(y), a());
                }, [a, S, y]),
                P = s.useCallback(() => {
                    (S(null), a());
                }, [S, a]),
                M = y.authorIds[0] ?? "",
                R = (function (e) {
                    if (null == e.message || 0 === e.message.length) return null;
                    if (null == e.authorIds || 0 === e.authorIds.length)
                        if (e.message.length < 7) return j.intl.formatToPlainString(j.t.Lj831L, { minLength: 7 });
                        else return j.intl.string(j.t["4m7gtn"]);
                    return e.message.length < 7 ? j.intl.formatToPlainString(j.t.TJGHXt, { minLength: 7 }) : null;
                })(y),
                T = s.useMemo(
                    () => [
                        { text: j.intl.string(j.t["ETE/oC"]), onClick: a, variant: "secondary" },
                        {
                            text: j.intl.string(j.t["R3BPH+"]),
                            onClick: A,
                            variant: "primary",
                            disabled: 0 === y.message.length || null != R,
                        },
                    ],
                    [R, A, a, y.message.length],
                );
            return (0, l.jsxs)(o.a, {
                title: j.intl.string(j.t.UnLrit),
                transitionState: t,
                returnRef: n,
                onClose: a,
                actions: T,
                actionBarInput: (0, l.jsx)(c.Q, { text: j.intl.string(j.t.N86XcP), onClick: P, variant: "critical" }),
                children: [
                    (0, l.jsxs)("div", {
                        className: I.eH,
                        children: [
                            (0, l.jsxs)(g.D, {
                                variant: "heading-sm/semibold",
                                color: "text-strong",
                                children: [j.intl.string(j.t.zNQfQy), (0, l.jsx)(k.A, {})],
                            }),
                            (0, l.jsx)(m.E, {
                                variant: "body-sm/normal",
                                color: "text-default",
                                children: j.intl.string(j.t.mQHK2S),
                            }),
                            (0, l.jsx)(h.Z, {
                                label: j.intl.string(j.t.zNQfQy),
                                hideLabel: !0,
                                selectionMode: "single",
                                value: M ?? void 0,
                                options: H,
                                onSelectionChange: N,
                            }),
                        ],
                    }),
                    (0, l.jsx)("div", { className: I.me }),
                    (0, l.jsxs)("div", {
                        className: I.eH,
                        children: [
                            (0, l.jsx)(g.D, {
                                variant: "heading-sm/semibold",
                                color: "text-strong",
                                children: j.intl.string(j.t.SHQcv7),
                            }),
                            (0, l.jsx)(m.E, {
                                variant: "body-sm/normal",
                                color: "text-default",
                                children: j.intl.format(j.t["6biC4R"], {}),
                            }),
                            (0, l.jsx)(x.f, {
                                placeholder: j.intl.string(j.t["kX/Sbx"]),
                                value: y.message,
                                onChange: w,
                                maxLength: 300,
                            }),
                            null != R
                                ? (0, l.jsx)(m.E, {
                                      variant: "body-xs/normal",
                                      color: "text-feedback-critical",
                                      role: "alert",
                                      children: R,
                                  })
                                : null,
                        ],
                    }),
                ],
            });
        },
    },
);
