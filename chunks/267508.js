t.d(n, { A: () => ei });
var l = t(477900),
    i = t(582128),
    a = t(503698),
    r = t.n(a),
    s = t(284009),
    o = t.n(s),
    c = t(536637),
    u = t.n(c),
    d = t(127258),
    m = t(855986),
    p = t(954040),
    f = t(939249),
    g = t(323384),
    h = t(320448),
    x = t(811024),
    A = t(445672),
    C = t(793574),
    j = t(688810),
    v = t(735991),
    N = t(975412),
    M = t(168186),
    _ = t(597929),
    I = t(589022),
    y = t(619019),
    k = t(287809),
    E = t(486020),
    R = t(203982),
    T = t(5377),
    O = t(763754),
    L = t(315934),
    P = t(834730),
    b = t(289873),
    D = t(155718),
    S = t(47167),
    U = t(842209),
    w = t(706727),
    F = t(332173),
    G = t(100663),
    z = t(734057),
    H = t(317525),
    J = t(71393),
    V = t(994500);
t(827669);
var Y = t(146587),
    B = t(894625);
let W = { tag: "span", variant: "body-md/normal", color: "text-default" },
    q = { className: r()("mention", B.lE) };
function K(e) {
    return (0, l.jsx)(P.E, { ...W, color: "text-strong", children: e });
}
let Z = i.memo(function (e) {
    var n;
    let t,
        a,
        r,
        { channel: s, messageId: o, interactionData: c } = e,
        { analyticsLocations: u } = (0, j.Ay)(),
        { onCopy: d, copyRef: p } =
            ((n = c?.application_command?.id),
            (t = i.useRef(null)),
            (a = i.useCallback((e, n) => {
                (e.preventDefault(),
                    e.clipboardData.setData("application/x-discord-interaction-data", JSON.stringify(n)),
                    e.clipboardData.setData("text/plain", t.current?.textContent?.trim() ?? ""));
            }, [])),
            U.D3({ channel: s, type: "channel" }, n),
            { onCopy: a, copyRef: t }),
        f = (0, m.bG)([J.A], () => J.A.getGuild(s.guild_id), [s.guild_id]);
    if (
        (i.useEffect(() => {
            (null == c || (c.type === D.kc.CHAT && void 0 === c.application_command)) && w.S7(s.id, o);
        }, [s.id, o, c]),
        null == c)
    )
        r = (0, l.jsx)(b.y, { type: b.y.Type.SPINNING_CIRCLE, className: B.u1 });
    else {
        let e = [],
            n = Object.fromEntries((c.application_command?.options ?? []).map((e) => [e.name, e]));
        for (let t of c.options ?? [])
            e = e.concat(
                (function e(n) {
                    let t,
                        {
                            option: a,
                            channel: r,
                            guild: s,
                            messageId: o,
                            parentOptionKey: c,
                            commandOptionSpec: u,
                            sourceAnalyticsLocations: d,
                        } = n,
                        m = null != c ? c + " " + a.name : a.name;
                    if (a.type === D.n4.SUB_COMMAND || a.type === D.n4.SUB_COMMAND_GROUP) {
                        let n = [
                                (0, l.jsxs)(
                                    i.Fragment,
                                    {
                                        children: [
                                            " ",
                                            (0, l.jsx)(P.E, { ...W, children: u?.name_localized ?? a.name }),
                                        ],
                                    },
                                    m,
                                ),
                            ],
                            t = Object.fromEntries((u?.options ?? [])?.map((e) => [e.name, e]));
                        for (let l of a.options ?? [])
                            n = n.concat(
                                e({
                                    option: l,
                                    channel: r,
                                    guild: s,
                                    messageId: o,
                                    parentOptionKey: m,
                                    commandOptionSpec: t[l.name],
                                    sourceAnalyticsLocations: d,
                                }),
                            );
                        return n;
                    }
                    let p = a.value;
                    if (null != a.value)
                        switch (a.type) {
                            case D.n4.USER: {
                                let e = a.value.toString(),
                                    n = k.default.getUser(e);
                                if (null != n) {
                                    let e = (0, O.FT)(n, r);
                                    t = (0, l.jsxs)(F.A, {
                                        ...q,
                                        onClick: () =>
                                            (0, G.openUserProfileModal)({
                                                userId: n.id,
                                                guildId: r.guild_id,
                                                channelId: r.id,
                                                messageId: o,
                                                sourceAnalyticsLocations: d,
                                            }),
                                        children: ["@", e.nick],
                                    });
                                }
                                break;
                            }
                            case D.n4.CHANNEL: {
                                let e = a.value.toString(),
                                    n = z.A.getChannel(e);
                                null != n &&
                                    (t = (0, l.jsxs)(F.A, { ...q, children: ["#", (0, S.m1)(n, k.default, V.A)] }));
                                break;
                            }
                            case D.n4.ROLE: {
                                let e = a.value.toString(),
                                    n = null != s ? H.A.getRole(s.id, e) : void 0;
                                null != n && (t = (0, l.jsxs)(F.A, { ...q, children: ["@", n.name] }));
                                break;
                            }
                            case D.n4.MENTIONABLE: {
                                let e = a.value.toString(),
                                    n = null != s ? H.A.getRole(s.id, e) : void 0;
                                if (null != n) t = (0, l.jsxs)(F.A, { children: ["@", n.name] });
                                else {
                                    let n = k.default.getUser(e);
                                    if (null != n) {
                                        let e = (0, O.FT)(n, r);
                                        t = (0, l.jsxs)(F.A, {
                                            ...q,
                                            onClick: () =>
                                                (0, G.openUserProfileModal)({
                                                    userId: n.id,
                                                    guildId: r.guild_id,
                                                    sourceAnalyticsLocations: d,
                                                }),
                                            children: ["@", e.nick],
                                        });
                                    }
                                }
                                break;
                            }
                            case D.n4.ATTACHMENT:
                                t = K(Y.intl.string(Y.t.nONJVc));
                                break;
                            default: {
                                let e = u?.choices?.find((e) => e.value === a.value);
                                null != e && (p = e.name_localized ?? e.name);
                            }
                        }
                    return (
                        null == t && (t = K(p?.toString())),
                        [
                            (0, l.jsxs)(
                                i.Fragment,
                                {
                                    children: [
                                        (0, l.jsxs)(P.E, { ...W, children: [" ", u?.name_localized ?? a.name, ": "] }),
                                        t,
                                    ],
                                },
                                m,
                            ),
                        ]
                    );
                })({
                    option: t,
                    channel: s,
                    guild: f,
                    messageId: o,
                    parentOptionKey: null,
                    commandOptionSpec: n[t.name],
                    sourceAnalyticsLocations: u,
                }),
            );
        r = (0, l.jsxs)(l.Fragment, {
            children: [(0, l.jsxs)(P.E, { ...W, children: ["/", c.application_command?.name_localized ?? c.name] }), e],
        });
    }
    return (0, l.jsxs)("div", {
        className: B.kL,
        onCopy: function (e) {
            let n = window?.getSelection()?.toString() ?? "";
            n.startsWith("/") && n.endsWith("\n") && d(e, c);
        },
        children: [(0, l.jsx)("div", { className: B.YL, ref: p, children: r }), (0, l.jsx)("div", { className: B.xQ })],
    });
});
var Q = t(943815),
    X = t(652215),
    $ = t(318626);
function ee(e) {
    let { width: n = 6, height: t = 10, color: i = "currentColor", className: a, foreground: r } = e;
    return (0, l.jsx)("svg", {
        className: a,
        width: n,
        height: t,
        viewBox: "0 0 6 10",
        fill: "none",
        xmlns: "http://www.w3.org/2000/svg",
        children: (0, l.jsx)("path", {
            d: "M4.61241 0L6 0.845294L1.38759 10L0 9.15471L4.61241 0Z",
            className: r,
            fill: i,
        }),
    });
}
function en(e, n, t, i, a, s) {
    let {
        message: o,
        compact: c,
        channel: u,
        isInteractionUserBlocked: d,
        isInteractionUserIgnored: m,
        showAvatarPopout: f,
        showTargetAvatarPopout: g,
        onClickAvatar: h,
        onUserContextMenu: x,
        onClickTargetAvatar: A,
        onTargetUserContextMenu: C,
        onPopoutRequestClose: j,
    } = e;
    if (c && 1 === t) return null;
    if ((c && null == o.activityInstance) || d || m)
        return (0, l.jsx)("div", { className: $.Cz, children: (0, l.jsx)(ee, { className: $.Jx }) });
    let v =
        E.Ay.getGuildMemberAvatarURL({
            avatar: i.guildMemberAvatar ?? void 0,
            userId: n.id,
            guildId: u?.guild_id ?? "",
        }) ?? void 0;
    function N() {
        return (function (e) {
            let { user: n, guildId: t, guildAvatar: i, onClick: a, onContextMenu: s, onMouseDown: o, ref: c } = e;
            return (0, l.jsx)("img", {
                alt: "",
                src: i ?? n.getAvatarURL(t, 16),
                onClick: a,
                onContextMenu: s,
                onMouseDown: o,
                className: r()({ [$.WU]: !0, [$.vk]: null != a }),
                ref: c,
            });
        })({
            user: n,
            guildId: u.guild_id,
            guildAvatar: v,
            onClick: 1 === t ? A : h,
            onContextMenu: 1 === t ? C : x,
            ref: s,
        });
    }
    let M = 1 === t ? g : f;
    return null != a && null != M && null != s
        ? (0, l.jsx)(p.Y, {
              targetElementRef: s,
              renderPopout: a,
              shouldShow: M,
              position: "right",
              onRequestClose: j,
              children: N,
          })
        : N();
}
function et(e, n, t, i, a) {
    let {
        message: r,
        channel: s,
        showUsernamePopout: o,
        showTargetUsernamePopout: c,
        onClickUsername: u,
        onUserContextMenu: d,
        onClickTargetUsername: m,
        onTargetUserContextMenu: p,
        onPopoutRequestClose: f,
    } = e;
    return (0, l.jsx)(L.A, {
        className: 1 === t ? $.iu : "",
        compact: !0,
        author: i,
        message: r,
        channel: s,
        userOverride: n,
        showPopout: 1 === t ? c : o,
        renderPopout: a,
        onClick: 1 === t ? m : u,
        onContextMenu: 1 === t ? p : d,
        onPopoutRequestClose: f,
    });
}
function el() {
    return (0, l.jsx)(h.ChevronSmallRightIcon, { size: "xxs", color: "currentColor", className: $.M5 });
}
function ei(e) {
    let n,
        { message: t, channel: a } = e,
        { analyticsLocations: s, newestAnalyticsLocation: c } = (0, j.Ay)(C.A.EXECUTED_COMMAND),
        h = (0, m.bG)([k.default], () => k.default.getCurrentUser()),
        E = i.useRef(null),
        L = i.useRef(null),
        P = i.useMemo(
            () => (e, n, i) => (
                o()(null != n, "ExecutedCommand: user cannot be undefined"),
                o()(null != h, "ExecutedCommand: currentUser cannot be undefined"),
                o()(null != a, "ExecutedCommand: channel cannot be undefined"),
                (0, l.jsx)(I.A, {
                    ...e,
                    user: n,
                    currentUser: h,
                    guildId: a.guild_id,
                    channelId: a.id,
                    messageId: t.id,
                    newAnalyticsLocations: i,
                })
            ),
            [h, a, t.id],
        ),
        b = i.useMemo(
            () => (e) => (
                o()(null != a, "ExecutedCommand: channel cannot be null"),
                (0, l.jsx)(Z, { ...e, channel: a, messageId: t.id, interactionData: t.interactionData })
            ),
            [a, t.id, t.interactionData],
        ),
        D = (0, M.Am)(t),
        S = D?.type === d.G.APPLICATION_COMMAND && null != D.target_user ? new y.A(D.target_user) : null,
        U = D?.type === d.G.APPLICATION_COMMAND && null != t.messageReference && null != e.renderTargetMessage,
        w = (0, O.d8)(t.interaction?.user, a),
        F = (0, O.d8)(S, a),
        G = i.useMemo(() => (e.compact ? (0, Q.A)((0, T.i$)(u()(), "LT")) : null), [e.compact]),
        z = (0, x.Gp)(a.id),
        H = t.interaction;
    if (null == H || null == w) return null;
    function J() {
        if (null == H) return null;
        let n = en(e, H.user, 0, w, (e) => P(e, H.user, [C.A.AVATAR]), E),
            t = et(e, H.user, 0, w, (e) => P(e, H.user));
        return (0, l.jsxs)(i.Fragment, { children: [n, t] }, "user");
    }
    if (t?.activityInstance === null || (0, _.V)(t))
        ((n = Y.intl.format(Y.t["rg7U+C"], {
            userHook: J,
            commandHook: function () {
                let n = (function (e, n, t) {
                    let { showDataPopout: i, message: a, onClickCommand: s, onPopoutRequestClose: o } = e,
                        c = a.interaction.displayName;
                    return (0, l.jsx)(p.Y, {
                        targetElementRef: t,
                        renderPopout: n,
                        shouldShow: i,
                        position: "top",
                        align: "center",
                        onRequestClose: o,
                        animation: p.Y.Animation.FADE,
                        positionKey: null != a.interactionData ? "ready" : "loading",
                        children: (e) => {
                            let { onClick: n, ...i } = e;
                            if (a.type === X.lAJ.CHAT_INPUT_COMMAND || a.type === X.lAJ.INTERACTION_PREMIUM_UPSELL)
                                return (0, l.jsx)(f.D, {
                                    ...i,
                                    tag: "span",
                                    onClick: s,
                                    innerRef: t,
                                    children: (0, l.jsxs)("div", {
                                        className: r()($.lm, $.vk),
                                        children: [
                                            (0, l.jsx)(g.AppsIcon, {
                                                size: "custom",
                                                color: "currentColor",
                                                height: 10,
                                                width: 10,
                                                className: $.am,
                                            }),
                                            c,
                                        ],
                                    }),
                                });
                            if (!(0, _.V)(a)) return (0, l.jsx)("div", { className: $.p6, ref: t, children: c });
                            {
                                let e = (0, v.kF)(c);
                                return (0, l.jsx)(f.D, {
                                    ...i,
                                    tag: "span",
                                    onClick: function () {
                                        R._.dispatchToLastSubscribed(X.jej.OPEN_APP_LAUNCHER, {
                                            applicationId: a.applicationId,
                                        });
                                    },
                                    innerRef: t,
                                    children: (0, l.jsxs)("div", {
                                        className: r()($.lm, $.vk),
                                        children: [
                                            (0, l.jsx)(g.AppsIcon, {
                                                size: "custom",
                                                color: "currentColor",
                                                height: 10,
                                                width: 10,
                                                className: $.am,
                                            }),
                                            e,
                                        ],
                                    }),
                                });
                            }
                        },
                    });
                })(e, b, L);
                return (0, l.jsx)(i.Fragment, { children: n }, "command");
            },
        })),
            U && null != e.renderTargetMessage
                ? (n = (0, l.jsxs)(l.Fragment, { children: [n, (0, l.jsx)(el, {}), e.renderTargetMessage()] }))
                : null != S &&
                  (n = (0, l.jsxs)(l.Fragment, {
                      children: [
                          n,
                          (0, l.jsx)(el, {}),
                          (0, l.jsx)(function () {
                              if (null == S) return null;
                              let n = en(e, S, 1, F, (e) => P(e, S, [C.A.AVATAR]), E),
                                  t = et(e, S, 1, F, (e) => P(e, S));
                              return (0, l.jsxs)(i.Fragment, { children: [n, t] }, "target");
                          }, {}),
                      ],
                  })));
    else {
        function V() {
            ((0, N.A)({
                context: null != a ? { type: "channel", channel: a } : { type: "contextless" },
                openInPopout: !1,
                analyticsLocation: c,
            }),
                (0, A.L)({ guildId: a.guild_id }));
        }
        n = z
            ? Y.intl.format(Y.t.kfV8WM, {
                  userHook: J,
                  activityHook: function () {
                      return (0, l.jsx)(f.D, {
                          tag: "span",
                          onClick: V,
                          children: (0, l.jsx)("div", {
                              className: r()($.p6, $.vk),
                              children: Y.intl.string(Y.t.YTgRvn),
                          }),
                      });
                  },
              })
            : Y.intl.format(Y.t["6FeSyT"], { userHook: J });
    }
    return (0, l.jsx)(j.f5, {
        value: s,
        children: (0, l.jsx)("div", { className: r()($.JZ, $.NB, $.JE, G), "aria-hidden": !e.compact, children: n }),
    });
}
