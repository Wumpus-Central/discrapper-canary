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
    f = l(627363),
    h = l(669610),
    p = l(652180);
function b(e) {
    if (null != e.guildId) return p.default.fxZSL6;
    if (e.userIsBlockedFromLink) return p.default["0kSKEH"];
    let n = new Set(e.member.gameOrganizationRoleIds);
    return e.roles.some((e) => e.canLink && n.has(e.id)) ? null : p.default.kIqT8Y;
}
var g = l(112614),
    x = l(200214),
    N = l(207661),
    E = l(855986),
    y = l(47167),
    S = l(734057),
    j = l(994500),
    I = l(287809),
    C = l(132152),
    T = l(606618),
    A = l(851128),
    _ = l(610517),
    v = l(146587),
    L = l(491456);
function k(e) {
    let { game: n, gameOrganization: l, application: i, channelLinkChoices: r, displayNoun: s } = e,
        { roles: o, channels: d } = l,
        c = (0, E.yK)(
            [S.A, I.default, j.A],
            () =>
                d.map((e) => {
                    let n = r[e.lobbyId];
                    if (null == n) return null;
                    if (n.type === _.TW.NEW) return n.new_channel_name;
                    let l = S.A.getChannel(n.existing_channel_id);
                    return null != l ? (0, y.m1)(l, I.default, j.A) : "";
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
        className: L.NQ,
        children: [
            (0, t.jsx)(C.A, { gameOrganization: l, application: i, game: n }),
            o.length > 0
                ? (0, t.jsxs)("div", {
                      className: L.uW,
                      children: [
                          (0, t.jsxs)("div", {
                              className: L.bV,
                              children: [
                                  (0, t.jsx)(u.E, {
                                      variant: "body-md/semibold",
                                      color: "text-strong",
                                      children: v.intl.string(p.default.a5Zg5w),
                                  }),
                                  (0, t.jsx)(u.E, {
                                      variant: "body-sm/normal",
                                      color: "text-subtle",
                                      children: v.intl.format(p.default.rIarAg, { displayNoun: s, gameName: n.name }),
                                  }),
                              ],
                          }),
                          (0, t.jsx)(A.A, {
                              children: o.map((e) => {
                                  let { id: n, name: l } = e;
                                  return (0, t.jsx)(A.r, { role: { name: l } }, n);
                              }),
                          }),
                      ],
                  })
                : null,
            m.length > 0
                ? (0, t.jsxs)("div", {
                      className: L.uW,
                      children: [
                          (0, t.jsxs)("div", {
                              className: L.bV,
                              children: [
                                  (0, t.jsx)(u.E, {
                                      variant: "body-md/semibold",
                                      color: "text-strong",
                                      children: v.intl.string(p.default.DoLpwh),
                                  }),
                                  (0, t.jsx)(u.E, {
                                      variant: "body-sm/normal",
                                      color: "text-subtle",
                                      children: v.intl.format(p.default["0asS+9"], {
                                          displayNoun: s,
                                          gameName: n.name,
                                      }),
                                  }),
                              ],
                          }),
                          (0, t.jsx)(T.A, { links: m }),
                      ],
                  })
                : null,
        ],
    });
}
var W = l(276293),
    w = l(691885),
    O = l(95477),
    G = l(842937),
    z = l(808728),
    P = l(576705),
    M = l(652215),
    R = l(160684);
let B = function (e) {
    let n,
        { lobby: l, choice: i, linkableChannels: r, channelLinkChoices: s, onChange: u } = e,
        { lobbyId: o, name: d } = l,
        c = (0, E.cf)([I.default, j.A], () => Object.fromEntries(r.map((e) => [e.id, (0, y.m1)(e, I.default, j.A)])), [
            r,
        ]),
        m = (0, a.useMemo)(() => {
            let e = new Set();
            for (let [n, l] of Object.entries(s)) n !== o && l?.type === _.TW.EXISTING && e.add(l.existing_channel_id);
            let n = r
                    .filter((n) => (null == n.linkedLobby || n.linkedLobby.lobby_id === o) && !e.has(n.id))
                    .map((e) => ({ id: e.id, value: e.id, label: c[e.id], leading: W.TextIcon })),
                l = { id: "new", value: "new", label: v.intl.string(p.default["1GilEt"]) };
            return 0 === n.length
                ? [l]
                : [
                      { label: "", options: [l] },
                      { label: v.intl.string(p.default["9m3V15"]), options: n },
                  ];
        }, [r, s, o, c]),
        f = (0, a.useCallback)(
            (e) => {
                u(
                    o,
                    "new" === e
                        ? { type: _.TW.NEW, new_channel_name: (0, G.A)(d) }
                        : { type: _.TW.EXISTING, existing_channel_id: e },
                );
            },
            [o, d, u],
        ),
        h = (0, a.useCallback)(
            (e) => {
                u(o, { type: _.TW.NEW, new_channel_name: (0, G.A)(e) });
            },
            [o, u],
        ),
        b = i?.type === _.TW.NEW ? i.new_channel_name : null,
        g = (0, a.useRef)(null),
        x = null != b;
    return (
        (0, a.useEffect)(() => {
            let e = g.current;
            x && null != e && e.focus();
        }, [x]),
        i?.type === _.TW.NEW ? (n = "new") : i?.type === _.TW.EXISTING && (n = i.existing_channel_id),
        (0, t.jsxs)("div", {
            className: R.x,
            children: [
                (0, t.jsx)(w.l, {
                    label: l.name,
                    placeholder: v.intl.string(p.default.QhvmZM),
                    selectionMode: "single",
                    options: m,
                    value: n,
                    onSelectionChange: f,
                    fullWidth: !0,
                }),
                null != b
                    ? (0, t.jsx)(O.k, {
                          label: v.intl.formatToPlainString(p.default.phi7L5, { chatName: l.name }),
                          hideLabel: !0,
                          placeholder: v.intl.string(p.default.mWRWZh),
                          leading: W.TextIcon,
                          value: b,
                          onChange: h,
                          inputRef: g,
                          maxLength: 100,
                          fullWidth: !0,
                      })
                    : null,
            ],
        })
    );
};
function K(e) {
    let { guildId: n, lobbies: l, channelLinkChoices: a, onChannelLinkChoiceChange: i, displayNoun: r } = e,
        s = (0, E.yK)([z.A, P.A], () =>
            z.A.getSelectableChannels(n)
                .map((e) => {
                    let { channel: n } = e;
                    return n;
                })
                .filter((e) => {
                    var n;
                    return (
                        (n = P.A),
                        e.type === M.rbe.GUILD_TEXT &&
                            !e.nsfw &&
                            n.can(M.xBc.MANAGE_CHANNELS, e) &&
                            n.can(M.xBc.VIEW_CHANNEL, e) &&
                            n.can(M.xBc.SEND_MESSAGES, e)
                    );
                }),
        );
    return (0, t.jsxs)("div", {
        className: R.a,
        children: [
            l.map((e) =>
                (0, t.jsx)(
                    B,
                    { lobby: e, choice: a[e.lobbyId], linkableChannels: s, channelLinkChoices: a, onChange: i },
                    e.lobbyId,
                ),
            ),
            (0, t.jsx)(u.E, {
                variant: "body-sm/normal",
                color: "text-muted",
                children: v.intl.format(p.default.NouFcC, { displayNoun: r }),
            }),
        ],
    });
}
var H = l(192308),
    X = l(809049);
let Z = ["SELECT_ORGANIZATION", "SELECT_CHANNELS", "REVIEW"],
    D = Z.filter((e) => "SELECT_CHANNELS" !== e),
    V = [];
function J(e) {
    let { gameOrganization: n, application: l, isSelected: i, displayNoun: d, onClick: c } = e,
        m = (0, a.useMemo)(() => b(n), [n]);
    return (0, t.jsxs)(s.D, {
        className: r()(X.zJ, { [X.r9]: null != m, [X.wH]: i }),
        "aria-pressed": i,
        "aria-disabled": null != m,
        onClick: null == m ? c : void 0,
        children: [
            (0, t.jsx)(N.A, { gameOrganization: n, application: l }),
            (0, t.jsxs)("div", {
                className: X.gB,
                children: [
                    (0, t.jsx)(u.E, { variant: "body-md/semibold", color: "text-strong", children: n.name }),
                    (0, t.jsxs)(u.E, {
                        variant: "body-sm/medium",
                        color: "text-subtle",
                        className: X.oQ,
                        children: [
                            null != n.memberCount
                                ? (0, t.jsxs)("span", {
                                      className: X.JL,
                                      children: [
                                          (0, t.jsx)(o.GroupIcon, { size: "sm" }),
                                          n.memberCount,
                                          null != n.maxMembers ? `/${n.maxMembers}` : "",
                                      ],
                                  })
                                : null,
                            null != n.memberCount && null != m ? (0, t.jsx)("span", { children: "\u2022" }) : null,
                            null != m ? (0, t.jsx)("span", { children: v.intl.format(m, { displayNoun: d }) }) : null,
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
        u = (0, a.useMemo)(
            () =>
                null != n
                    ? (function (e) {
                          let n = [],
                              l = [];
                          for (let t of e) (null == b(t) ? n : l).push(t);
                          return [...n, ...l];
                      })(n)
                    : null,
            [n],
        );
    return (0, t.jsx)("div", {
        className: X.Kb,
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
        u = (0, g.A)(s).displayNoun,
        {
            data: o,
            isLoading: b,
            error: N,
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
                            let n = await (0, h.BB)(e);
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
        { data: E, isLoading: y } = (0, f.YY)(s),
        [S, j] = (0, a.useState)(null),
        [I, C] = (0, a.useState)({}),
        [T, A] = (0, a.useState)("SELECT_ORGANIZATION"),
        [L, W] = (0, a.useState)(!1),
        [w, O] = (0, a.useState)(null),
        G = (0, a.useCallback)((e, n) => {
            C((l) => ({ ...l, [e]: n }));
        }, []),
        z = S?.channels ?? V,
        P = N ?? w;
    if (null != P) return (0, t.jsx)(x.default, { ...r, error: P });
    if (!b && 0 === o.length)
        return (0, t.jsx)(d.a, {
            ...r,
            title: v.intl.formatToPlainString(p.default.Jua0d6, { displayNoun: u }),
            subtitle: v.intl.formatToPlainString(p.default["uJQ/fg"], { displayNoun: u, gameName: n.name }),
            actions: [{ text: v.intl.string(v.t["NX+WJN"]), variant: "primary", onClick: r.onClose }],
        });
    let M = null == S || z.length > 0,
        R = [
            {
                stepKey: "SELECT_ORGANIZATION",
                modalProps: {
                    title: v.intl.formatToPlainString(p.default.GdDUCS, { displayNoun: u }),
                    subtitle: v.intl.formatToPlainString(p.default.mI9ID5, { displayNoun: u, gameName: n.name }),
                },
                body:
                    b || y
                        ? (0, t.jsx)(c.y, {})
                        : (0, t.jsx)(Q, {
                              linkableGameOrganizations: o,
                              application: E,
                              selectedGameOrganization: S,
                              displayNoun: u,
                              onSelectGameOrganization: function (e) {
                                  (e.id !== S?.id && C({}), j(e));
                              },
                          }),
                nextEnabled: null != S,
            },
        ];
    return (
        M &&
            R.push({
                stepKey: "SELECT_CHANNELS",
                modalProps: {
                    title: v.intl.formatToPlainString(p.default["z/blIz"], { displayNoun: u }),
                    subtitle: v.intl.string(p.default.KHLp70),
                },
                body:
                    null != S
                        ? (0, t.jsx)(K, {
                              guildId: i,
                              lobbies: z,
                              channelLinkChoices: I,
                              onChannelLinkChoiceChange: G,
                              displayNoun: u,
                          })
                        : null,
                nextEnabled: z.every((e) => {
                    let n = I[e.lobbyId];
                    return null != n && (n.type === _.TW.EXISTING || "" !== n.new_channel_name);
                }),
            }),
        R.push({
            stepKey: "REVIEW",
            modalProps: { title: v.intl.string(p.default["5Y95WX"]) },
            body:
                null != S
                    ? (0, t.jsx)(k, {
                          game: n,
                          gameOrganization: S,
                          application: E,
                          channelLinkChoices: I,
                          displayNoun: u,
                      })
                    : null,
            nextButtonProps: { text: v.intl.formatToPlainString(p.default.PzMRNg, { displayNoun: u }) },
            backButtonProps: { text: v.intl.string(v.t["13/7kX"]), disabled: L },
            onNext: async function () {
                if (null == S) return !1;
                W(!0);
                try {
                    var e;
                    return (
                        await (0, h.s3)({
                            guildId: i,
                            gameOrganizationId: S.id,
                            applicationId: S.applicationId,
                            channelLinkChoices: I,
                        }),
                        (e = { game: n, guildId: i, gameOrganizationName: S.name, displayNoun: u }),
                        (0, H.mM)(async () => {
                            let { default: n } = await l.e(887707).then(l.bind(l, 258134));
                            return (l) => (0, t.jsx)(n, { ...e, ...l });
                        }),
                        !0
                    );
                } catch (e) {
                    return (O(e), !1);
                } finally {
                    W(!1);
                }
            },
        }),
        (0, t.jsx)(m.t, {
            ...r,
            dismissable: !L,
            steps: R,
            currentStepKey: T,
            numberedSteps: M ? Z : D,
            onStepChange: A,
        })
    );
}
