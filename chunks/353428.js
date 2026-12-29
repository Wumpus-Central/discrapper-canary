var t = l(477900),
    i = l(582128),
    s = l(503698),
    r = l.n(s),
    a = l(350835),
    c = l(855986),
    o = l(554146),
    d = l(499462),
    u = l(913183),
    h = l(916845),
    m = l(834730),
    x = l(939249),
    A = l(707554),
    j = l(534514),
    g = l(140735),
    p = l(866665),
    b = l(672979),
    f = l(397244),
    E = l(714114),
    N = l(755388),
    I = l(615606),
    C = l(429913),
    T = l(709066),
    D = l(47167),
    _ = l(713654),
    v = l(758347),
    U = l(522265),
    L = l(104299),
    M = l(246338),
    S = l(263775),
    R = l(5180),
    y = l(409626),
    G = l(692969),
    O = l(682163),
    k = l(394953),
    F = l(976860),
    P = l(378570),
    z = l(851767),
    H = l(917445),
    V = l(100663),
    w = l(290863),
    B = l(994500),
    X = l(967198),
    Y = l(287809),
    q = l(486020),
    Q = l(147036),
    K = l(975571),
    Z = l(95655),
    $ = l(565265),
    J = l(742589),
    W = l(849205),
    ee = l(652215),
    en = l(49999),
    el = l(146587),
    et = l(999900);
function ei(e) {
    let n = e.toLowerCase().replace(/[^\p{L}\p{N}]/gu, "");
    return "" !== n ? n : e.trim().toLowerCase();
}
function es() {
    return (0, t.jsx)("span", { "aria-hidden": !0, className: et.rt, children: (0, t.jsx)(J.A.Divider, {}) });
}
function er(e) {
    let { application: n, children: l } = e;
    return (0, t.jsxs)(m.E, {
        className: et.qp,
        variant: "body-sm/medium",
        color: "text-strong",
        children: [
            null != n.icon
                ? (0, t.jsx)("img", {
                      alt: "",
                      src: q.Ay.getApplicationIconURL({ id: n.id, icon: n.icon, size: 14 }),
                      className: et.Hq,
                  })
                : null != n.conjureProjectId
                  ? (0, t.jsx)(L.A, {
                        applicationId: n.id,
                        name: n.name,
                        glyphSize: (0, U.w)(14).glyphSize,
                        className: et.Hq,
                    })
                  : null,
            (0, t.jsx)("span", { className: et.Hz, children: n.name }),
            l,
        ],
    });
}
function ea(e) {
    let { channel: n, channelName: l, prefix: s, level: a, handleContextMenu: c, children: o } = e,
        d = (0, I.q)(n),
        u = (0, M.w$)(n, "HeaderBarAppChannelApplication"),
        h = i.useRef(null);
    if (null == d) return o;
    let p = null != l && "" !== l.trim() && ei(l) !== ei(d.name),
        { bot: b } = d;
    return (0, t.jsxs)("div", {
        className: et.RY,
        onContextMenu: c,
        children: [
            (0, t.jsxs)(x.D, {
                innerRef: h,
                className: r()(et.hk, { [et.To]: u }),
                onClick: function () {
                    null != b && (0, V.openUserProfileModal)({ userId: b.id, guildId: n.guild_id, channelId: n.id });
                },
                children: [
                    null != d.icon
                        ? (0, t.jsx)("img", {
                              alt: "",
                              src: q.Ay.getApplicationIconURL({ id: d.id, icon: d.icon, size: 28 }),
                              className: et.A8,
                          })
                        : null != d.conjureProjectId
                          ? (0, t.jsx)(L.A, {
                                applicationId: d.id,
                                name: d.name,
                                glyphSize: (0, U.w)(28).glyphSize,
                                className: et.A8,
                            })
                          : null,
                    (0, t.jsx)("div", {
                        className: et.ot,
                        children: p
                            ? (0, t.jsxs)(t.Fragment, {
                                  children: [
                                      (0, t.jsx)(A.F, {
                                          forceLevel: a,
                                          children: (0, t.jsxs)(j.D, {
                                              variant: "body-sm/semibold",
                                              color: "text-strong",
                                              className: et.pO,
                                              children: [
                                                  null != s ? (0, t.jsxs)(g.A, { children: [s, ":"] }) : null,
                                                  " ",
                                                  d.name,
                                              ],
                                          }),
                                      }),
                                      (0, t.jsx)(m.E, {
                                          variant: "footnote/normal",
                                          color: "text-muted",
                                          className: et.pO,
                                          children: `#${l}`,
                                      }),
                                  ],
                              })
                            : (0, t.jsxs)(J.A.Title, {
                                  level: a,
                                  children: [null != s ? (0, t.jsxs)(g.A, { children: [s, ":"] }) : null, " ", d.name],
                              }),
                    }),
                ],
            }),
            u
                ? (0, t.jsx)(v.A, {
                      applicationId: d.id,
                      guildId: n.guild_id,
                      targetElementRef: h,
                      position: "bottom",
                      openOnFocus: !0,
                  })
                : null,
        ],
    });
}
function ec(e) {
    let { channel: n, children: l } = e,
        s = (0, C.h)(n.linkedLobby?.application_id),
        [r, a] = (0, S.kn)([o.M.CHANNEL_LINKED_LOBBY_EDUCATION_TOOLTIP], { bypassAutoDismiss: !0 }),
        c = i.useRef(null);
    if (null == s) return null;
    let x = r === o.M.CHANNEL_LINKED_LOBBY_EDUCATION_TOOLTIP,
        A = (0, t.jsxs)("div", {
            ref: c,
            className: et.RY,
            children: [l, (0, t.jsx)(es, {}), (0, t.jsx)(er, { application: s })],
        });
    return x
        ? (0, t.jsxs)(t.Fragment, {
              children: [
                  A,
                  (0, t.jsxs)(d.x0, {
                      targetElementRef: c,
                      shouldShow: !0,
                      position: "bottom",
                      alignmentStrategy: "edge",
                      align: "left",
                      onRequestClose: () => a(en.i.USER_DISMISS),
                      children: [
                          (0, t.jsx)(h.q, { onClick: () => a(en.i.USER_DISMISS) }),
                          (0, t.jsxs)("div", {
                              className: et.lE,
                              children: [
                                  (0, t.jsx)(m.E, {
                                      variant: "body-md/semibold",
                                      color: "text-strong",
                                      children: el.intl.string(el.t.YIVr4B),
                                  }),
                                  (0, t.jsx)(m.E, {
                                      variant: "body-sm/medium",
                                      color: "text-default",
                                      children: el.intl.format(el.t.w8VWRT, {
                                          helpdeskArticle: K.A.getArticleURL(ee.MVz.LINKED_LOBBIES),
                                      }),
                                  }),
                              ],
                          }),
                          (0, t.jsx)(u.F, {}),
                      ],
                  }),
              ],
          })
        : (0, t.jsx)(p.m, { position: "bottom", align: "left", text: el.intl.string(el.t["XJVlf/"]), children: A });
}
function eo(e) {
    let { channel: n } = e,
        l = (0, c.bG)([Y.default], () => Y.default.getCurrentUser()),
        s = (0, c.bG)([Y.default], () => Y.default.getUser(n.getRecipientId())),
        r = (0, c.bG)([z.A], () => (null != s ? z.A.getUserProfile(s.id) : null)),
        a = null != r && (r?.fetchEndedAt ?? 0) > 0;
    return (i.useEffect(() => {
        l?.isStaff() &&
            null != s &&
            !s.isStaff() &&
            (0, H.A)(s.id, s.getAvatarURL(void 0, 80), { withMutualGuilds: !0, withMutualFriendsCount: !0 });
    }, [l, s]),
    n.isDM() && l?.isStaff() && null != s)
        ? s.isStaff()
            ? (0, t.jsx)(T.A, { type: T.A.Types.STAFF_ONLY_DM })
            : a && !r.badges?.some((e) => e.id.startsWith("staff"))
              ? (0, t.jsx)(T.A, { type: T.A.Types.NOT_STAFF_WARNING })
              : null
        : null;
}
function ed(e) {
    let { channel: n } = e,
        l = n.getRecipientId(),
        [s, r, o] = (0, c.yK)([Y.default, w.A], () => [Y.default.getUser(l), w.A.getActivities(l), w.A.getStatus(l)], [
            l,
        ]),
        { voiceChannel: d } = (0, E.Ay)({ userId: l }),
        u = (0, f.A)({ activities: r, status: o, applicationStream: null, voiceChannel: d }),
        h = i.useMemo(
            () =>
                r?.filter((e) => {
                    let { type: n } = e;
                    return n !== a.$.CUSTOM_STATUS && n !== a.$.HANG_STATUS;
                }) ?? [],
            [r],
        ),
        A = i.useMemo(
            () =>
                r?.filter((e) => {
                    let { type: n } = e;
                    return n === a.$.CUSTOM_STATUS;
                }) ?? [],
            [r],
        ),
        j = h[0] ?? null,
        g = A.length > 0,
        p = h.length > 0 || null != d,
        I = null != j && (0, b.A)(j) ? j.application_id : void 0,
        C = (0, G.A)({
            applicationId: I,
            source: y.GameProfileSources.DmHeaderActivity,
            trackEntryPointImpression: !1,
        }),
        T = null != C || null != d,
        D = i.useCallback(
            (e) => {
                null != C ? C(e) : null != d && (0, P.iN)(d.id);
            },
            [C, d],
        );
    if (!u) return null;
    if (T && g)
        return (0, t.jsxs)("div", {
            className: et.aQ,
            children: [
                (0, t.jsx)(x.D, {
                    className: et.gr,
                    onClick: D,
                    children: (0, t.jsx)(N.A, {
                        user: s,
                        activities: h,
                        applicationStream: null,
                        voiceChannel: d,
                        textSize: "sm",
                    }),
                }),
                p && (0, t.jsx)(m.E, { variant: "body-sm/normal", color: "text-muted", children: "\u2022" }),
                (0, t.jsx)(N.A, {
                    user: s,
                    activities: A,
                    applicationStream: null,
                    voiceChannel: null,
                    textSize: "sm",
                }),
            ],
        });
    let _ = (0, t.jsx)(N.A, { user: s, activities: r, applicationStream: null, voiceChannel: d, textSize: "sm" });
    return (0, t.jsx)("div", {
        className: et.aQ,
        children: T ? (0, t.jsx)(x.D, { className: et.gr, onClick: D, children: _ }) : _,
    });
}
function eu(e) {
    let { channel: n } = e;
    return (0, t.jsxs)(t.Fragment, {
        children: [(0, t.jsx)(eo, { channel: n }), (0, t.jsx)(ed, { channel: n }, n.id)],
    });
}
function eh(e, n) {
    return (0, t.jsxs)(t.Fragment, {
        children: [
            null !== e && (0, t.jsx)(J.A.ChannelIcon, { icon: e, "aria-hidden": !0 }),
            (0, t.jsx)(g.A, { children: n }),
        ],
    });
}
l.d(
    n,
    {},
    {
        EP: function (e, n, l) {
            switch (e.type) {
                case ee.rbe.DM:
                    return (0, t.jsx)(eu, { channel: e });
                case ee.rbe.GUILD_ANNOUNCEMENT:
                case ee.rbe.GUILD_TEXT:
                case ee.rbe.GUILD_VOICE:
                case ee.rbe.GUILD_STAGE_VOICE:
                case ee.rbe.GROUP_DM:
                case ee.rbe.GUILD_APP:
                    return null != n ? (0, t.jsx)($.A, { channel: e, guild: n, leadingDivider: l }, e.id) : null;
                default:
                    return null;
            }
        },
        i$: function (e) {
            let { guild: n, channel: l, caretPosition: s = "left" } = e,
                r = (0, c.bG)([X.A], () => X.A.getGuildId()),
                a = (0, k.lI)(),
                o = i.useRef(null);
            return ((0, R.ai)(r) || a) && null != n
                ? (0, t.jsx)(p.m, {
                      asContainer: !0,
                      text: n.name,
                      targetElementRef: o,
                      position: "bottom",
                      children: (0, t.jsxs)(x.D, {
                          onClick: function () {
                              null != n && (0, F.uh)(n.id, l.id);
                          },
                          className: et.ED,
                          children: [
                              "left" === s && (0, t.jsx)(J.A.Caret, { direction: "left" }),
                              (0, t.jsx)("div", {
                                  ref: o,
                                  children: (0, t.jsx)(O.Ay, {
                                      guild: n,
                                      size: O.Ay.Sizes.SMALLER,
                                      className: et.gL,
                                      active: !0,
                                  }),
                              }),
                              "right" === s && (0, t.jsx)(J.A.Caret, { direction: "right" }),
                          ],
                      }),
                  })
                : null;
        },
        zF: function (e) {
            let {
                    channel: n,
                    channelName: l,
                    parentChannel: s,
                    guild: a,
                    inSidebar: c = !1,
                    isAppChannelChatExpanded: o = !1,
                    handleClick: d,
                    handleContextMenu: u,
                    handleParentClick: h,
                    handleParentContextMenu: m,
                    renderFollowButton: x,
                } = e,
                A = (0, _.gU)(n, a),
                { prefix: j, level: p } = (function (e, n) {
                    switch (e) {
                        case ee.rbe.DM:
                            return { prefix: el.intl.string(el.t.EJRzg7), level: 1 };
                        case ee.rbe.GROUP_DM:
                            return { prefix: el.intl.string(el.t["e5y+gm"]), level: 1 };
                        case ee.rbe.GUILD_DIRECTORY:
                        case ee.rbe.GUILD_ANNOUNCEMENT:
                        case ee.rbe.GUILD_TEXT:
                        case ee.rbe.GUILD_FORUM:
                        case ee.rbe.GUILD_MEDIA:
                        case ee.rbe.GUILD_STAGE_VOICE:
                        case ee.rbe.GUILD_VOICE:
                        case ee.rbe.GUILD_APP:
                            return { prefix: n?.name ?? "", level: 1 };
                        case ee.rbe.ANNOUNCEMENT_THREAD:
                        case ee.rbe.PUBLIC_THREAD:
                        case ee.rbe.PRIVATE_THREAD:
                        case ee.rbe.MEDIA_THREAD:
                            return { prefix: el.intl.string(el.t["7Xm5QI"]), level: 2 };
                        case ee.rbe.GUILD_CATEGORY:
                        case ee.rbe.GUILD_STORE:
                        case ee.rbe.LOBBY:
                        case ee.rbe.DM_SDK:
                        case ee.rbe.GUILD_SPACE:
                        case ee.rbe.UNKNOWN:
                        default:
                            return { prefix: null, level: 1 };
                    }
                })(n.type, a),
                b = (0, t.jsxs)(t.Fragment, {
                    children: [null != j ? (0, t.jsxs)(g.A, { children: [j, ":"] }) : null, " ", l],
                });
            switch (n.type) {
                case ee.rbe.DM:
                    return (0, t.jsx)(W.A, { level: p, channel: n, handleClick: d, handleContextMenu: u });
                case ee.rbe.GROUP_DM:
                    if (n.isManaged()) return b;
                    return (0, t.jsxs)(t.Fragment, {
                        children: [
                            (0, t.jsx)(g.A, { children: el.intl.string(el.t["e5y+gm"]) }),
                            (0, t.jsx)(Z.n, { channel: n }, `channel-${n.id}`),
                        ],
                    });
                case ee.rbe.GUILD_ANNOUNCEMENT:
                case ee.rbe.GUILD_TEXT:
                case ee.rbe.GUILD_FORUM:
                case ee.rbe.GUILD_MEDIA:
                case ee.rbe.GUILD_APP: {
                    let e = (0, t.jsxs)(t.Fragment, {
                        children: [
                            eh(A, (0, Q.Jg)(n) ?? el.intl.string(el.t.Pnajj0)),
                            (0, t.jsx)(J.A.Title, { level: p, onContextMenu: u, onClick: d, children: b }),
                        ],
                    });
                    if (null != n.linkedLobby) return (0, t.jsx)(ec, { channel: n, children: e });
                    if (n.type === ee.rbe.GUILD_APP && !c && !o)
                        return (0, t.jsx)(ea, {
                            channel: n,
                            channelName: l,
                            prefix: j,
                            level: p,
                            handleContextMenu: u,
                            children: e,
                        });
                    return (0, t.jsxs)(t.Fragment, { children: [e, null != x ? x() : null] });
                }
                case ee.rbe.GUILD_VOICE:
                    return (0, t.jsxs)(i.Fragment, {
                        children: [
                            eh(A, el.intl.string(el.t.BVZqJl)),
                            (0, t.jsx)(J.A.Title, { level: p, onContextMenu: u, onClick: d, children: b }),
                        ],
                    });
                case ee.rbe.GUILD_STAGE_VOICE:
                    return (0, t.jsxs)(i.Fragment, {
                        children: [
                            eh(A, el.intl.string(el.t.EErMzA)),
                            (0, t.jsx)(J.A.Title, { level: p, onContextMenu: u, onClick: d, children: b }),
                        ],
                    });
                case ee.rbe.ANNOUNCEMENT_THREAD:
                case ee.rbe.PUBLIC_THREAD:
                case ee.rbe.PRIVATE_THREAD:
                case ee.rbe.MEDIA_THREAD:
                    let f = null;
                    if (!c && null != s) {
                        let e = (0, _.gU)(s, a);
                        f = (0, t.jsxs)(i.Fragment, {
                            children: [
                                eh(e, el.intl.string(el.t.Pnajj0)),
                                (0, t.jsx)(J.A.Title, {
                                    level: p,
                                    onContextMenu: m,
                                    onClick: h,
                                    className: r()(et.rg, et.or),
                                    children: (0, D.m1)(s, Y.default, B.A),
                                }),
                                (0, t.jsx)(J.A.Caret, {}),
                            ],
                        });
                    }
                    let E = s?.type != null && ee.kvI.GUILD_THREADS_ONLY.has(s.type);
                    return (0, t.jsxs)(i.Fragment, {
                        children: [
                            f,
                            eh(E ? null : A, el.intl.string(el.t["7Xm5QI"])),
                            (0, t.jsx)(J.A.Title, {
                                level: p,
                                onContextMenu: u,
                                onClick: d,
                                className: r()({ [et.or]: c }),
                                children: b,
                            }),
                        ],
                    });
                case ee.rbe.GUILD_DIRECTORY:
                    let N = a?.features.has(ee.GuildFeatures.HUB)
                        ? el.intl.formatToPlainString(el.t.Dy2aht, { guildName: l })
                        : l;
                    return (0, t.jsxs)(i.Fragment, {
                        children: [
                            null !== A ? (0, t.jsx)(J.A.ChannelIcon, { icon: A, "aria-hidden": !0 }) : null,
                            (0, t.jsxs)(J.A.Title, {
                                level: p,
                                onContextMenu: u,
                                onClick: d,
                                children: [null != j ? (0, t.jsxs)(g.A, { children: [j, ":"] }) : null, " ", N],
                            }),
                        ],
                    });
                case ee.rbe.GUILD_CATEGORY:
                case ee.rbe.GUILD_STORE:
                case ee.rbe.GUILD_SPACE:
                case ee.rbe.UNKNOWN:
                default:
                    return null;
            }
        },
    },
);
