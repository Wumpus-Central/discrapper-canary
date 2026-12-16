(l.d(n, { default: () => U }), l(321073));
var t = l(477900),
    a = l(582128),
    i = l(503698),
    r = l.n(i),
    s = l(939249),
    o = l(834730),
    u = l(177953),
    d = l(404938),
    c = l(289873),
    m = l(673705),
    f = l(627363),
    b = l(669610),
    h = l(652180);
function g(e) {
    if (null != e.guildId) return h.default.fxZSL6;
    if (e.userIsBlockedFromLink) return h.default["0kSKEH"];
    let n = new Set(e.member.gameOrganizationRoleIds);
    return e.roles.some((e) => e.canLink && n.has(e.id)) ? null : h.default.kIqT8Y;
}
var p = l(610517);
let x = [p.wI.SELECT_ORGANIZATION, p.wI.SELECT_CHANNELS, p.wI.REVIEW],
    N = x.filter((e) => e !== p.wI.SELECT_CHANNELS);
function y(e) {
    return null == e || e.channels.length > 0;
}
var I = l(112614),
    E = l(855986),
    S = l(808728),
    C = l(576705),
    j = l(652215),
    T = l(200214),
    v = l(207661),
    A = l(47167),
    _ = l(734057),
    L = l(994500),
    k = l(287809),
    w = l(132152),
    W = l(606618),
    O = l(851128),
    G = l(146587),
    z = l(491456);
function P(e) {
    let { game: n, gameOrganization: l, application: i, channelLinkChoices: r, displayNoun: s } = e,
        { roles: u, channels: d } = l,
        c = (0, E.yK)(
            [_.A, k.default, L.A],
            () =>
                d.map((e) => {
                    let n = r[e.lobbyId];
                    if (null == n) return null;
                    if (n.type === p.TW.NEW) return n.new_channel_name;
                    let l = _.A.getChannel(n.existing_channel_id);
                    return null != l ? (0, A.m1)(l, k.default, L.A) : "";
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
        className: z.NQ,
        children: [
            (0, t.jsx)(w.A, { gameOrganization: l, application: i, game: n }),
            u.length > 0
                ? (0, t.jsxs)("div", {
                      className: z.uW,
                      children: [
                          (0, t.jsxs)("div", {
                              className: z.bV,
                              children: [
                                  (0, t.jsx)(o.E, {
                                      variant: "body-md/semibold",
                                      color: "text-strong",
                                      children: G.intl.string(h.default.a5Zg5w),
                                  }),
                                  (0, t.jsx)(o.E, {
                                      variant: "body-sm/normal",
                                      color: "text-subtle",
                                      children: G.intl.format(h.default.rIarAg, { displayNoun: s, gameName: n.name }),
                                  }),
                              ],
                          }),
                          (0, t.jsx)(O.A, {
                              children: u.map((e) => {
                                  let { id: n, name: l } = e;
                                  return (0, t.jsx)(O.r, { role: { name: l } }, n);
                              }),
                          }),
                      ],
                  })
                : null,
            m.length > 0
                ? (0, t.jsxs)("div", {
                      className: z.uW,
                      children: [
                          (0, t.jsxs)("div", {
                              className: z.bV,
                              children: [
                                  (0, t.jsx)(o.E, {
                                      variant: "body-md/semibold",
                                      color: "text-strong",
                                      children: G.intl.string(h.default.DoLpwh),
                                  }),
                                  (0, t.jsx)(o.E, {
                                      variant: "body-sm/normal",
                                      color: "text-subtle",
                                      children: G.intl.format(h.default["0asS+9"], {
                                          displayNoun: s,
                                          gameName: n.name,
                                      }),
                                  }),
                              ],
                          }),
                          (0, t.jsx)(W.A, { links: m }),
                      ],
                  })
                : null,
        ],
    });
}
var M = l(276293),
    R = l(691885),
    B = l(95477);
l(746080);
var K = l(842937);
function X(e) {
    return { type: p.TW.NEW, new_channel_name: (0, K.A)(e) };
}
var H = l(160684);
let Z = function (e) {
    let { lobby: n, choice: l, linkableChannels: i, channelLinkChoices: r, canCreateNewChannel: s, onChange: o } = e,
        { lobbyId: u, name: d } = n,
        c = (0, E.cf)([k.default, L.A], () => Object.fromEntries(i.map((e) => [e.id, (0, A.m1)(e, k.default, L.A)])), [
            i,
        ]),
        m = (0, a.useMemo)(() => {
            let e = (function (e, n, l) {
                    let t = new Set();
                    for (let [n, a] of Object.entries(l))
                        n !== e && a?.type === p.TW.EXISTING && t.add(a.existing_channel_id);
                    return n.filter((n) => (null == n.linkedLobby || n.linkedLobby.lobby_id === e) && !t.has(n.id));
                })(u, i, r).map((e) => ({ id: e.id, value: e.id, label: c[e.id], leading: M.TextIcon })),
                n = {
                    id: "new",
                    value: "new",
                    label: G.intl.string(h.default["1GilEt"]),
                    disabled: !s,
                    trailing: s ? void 0 : G.intl.string(h.default.I53Adw),
                };
            return 0 === e.length
                ? [n]
                : [
                      { label: "", options: [n] },
                      { label: G.intl.string(h.default["9m3V15"]), options: e },
                  ];
        }, [i, r, u, c, s]),
        f = (0, a.useCallback)(
            (e) => {
                o(u, "new" === e ? X(d) : { type: p.TW.EXISTING, existing_channel_id: e });
            },
            [u, d, o],
        ),
        b = (0, a.useCallback)(
            (e) => {
                o(u, X(e));
            },
            [u, o],
        ),
        g = l?.type === p.TW.NEW ? l.new_channel_name : null,
        x = (0, a.useRef)(null),
        N = null != g;
    return (
        (0, a.useEffect)(() => {
            let e = x.current;
            N && null != e && e.focus();
        }, [N]),
        (0, t.jsxs)("div", {
            className: H.x,
            children: [
                (0, t.jsx)(R.l, {
                    label: n.name,
                    placeholder: G.intl.string(h.default.QhvmZM),
                    selectionMode: "single",
                    options: m,
                    value: l?.type === p.TW.NEW ? "new" : l?.type === p.TW.EXISTING ? l.existing_channel_id : void 0,
                    onSelectionChange: f,
                    fullWidth: !0,
                }),
                null != g
                    ? (0, t.jsx)(B.k, {
                          label: G.intl.formatToPlainString(h.default.phi7L5, { chatName: n.name }),
                          hideLabel: !0,
                          placeholder: G.intl.string(h.default.mWRWZh),
                          leading: M.TextIcon,
                          value: g,
                          onChange: b,
                          inputRef: x,
                          maxLength: 100,
                          fullWidth: !0,
                      })
                    : null,
            ],
        })
    );
};
function D(e) {
    let {
            guildId: n,
            linkableChannels: l,
            lobbies: a,
            channelLinkChoices: i,
            onChannelLinkChoiceChange: r,
            displayNoun: s,
        } = e,
        u = (0, E.bG)([S.A], () => S.A.getChannels(n).count);
    return (0, t.jsxs)("div", {
        className: H.a,
        children: [
            a.map((e) =>
                (0, t.jsx)(
                    Z,
                    {
                        lobby: e,
                        choice: i[e.lobbyId],
                        linkableChannels: l,
                        channelLinkChoices: i,
                        canCreateNewChannel: (function (e, n, l) {
                            let t = 0;
                            for (let [l, a] of Object.entries(n)) l !== e && a?.type === p.TW.NEW && (t += 1);
                            return l + t < 500;
                        })(e.lobbyId, i, u),
                        onChange: r,
                    },
                    e.lobbyId,
                ),
            ),
            (0, t.jsx)(o.E, {
                variant: "body-sm/normal",
                color: "text-muted",
                children: G.intl.format(h.default.NouFcC, { displayNoun: s }),
            }),
        ],
    });
}
var V = l(192308),
    J = l(809049);
let Q = [];
function Y(e) {
    let { gameOrganization: n, application: l, isSelected: i, displayNoun: d, onClick: c } = e,
        m = (0, a.useMemo)(() => g(n), [n]);
    return (0, t.jsxs)(s.D, {
        className: r()(J.zJ, { [J.r9]: null != m, [J.wH]: i }),
        "aria-pressed": i,
        "aria-disabled": null != m,
        onClick: null == m ? c : void 0,
        children: [
            (0, t.jsx)(v.A, { gameOrganization: n, application: l }),
            (0, t.jsxs)("div", {
                className: J.gB,
                children: [
                    (0, t.jsx)(o.E, { variant: "body-md/semibold", color: "text-strong", children: n.name }),
                    (0, t.jsxs)(o.E, {
                        variant: "body-sm/medium",
                        color: "text-subtle",
                        className: J.oQ,
                        children: [
                            null != n.memberCount
                                ? (0, t.jsxs)("span", {
                                      className: J.JL,
                                      children: [
                                          (0, t.jsx)(u.GroupIcon, { size: "sm" }),
                                          n.memberCount,
                                          null != n.maxMembers ? `/${n.maxMembers}` : "",
                                      ],
                                  })
                                : null,
                            null != n.memberCount && null != m ? (0, t.jsx)("span", { children: "\u2022" }) : null,
                            null != m ? (0, t.jsx)("span", { children: G.intl.format(m, { displayNoun: d }) }) : null,
                        ],
                    }),
                ],
            }),
        ],
    });
}
function F(e) {
    let {
            linkableGameOrganizations: n,
            application: l,
            selectedGameOrganization: i,
            onSelectGameOrganization: r,
            displayNoun: s,
        } = e,
        o = (0, a.useMemo)(
            () =>
                null != n
                    ? (function (e) {
                          let n = [],
                              l = [];
                          for (let t of e) (null == g(t) ? n : l).push(t);
                          return [...n, ...l];
                      })(n)
                    : null,
            [n],
        );
    return (0, t.jsx)("div", {
        className: J.Kb,
        children: o?.map((e) =>
            (0, t.jsx)(
                Y,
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
        o = (0, I.A)(s).displayNoun,
        {
            data: u,
            isLoading: g,
            error: v,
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
                            let n = await (0, b.BB)(e);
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
        { data: A, isLoading: _ } = (0, f.YY)(s),
        L = (0, E.yK)([S.A, C.A], () =>
            S.A.getSelectableChannels(i)
                .map((e) => {
                    let { channel: n } = e;
                    return n;
                })
                .filter((e) => {
                    var n;
                    return (
                        (n = C.A),
                        e.type === j.rbe.GUILD_TEXT &&
                            !e.nsfw &&
                            n.can(j.xBc.MANAGE_CHANNELS, e) &&
                            n.can(j.xBc.VIEW_CHANNEL, e) &&
                            n.can(j.xBc.SEND_MESSAGES, e)
                    );
                }),
        ),
        [k, w] = (0, a.useState)(null),
        [W, O] = (0, a.useState)({}),
        [z, M] = (0, a.useState)(p.wI.SELECT_ORGANIZATION),
        [R, B] = (0, a.useState)(!1),
        [K, X] = (0, a.useState)(null),
        H = (0, a.useCallback)((e, n) => {
            O((l) => ({ ...l, [e]: n }));
        }, []),
        Z = k?.channels ?? Q,
        J = v ?? K;
    if (null != J) return (0, t.jsx)(T.default, { ...r, error: J });
    if (!g && 0 === u.length)
        return (0, t.jsx)(d.a, {
            ...r,
            title: G.intl.formatToPlainString(h.default.Jua0d6, { displayNoun: o }),
            subtitle: G.intl.formatToPlainString(h.default["uJQ/fg"], { displayNoun: o, gameName: n.name }),
            actions: [{ text: G.intl.string(G.t["NX+WJN"]), variant: "primary", onClick: r.onClose }],
        });
    let Y = [
        {
            stepKey: p.wI.SELECT_ORGANIZATION,
            modalProps: {
                title: G.intl.formatToPlainString(h.default.GdDUCS, { displayNoun: o }),
                subtitle: G.intl.formatToPlainString(h.default.mI9ID5, { displayNoun: o, gameName: n.name }),
            },
            body:
                g || _
                    ? (0, t.jsx)(c.y, {})
                    : (0, t.jsx)(F, {
                          linkableGameOrganizations: u,
                          application: A,
                          selectedGameOrganization: k,
                          displayNoun: o,
                          onSelectGameOrganization: function (e) {
                              (e.id !== k?.id &&
                                  O(
                                      (function (e, n) {
                                          let l = {};
                                          for (let t of e) {
                                              let e = n.find((e) => e.linkedLobby?.lobby_id === t.lobbyId);
                                              null != e &&
                                                  (l[t.lobbyId] = { type: p.TW.EXISTING, existing_channel_id: e.id });
                                          }
                                          return l;
                                      })(e.channels, L),
                                  ),
                                  w(e));
                          },
                      }),
            nextEnabled: null != k,
        },
    ];
    return (
        y(k) &&
            Y.push({
                stepKey: p.wI.SELECT_CHANNELS,
                modalProps: {
                    title: G.intl.formatToPlainString(h.default["z/blIz"], { displayNoun: o }),
                    subtitle: G.intl.string(h.default.KHLp70),
                },
                body:
                    null != k
                        ? (0, t.jsx)(D, {
                              guildId: i,
                              linkableChannels: L,
                              lobbies: Z,
                              channelLinkChoices: W,
                              onChannelLinkChoiceChange: H,
                              displayNoun: o,
                          })
                        : null,
                nextEnabled: Z.every((e) => {
                    let n = W[e.lobbyId];
                    return null != n && (n.type === p.TW.EXISTING || "" !== n.new_channel_name);
                }),
            }),
        Y.push({
            stepKey: p.wI.REVIEW,
            modalProps: { title: G.intl.string(h.default["5Y95WX"]) },
            body:
                null != k
                    ? (0, t.jsx)(P, {
                          game: n,
                          gameOrganization: k,
                          application: A,
                          channelLinkChoices: W,
                          displayNoun: o,
                      })
                    : null,
            nextButtonProps: { text: G.intl.formatToPlainString(h.default.PzMRNg, { displayNoun: o }) },
            backButtonProps: { text: G.intl.string(G.t["13/7kX"]), disabled: R },
            onNext: async function () {
                if (null == k) return !1;
                B(!0);
                try {
                    var e;
                    return (
                        await (0, b.s3)({
                            guildId: i,
                            gameOrganizationId: k.id,
                            applicationId: k.applicationId,
                            channelLinkChoices: W,
                        }),
                        (e = { game: n, guildId: i, gameOrganizationName: k.name, displayNoun: o }),
                        (0, V.mM)(async () => {
                            let { default: n } = await l.e(887707).then(l.bind(l, 258134));
                            return (l) => (0, t.jsx)(n, { ...e, ...l });
                        }),
                        !0
                    );
                } catch (e) {
                    return (X(e), !1);
                } finally {
                    B(!1);
                }
            },
        }),
        (0, t.jsx)(m.t, {
            ...r,
            dismissable: !R,
            steps: Y,
            currentStepKey: z,
            numberedSteps: y(k) ? x : N,
            onStepChange: M,
        })
    );
}
