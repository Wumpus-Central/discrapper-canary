(l.d(n, { default: () => U }), l(321073));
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
    p = l(652180);
function b(e) {
    if (null != e.guildId) return p.default.fxZSL6;
    if (e.userIsBlockedFromLink) return p.default["0kSKEH"];
    let n = new Set(e.member.gameOrganizationRoleIds);
    return e.roles.some((e) => e.canLink && n.has(e.id)) ? null : p.default.kIqT8Y;
}
var x = l(112614),
    N = l(207661),
    y = l(855986),
    E = l(47167),
    S = l(734057),
    j = l(994500),
    I = l(287809),
    C = l(132152),
    T = l(606618),
    A = l(851128),
    v = l(610517),
    _ = l(146587),
    L = l(491456);
function k(e) {
    let { game: n, gameOrganization: l, application: i, channelLinkChoices: r, displayNoun: s } = e,
        { roles: o, channels: d } = l,
        c = (0, y.yK)(
            [S.A, I.default, j.A],
            () =>
                d.map((e) => {
                    let n = r[e.lobbyId];
                    if (null == n) return null;
                    if (n.type === v.TW.NEW) return n.new_channel_name;
                    let l = S.A.getChannel(n.existing_channel_id);
                    return null != l ? (0, E.m1)(l, I.default, j.A) : "";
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
                                      children: _.intl.string(p.default.a5Zg5w),
                                  }),
                                  (0, t.jsx)(u.E, {
                                      variant: "body-sm/normal",
                                      color: "text-subtle",
                                      children: _.intl.format(p.default.rIarAg, { displayNoun: s, gameName: n.name }),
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
                                      children: _.intl.string(p.default.DoLpwh),
                                  }),
                                  (0, t.jsx)(u.E, {
                                      variant: "body-sm/normal",
                                      color: "text-subtle",
                                      children: _.intl.format(p.default["0asS+9"], {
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
    M = l(576705),
    P = l(652215),
    R = l(160684);
let B = function (e) {
    let n,
        { lobby: l, choice: i, linkableChannels: r, channelLinkChoices: s, onChange: u } = e,
        { lobbyId: o, name: d } = l,
        c = (0, y.cf)([I.default, j.A], () => Object.fromEntries(r.map((e) => [e.id, (0, E.m1)(e, I.default, j.A)])), [
            r,
        ]),
        m = (0, a.useMemo)(() => {
            let e = new Set();
            for (let [n, l] of Object.entries(s)) n !== o && l?.type === v.TW.EXISTING && e.add(l.existing_channel_id);
            let n = r
                    .filter((n) => (null == n.linkedLobby || n.linkedLobby.lobby_id === o) && !e.has(n.id))
                    .map((e) => ({ id: e.id, value: e.id, label: c[e.id], leading: W.TextIcon })),
                l = { id: "new", value: "new", label: _.intl.string(p.default["1GilEt"]) };
            return 0 === n.length
                ? [l]
                : [
                      { label: "", options: [l] },
                      { label: _.intl.string(p.default["9m3V15"]), options: n },
                  ];
        }, [r, s, o, c]),
        f = (0, a.useCallback)(
            (e) => {
                u(
                    o,
                    "new" === e
                        ? { type: v.TW.NEW, new_channel_name: (0, G.A)(d) }
                        : { type: v.TW.EXISTING, existing_channel_id: e },
                );
            },
            [o, d, u],
        ),
        h = (0, a.useCallback)(
            (e) => {
                u(o, { type: v.TW.NEW, new_channel_name: (0, G.A)(e) });
            },
            [o, u],
        ),
        g = i?.type === v.TW.NEW ? i.new_channel_name : null,
        b = (0, a.useRef)(null),
        x = null != g;
    return (
        (0, a.useEffect)(() => {
            let e = b.current;
            x && null != e && e.focus();
        }, [x]),
        i?.type === v.TW.NEW ? (n = "new") : i?.type === v.TW.EXISTING && (n = i.existing_channel_id),
        (0, t.jsxs)("div", {
            className: R.x,
            children: [
                (0, t.jsx)(w.l, {
                    label: l.name,
                    placeholder: _.intl.string(p.default.QhvmZM),
                    selectionMode: "single",
                    options: m,
                    value: n,
                    onSelectionChange: f,
                    fullWidth: !0,
                }),
                null != g
                    ? (0, t.jsx)(O.k, {
                          label: _.intl.formatToPlainString(p.default.phi7L5, { chatName: l.name }),
                          hideLabel: !0,
                          placeholder: _.intl.string(p.default.mWRWZh),
                          leading: W.TextIcon,
                          value: g,
                          onChange: h,
                          inputRef: b,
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
        s = (0, y.yK)([z.A, M.A], () =>
            z.A.getSelectableChannels(n)
                .map((e) => {
                    let { channel: n } = e;
                    return n;
                })
                .filter((e) => {
                    var n;
                    return (
                        (n = M.A),
                        e.type === P.rbe.GUILD_TEXT &&
                            !e.nsfw &&
                            n.can(P.xBc.MANAGE_CHANNELS, e) &&
                            n.can(P.xBc.VIEW_CHANNEL, e) &&
                            n.can(P.xBc.SEND_MESSAGES, e)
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
                children: _.intl.format(p.default.NouFcC, { displayNoun: r }),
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
    return e instanceof f.LG ? e.getAnyErrorMessage() : _.intl.string(_.t["rTU7/z"]);
}
function Q(e) {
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
                            null != m ? (0, t.jsx)("span", { children: _.intl.format(m, { displayNoun: d }) }) : null,
                        ],
                    }),
                ],
            }),
        ],
    });
}
function Y(e) {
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
                Q,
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
function U(e) {
    let { game: n, guildId: i, ...r } = e,
        s = n.getOfficialApplicationId(),
        u = (0, x.A)(s).displayNoun,
        {
            data: o,
            isLoading: f,
            error: b,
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
        { data: N, isLoading: y } = (0, h.YY)(s),
        [E, S] = (0, a.useState)(null),
        [j, I] = (0, a.useState)({}),
        [C, T] = (0, a.useState)("SELECT_ORGANIZATION"),
        [A, L] = (0, a.useState)(!1),
        [W, w] = (0, a.useState)(null),
        O = (0, a.useCallback)((e, n) => {
            I((l) => ({ ...l, [e]: n }));
        }, []),
        G = E?.channels ?? V;
    if (!f && null == b && 0 === o.length)
        return (0, t.jsx)(d.a, {
            ...r,
            title: _.intl.formatToPlainString(p.default.Jua0d6, { displayNoun: u }),
            subtitle: _.intl.formatToPlainString(p.default["uJQ/fg"], { displayNoun: u, gameName: n.name }),
            actions: [{ text: _.intl.string(_.t["NX+WJN"]), variant: "primary", onClick: r.onClose }],
        });
    let z = null == E || G.length > 0,
        M = [
            {
                stepKey: "SELECT_ORGANIZATION",
                modalProps: {
                    title: _.intl.formatToPlainString(p.default.GdDUCS, { displayNoun: u }),
                    subtitle:
                        null == b
                            ? _.intl.formatToPlainString(p.default.mI9ID5, { displayNoun: u, gameName: n.name })
                            : void 0,
                    notice: null != b ? { message: J(b), type: "critical", role: "alert" } : void 0,
                },
                body:
                    null != b
                        ? null
                        : f || y
                          ? (0, t.jsx)(c.y, {})
                          : (0, t.jsx)(Y, {
                                linkableGameOrganizations: o,
                                application: N,
                                selectedGameOrganization: E,
                                displayNoun: u,
                                onSelectGameOrganization: function (e) {
                                    (e.id !== E?.id && I({}), S(e));
                                },
                            }),
                nextEnabled: null != E,
            },
        ];
    return (
        z &&
            M.push({
                stepKey: "SELECT_CHANNELS",
                modalProps: {
                    title: _.intl.formatToPlainString(p.default["z/blIz"], { displayNoun: u }),
                    subtitle: _.intl.string(p.default.KHLp70),
                },
                body:
                    null != E
                        ? (0, t.jsx)(K, {
                              guildId: i,
                              lobbies: G,
                              channelLinkChoices: j,
                              onChannelLinkChoiceChange: O,
                              displayNoun: u,
                          })
                        : null,
                nextEnabled: G.every((e) => {
                    let n = j[e.lobbyId];
                    return null != n && (n.type === v.TW.EXISTING || "" !== n.new_channel_name);
                }),
            }),
        M.push({
            stepKey: "REVIEW",
            modalProps: {
                title: _.intl.string(p.default["5Y95WX"]),
                notice: null != W ? { message: W, type: "critical", role: "alert" } : void 0,
            },
            body:
                null != E
                    ? (0, t.jsx)(k, {
                          game: n,
                          gameOrganization: E,
                          application: N,
                          channelLinkChoices: j,
                          displayNoun: u,
                      })
                    : null,
            nextButtonProps: { text: _.intl.formatToPlainString(p.default.PzMRNg, { displayNoun: u }) },
            backButtonProps: { text: _.intl.string(_.t["13/7kX"]), disabled: A },
            onNext: async function () {
                if (null == E) return !1;
                (w(null), L(!0));
                try {
                    var e;
                    return (
                        await (0, g.s3)({
                            guildId: i,
                            gameOrganizationId: E.id,
                            applicationId: E.applicationId,
                            channelLinkChoices: j,
                        }),
                        (e = { game: n, guildId: i, gameOrganizationName: E.name, displayNoun: u }),
                        (0, H.mM)(async () => {
                            let { default: n } = await l.e(887707).then(l.bind(l, 258134));
                            return (l) => (0, t.jsx)(n, { ...e, ...l });
                        }),
                        !0
                    );
                } catch (e) {
                    return (w(J(e)), !1);
                } finally {
                    L(!1);
                }
            },
        }),
        (0, t.jsx)(m.t, {
            ...r,
            dismissable: !A,
            steps: M,
            currentStepKey: C,
            numberedSteps: z ? Z : D,
            onStepChange: function (e) {
                (w(null), T(e));
            },
        })
    );
}
