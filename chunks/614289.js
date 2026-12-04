(l.d(n, { default: () => ei }), l(321073));
var t = l(477900),
    a = l(582128),
    i = l(503698),
    s = l.n(i),
    r = l(939249),
    o = l(834730),
    u = l(177953),
    d = l(404938),
    c = l(289873),
    m = l(673705),
    h = l(627784),
    x = l(627363),
    f = l(669610),
    g = l(282831);
function p(e) {
    let { gameOrganization: n, application: l } = e;
    return (0, t.jsx)("img", { className: g.H, src: n.iconUrl ?? l?.getIconURL(96) ?? "", alt: n.name });
}
var b = l(855986),
    N = l(47167),
    j = l(734057),
    y = l(994500),
    E = l(287809),
    S = l(769015),
    v = l(217904);
function I(e) {
    let { gameOrganization: n, application: l, game: a } = e,
        { memberCount: i, maxMembers: s } = n;
    return (0, t.jsxs)("div", {
        className: v.kw,
        children: [
            (0, t.jsx)(p, { gameOrganization: n, application: l }),
            (0, t.jsxs)("div", {
                className: v.gB,
                children: [
                    (0, t.jsx)(o.E, { variant: "body-md/semibold", color: "text-strong", children: n.name }),
                    (0, t.jsxs)(o.E, {
                        variant: "body-sm/medium",
                        color: "text-subtle",
                        className: v.xb,
                        children: [
                            null != a
                                ? (0, t.jsxs)("span", {
                                      className: v.iG,
                                      children: [(0, t.jsx)(S.A, { game: a, size: S.M.XXSMALL }), a.name],
                                  })
                                : null,
                            null != i
                                ? (0, t.jsxs)("span", {
                                      className: v.iG,
                                      children: [(0, t.jsx)(u.GroupIcon, { size: "sm" }), i, null != s ? `/${s}` : ""],
                                  })
                                : null,
                        ],
                    }),
                ],
            }),
        ],
    });
}
var C = l(24825),
    T = l(404778),
    L = l(652180),
    A = l(792996),
    _ = l(427438);
function k(e) {
    let { children: n } = e;
    return (0, t.jsxs)("span", {
        className: _.HA,
        children: [
            (0, t.jsx)(C.TextControllerIcon, { size: "sm", color: "currentColor" }),
            (0, t.jsx)(o.E, { tag: "span", variant: "body-md/medium", color: "text-default", children: n }),
        ],
    });
}
function W(e) {
    let { links: n } = e;
    return (0, t.jsx)("ul", {
        className: _.h8,
        children: n.map((e, n) => {
            let { id: l, channelName: a, chatName: i } = e;
            return (0, t.jsxs)(
                "li",
                {
                    className: _.Jn,
                    children: [
                        n > 0 ? (0, t.jsx)(T.c, {}) : null,
                        (0, t.jsx)(o.E, {
                            variant: "body-md/normal",
                            color: "text-subtle",
                            className: _.yU,
                            children:
                                null != i
                                    ? A.intl.format(L.default["zw+ian"], {
                                          channelName: a,
                                          chatName: i,
                                          channelHook: (e, n) => (0, t.jsx)(k, { children: e }, n),
                                          chatHook: (e, n) =>
                                              (0, t.jsx)(
                                                  o.E,
                                                  {
                                                      tag: "span",
                                                      variant: "body-md/medium",
                                                      color: "text-strong",
                                                      children: e,
                                                  },
                                                  n,
                                              ),
                                      })
                                    : (0, t.jsx)(k, { children: a }),
                        }),
                    ],
                },
                l,
            );
        }),
    });
}
var w = l(166005),
    z = l(697016);
function O(e) {
    let { role: n } = e;
    return (0, t.jsx)("li", {
        children: (0, t.jsx)(w.g1, { role: n, textVariant: "body-sm/medium", textColor: "text-strong" }),
    });
}
function G(e) {
    let { children: n } = e;
    return (0, t.jsx)("ul", { className: z.O, children: n });
}
var M = l(610517),
    P = l(491456);
function H(e) {
    let { game: n, gameOrganization: l, application: i, channelLinkChoices: s, displayNoun: r } = e,
        { roles: u, channels: d } = l,
        c = (0, b.yK)(
            [j.A, E.default, y.A],
            () =>
                d.map((e) => {
                    let n = s[e.lobbyId];
                    if (null == n) return null;
                    if (n.type === M.TW.NEW) return n.new_channel_name;
                    let l = j.A.getChannel(n.existing_channel_id);
                    return null != l ? (0, N.m1)(l, E.default, y.A) : "";
                }),
            [d, s],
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
        className: P.NQ,
        children: [
            (0, t.jsx)(I, { gameOrganization: l, application: i, game: n }),
            u.length > 0
                ? (0, t.jsxs)("div", {
                      className: P.uW,
                      children: [
                          (0, t.jsxs)("div", {
                              className: P.bV,
                              children: [
                                  (0, t.jsx)(o.E, {
                                      variant: "body-md/semibold",
                                      color: "text-strong",
                                      children: A.intl.string(L.default.a5Zg5w),
                                  }),
                                  (0, t.jsx)(o.E, {
                                      variant: "body-sm/normal",
                                      color: "text-subtle",
                                      children: A.intl.format(L.default.rIarAg, { displayNoun: r, gameName: n.name }),
                                  }),
                              ],
                          }),
                          (0, t.jsx)(G, {
                              children: u.map((e) => {
                                  let { id: n, name: l } = e;
                                  return (0, t.jsx)(O, { role: { name: l } }, n);
                              }),
                          }),
                      ],
                  })
                : null,
            m.length > 0
                ? (0, t.jsxs)("div", {
                      className: P.uW,
                      children: [
                          (0, t.jsxs)("div", {
                              className: P.bV,
                              children: [
                                  (0, t.jsx)(o.E, {
                                      variant: "body-md/semibold",
                                      color: "text-strong",
                                      children: A.intl.string(L.default.DoLpwh),
                                  }),
                                  (0, t.jsx)(o.E, {
                                      variant: "body-sm/normal",
                                      color: "text-subtle",
                                      children: A.intl.format(L.default["0asS+9"], {
                                          displayNoun: r,
                                          gameName: n.name,
                                      }),
                                  }),
                              ],
                          }),
                          (0, t.jsx)(W, { links: m }),
                      ],
                  })
                : null,
        ],
    });
}
var R = l(276293),
    B = l(691885),
    X = l(95477),
    K = l(842937),
    V = l(808728),
    Z = l(576705),
    D = l(652215),
    J = l(160684);
let U = function (e) {
    let n,
        { lobby: l, choice: i, linkableChannels: s, channelLinkChoices: r, onChange: o } = e,
        { lobbyId: u, name: d } = l,
        c = (0, b.cf)([E.default, y.A], () => Object.fromEntries(s.map((e) => [e.id, (0, N.m1)(e, E.default, y.A)])), [
            s,
        ]),
        m = (0, a.useMemo)(() => {
            let e = new Set();
            for (let [n, l] of Object.entries(r)) n !== u && l?.type === M.TW.EXISTING && e.add(l.existing_channel_id);
            let n = s
                    .filter((n) => (null == n.linkedLobby || n.linkedLobby.lobby_id === u) && !e.has(n.id))
                    .map((e) => ({ id: e.id, value: e.id, label: c[e.id], leading: R.TextIcon })),
                l = { id: "new", value: "new", label: A.intl.string(L.default["1GilEt"]) };
            return 0 === n.length
                ? [l]
                : [
                      { label: "", options: [l] },
                      { label: A.intl.string(L.default["9m3V15"]), options: n },
                  ];
        }, [s, r, u, c]),
        h = (0, a.useCallback)(
            (e) => {
                o(
                    u,
                    "new" === e
                        ? { type: M.TW.NEW, new_channel_name: (0, K.A)(d) }
                        : { type: M.TW.EXISTING, existing_channel_id: e },
                );
            },
            [u, d, o],
        ),
        x = (0, a.useCallback)(
            (e) => {
                o(u, { type: M.TW.NEW, new_channel_name: (0, K.A)(e) });
            },
            [u, o],
        ),
        f = i?.type === M.TW.NEW ? i.new_channel_name : null,
        g = (0, a.useRef)(null),
        p = null != f;
    return (
        (0, a.useEffect)(() => {
            let e = g.current;
            p && null != e && e.focus();
        }, [p]),
        i?.type === M.TW.NEW ? (n = "new") : i?.type === M.TW.EXISTING && (n = i.existing_channel_id),
        (0, t.jsxs)("div", {
            className: J.x,
            children: [
                (0, t.jsx)(B.l, {
                    label: l.name,
                    placeholder: A.intl.string(L.default.QhvmZM),
                    selectionMode: "single",
                    options: m,
                    value: n,
                    onSelectionChange: h,
                    fullWidth: !0,
                }),
                null != f
                    ? (0, t.jsx)(X.k, {
                          label: A.intl.formatToPlainString(L.default.phi7L5, { chatName: l.name }),
                          hideLabel: !0,
                          placeholder: A.intl.string(L.default.mWRWZh),
                          leading: R.TextIcon,
                          value: f,
                          onChange: x,
                          inputRef: g,
                          maxLength: 100,
                          fullWidth: !0,
                      })
                    : null,
            ],
        })
    );
};
function Q(e) {
    let { guildId: n, lobbies: l, channelLinkChoices: a, onChannelLinkChoiceChange: i, displayNoun: s } = e,
        r = (0, b.yK)([V.A, Z.A], () =>
            V.A.getSelectableChannels(n)
                .map((e) => {
                    let { channel: n } = e;
                    return n;
                })
                .filter((e) => {
                    var n;
                    return (
                        (n = Z.A),
                        e.type === D.rbe.GUILD_TEXT &&
                            !e.nsfw &&
                            n.can(D.xBc.MANAGE_CHANNELS, e) &&
                            n.can(D.xBc.VIEW_CHANNEL, e) &&
                            n.can(D.xBc.SEND_MESSAGES, e)
                    );
                }),
        );
    return (0, t.jsxs)("div", {
        className: J.a,
        children: [
            l.map((e) =>
                (0, t.jsx)(
                    U,
                    { lobby: e, choice: a[e.lobbyId], linkableChannels: r, channelLinkChoices: a, onChange: i },
                    e.lobbyId,
                ),
            ),
            (0, t.jsx)(o.E, {
                variant: "body-sm/normal",
                color: "text-muted",
                children: A.intl.format(L.default.NouFcC, { displayNoun: s }),
            }),
        ],
    });
}
var Y = l(192308),
    F = l(809049);
let $ = ["SELECT_ORGANIZATION", "SELECT_CHANNELS", "REVIEW"],
    q = $.filter((e) => "SELECT_CHANNELS" !== e),
    ee = [];
function en(e) {
    return e instanceof h.LG ? e.getAnyErrorMessage() : A.intl.string(A.t["rTU7/z"]);
}
function el(e) {
    if (null != e.guildId) return L.default.fxZSL6;
    if (e.userIsBlockedFromLink) return L.default["0kSKEH"];
    let n = new Set(e.member.gameOrganizationRoleIds);
    return e.roles.some((e) => e.canLink && n.has(e.id)) ? null : L.default.kIqT8Y;
}
function et(e) {
    let { gameOrganization: n, application: l, isSelected: i, displayNoun: d, onClick: c } = e,
        m = (0, a.useMemo)(() => el(n), [n]);
    return (0, t.jsxs)(r.D, {
        className: s()(F.zJ, { [F.r9]: null != m, [F.wH]: i }),
        "aria-pressed": i,
        "aria-disabled": null != m,
        onClick: null == m ? c : void 0,
        children: [
            (0, t.jsx)(p, { gameOrganization: n, application: l }),
            (0, t.jsxs)("div", {
                className: F.gB,
                children: [
                    (0, t.jsx)(o.E, { variant: "body-md/semibold", color: "text-strong", children: n.name }),
                    (0, t.jsxs)(o.E, {
                        variant: "body-sm/medium",
                        color: "text-subtle",
                        className: F.oQ,
                        children: [
                            null != n.memberCount
                                ? (0, t.jsxs)("span", {
                                      className: F.JL,
                                      children: [
                                          (0, t.jsx)(u.GroupIcon, { size: "sm" }),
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
function ea(e) {
    let {
            linkableGameOrganizations: n,
            application: l,
            selectedGameOrganization: i,
            onSelectGameOrganization: s,
            displayNoun: r,
        } = e,
        o = (0, a.useMemo)(() => {
            if (null == n) return null;
            let e = [],
                l = [];
            for (let t of n) (null == el(t) ? e : l).push(t);
            return [...e, ...l];
        }, [n]);
    return (0, t.jsx)("div", {
        className: F.Kb,
        children: o?.map((e) =>
            (0, t.jsx)(
                et,
                {
                    gameOrganization: e,
                    application: l,
                    onClick: () => s(e),
                    isSelected: i?.id === e.id,
                    displayNoun: r,
                },
                e.id,
            ),
        ),
    });
}
function ei(e) {
    let { game: n, guildId: i, ...s } = e,
        r = n.getOfficialApplicationId(),
        o = "other",
        {
            data: u,
            isLoading: h,
            error: g,
        } = (function (e) {
            let [n, l] = (0, a.useState)([]),
                [t, i] = (0, a.useState)(!0),
                [s, r] = (0, a.useState)(null);
            return (
                (0, a.useEffect)(() => {
                    (async () => {
                        if (null == e) {
                            (l([]), i(!1));
                            return;
                        }
                        try {
                            i(!0);
                            let n = await (0, f.BB)(e);
                            l(n);
                        } catch (e) {
                            r(e);
                        } finally {
                            i(!1);
                        }
                    })();
                }, [e]),
                { data: n, isLoading: t, error: s }
            );
        })(r),
        { data: p, isLoading: b } = (0, x.YY)(r),
        [N, j] = (0, a.useState)(null),
        [y, E] = (0, a.useState)({}),
        [S, v] = (0, a.useState)("SELECT_ORGANIZATION"),
        [I, C] = (0, a.useState)(!1),
        [T, _] = (0, a.useState)(null),
        k = (0, a.useCallback)((e, n) => {
            E((l) => ({ ...l, [e]: n }));
        }, []),
        W = N?.channels ?? ee;
    if (!h && null == g && 0 === u.length)
        return (0, t.jsx)(d.a, {
            ...s,
            title: A.intl.formatToPlainString(L.default.Jua0d6, { displayNoun: o }),
            subtitle: A.intl.formatToPlainString(L.default["uJQ/fg"], { displayNoun: o, gameName: n.name }),
            actions: [{ text: A.intl.string(A.t["NX+WJN"]), variant: "primary", onClick: s.onClose }],
        });
    let w = null == N || W.length > 0,
        z = [
            {
                stepKey: "SELECT_ORGANIZATION",
                modalProps: {
                    title: A.intl.formatToPlainString(L.default.GdDUCS, { displayNoun: o }),
                    subtitle:
                        null == g
                            ? A.intl.formatToPlainString(L.default.mI9ID5, { displayNoun: o, gameName: n.name })
                            : void 0,
                    notice: null != g ? { message: en(g), type: "critical", role: "alert" } : void 0,
                },
                body:
                    null != g
                        ? null
                        : h || b
                          ? (0, t.jsx)(c.y, {})
                          : (0, t.jsx)(ea, {
                                linkableGameOrganizations: u,
                                application: p,
                                selectedGameOrganization: N,
                                displayNoun: o,
                                onSelectGameOrganization: function (e) {
                                    (e.id !== N?.id && E({}), j(e));
                                },
                            }),
                nextEnabled: null != N,
            },
        ];
    return (
        w &&
            z.push({
                stepKey: "SELECT_CHANNELS",
                modalProps: {
                    title: A.intl.formatToPlainString(L.default["z/blIz"], { displayNoun: o }),
                    subtitle: A.intl.string(L.default.KHLp70),
                },
                body:
                    null != N
                        ? (0, t.jsx)(Q, {
                              guildId: i,
                              lobbies: W,
                              channelLinkChoices: y,
                              onChannelLinkChoiceChange: k,
                              displayNoun: o,
                          })
                        : null,
                nextEnabled: W.every((e) => {
                    let n = y[e.lobbyId];
                    return null != n && (n.type === M.TW.EXISTING || "" !== n.new_channel_name);
                }),
            }),
        z.push({
            stepKey: "REVIEW",
            modalProps: {
                title: A.intl.string(L.default["5Y95WX"]),
                notice: null != T ? { message: T, type: "critical", role: "alert" } : void 0,
            },
            body:
                null != N
                    ? (0, t.jsx)(H, {
                          game: n,
                          gameOrganization: N,
                          application: p,
                          channelLinkChoices: y,
                          displayNoun: o,
                      })
                    : null,
            nextButtonProps: { text: A.intl.formatToPlainString(L.default.PzMRNg, { displayNoun: o }) },
            backButtonProps: { text: A.intl.string(A.t["13/7kX"]), disabled: I },
            onNext: async function () {
                if (null == N) return !1;
                (_(null), C(!0));
                try {
                    var e;
                    return (
                        await (0, f.s3)({
                            guildId: i,
                            gameOrganizationId: N.id,
                            applicationId: N.applicationId,
                            channelLinkChoices: y,
                        }),
                        (e = { game: n, guildId: i, gameOrganizationName: N.name, displayNoun: o }),
                        (0, Y.mM)(async () => {
                            let { default: n } = await l.e(887707).then(l.bind(l, 258134));
                            return (l) => (0, t.jsx)(n, { ...e, ...l });
                        }),
                        !0
                    );
                } catch (e) {
                    return (_(en(e)), !1);
                } finally {
                    C(!1);
                }
            },
        }),
        (0, t.jsx)(m.t, {
            ...s,
            dismissable: !I,
            steps: z,
            currentStepKey: S,
            numberedSteps: w ? $ : q,
            onStepChange: function (e) {
                (_(null), v(e));
            },
        })
    );
}
