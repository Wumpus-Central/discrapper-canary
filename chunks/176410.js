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
    p = l(112614),
    b = l(207661),
    x = l(855986),
    N = l(47167),
    y = l(734057),
    E = l(994500),
    S = l(287809),
    j = l(132152),
    I = l(606618),
    C = l(851128),
    T = l(610517),
    A = l(652180),
    v = l(146587),
    _ = l(491456);
function L(e) {
    let { game: n, gameOrganization: l, application: i, channelLinkChoices: r, displayNoun: s } = e,
        { roles: o, channels: d } = l,
        c = (0, x.yK)(
            [y.A, S.default, E.A],
            () =>
                d.map((e) => {
                    let n = r[e.lobbyId];
                    if (null == n) return null;
                    if (n.type === T.TW.NEW) return n.new_channel_name;
                    let l = y.A.getChannel(n.existing_channel_id);
                    return null != l ? (0, N.m1)(l, S.default, E.A) : "";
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
        className: _.NQ,
        children: [
            (0, t.jsx)(j.A, { gameOrganization: l, application: i, game: n }),
            o.length > 0
                ? (0, t.jsxs)("div", {
                      className: _.uW,
                      children: [
                          (0, t.jsxs)("div", {
                              className: _.bV,
                              children: [
                                  (0, t.jsx)(u.E, {
                                      variant: "body-md/semibold",
                                      color: "text-strong",
                                      children: v.intl.string(A.default.a5Zg5w),
                                  }),
                                  (0, t.jsx)(u.E, {
                                      variant: "body-sm/normal",
                                      color: "text-subtle",
                                      children: v.intl.format(A.default.rIarAg, { displayNoun: s, gameName: n.name }),
                                  }),
                              ],
                          }),
                          (0, t.jsx)(C.A, {
                              children: o.map((e) => {
                                  let { id: n, name: l } = e;
                                  return (0, t.jsx)(C.r, { role: { name: l } }, n);
                              }),
                          }),
                      ],
                  })
                : null,
            m.length > 0
                ? (0, t.jsxs)("div", {
                      className: _.uW,
                      children: [
                          (0, t.jsxs)("div", {
                              className: _.bV,
                              children: [
                                  (0, t.jsx)(u.E, {
                                      variant: "body-md/semibold",
                                      color: "text-strong",
                                      children: v.intl.string(A.default.DoLpwh),
                                  }),
                                  (0, t.jsx)(u.E, {
                                      variant: "body-sm/normal",
                                      color: "text-subtle",
                                      children: v.intl.format(A.default["0asS+9"], {
                                          displayNoun: s,
                                          gameName: n.name,
                                      }),
                                  }),
                              ],
                          }),
                          (0, t.jsx)(I.A, { links: m }),
                      ],
                  })
                : null,
        ],
    });
}
var k = l(276293),
    W = l(691885),
    w = l(95477),
    O = l(842937),
    G = l(808728),
    z = l(576705),
    M = l(652215),
    P = l(160684);
let R = function (e) {
    let n,
        { lobby: l, choice: i, linkableChannels: r, channelLinkChoices: s, onChange: u } = e,
        { lobbyId: o, name: d } = l,
        c = (0, x.cf)([S.default, E.A], () => Object.fromEntries(r.map((e) => [e.id, (0, N.m1)(e, S.default, E.A)])), [
            r,
        ]),
        m = (0, a.useMemo)(() => {
            let e = new Set();
            for (let [n, l] of Object.entries(s)) n !== o && l?.type === T.TW.EXISTING && e.add(l.existing_channel_id);
            let n = r
                    .filter((n) => (null == n.linkedLobby || n.linkedLobby.lobby_id === o) && !e.has(n.id))
                    .map((e) => ({ id: e.id, value: e.id, label: c[e.id], leading: k.TextIcon })),
                l = { id: "new", value: "new", label: v.intl.string(A.default["1GilEt"]) };
            return 0 === n.length
                ? [l]
                : [
                      { label: "", options: [l] },
                      { label: v.intl.string(A.default["9m3V15"]), options: n },
                  ];
        }, [r, s, o, c]),
        f = (0, a.useCallback)(
            (e) => {
                u(
                    o,
                    "new" === e
                        ? { type: T.TW.NEW, new_channel_name: (0, O.A)(d) }
                        : { type: T.TW.EXISTING, existing_channel_id: e },
                );
            },
            [o, d, u],
        ),
        h = (0, a.useCallback)(
            (e) => {
                u(o, { type: T.TW.NEW, new_channel_name: (0, O.A)(e) });
            },
            [o, u],
        ),
        g = i?.type === T.TW.NEW ? i.new_channel_name : null,
        p = (0, a.useRef)(null),
        b = null != g;
    return (
        (0, a.useEffect)(() => {
            let e = p.current;
            b && null != e && e.focus();
        }, [b]),
        i?.type === T.TW.NEW ? (n = "new") : i?.type === T.TW.EXISTING && (n = i.existing_channel_id),
        (0, t.jsxs)("div", {
            className: P.x,
            children: [
                (0, t.jsx)(W.l, {
                    label: l.name,
                    placeholder: v.intl.string(A.default.QhvmZM),
                    selectionMode: "single",
                    options: m,
                    value: n,
                    onSelectionChange: f,
                    fullWidth: !0,
                }),
                null != g
                    ? (0, t.jsx)(w.k, {
                          label: v.intl.formatToPlainString(A.default.phi7L5, { chatName: l.name }),
                          hideLabel: !0,
                          placeholder: v.intl.string(A.default.mWRWZh),
                          leading: k.TextIcon,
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
function B(e) {
    let { guildId: n, lobbies: l, channelLinkChoices: a, onChannelLinkChoiceChange: i, displayNoun: r } = e,
        s = (0, x.yK)([G.A, z.A], () =>
            G.A.getSelectableChannels(n)
                .map((e) => {
                    let { channel: n } = e;
                    return n;
                })
                .filter((e) => {
                    var n;
                    return (
                        (n = z.A),
                        e.type === M.rbe.GUILD_TEXT &&
                            !e.nsfw &&
                            n.can(M.xBc.MANAGE_CHANNELS, e) &&
                            n.can(M.xBc.VIEW_CHANNEL, e) &&
                            n.can(M.xBc.SEND_MESSAGES, e)
                    );
                }),
        );
    return (0, t.jsxs)("div", {
        className: P.a,
        children: [
            l.map((e) =>
                (0, t.jsx)(
                    R,
                    { lobby: e, choice: a[e.lobbyId], linkableChannels: s, channelLinkChoices: a, onChange: i },
                    e.lobbyId,
                ),
            ),
            (0, t.jsx)(u.E, {
                variant: "body-sm/normal",
                color: "text-muted",
                children: v.intl.format(A.default.NouFcC, { displayNoun: r }),
            }),
        ],
    });
}
var K = l(192308),
    H = l(809049);
let X = ["SELECT_ORGANIZATION", "SELECT_CHANNELS", "REVIEW"],
    Z = X.filter((e) => "SELECT_CHANNELS" !== e),
    D = [];
function V(e) {
    return e instanceof f.LG ? e.getAnyErrorMessage() : v.intl.string(v.t["rTU7/z"]);
}
function J(e) {
    if (null != e.guildId) return A.default.fxZSL6;
    if (e.userIsBlockedFromLink) return A.default["0kSKEH"];
    let n = new Set(e.member.gameOrganizationRoleIds);
    return e.roles.some((e) => e.canLink && n.has(e.id)) ? null : A.default.kIqT8Y;
}
function Q(e) {
    let { gameOrganization: n, application: l, isSelected: i, displayNoun: d, onClick: c } = e,
        m = (0, a.useMemo)(() => J(n), [n]);
    return (0, t.jsxs)(s.D, {
        className: r()(H.zJ, { [H.r9]: null != m, [H.wH]: i }),
        "aria-pressed": i,
        "aria-disabled": null != m,
        onClick: null == m ? c : void 0,
        children: [
            (0, t.jsx)(b.A, { gameOrganization: n, application: l }),
            (0, t.jsxs)("div", {
                className: H.gB,
                children: [
                    (0, t.jsx)(u.E, { variant: "body-md/semibold", color: "text-strong", children: n.name }),
                    (0, t.jsxs)(u.E, {
                        variant: "body-sm/medium",
                        color: "text-subtle",
                        className: H.oQ,
                        children: [
                            null != n.memberCount
                                ? (0, t.jsxs)("span", {
                                      className: H.JL,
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
function Y(e) {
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
            for (let t of n) (null == J(t) ? e : l).push(t);
            return [...e, ...l];
        }, [n]);
    return (0, t.jsx)("div", {
        className: H.Kb,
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
        u = (0, p.A)(s).displayNoun,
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
        { data: x, isLoading: N } = (0, h.YY)(s),
        [y, E] = (0, a.useState)(null),
        [S, j] = (0, a.useState)({}),
        [I, C] = (0, a.useState)("SELECT_ORGANIZATION"),
        [_, k] = (0, a.useState)(!1),
        [W, w] = (0, a.useState)(null),
        O = (0, a.useCallback)((e, n) => {
            j((l) => ({ ...l, [e]: n }));
        }, []),
        G = y?.channels ?? D;
    if (!f && null == b && 0 === o.length)
        return (0, t.jsx)(d.a, {
            ...r,
            title: v.intl.formatToPlainString(A.default.Jua0d6, { displayNoun: u }),
            subtitle: v.intl.formatToPlainString(A.default["uJQ/fg"], { displayNoun: u, gameName: n.name }),
            actions: [{ text: v.intl.string(v.t["NX+WJN"]), variant: "primary", onClick: r.onClose }],
        });
    let z = null == y || G.length > 0,
        M = [
            {
                stepKey: "SELECT_ORGANIZATION",
                modalProps: {
                    title: v.intl.formatToPlainString(A.default.GdDUCS, { displayNoun: u }),
                    subtitle:
                        null == b
                            ? v.intl.formatToPlainString(A.default.mI9ID5, { displayNoun: u, gameName: n.name })
                            : void 0,
                    notice: null != b ? { message: V(b), type: "critical", role: "alert" } : void 0,
                },
                body:
                    null != b
                        ? null
                        : f || N
                          ? (0, t.jsx)(c.y, {})
                          : (0, t.jsx)(Y, {
                                linkableGameOrganizations: o,
                                application: x,
                                selectedGameOrganization: y,
                                displayNoun: u,
                                onSelectGameOrganization: function (e) {
                                    (e.id !== y?.id && j({}), E(e));
                                },
                            }),
                nextEnabled: null != y,
            },
        ];
    return (
        z &&
            M.push({
                stepKey: "SELECT_CHANNELS",
                modalProps: {
                    title: v.intl.formatToPlainString(A.default["z/blIz"], { displayNoun: u }),
                    subtitle: v.intl.string(A.default.KHLp70),
                },
                body:
                    null != y
                        ? (0, t.jsx)(B, {
                              guildId: i,
                              lobbies: G,
                              channelLinkChoices: S,
                              onChannelLinkChoiceChange: O,
                              displayNoun: u,
                          })
                        : null,
                nextEnabled: G.every((e) => {
                    let n = S[e.lobbyId];
                    return null != n && (n.type === T.TW.EXISTING || "" !== n.new_channel_name);
                }),
            }),
        M.push({
            stepKey: "REVIEW",
            modalProps: {
                title: v.intl.string(A.default["5Y95WX"]),
                notice: null != W ? { message: W, type: "critical", role: "alert" } : void 0,
            },
            body:
                null != y
                    ? (0, t.jsx)(L, {
                          game: n,
                          gameOrganization: y,
                          application: x,
                          channelLinkChoices: S,
                          displayNoun: u,
                      })
                    : null,
            nextButtonProps: { text: v.intl.formatToPlainString(A.default.PzMRNg, { displayNoun: u }) },
            backButtonProps: { text: v.intl.string(v.t["13/7kX"]), disabled: _ },
            onNext: async function () {
                if (null == y) return !1;
                (w(null), k(!0));
                try {
                    var e;
                    return (
                        await (0, g.s3)({
                            guildId: i,
                            gameOrganizationId: y.id,
                            applicationId: y.applicationId,
                            channelLinkChoices: S,
                        }),
                        (e = { game: n, guildId: i, gameOrganizationName: y.name, displayNoun: u }),
                        (0, K.mM)(async () => {
                            let { default: n } = await l.e(887707).then(l.bind(l, 258134));
                            return (l) => (0, t.jsx)(n, { ...e, ...l });
                        }),
                        !0
                    );
                } catch (e) {
                    return (w(V(e)), !1);
                } finally {
                    k(!1);
                }
            },
        }),
        (0, t.jsx)(m.t, {
            ...r,
            dismissable: !_,
            steps: M,
            currentStepKey: I,
            numberedSteps: z ? X : Z,
            onStepChange: function (e) {
                (w(null), C(e));
            },
        })
    );
}
