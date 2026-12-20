(s.d(t, { default: () => G }), s(321073));
var i = s(477900),
    a = s(582128),
    n = s(855986),
    l = s(404938),
    r = s(95477),
    u = s(43990),
    c = s(617020),
    d = s(718213),
    o = s(964486),
    f = s(143133),
    m = s(780964),
    p = s(766075),
    g = s(129230),
    h = s(427262),
    _ = s(14021),
    S = s(470147),
    I = s(233317),
    b = s(503698),
    N = s.n(b),
    x = s(778712),
    C = s(97808),
    E = s(534514),
    v = s(834730),
    P = s(534890),
    k = s(308528),
    y = s(854627),
    M = s(830543),
    U = s(316898),
    j = s(146587),
    R = s(329476);
function A(e) {
    let { recipient: t, isSuccess: s, onClose: a } = e,
        { avatarSrc: n, eventHandlers: l } = (0, y.A)({ userId: t?.id, size: x._3.SIZE_56 }),
        r = h.Ay.getName(t),
        c = !s;
    return (0, i.jsxs)("div", {
        className: N()(R.nM, { [R.z3]: c }),
        children: [
            (0, i.jsx)(C.eu, { src: n, "aria-label": r, size: x._3.SIZE_32, ...l }),
            (0, i.jsxs)("div", {
                className: R.Qs,
                children: [
                    (0, i.jsx)(E.D, {
                        variant: "heading-sm/semibold",
                        color: "text-strong",
                        className: R.QC,
                        children: r,
                    }),
                    c &&
                        (0, i.jsx)(v.E, {
                            variant: "body-xs/normal",
                            color: "text-strong",
                            className: R.kc,
                            children: j.intl.format(U.default["Y/oMwY"], { userName: r }),
                        }),
                ],
            }),
            s &&
                (0, i.jsx)(u.$, {
                    variant: "secondary",
                    size: "sm",
                    text: j.intl.string(j.t["g33r/P"]),
                    icon: P.ChatIcon,
                    onClick: () => {
                        var e;
                        return (
                            (e = t.id), void ((0, M.default)(), k.default.openPrivateChannel({ recipientIds: e }), a())
                        );
                    },
                }),
        ],
    });
}
var w = s(88001),
    D = s(652215),
    T = s(630448),
    z = s(593730);
function L(e) {
    let { onInvite: t, onClose: s, subscriptionId: c, ...o } = e,
        [m, p] = a.useState([]),
        [b, N] = a.useState(""),
        x = (0, d.A)(b, 400),
        C = (0, n.bG)([I.A], () => I.A.getNumAvailableInvites()),
        {
            eligibleUsers: E,
            getNextRows: v,
            hasError: P,
            isFetching: k,
        } = ((e) => {
            let { subscriptionId: t, searchQuery: s } = e,
                [i, n] = a.useState([]),
                [l, r] = a.useState(0),
                [u, c] = a.useState(!1),
                [d, o] = a.useState(!1);
            async function f(e) {
                if (!u && null != e)
                    try {
                        (c(!0), o(!1));
                        let i = await (0, S.EQ)(t, e, s);
                        (n((t) => (0 === e ? i.users : [...t, ...i.users])), r(i.nextIndex));
                    } catch (e) {
                        o(!0);
                    } finally {
                        c(!1);
                    }
            }
            return (
                (0, a.useEffect)(() => {
                    (r(0), f(0));
                }, [t, s]),
                { eligibleUsers: i, isFetching: u, hasError: d, getNextRows: () => f(l) }
            );
        })({ subscriptionId: c, searchQuery: x }),
        [y, M] = a.useState(!1),
        R = a.useCallback(
            (e) => {
                p((t) => t.filter((t) => !e.has(t.id)));
            },
            [p],
        ),
        A = a.useMemo(() => m.map((e) => ({ id: e.id, label: h.Ay.getName(e) })), [m]);
    return P
        ? (0, i.jsx)(l.a, {
              size: "sm",
              title: j.intl.string(U.default["54lM5y"]),
              subtitle: j.intl.string(U.default.zrtwpV),
              onClose: s,
              actions: [],
              ...o,
          })
        : 0 !== E.length || k || 0 !== x.length
          ? (0, i.jsx)(l.a, {
                size: "md",
                title: j.intl.string(U.default["Um/7BM"]),
                subtitle: j.intl.format(U.default.qSWXaf, {
                    totalSeats: 5,
                    premiumGroupProductName: (0, w.DP)(),
                    helpCenterLink: w.TE,
                }),
                onClose: s,
                input: (0, i.jsx)("div", {
                    className: z.c,
                    children: (0, i.jsx)(r.k, {
                        value: b,
                        onChange: N,
                        placeholder: 0 === m.length ? j.intl.string(U.default.wRS8vo) : "",
                        leading: {
                            type: "tags",
                            label: j.intl.string((0, f.dU)(U.default["Um/7BM"], T.default.upKFmx)),
                            items: A,
                            onRemove: R,
                        },
                    }),
                }),
                actions: [],
                actionBarInput: (0, i.jsx)(u.$, {
                    variant: "primary",
                    disabled: 0 === m.length || y,
                    text: j.intl.string(U.default["5fZHp3"]),
                    size: "md",
                    fullWidth: !0,
                    onClick: async () => {
                        (g.default.track(D.HAw.PREMIUM_GROUP_INVITE_FRIENDS_CTA_CLICKED, {
                            invited_user_ids: m.map((e) => e.id),
                        }),
                            M(!0),
                            await t(m),
                            M(!1));
                    },
                }),
                ...o,
                children: (0, i.jsx)(_.A, {
                    users: E,
                    isUserSelected: (e) => m.some((t) => t.id === e.id),
                    onSelectionChange: (e, t) => {
                        (p((s) => (t ? [...s, e] : s.filter((t) => t.id !== e.id))), t && N(""));
                    },
                    isUserDisabled: (e) => (m.length >= C && !m.some((t) => t.id === e.id)) || !e.eligible,
                    isFetching: k,
                    onFetchMore: v,
                    searchQuery: x,
                    emptySearchContent: {
                        header: j.intl.string(U.default.gaamNe),
                        body: j.intl.string(U.default.nQcM39),
                    },
                    className: z.p_,
                    tooltipConfig: {
                        text: (e) =>
                            j.intl.formatToPlainString(U.default["5tzM9V"], {
                                disabledUserName: h.Ay.getName(e),
                                premiumGroupProductName: (0, w.DP)(),
                            }),
                        isActive: (e, t) => !!(t && !e.eligible),
                    },
                }),
            })
          : (0, i.jsx)(l.a, {
                size: "sm",
                title: j.intl.string(U.default.ONaJLH),
                subtitle: j.intl.format(U.default["0LHbPc"], { helpCenterLink: w.TE }),
                onClose: s,
                actions: [],
                ...o,
            });
}
function F(e) {
    let { onClose: t, inviteUsersResult: s, ...a } = e;
    return (0, i.jsx)(c.k, {
        graphic: {
            type: "image",
            src: "https://cdn.discordapp.com/assets/content/824b13be7b78cc0e651ea50dbb8e459044a59c44a6c15678761d9ef2739c7fc8.png",
        },
        gradientColor: "nitro-pink",
        title: j.intl.formatToPlainString(U.default.MIiPur, {
            premiumGroupProductName: (0, w.DP)(),
            sentCount: s.filter((e) => e.isSuccess).length,
        }),
        subtitle: j.intl.format(U.default.olkQkj, {
            onClick: () => {
                (t(), (0, p.openUserSettings)(m.WebUserSettings.SUBSCRIPTIONS_PANEL));
            },
        }),
        onClose: t,
        ...a,
        children: (0, i.jsx)("div", {
            className: z.yk,
            children: s.map((e) => (0, i.jsx)(A, { recipient: e.user, isSuccess: e.isSuccess, onClose: t }, e.user.id)),
        }),
    });
}
let G = function (e) {
    let { subscription: t, isFromPurchaseFlow: s = !1, ...n } = e,
        [l, r] = a.useState([]);
    (0, o.Ay)(() => {
        g.default.track(D.HAw.PREMIUM_GROUP_INVITE_FRIENDS_MODAL_VIEWED, {
            source: s ? "purchase_flow" : "subscription_card",
        });
    });
    let [u, c] = a.useState(1);
    switch (u) {
        case 1:
            return (0, i.jsx)(L, {
                ...n,
                onInvite: async function (e) {
                    let s = new Map(),
                        i = [];
                    for (let t of e) (s.set(t.id, t), i.push(t.id));
                    let a = await (0, S.n2)(t.id, i);
                    if (null == a) {
                        (g.default.track(D.HAw.PREMIUM_GROUP_INVITE_FRIENDS_RESULT, {
                            successful_user_ids: [],
                            failed_user_ids: i,
                        }),
                            r(e.map((e) => ({ user: e, isSuccess: !1 }))),
                            c(2));
                        return;
                    }
                    let { invitedUsers: n, ineligibleUsers: l } = a;
                    (g.default.track(D.HAw.PREMIUM_GROUP_INVITE_FRIENDS_RESULT, {
                        successful_user_ids: n,
                        failed_user_ids: l,
                    }),
                        r([
                            ...n.map((e) => ({ user: s.get(e), isSuccess: !0 })),
                            ...l.map((e) => ({ user: s.get(e), isSuccess: !1 })),
                        ]),
                        c(2));
                },
                subscriptionId: t.id,
            });
        case 2:
            return (0, i.jsx)(F, { ...n, inviteUsersResult: l });
        default:
            return;
    }
};
