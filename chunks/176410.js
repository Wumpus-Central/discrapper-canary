(l.d(n, { default: () => Y }), l(321073));
var t = l(477900),
    a = l(582128),
    i = l(503698),
    r = l.n(i),
    s = l(939249),
    u = l(834730),
    o = l(177953),
    d = l(404938),
    c = l(289873),
    m = l(673705),
    f = l(627784),
    h = l(627363),
    g = l(669610),
    p = l(207661),
    b = l(855986),
    x = l(47167),
    N = l(734057),
    y = l(994500),
    E = l(287809),
    S = l(132152),
    j = l(606618),
    I = l(851128),
    C = l(610517),
    T = l(652180),
    A = l(792996),
    v = l(491456);
function _(e) {
    let { game: n, gameOrganization: l, application: i, channelLinkChoices: r, displayNoun: s } = e,
        { roles: o, channels: d } = l,
        c = (0, b.yK)(
            [N.A, E.default, y.A],
            () =>
                d.map((e) => {
                    let n = r[e.lobbyId];
                    if (null == n) return null;
                    if (n.type === C.TW.NEW) return n.new_channel_name;
                    let l = N.A.getChannel(n.existing_channel_id);
                    return null != l ? (0, x.m1)(l, E.default, y.A) : "";
                }),
            [d, r],
        ),
        m = (0, a.useMemo)(() => {
            let e = [];
            return (
                d.forEach((n, l) => {
                    let t = c[l];
                    null != t && e.push({ id: n.lobbyId, channelName: t, chatName: n.name });
                }),
                e
            );
        }, [d, c]);
    return (0, t.jsxs)("div", {
        className: v.NQ,
        children: [
            (0, t.jsx)(S.A, { gameOrganization: l, application: i, game: n }),
            o.length > 0
                ? (0, t.jsxs)("div", {
                      className: v.uW,
                      children: [
                          (0, t.jsxs)("div", {
                              className: v.bV,
                              children: [
                                  (0, t.jsx)(u.E, {
                                      variant: "body-md/semibold",
                                      color: "text-strong",
                                      children: A.intl.string(T.default.a5Zg5w),
                                  }),
                                  (0, t.jsx)(u.E, {
                                      variant: "body-sm/normal",
                                      color: "text-subtle",
                                      children: A.intl.format(T.default.rIarAg, { displayNoun: s, gameName: n.name }),
                                  }),
                              ],
                          }),
                          (0, t.jsx)(I.A, {
                              children: o.map((e) => {
                                  let { id: n, name: l } = e;
                                  return (0, t.jsx)(I.r, { role: { name: l } }, n);
                              }),
                          }),
                      ],
                  })
                : null,
            m.length > 0
                ? (0, t.jsxs)("div", {
                      className: v.uW,
                      children: [
                          (0, t.jsxs)("div", {
                              className: v.bV,
                              children: [
                                  (0, t.jsx)(u.E, {
                                      variant: "body-md/semibold",
                                      color: "text-strong",
                                      children: A.intl.string(T.default.DoLpwh),
                                  }),
                                  (0, t.jsx)(u.E, {
                                      variant: "body-sm/normal",
                                      color: "text-subtle",
                                      children: A.intl.format(T.default["0asS+9"], {
                                          displayNoun: s,
                                          gameName: n.name,
                                      }),
                                  }),
                              ],
                          }),
                          (0, t.jsx)(j.A, { links: m }),
                      ],
                  })
                : null,
        ],
    });
}
var L = l(276293),
    k = l(691885),
    W = l(95477),
    w = l(842937),
    O = l(808728),
    G = l(576705),
    z = l(652215),
    M = l(160684);
let P = function (e) {
    let n,
        { lobby: l, choice: i, linkableChannels: r, channelLinkChoices: s, onChange: u } = e,
        { lobbyId: o, name: d } = l,
        c = (0, b.cf)([E.default, y.A], () => Object.fromEntries(r.map((e) => [e.id, (0, x.m1)(e, E.default, y.A)])), [
            r,
        ]),
        m = (0, a.useMemo)(() => {
            let e = new Set();
            for (let [n, l] of Object.entries(s)) n !== o && l?.type === C.TW.EXISTING && e.add(l.existing_channel_id);
            let n = r
                    .filter((n) => (null == n.linkedLobby || n.linkedLobby.lobby_id === o) && !e.has(n.id))
                    .map((e) => ({ id: e.id, value: e.id, label: c[e.id], leading: L.TextIcon })),
                l = { id: "new", value: "new", label: A.intl.string(T.default["1GilEt"]) };
            return 0 === n.length
                ? [l]
                : [
                      { label: "", options: [l] },
                      { label: A.intl.string(T.default["9m3V15"]), options: n },
                  ];
        }, [r, s, o, c]),
        f = (0, a.useCallback)(
            (e) => {
                u(
                    o,
                    "new" === e
                        ? { type: C.TW.NEW, new_channel_name: (0, w.A)(d) }
                        : { type: C.TW.EXISTING, existing_channel_id: e },
                );
            },
            [o, d, u],
        ),
        h = (0, a.useCallback)(
            (e) => {
                u(o, { type: C.TW.NEW, new_channel_name: (0, w.A)(e) });
            },
            [o, u],
        ),
        g = i?.type === C.TW.NEW ? i.new_channel_name : null,
        p = (0, a.useRef)(null),
        N = null != g;
    return (
        (0, a.useEffect)(() => {
            let e = p.current;
            N && null != e && e.focus();
        }, [N]),
        i?.type === C.TW.NEW ? (n = "new") : i?.type === C.TW.EXISTING && (n = i.existing_channel_id),
        (0, t.jsxs)("div", {
            className: M.x,
            children: [
                (0, t.jsx)(k.l, {
                    label: l.name,
                    placeholder: A.intl.string(T.default.QhvmZM),
                    selectionMode: "single",
                    options: m,
                    value: n,
                    onSelectionChange: f,
                    fullWidth: !0,
                }),
                null != g
                    ? (0, t.jsx)(W.k, {
                          label: A.intl.formatToPlainString(T.default.phi7L5, { chatName: l.name }),
                          hideLabel: !0,
                          placeholder: A.intl.string(T.default.mWRWZh),
                          leading: L.TextIcon,
                          value: g,
                          onChange: h,
                          inputRef: p,
                          maxLength: 100,
                          fullWidth: !0,
                      })
                    : null,
            ],
        })
    );
};
function R(e) {
    let { guildId: n, lobbies: l, channelLinkChoices: a, onChannelLinkChoiceChange: i, displayNoun: r } = e,
        s = (0, b.yK)([O.A, G.A], () =>
            O.A.getSelectableChannels(n)
                .map((e) => {
                    let { channel: n } = e;
                    return n;
                })
                .filter((e) => {
                    var n;
                    return (
                        (n = G.A),
                        e.type === z.rbe.GUILD_TEXT &&
                            !e.nsfw &&
                            n.can(z.xBc.MANAGE_CHANNELS, e) &&
                            n.can(z.xBc.VIEW_CHANNEL, e) &&
                            n.can(z.xBc.SEND_MESSAGES, e)
                    );
                }),
        );
    return (0, t.jsxs)("div", {
        className: M.a,
        children: [
            l.map((e) =>
                (0, t.jsx)(
                    P,
                    { lobby: e, choice: a[e.lobbyId], linkableChannels: s, channelLinkChoices: a, onChange: i },
                    e.lobbyId,
                ),
            ),
            (0, t.jsx)(u.E, {
                variant: "body-sm/normal",
                color: "text-muted",
                children: A.intl.format(T.default.NouFcC, { displayNoun: r }),
            }),
        ],
    });
}
var B = l(192308),
    K = l(809049);
let H = ["SELECT_ORGANIZATION", "SELECT_CHANNELS", "REVIEW"],
    X = H.filter((e) => "SELECT_CHANNELS" !== e),
    Z = [];
function D(e) {
    return e instanceof f.LG ? e.getAnyErrorMessage() : A.intl.string(A.t["rTU7/z"]);
}
function V(e) {
    if (null != e.guildId) return T.default.fxZSL6;
    if (e.userIsBlockedFromLink) return T.default["0kSKEH"];
    let n = new Set(e.member.gameOrganizationRoleIds);
    return e.roles.some((e) => e.canLink && n.has(e.id)) ? null : T.default.kIqT8Y;
}
function J(e) {
    let { gameOrganization: n, application: l, isSelected: i, displayNoun: d, onClick: c } = e,
        m = (0, a.useMemo)(() => V(n), [n]);
    return (0, t.jsxs)(s.D, {
        className: r()(K.zJ, { [K.r9]: null != m, [K.wH]: i }),
        "aria-pressed": i,
        "aria-disabled": null != m,
        onClick: null == m ? c : void 0,
        children: [
            (0, t.jsx)(p.A, { gameOrganization: n, application: l }),
            (0, t.jsxs)("div", {
                className: K.gB,
                children: [
                    (0, t.jsx)(u.E, { variant: "body-md/semibold", color: "text-strong", children: n.name }),
                    (0, t.jsxs)(u.E, {
                        variant: "body-sm/medium",
                        color: "text-subtle",
                        className: K.oQ,
                        children: [
                            null != n.memberCount
                                ? (0, t.jsxs)("span", {
                                      className: K.JL,
                                      children: [
                                          (0, t.jsx)(o.GroupIcon, { size: "sm" }),
                                          n.memberCount,
                                          null != n.maxMembers ? `/${n.maxMembers}` : "",
                                      ],
                                  })
                                : null,
                            null != n.memberCount && null != m ? (0, t.jsx)("span", { children: "\u2022" }) : null,
                            null != m ? (0, t.jsx)("span", { children: A.intl.format(m, { displayNoun: d }) }) : null,
                        ],
                    }),
                ],
            }),
        ],
    });
}
function Q(e) {
    let {
            linkableGameOrganizations: n,
            application: l,
            selectedGameOrganization: i,
            onSelectGameOrganization: r,
            displayNoun: s,
        } = e,
        u = (0, a.useMemo)(() => {
            if (null == n) return null;
            let e = [],
                l = [];
            for (let t of n) (null == V(t) ? e : l).push(t);
            return [...e, ...l];
        }, [n]);
    return (0, t.jsx)("div", {
        className: K.Kb,
        children: u?.map((e) =>
            (0, t.jsx)(
                J,
                {
                    gameOrganization: e,
                    application: l,
                    onClick: () => r(e),
                    isSelected: i?.id === e.id,
                    displayNoun: s,
                },
                e.id,
            ),
        ),
    });
}
function Y(e) {
    let { game: n, guildId: i, ...r } = e,
        s = n.getOfficialApplicationId(),
        u = "other",
        {
            data: o,
            isLoading: f,
            error: p,
        } = (function (e) {
            let [n, l] = (0, a.useState)([]),
                [t, i] = (0, a.useState)(!0),
                [r, s] = (0, a.useState)(null);
            return (
                (0, a.useEffect)(() => {
                    (async () => {
                        if (null == e) {
                            (l([]), i(!1));
                            return;
                        }
                        try {
                            i(!0);
                            let n = await (0, g.BB)(e);
                            l(n);
                        } catch (e) {
                            s(e);
                        } finally {
                            i(!1);
                        }
                    })();
                }, [e]),
                { data: n, isLoading: t, error: r }
            );
        })(s),
        { data: b, isLoading: x } = (0, h.YY)(s),
        [N, y] = (0, a.useState)(null),
        [E, S] = (0, a.useState)({}),
        [j, I] = (0, a.useState)("SELECT_ORGANIZATION"),
        [v, L] = (0, a.useState)(!1),
        [k, W] = (0, a.useState)(null),
        w = (0, a.useCallback)((e, n) => {
            S((l) => ({ ...l, [e]: n }));
        }, []),
        O = N?.channels ?? Z;
    if (!f && null == p && 0 === o.length)
        return (0, t.jsx)(d.a, {
            ...r,
            title: A.intl.formatToPlainString(T.default.Jua0d6, { displayNoun: u }),
            subtitle: A.intl.formatToPlainString(T.default["uJQ/fg"], { displayNoun: u, gameName: n.name }),
            actions: [{ text: A.intl.string(A.t["NX+WJN"]), variant: "primary", onClick: r.onClose }],
        });
    let G = null == N || O.length > 0,
        z = [
            {
                stepKey: "SELECT_ORGANIZATION",
                modalProps: {
                    title: A.intl.formatToPlainString(T.default.GdDUCS, { displayNoun: u }),
                    subtitle:
                        null == p
                            ? A.intl.formatToPlainString(T.default.mI9ID5, { displayNoun: u, gameName: n.name })
                            : void 0,
                    notice: null != p ? { message: D(p), type: "critical", role: "alert" } : void 0,
                },
                body:
                    null != p
                        ? null
                        : f || x
                          ? (0, t.jsx)(c.y, {})
                          : (0, t.jsx)(Q, {
                                linkableGameOrganizations: o,
                                application: b,
                                selectedGameOrganization: N,
                                displayNoun: u,
                                onSelectGameOrganization: function (e) {
                                    (e.id !== N?.id && S({}), y(e));
                                },
                            }),
                nextEnabled: null != N,
            },
        ];
    return (
        G &&
            z.push({
                stepKey: "SELECT_CHANNELS",
                modalProps: {
                    title: A.intl.formatToPlainString(T.default["z/blIz"], { displayNoun: u }),
                    subtitle: A.intl.string(T.default.KHLp70),
                },
                body:
                    null != N
                        ? (0, t.jsx)(R, {
                              guildId: i,
                              lobbies: O,
                              channelLinkChoices: E,
                              onChannelLinkChoiceChange: w,
                              displayNoun: u,
                          })
                        : null,
                nextEnabled: O.every((e) => {
                    let n = E[e.lobbyId];
                    return null != n && (n.type === C.TW.EXISTING || "" !== n.new_channel_name);
                }),
            }),
        z.push({
            stepKey: "REVIEW",
            modalProps: {
                title: A.intl.string(T.default["5Y95WX"]),
                notice: null != k ? { message: k, type: "critical", role: "alert" } : void 0,
            },
            body:
                null != N
                    ? (0, t.jsx)(_, {
                          game: n,
                          gameOrganization: N,
                          application: b,
                          channelLinkChoices: E,
                          displayNoun: u,
                      })
                    : null,
            nextButtonProps: { text: A.intl.formatToPlainString(T.default.PzMRNg, { displayNoun: u }) },
            backButtonProps: { text: A.intl.string(A.t["13/7kX"]), disabled: v },
            onNext: async function () {
                if (null == N) return !1;
                (W(null), L(!0));
                try {
                    var e;
                    return (
                        await (0, g.s3)({
                            guildId: i,
                            gameOrganizationId: N.id,
                            applicationId: N.applicationId,
                            channelLinkChoices: E,
                        }),
                        (e = { game: n, guildId: i, gameOrganizationName: N.name, displayNoun: u }),
                        (0, B.mM)(async () => {
                            let { default: n } = await l.e(887707).then(l.bind(l, 258134));
                            return (l) => (0, t.jsx)(n, { ...e, ...l });
                        }),
                        !0
                    );
                } catch (e) {
                    return (W(D(e)), !1);
                } finally {
                    L(!1);
                }
            },
        }),
        (0, t.jsx)(m.t, {
            ...r,
            dismissable: !v,
            steps: z,
            currentStepKey: j,
            numberedSteps: G ? H : X,
            onStepChange: function (e) {
                (W(null), I(e));
            },
        })
    );
}
