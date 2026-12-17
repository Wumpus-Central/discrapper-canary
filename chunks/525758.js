l.d(t, { default: () => ek });
var n = l(477900),
    i = l(582128),
    a = l(503698),
    s = l.n(a),
    r = l(284009),
    c = l.n(r),
    o = l(435558),
    d = l.n(o),
    u = l(485845),
    m = l(855986),
    x = l(646514),
    h = l(404938),
    A = l(462887),
    f = l(534514),
    p = l(834730),
    j = l(933832),
    v = l(939249),
    g = l(602853),
    y = l(866665),
    E = l(885574),
    N = l(143129),
    b = l(192308),
    C = l(231723),
    _ = l(289873),
    S = l(95362),
    T = l(123292),
    k = l(77468),
    I = l(778858),
    R = l(730134),
    P = l(964486),
    O = l(736653),
    D = l(573648),
    w = l(149468),
    G = l(660298),
    L = l(80558),
    V = l(709066),
    U = l(920268),
    H = l(47167),
    M = l(713654),
    z = l(733110);
l(321073);
var F = l(952270),
    $ = l(28863),
    W = l(778712),
    Y = l(643068),
    B = l(370480),
    X = l(169869),
    K = l(355971),
    Z = l(837057),
    q = l(310419),
    Q = l(619019),
    J = l(792831),
    ee = l(421682);
l(939496);
var et = l(652215),
    el = l(783419),
    en = l(488995),
    ei = l(146587),
    ea = l(798688);
function es(e) {
    let t,
        l,
        i,
        {
            connectedAccount: a,
            theme: r,
            locale: c,
            userId: o,
            className: d,
            showMetadata: u,
            showInvisibleIcon: m,
        } = e;
    null == u && (u = !0);
    let h = a.metadata ?? {},
        f = u ? (0, B.An)(h[el.pK.CREATED_AT], c) : null,
        j = (0, g.r)(x.A.unsafe_rawColors.PLATFORM_TWITTER).hex(),
        v = ei.intl.string(ei.t["6H6h1r"]);
    if (u)
        switch (a.type) {
            case et.fg2.REDDIT:
                t = (0, X.xE)(h);
                break;
            case et.fg2.STEAM:
                t = (0, X.dy)(h);
                break;
            case et.fg2.LETTERBOXD:
                t = (0, X.uq)(h);
                break;
            case et.fg2.BLUESKY:
            case et.fg2.MASTODON:
            case et.fg2.TWITTER:
                ((t = (0, X.ED)(h)), "1" === h[el.pK.TWITTER_VERIFIED] && ((l = j), (v = ei.intl.string(ei.t.Jebrww))));
                break;
            case et.fg2.PAYPAL:
                t = (0, X.gZ)(h);
                break;
            case et.fg2.EBAY:
                t = (0, X.ub)(h);
                break;
            case et.fg2.TIKTOK:
                t = (0, X.HU)(h);
        }
    let E = D.A.get((0, Y.ML)(a.type)),
        N = E?.getPlatformUserUrl?.(a);
    null != m && m
        ? (i = (0, n.jsx)(F.EyeSlashIcon, {
              size: "md",
              color: "currentColor",
              className: s()(ea.__invalid_connectedAccountOpenIconContainer, ea.gE),
          }))
        : null != N &&
          (i = (0, n.jsx)($.Anchor, {
              href: N,
              "aria-label":
                  E?.name != null
                      ? `${E.name}, ${a.name}, ${ei.intl.string(ei.t.q5jLJB)}`
                      : `${a.name}, ${ei.intl.string(ei.t.q5jLJB)}`,
              onClick: (e) => {
                  var t;
                  ((t = a.type),
                      (0, w.zV)(et.HAw.CONNECTED_ACCOUNT_VIEWED, { platform_type: t, other_user_id: o }),
                      (0, ee.h)({ href: N, trusted: E?.type !== et.fg2.DOMAIN }, e));
              },
              children: (0, n.jsx)(J.A, { className: ea.yf, direction: J.A.Directions.RIGHT }),
          }));
    let b = (0, g.r)(x.A.colors.ICON_MUTED).hex(),
        C = (0, g.r)(x.A.colors.INTERACTIVE_TEXT_ACTIVE).hex(),
        _ = a.verified
            ? (0, n.jsx)(K.A, { className: ea.sU, color: l ?? b, forcedIconColor: C, size: 16, tooltipText: v })
            : null;
    return (0, n.jsxs)("li", {
        className: s()(ea.WD, (null != t && t.length > 0) || null != f ? ea.l1 : null, d),
        children: [
            (0, n.jsxs)("div", {
                className: ea.dF,
                children: [
                    (0, n.jsx)(y.m, {
                        __unsupportedReactNodeAsText: E?.name,
                        children: (0, n.jsx)("img", {
                            alt: ei.intl.formatToPlainString(ei.t.rtm15P, { name: E?.name }),
                            className: ea.cS,
                            src: (0, A.M)(r) ? E?.icon.darkSVG : E?.icon.lightSVG,
                        }),
                    }),
                    (0, n.jsxs)("div", {
                        className: ea.Hm,
                        children: [
                            (0, n.jsxs)("div", {
                                className: ea.Ky,
                                children: [
                                    (0, n.jsxs)("div", {
                                        className: ea.O3,
                                        children: [
                                            (0, n.jsx)(y.m, {
                                                overflowOnly: !0,
                                                text: a.name,
                                                children: (0, n.jsx)(p.E, {
                                                    variant: "body-sm/medium",
                                                    color: "interactive-text-active",
                                                    className: ea.vc,
                                                    children: a.name,
                                                }),
                                            }),
                                            _,
                                        ],
                                    }),
                                    i,
                                ],
                            }),
                            null != f
                                ? (0, n.jsx)(p.E, {
                                      variant: "body-xs/normal",
                                      color: "text-default",
                                      children: ei.intl.format(ei.t["9rfonh"], { date: f }),
                                  })
                                : null,
                        ],
                    }),
                ],
            }),
            null != t && t.length > 0 ? (0, n.jsx)("div", { className: ea.Gm, children: t }) : null,
        ],
    });
}
function er(e) {
    let { applicationRoleConnection: t, className: l, locale: i, onApplicationClicked: a, selectedGuildId: r } = e,
        c = (0, X.VW)(t, i);
    function o() {
        (a?.(),
            (0, Z.transitionToGlobalDiscovery)({
                tab: en.GlobalDiscoveryTab.APPS,
                applicationId: t.application.id,
                newSessionState: { entrypoint: { name: q.sW.APPLICATION_DIRECTORY_URL }, guildId: r },
            }));
    }
    return (0, n.jsxs)("li", {
        className: s()(ea.WD, null != c && c.length > 0 ? ea.l1 : null, l),
        children: [
            (0, n.jsx)("div", {
                className: ea.dF,
                children: (0, n.jsxs)(v.D, {
                    className: s()(ea.Hm, ea.b1),
                    onClick: o,
                    children: [
                        null != t.platform_name
                            ? (0, n.jsx)(p.E, {
                                  variant: "body-sm/medium",
                                  color: "interactive-text-default",
                                  children: t.platform_name,
                              })
                            : null,
                        null != t.platform_username
                            ? (0, n.jsx)("div", {
                                  className: ea.Ky,
                                  children: (0, n.jsx)("div", {
                                      className: ea.O3,
                                      children: (0, n.jsx)(p.E, {
                                          variant: "body-sm/medium",
                                          color: "interactive-text-active",
                                          className: ea.vc,
                                          children: t.platform_username,
                                      }),
                                  }),
                              })
                            : null,
                    ],
                }),
            }),
            null != c && c.length > 0 ? (0, n.jsx)("div", { className: s()(ea.Gm, ea.en), children: c }) : null,
            (0, n.jsx)("div", {
                children: (0, n.jsx)(v.D, {
                    className: ea.od,
                    onClick: o,
                    children: (0, n.jsx)(p.E, {
                        variant: "body-xs/normal",
                        color: "text-muted",
                        children: ei.intl.format(ei.t.zIT9YA, {
                            applicationHook: () =>
                                (0, n.jsxs)("div", {
                                    className: ea.hT,
                                    children: [
                                        null != t.application.bot
                                            ? (0, n.jsx)(R.A, { user: new Q.A(t.application.bot), size: W._3.SIZE_16 })
                                            : null,
                                        (0, n.jsx)(p.E, {
                                            variant: "body-xs/normal",
                                            color: "text-default",
                                            children: t.application.name,
                                        }),
                                    ],
                                }),
                        }),
                    }),
                }),
            }),
        ],
    });
}
var ec = l(773669),
    eo = l(780964),
    ed = l(766075),
    eu = l(46653),
    em = l(734057),
    ex = l(417869),
    eh = l(696451),
    eA = l(576705),
    ef = l(147925),
    ep = l(129230),
    ej = l(619006),
    ev = l(522978),
    eg = l(967740),
    ey = l(293260),
    eE = l(219426);
function eN(e) {
    let { platformType: t, className: l } = e,
        i = (0, O.Ay)(),
        a = D.A.get(t);
    return (0, n.jsx)("img", {
        src: (0, A.q)(i) ? a.icon.lightSVG : a.icon.darkSVG,
        alt: "",
        className: s()(eE.tV, l),
    });
}
function eb(e) {
    let { channel: t, className: l } = e,
        i = (0, M.gU)(t),
        a = (0, H.Ay)(t);
    return (0, n.jsxs)("div", {
        className: s()(eE.HA, l),
        children: [
            null != i ? (0, n.jsx)(i, { className: eE.er }) : null,
            (0, n.jsx)(f.D, { variant: "heading-lg/semibold", color: "text-default", className: eE.Kw, children: a }),
        ],
    });
}
function eC(e) {
    let t,
        { connectionType: l, connectionMetadataField: i, operator: a, value: s, result: r, description: c } = e,
        o = null;
    if (l === el.UX) return null;
    if (null != c)
        switch (a) {
            case el.so.LESS_THAN:
                o = ei.intl.format(ei.t["2p7dA3"], { description: c, count: Math.max(0, Number(s) - 1) });
                break;
            case el.so.GREATER_THAN:
                o = ei.intl.format(ei.t["2p7dA3"], { description: c, count: Math.max(0, Number(s) + 1) });
                break;
            default:
                o = c;
        }
    else {
        let e;
        switch (a) {
            case el.so.EQUAL:
                ((e = ei.t["0BlpbA"]), l === et.fg2.PAYPAL && i === el.pK.PAYPAL_VERIFIED && (e = ei.t.dcSDhW));
                break;
            case el.so.NOT_EQUAL:
                e = ei.t.otcpTN;
                break;
            case el.so.LESS_THAN:
                e = ei.t.Ef35xs;
                break;
            case el.so.GREATER_THAN:
                e = ei.t["8W9OXU"];
                break;
            case void 0:
            case null:
                return null;
        }
        if (
            null ==
            (o = (0, B.RP)({ connectionType: l, connectionMetadataField: i, operator: a, operatorText: e, value: s }))
        )
            return null;
    }
    return (
        (t = r ? "text-default" : "text-feedback-critical"),
        (0, n.jsx)(p.E, { variant: "body-xs/normal", color: t, className: eE.E6, children: o })
    );
}
function e_(e) {
    let t,
        a,
        { eligibilityState: r, onAttempted: c } = e,
        o = (0, L.O)(r.application_id),
        { canStartAuthorization: d, startAuthorization: m } = (0, G.RD)(o),
        x = d,
        h = r.identity_connected_account_type,
        A = r.identity_auth_required_scopes;
    if (!x && null != h && null != A) {
        let e = D.A.get(h);
        null != e && e.enabled && (x = !0);
    }
    let f = r.application,
        g = i.useMemo(() => (f?.bot != null ? new Q.A(f.bot) : null), [f]),
        y = r.result;
    (null != g && (t = (0, n.jsx)(V.A, { className: eE.AO, verified: g.isVerifiedBot() })),
        (a = y
            ? (0, n.jsx)(j.CheckmarkLargeIcon, { size: "md", color: "currentColor", className: eE.rA })
            : x
              ? (0, n.jsx)(ef.A, { direction: ef.A.Directions.RIGHT, className: eE.t4 })
              : (0, n.jsx)(p.E, {
                    variant: "body-md/medium",
                    color: "text-muted",
                    children: ei.intl.string(ei.t.cEts68),
                })));
    let E = i.useCallback(() => {
        y ||
            !x ||
            (c(null != h && ex.A.getAccounts().some((e) => e.type === h) ? null : r.connection_type, f ?? null),
            d
                ? m({ analyticsLocations: ["Verified Roles Connect Accounts Modal"] })
                : null != h &&
                  null != A &&
                  Promise.resolve()
                      .then(l.bind(l, 610056))
                      .then((e) => {
                          let { openOAuth2Modal: t } = e;
                          t({
                              clientId: r.application_id ?? "",
                              scopes: A,
                              integrationType: u.b.USER_INSTALL,
                              connectedAccountProvider: h,
                              callback: () => !0,
                          });
                      }));
    }, [y, x, d, m, c, f, r.connection_type, r.application_id, h, A]);
    return B.iC.includes(f?.id ?? "")
        ? null
        : (0, n.jsxs)(v.D, {
              className: s()(eE.UY, y ? eE.o6 : null, x ? null : eE.pC),
              onClick: !y && x ? E : void 0,
              children: [
                  null != g ? (0, n.jsx)(R.A, { user: g }) : null,
                  (0, n.jsxs)("div", {
                      className: eE.EZ,
                      children: [
                          (0, n.jsxs)("div", {
                              className: eE.Pf,
                              children: [
                                  (0, n.jsx)(p.E, {
                                      variant: "body-md/medium",
                                      color: "text-strong",
                                      children: f?.name,
                                  }),
                                  t,
                              ],
                          }),
                          f?.name != null ? (0, n.jsx)(eC, { connectionType: el.UX, result: y }) : null,
                          x || y
                              ? null
                              : (0, n.jsx)(p.E, {
                                    variant: "body-xs/normal",
                                    color: "text-muted",
                                    children: ei.intl.string(ei.t["+z5dYe"]),
                                }),
                      ],
                  }),
                  a,
              ],
          });
}
function eS(e) {
    let { eligibilityStatesGroups: t, onPlatformConnect: l, onPlatformConnected: a } = e,
        [r, o] = i.useState({}),
        [u, m] = i.useState(0),
        [h, A] = i.useState(null),
        [f, N] = i.useState(null),
        b = i.useMemo(() => d().flatten(t), [t]),
        C = i.useMemo(
            () =>
                d().groupBy(b, (e) => `${e.connection_type}${null != e.application_id ? `:${e.application_id}` : ""}`),
            [b],
        );
    (i.useEffect(() => m(Date.now()), [b]),
        i.useEffect(() => {
            if (null == h) return;
            let e = C[`${h}${null != f ? `:${f.id}` : ""}`];
            null == e || (e.every((e) => e.result) && a(e[0]?.identity_connected_account_type ?? h, f));
        }, [C, h, f, a]));
    let _ = (0, g.r)(x.A.unsafe_rawColors.GREEN_330).hex();
    return (0, n.jsx)(n.Fragment, {
        children: Object.keys(C)
            .sort((e, t) => {
                let l = C[e].every((e) => e.result),
                    n = C[t].every((e) => e.result);
                return !0 === l && !1 === n ? 1 : !1 === l && !0 === n ? -1 : 0;
            })
            .map((e) => {
                let t,
                    i,
                    a,
                    d = C[e];
                if (e.startsWith(`${el.UX}:`) && null != d[0])
                    return (0, n.jsx)(
                        e_,
                        {
                            eligibilityState: d[0],
                            onAttempted: (e, t) => {
                                (A(e), N(t), l());
                            },
                        },
                        e,
                    );
                let m = d.find((e) => null == e.operator),
                    x = d.filter((e) => null != e.operator),
                    h = (null == m || m.result) && x.every((e) => e.result),
                    f = d.find((e) => null != e.application),
                    g = D.A.get(e),
                    b = null == g || g.enabled,
                    S = g?.migrationData != null,
                    T = S || !b,
                    k = f?.application,
                    I = k?.bot != null ? new Q.A(k.bot) : null;
                B.iC.includes(k?.id ?? "")
                    ? (t = (0, n.jsx)(K.A, { className: eE.AO, color: _, size: 16 }))
                    : null != I && (t = (0, n.jsx)(V.A, { className: eE.AO, verified: I.isVerifiedBot() }));
                let P = r[g?.type ?? el.zR],
                    O = !h && null != P && P <= u;
                return (
                    (i = h
                        ? (0, n.jsx)(j.CheckmarkLargeIcon, { size: "md", color: "currentColor", className: eE.rA })
                        : O
                          ? (0, n.jsx)(p.E, {
                                variant: "body-md/medium",
                                color: "text-link",
                                className: eE.dj,
                                children: ei.intl.string(ei.t["5911Lb"]),
                            })
                          : T
                            ? (0, n.jsx)(p.E, {
                                  variant: "body-md/medium",
                                  color: "text-muted",
                                  children: ei.intl.string(ei.t.cEts68),
                              })
                            : (0, n.jsx)(ef.A, { direction: ef.A.Directions.RIGHT, className: eE.t4 })),
                    S
                        ? (a = ei.intl.format(ei.t.Rzz1Xs, { platformName: g?.name }))
                        : g?.type === et.fg2.STEAM && (a = ei.intl.string(ei.t.NcZh6K)),
                    (0, n.jsxs)(
                        v.D,
                        {
                            className: s()(eE.UY, h ? eE.o6 : null, T ? eE.pC : null),
                            onClick:
                                h || T
                                    ? void 0
                                    : () => {
                                          var e;
                                          return (
                                              (e = g?.type ?? el.zR),
                                              void ((0, ev.A)({
                                                  platformType: e,
                                                  location: "Verified Roles Connect Accounts Modal",
                                                  overrideUrl: k?.role_connections_verification_url,
                                              }),
                                              o({ ...r, [e]: Date.now() }),
                                              A(e),
                                              N(k ?? null),
                                              l())
                                          );
                                      },
                            children: [
                                !h && O
                                    ? (0, n.jsx)("div", {
                                          className: eE.Z1,
                                          children: (0, n.jsx)(p.E, {
                                              variant: "body-xs/normal",
                                              color: "text-overlay-light",
                                              children: ei.intl.string(ei.t.UB3hKo),
                                          }),
                                      })
                                    : null,
                                null != g ? (0, n.jsx)(eN, { platformType: g.type }) : null,
                                null != I ? (0, n.jsx)(R.A, { user: I }) : null,
                                (0, n.jsxs)("div", {
                                    className: eE.EZ,
                                    children: [
                                        (0, n.jsxs)("div", {
                                            className: eE.Pf,
                                            children: [
                                                (0, n.jsx)(p.E, {
                                                    variant: "body-md/medium",
                                                    color: "text-strong",
                                                    children: g?.name ?? k?.name,
                                                }),
                                                t,
                                                null != a
                                                    ? (0, n.jsx)(y.m, {
                                                          text: a,
                                                          children: (0, n.jsx)(E.CircleInformationIcon, {
                                                              size: "xs",
                                                              color: "currentColor",
                                                              className: eE.$I,
                                                          }),
                                                      })
                                                    : null,
                                            ],
                                        }),
                                        x.map((e) => {
                                            let {
                                                connection_type: t,
                                                connection_metadata_field: l,
                                                operator: i,
                                                value: a,
                                                result: s,
                                                description: r,
                                            } = e;
                                            return (
                                                c()(null != l, "connectionMetadataField is null"),
                                                c()(null != i, "operator is null"),
                                                c()(null != a, "value is null"),
                                                (0, n.jsx)(
                                                    eC,
                                                    {
                                                        connectionType: t,
                                                        connectionMetadataField: l,
                                                        operator: i,
                                                        value: a,
                                                        result: s,
                                                        description: r,
                                                    },
                                                    l,
                                                )
                                            );
                                        }),
                                    ],
                                }),
                                i,
                            ],
                        },
                        e,
                    )
                );
            }),
    });
}
function eT(e) {
    let t,
        l,
        a,
        { account: s, setShowPreviewInvisibleIcon: r, setShowPreviewMetadata: c } = e,
        [o, d] = i.useState(s.friendSync),
        [u, m] = i.useState(s.showActivity),
        [x, h] = i.useState(1 === s.metadataVisibility),
        [A, f] = i.useState(1 === s.visibility);
    (0, P.Ay)(() => {
        (r(!A), c(x));
    });
    let p = D.A.get(s.type);
    return (
        et.txh.has(s.type) &&
            (t = (0, n.jsx)(N.d, {
                label: ei.intl.string(ei.t["+KCMSi"]),
                checked: o,
                onChange: (e) => {
                    (d(e), k.A.setFriendSync(s.type, s.id, e));
                },
            })),
        et.ewM.has(s.type) &&
            (l = (0, n.jsx)(N.d, {
                label: ei.intl.format(ei.t["6u6J0q"], { platform: p.name }),
                checked: u,
                onChange: (e) => {
                    (m(e), k.A.setShowActivity(s.type, s.id, e));
                },
            })),
        !0 === p.hasMetadata &&
            (a = (0, n.jsx)(N.d, {
                label: ei.intl.string(ei.t.FYKGsL),
                checked: x,
                disabled: !A,
                onChange: (e) => {
                    (c(e), h(e), k.A.setMetadataVisibility(s.type, s.id, +!!e));
                },
            })),
        (0, n.jsxs)("div", {
            className: eE.ek,
            children: [
                (0, n.jsx)(N.d, {
                    label: ei.intl.string(ei.t.f7yOAX),
                    checked: A,
                    onChange: (e) => {
                        (r(!e), f(e), k.A.setVisibility(s.type, s.id, +!!e));
                    },
                }),
                a,
                l,
                t,
            ],
        })
    );
}
function ek(e) {
    let t,
        l,
        a,
        s,
        r,
        { transitionState: o, onClose: d, guildId: u, role: x } = e,
        [A, f] = i.useState(0),
        [j, v] = i.useState(null),
        [g, N] = i.useState(!1),
        [k, R] = i.useState(!0),
        [P, G] = i.useState(!1),
        [L, V] = i.useState(!0),
        [H, M] = i.useState(!1),
        F = (0, m.bG)([ex.A], () => ex.A.getAccounts()),
        $ = (0, m.bG)([z.A], () => z.A.getNewestTokens()),
        W = (0, m.bG)([eu.default], () => eu.default.getId()),
        [Y, B] = i.useState(null),
        [X, K] = i.useState(null),
        [Z, q] = i.useState(null),
        Q = (0, O.Ay)(),
        J = (0, m.bG)([ec.default], () => ec.default.locale),
        ee = (0, m.bG)([eh.Ay], () => eh.Ay.getMember(u, W)),
        el = Object.values((0, m.bG)([em.A], () => em.A.getMutableGuildChannelsForGuild(u))).filter(
            (e) => eA.A.can(et.xBc.VIEW_CHANNEL, e) && eA.A.can(et.xBc.SEND_MESSAGES, e) && (0, U.A)(e).includes(x),
        );
    function en() {
        let e = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        (d?.(), e && (0, b.Oo)(ey.CB, C.SY));
    }
    function ea() {
        (en(!0), (0, ed.openUserSettings)(eo.WebUserSettings.AUTHORIZED_APPS_CATEGORY));
    }
    function ef() {
        (en(!0), (0, ed.openUserSettings)(eo.WebUserSettings.CONNECTIONS_CATEGORY));
    }
    (i.useEffect(() => {
        I.A.fetchGuildRoleConnectionsEligibility(u, x.id).then((e) => {
            (v(e), N(e.some((e) => e.every((e) => e.result))), R(!1));
        });
    }, [u, x.id, F, $]),
        i.useEffect(() => {
            ep.default.track(et.HAw.PASSPORT_CHALLENGE_VIEWED, { role_id: x.id, ...(0, w.H$)(u) });
        }, [u, x.id]),
        i.useEffect(() => {
            P &&
                null != ee &&
                ee.roles.includes(x.id) &&
                (G(!1),
                el.length > 0 ? f(2) : d?.(),
                ep.default.track(et.HAw.PASSPORT_CHALLENGE_FINISHED, { role_id: x.id, ...(0, w.H$)(u) }));
        }, [P, el.length, ee, u, x.id, d]));
    let ev = j?.flat().some((e) => null == e.application_id) ?? !1;
    switch (A) {
        case 0: {
            let e = null != j && j.length > 1,
                i = null != j && 1 === j.length && 1 === j[0].length;
            ((t = ei.intl.string(ei.t.zOZh3R)),
                (l =
                    k || null == j
                        ? (0, n.jsx)(_.y, { className: eE.NL })
                        : (0, n.jsxs)(n.Fragment, {
                              children: [
                                  (0, n.jsx)(p.E, {
                                      variant: "body-md/medium",
                                      color: "text-default",
                                      children: ei.intl.format(i ? ei.t.jHfRvZ : e ? ei.t["mOQ8k+"] : ei.t.U0olLg, {
                                          roleName: x.name,
                                      }),
                                  }),
                                  (0, n.jsx)(S.Ip, {
                                      className: eE.NL,
                                      children: (0, n.jsx)(eS, {
                                          eligibilityStatesGroups: j,
                                          onPlatformConnect: function () {
                                              ep.default.track(et.HAw.PASSPORT_CHALLENGE_STARTED, {
                                                  role_id: x.id,
                                                  ...(0, w.H$)(u),
                                              });
                                          },
                                          onPlatformConnected: function (e) {
                                              let t =
                                                  arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
                                              (B(e),
                                                  K(t),
                                                  f(1),
                                                  null != t &&
                                                      (0, ej.XC)()
                                                          .then((e) => {
                                                              q(e);
                                                          })
                                                          .catch(() => {}));
                                          },
                                      }),
                                  }),
                                  (0, n.jsx)(p.E, {
                                      variant: "body-xs/normal",
                                      className: eE.PJ,
                                      color: "text-default",
                                      children: ei.intl.format(ei.t.gsgvxh, {
                                          privacyPolicyUrl: et.X7G.PRIVACY,
                                          onAuthorizedApplicationsClick: () => ea(),
                                          onConnectionsClick: () => ef(),
                                      }),
                                  }),
                              ],
                          })),
                (a = [
                    {
                        variant: "primary",
                        text: ei.intl.string(ei.t["8SuVoE"]),
                        onClick: () =>
                            (async function () {
                                (G(!0), await I.A.assignGuildRoleConnection(u, x.id));
                            })(),
                        disabled: k || !g || P,
                    },
                ]),
                (s = ev
                    ? (0, n.jsx)(T.Q, { variant: "primary", text: ei.intl.string(ei.t.VXV55P), onClick: ef })
                    : void 0),
                (r = () => (en(), Promise.resolve())));
            break;
        }
        case 1: {
            c()(null != Y, "lastPlatformConnected is null");
            let e = D.A.get(Y)?.name ?? X?.name,
                i = F.find((e) => {
                    let { type: t } = e;
                    return Y === t;
                }),
                o = Z?.find((e) => {
                    let { application: t } = e;
                    return t.id === X?.id;
                });
            ((t = ei.intl.formatToPlainString(ei.t.yQvgBO, { platformName: e })),
                (l = (0, n.jsxs)(n.Fragment, {
                    children: [
                        (0, n.jsx)(p.E, {
                            variant: "body-md/normal",
                            color: "text-default",
                            children: ei.intl.format(ei.t.gsgvxh, {
                                privacyPolicyUrl: et.X7G.PRIVACY,
                                onAuthorizedApplicationsClick: () => ea(),
                                onConnectionsClick: () => ef(),
                            }),
                        }),
                        (0, n.jsx)("div", {
                            className: eE.m1,
                            children:
                                null == i && null == o
                                    ? (0, n.jsx)(_.y, { className: eE.bD })
                                    : (0, n.jsxs)(n.Fragment, {
                                          children: [
                                              null != i
                                                  ? (0, n.jsxs)(n.Fragment, {
                                                        children: [
                                                            (0, n.jsxs)("div", {
                                                                className: eE.yk,
                                                                children: [
                                                                    (0, n.jsx)(p.E, {
                                                                        variant: "body-sm/medium",
                                                                        color: "text-default",
                                                                        children: ei.intl.string(ei.t.TOjkEg),
                                                                    }),
                                                                    (0, n.jsx)(es, {
                                                                        connectedAccount: i,
                                                                        userId: W,
                                                                        theme: Q,
                                                                        locale: J,
                                                                        className: eE.eT,
                                                                        showMetadata: L,
                                                                        showInvisibleIcon: H,
                                                                    }),
                                                                ],
                                                            }),
                                                            (0, n.jsxs)("div", {
                                                                className: eE.yk,
                                                                children: [
                                                                    (0, n.jsx)(p.E, {
                                                                        variant: "body-sm/medium",
                                                                        color: "text-default",
                                                                        children: ei.intl.string(ei.t.jndPhX),
                                                                    }),
                                                                    (0, n.jsx)(eT, {
                                                                        account: i,
                                                                        setShowPreviewInvisibleIcon: M,
                                                                        setShowPreviewMetadata: V,
                                                                    }),
                                                                ],
                                                            }),
                                                        ],
                                                    })
                                                  : null,
                                              null != o
                                                  ? (0, n.jsxs)("div", {
                                                        className: eE.yk,
                                                        children: [
                                                            (0, n.jsxs)("div", {
                                                                className: eE.a5,
                                                                children: [
                                                                    (0, n.jsx)(p.E, {
                                                                        variant: "body-sm/medium",
                                                                        color: "text-default",
                                                                        children: ei.intl.string(ei.t.TOjkEg),
                                                                    }),
                                                                    (0, n.jsx)(y.m, {
                                                                        text: ei.intl.string(ei.t.x3svVc),
                                                                        children: (0, n.jsx)(E.CircleInformationIcon, {
                                                                            size: "xs",
                                                                            color: "currentColor",
                                                                        }),
                                                                    }),
                                                                ],
                                                            }),
                                                            (0, n.jsx)(er, {
                                                                applicationRoleConnection: o,
                                                                className: eE.eT,
                                                                locale: J,
                                                            }),
                                                        ],
                                                    })
                                                  : null,
                                          ],
                                      }),
                        }),
                    ],
                })),
                (a = [{ variant: "primary", text: ei.intl.string(ei.t.i4jeWR), onClick: () => f(0) }]),
                (s = void 0),
                (r = () => (en(), Promise.resolve())));
            break;
        }
        case 2:
            ((t = ei.intl.string(ei.t.najNdz)),
                (l = (0, n.jsxs)(n.Fragment, {
                    children: [
                        (0, n.jsxs)("div", {
                            className: eE.kf,
                            children: [
                                (0, n.jsx)(eg.A, { guildId: u, className: eE.w$, role: x, size: 24 }),
                                (0, n.jsx)(p.E, {
                                    variant: "body-lg/semibold",
                                    color: "text-strong",
                                    className: eE.jm,
                                    children: x.name,
                                }),
                            ],
                        }),
                        (0, n.jsx)(S.Ip, {
                            className: eE.eu,
                            children: el.map((e) => (0, n.jsx)(eb, { channel: e }, e.id)),
                        }),
                    ],
                })),
                (a = [{ variant: "primary", text: ei.intl.string(ei.t.cpT0Cq), onClick: () => en(!0) }]),
                (s = ev
                    ? (0, n.jsx)(T.Q, { variant: "primary", text: ei.intl.string(ei.t.VXV55P), onClick: ef })
                    : void 0),
                (r = () => (en(!0), Promise.resolve())));
    }
    return (0, n.jsx)(h.a, { transitionState: o, onClose: r, title: t, actions: a, actionBarInput: s, children: l });
}
