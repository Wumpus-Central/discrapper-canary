(n.d(t, { A: () => no }), n(321073));
var i,
    l = n(477900),
    s = n(582128),
    a = n(435558),
    r = n.n(a),
    o = n(855986),
    c = n(534514),
    d = n(40474),
    u = n(282956),
    m = n(522978),
    g = n(235986),
    h = n(216734),
    x = n(143582),
    A = n(607940),
    p = n(808728),
    b = n(576705),
    f = n(203982),
    j = n(975571),
    N = n(962378),
    C = n(192308),
    v = n(406810),
    E = n(950305),
    I = n(993077),
    T = n(834730),
    y = n(43990),
    S = n(152367),
    k = n(404778),
    O = n(430392),
    w = n(39619),
    L = n(157559),
    R = n(381991),
    M = n(298702),
    _ = n(490342),
    P = n(266990),
    W = n(727419),
    G = n(633018),
    B = n(503698),
    D = n.n(B),
    U = n(178686);
function H(e) {
    let { children: t, icon: n, title: i } = e;
    return (0, l.jsxs)("header", {
        className: U.wx,
        children: [
            (0, l.jsxs)("div", {
                className: U.UU,
                children: [
                    s.cloneElement(n, { className: D()(n.props.className, U.Kk), height: 24, width: 24 }),
                    (0, l.jsx)(c.D, { variant: "heading-sm/semibold", className: U.DD, children: i }),
                ],
            }),
            t,
        ],
    });
}
var V = n(542580),
    z = n(803378),
    K = n(825453),
    F = n(683438),
    Y = n(485845),
    q = n(155718),
    Q = n(633334);
function Z(e) {
    return { id: e.id, names: [e.displayName] };
}
var J = n(261958),
    X = n(939249),
    $ = n(885574),
    ee = n(442433),
    et = n(200662),
    en = n(146587),
    ei = n(634968);
function el(e) {
    let { applicationIcon: t, applicationName: i, canNavigate: a, command: r, guildId: o } = e,
        c = s.useMemo(() => 0 !== Object.keys(r.permissions ?? {}).length, [r.permissions]),
        d = s.useCallback(() => {
            null != r &&
                a() &&
                (0, C.mM)(async () => {
                    let { default: e } = await n.e(615946).then(n.bind(n, 326993));
                    return (n) =>
                        (0, l.jsx)(e, {
                            applicationIcon: t,
                            applicationId: r.applicationId,
                            applicationName: i,
                            command: r,
                            guildId: o,
                            ...n,
                        });
                });
        }, [t, i, a, r, o]),
        u = s.useCallback(
            (e) => {
                (0, ee.L3)(e, async () => {
                    let { default: e } = await n.e(715687).then(n.bind(n, 646938));
                    return (t) => (0, l.jsx)(e, { ...t, id: r.id, label: en.intl.string(en.t.oJ1Muw) });
                });
            },
            [r],
        ),
        m = r.type === q.kc.CHAT ? G.SlashBoxIcon : J.PaperIcon,
        g = (0, et.p6)(r.type, r.displayName);
    return (0, l.jsxs)(X.D, {
        onClick: d,
        className: ei.AS,
        onContextMenu: u,
        children: [
            (0, l.jsxs)("div", {
                className: ei.Cv,
                children: [
                    (0, l.jsx)(m, { className: ei.Kk, size: "md", color: "currentColor" }),
                    (0, l.jsx)(T.E, { variant: "body-md/normal", children: g }),
                ],
            }),
            (0, l.jsx)("div", {
                className: ei.II,
                children: c
                    ? (0, l.jsxs)("div", {
                          className: ei.Bs,
                          children: [
                              (0, l.jsx)(T.E, { variant: "body-md/normal", children: en.intl.string(en.t.jH4B9O) }),
                              (0, l.jsx)($.CircleInformationIcon, {
                                  size: "sm",
                                  color: "currentColor",
                                  className: ei.I8,
                              }),
                          ],
                      })
                    : null,
            }),
        ],
    });
}
var es = n(636547),
    ea = n(747414);
function er(e) {
    let { applicationIcon: t, applicationName: n, canNavigate: i, guildId: a } = e,
        {
            results: r,
            query: c,
            setQuery: d,
            unfilteredCount: u,
            isLoaded: m,
        } = (function () {
            let e = (0, o.bG)([z.A], () => null != z.A.getCommands()),
                t = (0, o.cf)([z.A], () => Object.values(z.A.getCommands() ?? {})),
                [n, i] = s.useState(""),
                l = s.useMemo(
                    () =>
                        t.filter(
                            (e) =>
                                (null == e.integration_types || e.integration_types.includes(Y.b.GUILD_INSTALL)) &&
                                (null == e.contexts || e.contexts?.includes(q.OL.GUILD)),
                        ),
                    [t],
                ),
                a = s.useMemo(
                    () =>
                        [...l].sort((e, t) => {
                            let n = q.kc.CHAT + 1,
                                i = (t.type > n ? n : t.type) - (e.type > n ? n : e.type);
                            return 0 !== i ? i : e.untranslatedName.localeCompare(t.untranslatedName);
                        }),
                    [l],
                ),
                r = s.useMemo(() => (n.startsWith("/") ? a.filter((e) => e.type === q.kc.CHAT) : a), [n, a]),
                c = s.useMemo(() => (n.startsWith("/") ? n.substring(1) : n), [n]);
            return {
                query: n,
                results: s.useMemo(() => (0, Q.I)(r, Z, c), [r, c]),
                setQuery: i,
                unfilteredCount: t.length,
                isLoaded: e,
            };
        })();
    return m && null != r && u > 0
        ? (0, l.jsx)(es.A, {
              bar: (0, l.jsx)(F.I, { size: "sm", query: c, onChange: d, onClear: () => d("") }),
              inModal: !1,
              title: en.intl.string(en.t["0hKkS+"]),
              children: r.map((e, o) =>
                  (0, l.jsxs)(
                      s.Fragment,
                      {
                          children: [
                              (0, l.jsx)(el, {
                                  applicationIcon: t,
                                  applicationName: n,
                                  canNavigate: i,
                                  command: e,
                                  guildId: a,
                              }),
                              o < r.length - 1 ? (0, l.jsx)(k.c, {}) : null,
                          ],
                      },
                      e.id,
                  ),
              ),
          })
        : (0, l.jsx)(I.Z, {
              className: ea.a,
              editable: !0,
              children: (0, l.jsx)(T.E, {
                  color: "text-muted",
                  variant: "body-sm/normal",
                  children: m ? en.intl.string(en.t["x78c+J"]) : en.intl.string(en.t.NyYbcx),
              }),
          });
}
var eo = n(118661),
    ec = n(16101);
function ed(e) {
    let { application: t, canNavigate: n, guildId: i, hasCommandsScope: a } = e,
        r = (0, o.bG)([z.A], () => z.A.isUnavailable()),
        c = (0, o.bG)([z.A], () => null != z.A.getApplicationPermissions() && null != z.A.getCommands());
    return (s.useEffect(() => (V.hu(t.id), V.AL), [t.id]),
    s.useEffect(() => {
        (V.gV(t.id, i, t.id), V.Jw(i, t.id));
    }, [t.id, i]),
    !r && (c || a))
        ? (0, l.jsxs)(s.Fragment, {
              children: [
                  (0, l.jsx)(H, {
                      icon: (0, l.jsx)(G.SlashBoxIcon, { size: "md", color: "currentColor" }),
                      title: en.intl.string(en.t.RGoJNN),
                  }),
                  (0, l.jsx)(T.E, {
                      color: "text-muted",
                      variant: "body-sm/normal",
                      children: en.intl.string(en.t.sCkD3Z),
                  }),
                  (0, l.jsx)(eu, { guildId: i, applicationId: t.id }),
                  (0, l.jsx)(er, { applicationIcon: t.icon, applicationName: t.name, canNavigate: n, guildId: i }),
              ],
          })
        : null;
}
function eu(e) {
    let { applicationId: t, guildId: n } = e,
        { originalApplicationPermissions: i, editedTargetPermissions: s, selectedPermissionCount: a } = (0, K.A)(n, t);
    return (0, l.jsx)("div", {
        className: ec.zi,
        children: (0, l.jsx)(eo.A, {
            applicationId: t,
            guildId: n,
            inModal: !1,
            editedTargetPermissions: s,
            originalApplicationPermissions: i,
            selectedPermissionCount: a,
        }),
    });
}
var em = n(501925),
    eg = n(486020),
    eh = n(661191),
    ex = n(427262),
    eA = n(179771);
function ep(e, t) {
    return null != e.bot && (t.scopes?.includes(eA.F.BOT) ?? !1);
}
function eb(e) {
    return e.scopes?.includes(eA.F.APPLICATIONS_COMMANDS) ?? !1;
}
var ef = n(652215),
    ej = n(331322),
    eN = n(866665),
    eC = n(638916),
    ev = n(783734);
function eE(e) {
    let {
        name: t,
        description: n,
        icon: i,
        imageSrc: s,
        iconBackgroundColor: a,
        iconClassName: r,
        iconWrapperClassName: o,
        details: d,
        detailsClassName: u,
        isHeader: m,
        isPremium: g,
        children: h,
    } = e;
    return (0, l.jsxs)(ej.B, {
        direction: "horizontal",
        fullWidth: !0,
        gap: 16,
        children: [
            null != i || null != s
                ? (function (e, t, n, i, s) {
                      if (null != t) return (0, l.jsx)("img", { alt: "", src: t, className: D()(ev.P0, i) });
                      let a = null;
                      return (
                          null != e &&
                              (a =
                                  "string" == typeof e
                                      ? (0, l.jsx)("img", { alt: "", src: e, className: D()(ev.Kk, i) })
                                      : (0, l.jsx)(e, { className: D()(ev.Kk, i), color: "currentColor" })),
                          (0, l.jsx)("div", { style: { backgroundColor: n }, className: D()(ev.P0, s), children: a })
                      );
                  })(i, s, a, r, o)
                : null,
            (0, l.jsxs)(ej.B, {
                justify: "center",
                children: [
                    (function (e) {
                        let { name: t, description: n, details: i, detailsClassName: s, isHeader: a, isPremium: r } = e,
                            o = i?.map((e, t) => {
                                let { icon: n, text: i } = e;
                                return (0, l.jsxs)(
                                    "div",
                                    {
                                        className: D()(ev.yM, a ? ev.Vw : null),
                                        children: [
                                            null != n
                                                ? (0, l.jsx)(n, { size: "xs", color: "currentColor", className: ev.Ul })
                                                : null,
                                            (0, l.jsx)(T.E, {
                                                variant: "body-xs/normal",
                                                color: "text-default",
                                                className: s,
                                                children: i,
                                            }),
                                        ],
                                    },
                                    t,
                                );
                            });
                        return (0, l.jsxs)(ej.B, {
                            gap: 0,
                            children: [
                                (0, l.jsxs)(c.D, {
                                    variant: a ? "heading-xl/semibold" : "heading-sm/medium",
                                    className: a ? ev.wx : ev.K8,
                                    children: [
                                        t,
                                        r &&
                                            (0, l.jsx)(eN.m, {
                                                text: en.intl.string(en.t.VFuFum),
                                                children: (0, l.jsx)(eC.TicketIcon, {
                                                    size: "xs",
                                                    color: "currentColor",
                                                    className: ev.PC,
                                                }),
                                            }),
                                    ],
                                }),
                                null != n
                                    ? (0, l.jsx)(T.E, { variant: "body-sm/normal", color: "text-default", children: n })
                                    : null,
                                (0, l.jsx)(ej.B, { direction: "horizontal", children: o }),
                            ],
                        });
                    })({ name: t, description: n, details: d, detailsClassName: u, isHeader: m, isPremium: g }),
                    h,
                ],
            }),
        ],
    });
}
var eI = n(452027),
    eT = n(417454),
    ey = n(709066),
    eS = n(760711),
    ek = n(136722),
    eO = n(778858),
    ew = n(376092),
    eL = n(619019),
    eR = n(696451),
    eM = n(317525);
let e_ = [];
var eP = n(737496);
function eW(e) {
    let { guild: t, applicationIntegration: n } = e,
        { application: i } = n,
        a = (function (e, t) {
            let n = t.bot,
                i = s.useMemo(() => (null != n ? new eL.A(n) : null), [n]),
                l = i?.id,
                a = (0, o.bG)([eR.Ay], () => (null != l ? eR.Ay.getMember(e.id, l) : null), [l, e.id]),
                r = (0, o.bG)([eM.A], () => eM.A.getEveryoneRole(e), [e]),
                c = a?.roles ?? e_,
                d = (0, o.yK)([eM.A], () => eM.A.getManyRoles(e.id, c), [e.id, c]);
            s.useEffect(() => {
                null != l && eO.A.requestMembersById(e.id, l);
            }, [e.id, l]);
            let { grantedPermissions: u, deniedPermissions: m } = s.useMemo(() => {
                let e = ek.kg(r.permissions, ...d.map((e) => e.permissions)),
                    t = [],
                    n = [];
                for (let i of ew.Q) ek.zy(e, i) ? t.push(i) : n.push(i);
                return { grantedPermissions: t, deniedPermissions: n };
            }, [r, d]);
            return null == i ? null : { bot: i, member: a, roleIds: c, grantedPermissions: u, deniedPermissions: m };
        })(t, i);
    if (null == a) return null;
    let { bot: r, member: c, roleIds: d, grantedPermissions: u, deniedPermissions: m } = a,
        h = eg.Ay.getApplicationIconURL({ id: i.id, guildMember: c, bot: i.bot, icon: i.icon, size: 32 });
    return (0, l.jsx)(I.Z, {
        editable: !0,
        className: eP.Nr,
        children: (0, l.jsxs)(g.A, {
            direction: g.A.Direction.VERTICAL,
            children: [
                (0, l.jsxs)(g.A, {
                    align: g.A.Align.CENTER,
                    children: [
                        (0, l.jsx)("img", { alt: "", src: h, className: eP.P0 }),
                        (0, l.jsx)(T.E, {
                            color: "text-strong",
                            variant: "body-sm/normal",
                            children: en.intl.format(en.t.GyhzGw, { user: r.toString() }),
                        }),
                        (0, l.jsx)(ey.A, { className: eP.Tc, verified: r.isVerifiedBot() }),
                    ],
                }),
                (0, l.jsx)(k.c, { className: eP.yF }),
                d.length > 0
                    ? (0, l.jsx)(eI.D, {
                          label: en.intl.format(en.t.PCs0oo, { numRoles: d.length }),
                          children: (0, l.jsx)(eT.Ay, {
                              className: eP.pf,
                              user: r,
                              guild: t,
                              userRoleIds: d,
                              wrap: !1,
                              readOnly: !0,
                          }),
                      })
                    : null,
                u.length > 0 || m.length > 0
                    ? (0, l.jsx)(eS.A, {
                          grantedPermissions: u,
                          grantedPermissionsHeader: en.intl.string(en.t["hA4+su"]),
                          disabledPermissions: m,
                          disabledPermissionsHeader: en.intl.string(en.t["/rEZ2i"]),
                          guild: t,
                      })
                    : null,
            ],
        }),
    });
}
var eG = n(47167),
    eB = n(994500),
    eD = n(287809),
    eU = n(314116),
    eH = n(778492),
    eV = n(95477),
    ez = n(691885),
    eK = n(123292),
    eF = n(824953),
    eY = n(147925),
    eq = n(440193);
function eQ(e) {
    let { webhook: t, editedWebhook: n, channelOptions: i, isExpanded: a, errors: r, onToggleExpand: o } = e,
        c = s.useMemo(() => {
            var e;
            return null != (e = t.avatar) && /^data:/.test(e)
                ? e
                : (0, eg.ku)({ id: t.id, avatar: e, discriminator: "0000" });
        }, [t]),
        d = s.useCallback(() => {
            (0, eU.A)({
                title: en.intl.formatToPlainString(en.t.gBKqZ0, { name: t.name }),
                subtitle: en.intl.string(en.t.zO9jrD),
                confirmText: en.intl.string(en.t.CMy0Cj),
                onConfirm: () => {
                    eF.A.delete(t.guild_id, t.id).catch(() => {
                        L.A.show({ title: en.intl.string(en.t.LpbaFV), body: en.intl.string(en.t["/4TwKf"]) });
                    });
                },
            });
        }, [t.guild_id, t.id, t.name]),
        m = [];
    null != t.source_channel &&
        null != t.source_guild &&
        (m.push({ icon: eH.AnnouncementsIcon, text: t.source_channel.name }),
        m.push({
            text: (0, l.jsx)(
                "span",
                {
                    className: eq.lM,
                    children: en.intl.format(en.t["H/jJ6R"], {
                        guildHook: () => (0, l.jsx)("span", { className: eq.VZ, children: t.source_guild.name }, t.id),
                    }),
                },
                "guild-source",
            ),
        }));
    let g = null;
    return (
        a &&
            null != n &&
            (g = (0, l.jsxs)("div", {
                className: eq.rf,
                children: [
                    (0, l.jsx)(k.c, { className: eq.fV }),
                    (0, l.jsxs)(ej.B, {
                        gap: 24,
                        children: [
                            (0, l.jsxs)(ej.B, {
                                direction: "horizontal",
                                gap: 16,
                                children: [
                                    (0, l.jsx)(eV.k, {
                                        label: en.intl.string(en.t.I1o5gV),
                                        value: n.name,
                                        onChange: (e) => {
                                            u.A.updateWebhook({ name: e });
                                        },
                                        maxLength: 80,
                                        error: r.name,
                                    }),
                                    (0, l.jsx)(ez.l, {
                                        label: en.intl.string(en.t["4TuWfc"]),
                                        value: n.channel_id,
                                        options: i,
                                        onSelectionChange: (e) => {
                                            u.A.updateWebhook({ channelId: e });
                                        },
                                        selectionMode: "single",
                                        fullWidth: !0,
                                    }),
                                ],
                            }),
                            (0, l.jsx)(k.c, { className: eq.Bd }),
                            (0, l.jsx)(eK.Q, {
                                onClick: d,
                                size: "sm",
                                variant: "critical",
                                text: en.intl.string(en.t.CMy0Cj),
                            }),
                        ],
                    }),
                ],
            })),
        (0, l.jsx)(I.Z, {
            editable: !0,
            className: eq.Nr,
            children: (0, l.jsxs)(ej.B, {
                children: [
                    (0, l.jsx)(X.D, {
                        className: eq.wx,
                        "aria-expanded": a,
                        onClick: o,
                        children: (0, l.jsxs)(ej.B, {
                            direction: "horizontal",
                            justify: "space-between",
                            align: "center",
                            children: [
                                (0, l.jsx)(eE, { name: t.name, imageSrc: c, details: m }),
                                (0, l.jsx)(eY.A, { className: eq.eO, expanded: a, "aria-hidden": !0 }),
                            ],
                        }),
                    }),
                    g,
                ],
            }),
        })
    );
}
var eZ = n(935399),
    eJ = n(620632),
    eX = n(451988),
    e$ = n(890497),
    e0 = n(765178),
    e1 = n(342298),
    e2 = n(957565),
    e5 = n(423959);
function e8(e, t) {
    return null != t && /^data:/.test(t) ? t : (0, eg.ku)({ id: e.id, avatar: t, discriminator: "0000" });
}
function e3(e) {
    let {
            id: t,
            webhook: n,
            editedWebhook: i,
            channelOptions: a,
            isExpanded: r,
            isNew: o,
            errors: c,
            onToggleExpand: d,
        } = e,
        [m, h] = s.useState(!1),
        [x] = s.useState(new eX.Ep());
    s.useEffect(() => () => x.stop(), [x]);
    let A = s.useRef(null);
    (0, eZ.Ay)(() => {
        !0 === o && (u.A.startEditingWebhook(n.id), A.current?.scrollIntoView({ behavior: "smooth", block: "center" }));
    });
    let p = s.useMemo(() => e8(n, n.avatar), [n]),
        b = s.useCallback(() => {
            let e = `${(0, eJ.TP)(!1)}${ef.Rsh.WEBHOOK_INTEGRATION(n.id, n.token)}`;
            (0, e2.C)(e);
        }, [n]),
        f = s.useCallback(() => {
            (0, eU.A)({
                title: en.intl.formatToPlainString(en.t.QVFjHh, { name: n.name }),
                subtitle: en.intl.format(en.t["rIWe+5"], { name: n.name }),
                confirmText: en.intl.string(en.t["W+K1Fs"]),
                cancelText: en.intl.string(en.t.xNhj0O),
                onConfirm: () => {
                    eF.A.delete(n.guild_id, n.id).catch((e) => {
                        let { status: t } = e;
                        429 === t
                            ? L.A.show({ title: en.intl.string(en.t.N5riYn), body: en.intl.string(en.t.eAxcCc) })
                            : L.A.show({ title: en.intl.string(en.t.N5riYn), body: en.intl.string(en.t["/4TwKf"]) });
                    });
                },
            });
        }, [n.guild_id, n.id, n.name]),
        j = [];
    null != n.user
        ? j.push({
              icon: v.ClockIcon,
              text: en.intl.formatToPlainString(en.t["7EcUbr"], {
                  user: (function (e) {
                      if (null == e) return null;
                      let t = new eL.A(e);
                      return ex.Ay.getUserTag(t);
                  })(n.user),
                  timestamp: eh.default.extractTimestamp(n.id),
              }),
          })
        : j.push({
              icon: v.ClockIcon,
              text: en.intl.formatToPlainString(en.t["7mv59O"], { timestamp: eh.default.extractTimestamp(n.id) }),
          });
    let N = null;
    return (
        r &&
            null != i &&
            (N = (0, l.jsxs)("div", {
                className: e5.rf,
                children: [
                    (0, l.jsx)(k.c, { className: e5.fV }),
                    (0, l.jsxs)(g.A, {
                        children: [
                            (0, l.jsx)(g.A.Child, {
                                shrink: 1,
                                grow: 0,
                                children: (0, l.jsxs)(g.A, {
                                    className: e5.R3,
                                    direction: g.A.Direction.VERTICAL,
                                    children: [
                                        (0, l.jsx)(e1.A, {
                                            image: i.avatar,
                                            onChange: (e) => {
                                                u.A.updateWebhook({ avatar: e });
                                            },
                                            makeURL: (e) => e8(n, e),
                                            imageClassName: e5.mr,
                                            showIcon: !0,
                                        }),
                                        null != c.avatar && "" !== c.avatar
                                            ? (0, l.jsx)(T.E, {
                                                  color: "text-feedback-critical",
                                                  variant: "body-sm/normal",
                                                  children: c.avatar,
                                              })
                                            : null,
                                    ],
                                }),
                            }),
                            (0, l.jsxs)(g.A, {
                                direction: g.A.Direction.VERTICAL,
                                children: [
                                    (0, l.jsxs)(g.A, {
                                        children: [
                                            (0, l.jsx)(g.A.Child, {
                                                wrap: !0,
                                                basis: "50%",
                                                children: (0, l.jsx)(eV.k, {
                                                    label: en.intl.string(en.t.ukdxuo),
                                                    value: i.name,
                                                    onChange: (e) => {
                                                        u.A.updateWebhook({ name: e });
                                                    },
                                                    maxLength: 80,
                                                    error: c.name,
                                                }),
                                            }),
                                            (0, l.jsx)(g.A.Child, {
                                                basis: "50%",
                                                children: (0, l.jsx)("div", {
                                                    children: (0, l.jsx)(e$.Z, {
                                                        label: en.intl.string(en.t.GK18KJ),
                                                        value: i.channel_id,
                                                        options: a,
                                                        formatOption: (e) => {
                                                            let { value: t, label: n } = e;
                                                            return { id: t.toString(), value: t, label: n };
                                                        },
                                                        onSelectionChange: (e) => {
                                                            u.A.updateWebhook({ channelId: e });
                                                        },
                                                        placeholder: en.intl.string(en.t.r2ptsz),
                                                        selectionMode: "single",
                                                    }),
                                                }),
                                            }),
                                        ],
                                    }),
                                    (0, l.jsx)(k.c, { className: e5.Bd }),
                                    (0, l.jsxs)(g.A, {
                                        children: [
                                            (0, l.jsx)(eN.m, {
                                                text: en.intl.string(en.t.wwdb3g),
                                                shouldShow: m,
                                                hideOnClick: !1,
                                                forceOpen: m,
                                                children: (0, l.jsx)("div", {
                                                    "data-button-hoisted-classname-wrapper": !0,
                                                    className: e5.cL,
                                                    children: (0, l.jsx)(y.$, {
                                                        variant: "secondary",
                                                        size: "sm",
                                                        text: en.intl.string(en.t.Ae9rUW),
                                                        "aria-label": "",
                                                        onClick: () => {
                                                            (h(!0),
                                                                e0.O.announce(en.intl.string(en.t.wwdb3g)),
                                                                x.start(1e3, () => h(!1)),
                                                                b());
                                                        },
                                                        disabled: null == n.token || "" === n.token,
                                                    }),
                                                }),
                                            }),
                                            (0, l.jsx)(y.$, {
                                                variant: "critical-secondary",
                                                size: "sm",
                                                text: en.intl.string(en.t.jVrUnC),
                                                onClick: f,
                                            }),
                                        ],
                                    }),
                                ],
                            }),
                        ],
                    }),
                ],
            })),
        (0, l.jsx)(I.Z, {
            ref: A,
            editable: !0,
            id: t,
            className: D()(e5.Nr, o ? e5.U6 : null),
            children: (0, l.jsxs)(g.A, {
                direction: g.A.Direction.VERTICAL,
                children: [
                    (0, l.jsx)(X.D, {
                        className: e5.wx,
                        "aria-expanded": r,
                        onClick: d,
                        children: (0, l.jsxs)(g.A, {
                            align: g.A.Align.CENTER,
                            children: [
                                (0, l.jsx)(eE, { name: n.name, imageSrc: p, details: j }),
                                (0, l.jsx)(eY.A, { className: e5.eO, expanded: r, "aria-hidden": !0 }),
                            ],
                        }),
                    }),
                    N,
                ],
            }),
        })
    );
}
var e6 = n(140659);
function e7(e) {
    let {
            webhooks: t,
            selectableWebhookChannels: n,
            lastCreatedWebhookId: i,
            editedWebhook: a,
            errors: r,
            canNavigate: o,
        } = e,
        c = s.useMemo(
            () => Object.values(n).map((e) => ({ id: e.id, value: e.id, label: (0, eG.m1)(e, eD.default, eB.A, !0) })),
            [n],
        ),
        d = s.useMemo(
            () =>
                (function (e, t) {
                    let n = {};
                    for (let i of e) {
                        let e = n[i.channel_id];
                        if (null != e) {
                            e.webhooks.push(i);
                            continue;
                        }
                        let l = t(i.channel_id);
                        null != l && (n[i.channel_id] = { channel: l, webhooks: [i] });
                    }
                    return Object.values(n).sort((e, t) => e.channel.name.localeCompare(t.channel.name));
                })(t, (e) => n[e]),
            [n, t],
        ),
        m = s.useCallback(
            (e) => {
                o() && (e === a?.id ? u.A.stopEditingWebhook() : u.A.startEditingWebhook(e));
            },
            [o, a],
        );
    return (0, l.jsx)("div", {
        className: e6.__invalid_list,
        children: d.map((e) => {
            let { channel: t, webhooks: n } = e;
            return (function (e) {
                let {
                    channel: t,
                    webhooks: n,
                    channelOptions: i,
                    lastCreatedWebhookId: s,
                    editedWebhook: a,
                    errors: r,
                    toggleWebhookExpand: o,
                } = e;
                return (0, l.jsxs)(
                    "div",
                    {
                        children: [
                            (0, l.jsx)(T.E, {
                                variant: "body-md/medium",
                                className: e6.x,
                                children: en.intl.format(en.t.TKDIZg, {
                                    channelHook: () =>
                                        (0, l.jsx)(
                                            "span",
                                            { className: e6.H, children: (0, eG.m1)(t, eD.default, eB.A, !0) },
                                            t.id,
                                        ),
                                }),
                            }),
                            n.map((e) =>
                                e.type === ef.NH1.CHANNEL_FOLLOWER
                                    ? (0, l.jsx)(
                                          eQ,
                                          {
                                              webhook: e,
                                              editedWebhook: a,
                                              channelOptions: i,
                                              isExpanded: a?.id === e.id,
                                              onToggleExpand: () => o(e.id),
                                              errors: r,
                                          },
                                          e.id,
                                      )
                                    : (0, l.jsx)(
                                          e3,
                                          {
                                              webhook: e,
                                              editedWebhook: a,
                                              channelOptions: i,
                                              isExpanded: a?.id === e.id,
                                              isNew: s === e.id,
                                              onToggleExpand: () => o(e.id),
                                              errors: r,
                                          },
                                          e.id,
                                      ),
                            ),
                        ],
                    },
                    t.id,
                );
            })({
                channel: t,
                webhooks: n,
                channelOptions: c,
                lastCreatedWebhookId: i,
                editedWebhook: a,
                errors: r,
                toggleWebhookExpand: m,
            });
        }),
    });
}
var e4 = n(215380),
    e9 = n(710135);
function te(e) {
    let { application: t, guild: n, integration: i, ...s } = e,
        a = (0, M.iD)(n.id, t.id);
    function r() {
        W.A.disableIntegration(n.id, i.id).catch(() => {
            L.A.show({ title: en.intl.string(en.t.wYqMmI), body: en.intl.string(en.t.A4Mnst) });
        });
    }
    return null != a
        ? (0, l.jsx)(P.VI, { ...s, app: a, onPlainConfirm: r })
        : (0, l.jsx)(N.u, {
              ...s,
              title: en.intl.formatToPlainString(en.t["rL9d/1"], { applicationName: t.name }),
              subtitle: en.intl.format(en.t.FGE8ya, { applicationName: t.name }),
              confirmText: en.intl.string(en.t.ebGf4m),
              onConfirm: r,
          });
}
function tt(e) {
    let {
            guild: t,
            applicationIntegration: n,
            selectableWebhookChannels: i,
            editedWebhook: a,
            errors: r,
            canNavigate: c,
        } = e,
        { application: d, integration: u, webhooks: m } = n,
        h = (0, o.bG)([b.A], () => b.A.can(ef.xBc.MANAGE_ROLES, t), [t]),
        x = (0, o.bG)(
            [b.A],
            () => null != t && null != d && (null == d.bot || b.A.canManageUser(ef.xBc.MANAGE_GUILD, d.bot.id, t)),
            [d, t],
        ),
        A = (0, o.bG)([b.A], () => b.A.can(ef.xBc.MANAGE_WEBHOOKS, t), [t]),
        p = (0, _.h)({ applicationId: d.id, shouldFetch: !0, location: "IntegrationsApplication" }),
        f = s.useCallback(() => {
            c() && (0, C.qf)((e) => (0, l.jsx)(te, { guild: t, application: d, integration: u, ...e }));
        }, [d, c, t, u]),
        j = s.useMemo(() => {
            let e = [
                {
                    icon: v.ClockIcon,
                    text: en.intl.formatToPlainString(en.t.gcdJ8J, { timestamp: eh.default.extractTimestamp(u.id) }),
                },
            ];
            return (
                null != u.user &&
                    e.push({
                        icon: E.UserIcon,
                        text: en.intl.formatToPlainString(en.t.qE7oqs, { user: ex.Ay.getUserTag(u.user) }),
                    }),
                e
            );
        }, [u.id, u.user]),
        N = s.useMemo(
            () =>
                ep(d, u)
                    ? (0, l.jsx)(eW, { guild: t, applicationIntegration: n })
                    : (0, l.jsx)(I.Z, {
                          className: e9.aM,
                          editable: !0,
                          children: (0, l.jsx)(T.E, {
                              color: "text-muted",
                              variant: "body-sm/normal",
                              children: en.intl.string(en.t.pfLnza),
                          }),
                      }),
            [d, n, t, u],
        );
    return (0, l.jsxs)(l.Fragment, {
        children: [
            (0, l.jsxs)(g.A, {
                justify: g.A.Justify.BETWEEN,
                align: g.A.Align.CENTER,
                children: [
                    (0, l.jsx)(eE, {
                        name: d.name,
                        imageSrc: eg.Ay.getApplicationIconURL({ id: d.id, icon: d.icon, size: 32 }),
                        details: j,
                        isHeader: !0,
                    }),
                    null != p
                        ? (0, l.jsx)(g.A.Child, {
                              grow: 0,
                              shrink: 0,
                              children: (0, l.jsx)(y.$, {
                                  variant: "secondary",
                                  size: "sm",
                                  icon: S.MagicWandIcon,
                                  text: en.intl.string(e4.default.jMMrDM),
                                  onClick: () => {
                                      c() && (W.A.close(), (0, R.A)(p.id, "server_integrations"));
                                  },
                              }),
                          })
                        : null,
                ],
            }),
            d?.description != null ? (0, l.jsx)(em.A, { userBio: d.description, className: e9.ux }) : null,
            h ? (0, l.jsx)(ed, { application: d, canNavigate: c, guildId: t.id, hasCommandsScope: eb(u) }) : null,
            (0, l.jsx)(k.c, { className: e9.zN }),
            null != d.bot
                ? (0, l.jsxs)("div", {
                      className: e9.uW,
                      children: [
                          (0, l.jsx)(H, {
                              icon: (0, l.jsx)(O.RobotIcon, { size: "xs", color: "currentColor" }),
                              title: en.intl.string(en.t.AOdOYr),
                          }),
                          N,
                      ],
                  })
                : null,
            (0, l.jsxs)("div", {
                className: e9.uW,
                children: [
                    (0, l.jsx)(H, {
                        icon: (0, l.jsx)(w.WebhookIcon, { size: "md", color: "currentColor" }),
                        title: en.intl.string(en.t["t9ZX/I"]),
                    }),
                    m.length > 0
                        ? (0, l.jsx)(e7, {
                              webhooks: m,
                              editedWebhook: a,
                              selectableWebhookChannels: i,
                              errors: r,
                              canNavigate: c,
                          })
                        : (0, l.jsx)(I.Z, {
                              className: e9.aM,
                              editable: !0,
                              children: (0, l.jsx)(T.E, {
                                  color: "text-muted",
                                  variant: "body-sm/normal",
                                  children: A ? en.intl.string(en.t.ahPd2Y) : en.intl.string(en.t.axqYMl),
                              }),
                          }),
                ],
            }),
            (0, l.jsx)(k.c, { className: e9.zN }),
            (0, l.jsxs)(g.A, {
                className: e9.uW,
                justify: g.A.Justify.BETWEEN,
                align: g.A.Align.CENTER,
                children: [
                    (0, l.jsx)(T.E, {
                        color: "text-default",
                        variant: "body-sm/normal",
                        children: x ? en.intl.string(en.t.hdneL4) : en.intl.string(en.t.xRCMqx),
                    }),
                    (0, l.jsx)(g.A.Child, {
                        grow: 0,
                        shrink: 0,
                        children: (0, l.jsx)(y.$, {
                            variant: "critical-primary",
                            size: "sm",
                            text: en.intl.string(en.t.ebGf4m),
                            disabled: !x,
                            onClick: f,
                        }),
                    }),
                ],
            }),
        ],
    });
}
var tn = n(573648);
(n(323874), n(14289), n(35956));
var ti = n(536637),
    tl = n.n(ti),
    ts = n(788373),
    ta =
        (((i = {})[(i.ONE_DAY = 1)] = "ONE_DAY"),
        (i[(i.THREE_DAYS = 3)] = "THREE_DAYS"),
        (i[(i.SEVEN_DAYS = 7)] = "SEVEN_DAYS"),
        (i[(i.FOURTEEN_DAYS = 14)] = "FOURTEEN_DAYS"),
        (i[(i.THIRTY_DAYS = 30)] = "THIRTY_DAYS"),
        i),
    tr = n(125744),
    to = n(139033),
    tc = n(408278),
    td = n(663417),
    tu = n(150934),
    tm = n(28863),
    tg = n(143133),
    th = n(121681),
    tx = n(351906),
    tA = n(664490),
    tp = n(445884),
    tb = n(221851);
function tf(e) {
    let t,
        {
            guild: n,
            integration: i,
            editedIntegration: a,
            isExpanded: r,
            onToggleExpand: d,
            onDisable: m,
            onEnable: h,
        } = e,
        [x, A] = s.useState(!1),
        p = (0, o.bG)([tx.A], () => tx.A.hidePersonalInformation),
        f = (0, o.bG)([b.A], () => b.A.can(ef.xBc.KICK_MEMBERS, n)),
        j = s.useCallback(() => {
            (A(!0), h(i));
        }, [i, h]),
        N = s.useCallback(() => {
            if (!i.syncing)
                if (f || i.expire_behavior !== ts.F.KICK) {
                    let e =
                        i.expire_behavior === ts.F.REMOVE_ROLE
                            ? en.intl.string(en.t["6kpw4i"])
                            : en.intl.string(en.t.fQUQIJ);
                    (0, eU.A)({
                        title: en.intl.string(en.t.emx3lN),
                        subtitle:
                            i.type === tr.s.YOUTUBE ? en.intl.string(en.t.anKQWU) : en.intl.string(en.t["BW/xtn"]),
                        confirmText: e,
                        onConfirm: () => m(i),
                        variant: "critical",
                    });
                } else
                    (0, to.A)({
                        title: en.intl.string(en.t.emx3lN),
                        subtitle: i.type === tr.s.YOUTUBE ? en.intl.string(en.t.pDCiEf) : en.intl.string(en.t.sQqHFk),
                    });
        }, [i, m, f]),
        C = s.useCallback(() => {
            W.A.syncIntegration(n.id, i.id);
        }, [n.id, i.id]),
        E = s.useCallback(() => {
            null != i.role_id && (W.A.setSection(ef.BEX.ROLES), W.A.selectRole(i.role_id));
        }, [i.role_id]),
        {
            serviceName: S,
            channelURL: O,
            expireBehaviorLabel: w,
            syncLabel: L,
            subscribersText: R,
        } = s.useMemo(() => {
            let e = tn.A.get(i.type)?.getPlatformUserUrl?.({ id: i.account.id, name: i.account.name }) ?? "";
            switch (i.type) {
                case tr.s.YOUTUBE:
                    return {
                        serviceName: en.intl.string(en.t.aS6cK4),
                        expireBehaviorLabel: en.intl.string(en.t.A5MiqO),
                        syncLabel: en.intl.string(en.t["7vHKVe"]),
                        subscribersText: en.intl.formatToPlainString(en.t["7lNtce"], {
                            subscribers: i.subscriber_count ?? 0,
                        }),
                        channelURL: e,
                    };
                case tr.s.TWITCH:
                default:
                    return {
                        serviceName: en.intl.string(en.t.q4pBG3),
                        expireBehaviorLabel: en.intl.string(en.t["S/WCrG"]),
                        syncLabel: en.intl.string(en.t["0jbPK4"]),
                        subscribersText: en.intl.formatToPlainString(en.t.RdUTrl, {
                            subscribers: i.subscriber_count ?? 0,
                        }),
                        channelURL: e,
                    };
            }
        }, [i.account, i.subscriber_count, i.type]),
        M = (0, o.bG)([eM.A], () => (null != i.role_id ? eM.A.getRole(n.id, i.role_id) : void 0)),
        { roleLink: _, syncDescriptionText: P } = s.useMemo(() => {
            let e;
            e = null != M ? (0, l.jsx)(tm.Anchor, { onClick: E, children: M.name }) : en.intl.string(en.t.PoWNfe);
            let t = tn.A.get(i.type);
            return {
                roleLink: e,
                syncDescriptionText:
                    i.revoked && null != t
                        ? en.intl.formatToPlainString(en.t.G16Wji, { user: i.user, platformName: t.name })
                        : en.intl.formatToPlainString(en.t.unl3AP, { datetime: tl()(i.synced_at).calendar() }),
            };
        }, [M, E, i.revoked, i.synced_at, i.type, i.user]),
        G = (0, o.bG)([eM.A], () => eM.A.getSortedRoles(n.id)),
        B = s.useMemo(() => {
            let e = th.Ay.getGuildEmoji(n.id),
                t = G.filter((e) => null != e.tags && e.tags.integration_id === i.id).map((e) => e.id);
            return i.enable_emoticons
                ? e
                      .filter((e) => null != i.role_id && e?.roles.some((e) => t.includes(e)))
                      .sort((e, t) => e.name.localeCompare(t.name))
                : [];
        }, [n.id, G, i.enable_emoticons, i.id, i.role_id]);
    if (
        (s.useEffect(() => {
            a?.id === i.id && a?.enabled === !0 && A(!1);
        }, [a, i.id]),
        i.enabled && null != i.user)
    )
        t = [
            {
                icon: v.ClockIcon,
                text: p
                    ? en.intl.formatToPlainString(en.t.gcdJ8J, { timestamp: eh.default.extractTimestamp(i.id) })
                    : en.intl.formatToPlainString(en.t.Nu9sat, {
                          user: null != i.user ? new eL.A(i.user).tag : null,
                          timestamp: eh.default.extractTimestamp(i.id),
                      }),
            },
        ];
    else {
        let e = new URL(O);
        t = [
            {
                text: en.intl.format(en.t.BegylZ, {
                    serviceName: S,
                    accountUrl: O,
                    accountUrlText: e.hostname + e.pathname,
                }),
            },
        ];
    }
    let U = (0, l.jsxs)(g.A, {
            className: tp.wx,
            align: g.A.Align.CENTER,
            children: [
                (0, l.jsx)(eE, { name: `${i.name}`, detailsClassName: tp.h_, details: t }),
                i.enabled
                    ? (0, l.jsx)(g.A.Child, {
                          shrink: 0,
                          grow: 0,
                          children: (0, l.jsx)(eY.A, { className: tp.eO, expanded: r && !x, "aria-hidden": !0 }),
                      })
                    : (0, l.jsx)(g.A.Child, {
                          shrink: 0,
                          grow: 0,
                          children: x
                              ? (0, l.jsx)(tc.K, {
                                    variant: "primary",
                                    size: "sm",
                                    disabled: !0,
                                    icon: td.RefreshIcon,
                                    "aria-label": en.intl.string(en.t["7sCN8m"]),
                                })
                              : (0, l.jsx)(y.$, {
                                    variant: "primary",
                                    size: "sm",
                                    onClick: j,
                                    text: en.intl.string(en.t["7sCN8m"]),
                                }),
                      }),
            ],
        }),
        H = null;
    return (
        r &&
            !x &&
            null != a &&
            (H = (0, l.jsxs)(g.A, {
                className: tp.rf,
                direction: g.A.Direction.VERTICAL,
                children: [
                    (0, l.jsx)(k.c, { className: tp.fV }),
                    (function (e) {
                        let {
                            integration: t,
                            labelText: n,
                            subscribersText: i,
                            descriptionText: s,
                            roleLink: a,
                            onSync: r,
                        } = e;
                        return (0, l.jsxs)(g.A, {
                            children: [
                                (0, l.jsxs)(g.A.Child, {
                                    basis: "50%",
                                    children: [
                                        (0, l.jsx)(c.D, {
                                            variant: "heading-sm/semibold",
                                            className: tb.QB,
                                            children: en.intl.string(en.t.eBtNBa),
                                        }),
                                        (0, l.jsx)(T.E, {
                                            className: tp.RZ,
                                            color: "text-strong",
                                            variant: "body-sm/normal",
                                            children: a,
                                        }),
                                    ],
                                }),
                                (0, l.jsxs)(g.A.Child, {
                                    basis: "50%",
                                    children: [
                                        (0, l.jsx)(c.D, {
                                            variant: "heading-xs/semibold",
                                            className: tb.QB,
                                            children: n,
                                        }),
                                        (0, l.jsxs)(g.A, {
                                            justify: g.A.Justify.BETWEEN,
                                            children: [
                                                (0, l.jsxs)(g.A, {
                                                    direction: g.A.Direction.VERTICAL,
                                                    children: [
                                                        (0, l.jsx)(T.E, {
                                                            color: "text-strong",
                                                            variant: "body-sm/normal",
                                                            children: i,
                                                        }),
                                                        (0, l.jsx)(T.E, {
                                                            color: "text-default",
                                                            variant: "body-xs/normal",
                                                            children: s,
                                                        }),
                                                    ],
                                                }),
                                                t.syncing
                                                    ? (0, l.jsx)(tc.K, {
                                                          size: "sm",
                                                          variant: "primary",
                                                          icon: td.RefreshIcon,
                                                          "aria-label": en.intl.string(en.t.BkuOO6),
                                                          disabled: !0,
                                                      })
                                                    : (0, l.jsx)(y.$, {
                                                          size: "sm",
                                                          variant: "primary",
                                                          text: en.intl.string(en.t.BkuOO6),
                                                          disabled: t.revoked,
                                                          onClick: r,
                                                      }),
                                            ],
                                        }),
                                    ],
                                }),
                            ],
                        });
                    })({
                        integration: a,
                        labelText: L,
                        subscribersText: R,
                        descriptionText: P,
                        roleLink: _,
                        onSync: C,
                    }),
                    (0, l.jsx)(k.c, { className: tp.W7 }),
                    (function (e) {
                        let { integration: t, labelText: n, onBehaviorChange: i, onGracePeriodChange: s } = e;
                        return (0, l.jsxs)(g.A, {
                            children: [
                                (0, l.jsx)(g.A.Child, {
                                    basis: "50%",
                                    children: (0, l.jsx)(ez.l, {
                                        selectionMode: "single",
                                        label: n,
                                        placeholder: n,
                                        value: `${t.expire_behavior}`,
                                        options: [
                                            {
                                                id: "remove-role",
                                                value: ts.F.REMOVE_ROLE.toString(),
                                                label: en.intl.string((0, tg.dU)(en.t["6kpw4i"], tA.default.mqspLf)),
                                            },
                                            {
                                                id: "kick",
                                                value: ts.F.KICK.toString(),
                                                label: en.intl.string(en.t.fQUQIJ),
                                            },
                                        ],
                                        disabled: t.syncing,
                                        onSelectionChange: (e) => i(parseInt(e)),
                                    }),
                                }),
                                (0, l.jsx)(g.A.Child, {
                                    basis: "50%",
                                    children: (0, l.jsx)(ez.l, {
                                        selectionMode: "single",
                                        label: en.intl.string(en.t.uiXMow),
                                        placeholder: en.intl.string(en.t.uiXMow),
                                        maxOptionsVisible: 5,
                                        value: `${t.expire_grace_period}`,
                                        options: Object.values(ta)
                                            .filter(Number.isInteger)
                                            .map((e) => ({
                                                id: `${e}`,
                                                value: `${e}`,
                                                label: en.intl.formatToPlainString(en.t.eGjmy5, { days: e }),
                                            })),
                                        onSelectionChange: (e) => s(parseInt(e)),
                                        disabled: t.syncing,
                                    }),
                                }),
                            ],
                        });
                    })({
                        integration: a,
                        labelText: w,
                        onBehaviorChange: function (e) {
                            u.A.updateIntegration({ expireBehavior: e });
                        },
                        onGracePeriodChange: function (e) {
                            u.A.updateIntegration({ expireGracePeriod: e });
                        },
                    }),
                    !f &&
                        a.expire_behavior === ts.F.KICK &&
                        (0, l.jsx)(T.E, {
                            className: tp.Ce,
                            color: "text-feedback-critical",
                            variant: "body-sm/normal",
                            children: en.intl.string(en.t.mThMlB),
                        }),
                    i.type === tr.s.TWITCH
                        ? (function (e) {
                              let { integration: t, emojis: n, onToggle: i } = e;
                              return (0, l.jsxs)(g.A, {
                                  direction: g.A.Direction.VERTICAL,
                                  children: [
                                      (0, l.jsx)("div", {
                                          className: D()(tb.QX, tb.QB),
                                          children: (0, l.jsx)(tu.S, {
                                              checked: !!t.enable_emoticons,
                                              disabled: t.syncing,
                                              onChange: (e) => i(e),
                                              label: en.intl.string(en.t["7r4OKg"]),
                                          }),
                                      }),
                                      (0, l.jsx)(g.A, {
                                          wrap: g.A.Wrap.WRAP,
                                          className: tp.__invalid_twitchEmojis,
                                          children: n.map((e, t) =>
                                              (0, l.jsx)(
                                                  eN.m,
                                                  {
                                                      text: e.name,
                                                      children: (0, l.jsx)(
                                                          "img",
                                                          {
                                                              alt: en.intl.formatToPlainString(en.t.n6ZZn4, {
                                                                  name: e.name,
                                                              }),
                                                              draggable: !1,
                                                              className: D()(tp.Zg, "emoji", "jumboable"),
                                                              src: eg.Ay.getEmojiURL({
                                                                  id: e.id,
                                                                  animated: e.animated,
                                                                  size: 28,
                                                              }),
                                                          },
                                                          e.name,
                                                      ),
                                                  },
                                                  t,
                                              ),
                                          ),
                                      }),
                                  ],
                              });
                          })({
                              integration: a,
                              emojis: B,
                              onToggle: function (e) {
                                  u.A.updateIntegration({ enableEmoticons: e });
                              },
                          })
                        : null,
                    (0, l.jsx)(k.c, { className: tp.Bd }),
                    (0, l.jsx)(g.A, {
                        children: (0, l.jsx)(y.$, {
                            size: "sm",
                            variant: "critical-secondary",
                            text: en.intl.string(en.t.M6q6eX),
                            onClick: N,
                        }),
                    }),
                ],
            })),
        (0, l.jsx)(I.Z, {
            editable: !0,
            className: tp.Nr,
            children: (0, l.jsxs)(g.A, {
                direction: g.A.Direction.VERTICAL,
                children: [
                    i.enabled
                        ? (0, l.jsx)(X.D, { className: tp._S, "aria-expanded": r && !x, onClick: d, children: U })
                        : U,
                    H,
                ],
            }),
        })
    );
}
var tj = n(260294);
function tN(e) {
    let {
            integrations: t,
            editedIntegration: n,
            guild: i,
            platformType: a,
            labelText: r,
            descriptionText: o,
            helpText: c,
            errors: d,
            canNavigate: m,
        } = e,
        g = tn.A.get(a),
        h = s.useCallback(
            async (e) => {
                m() && (await W.A.enableIntegration(i.id, e.type, e.id), u.A.startEditingIntegration(e.id));
            },
            [m, i.id],
        ),
        x = s.useCallback(
            (e) => {
                m() && (e.id === n?.id && u.A.stopEditingIntegration(), W.A.disableIntegration(i.id, e.id));
            },
            [m, n, i.id],
        ),
        A = s.useCallback(
            (e) => {
                m() && (e === n?.id ? u.A.stopEditingIntegration() : u.A.startEditingIntegration(e));
            },
            [m, n],
        );
    return (0, l.jsxs)(l.Fragment, {
        children: [
            (0, l.jsx)(eE, {
                name: r,
                icon: g?.icon.whiteSVG,
                iconBackgroundColor: g?.color,
                iconClassName: tj.tV,
                description: o,
                isHeader: !0,
            }),
            (0, l.jsx)(k.c, { className: tj.zN }),
            "message" in d &&
                (0, l.jsx)(T.E, {
                    className: tj.kc,
                    color: "text-feedback-critical",
                    variant: "body-sm/normal",
                    children: d.message,
                }),
            t.map((e) =>
                (0, l.jsx)(
                    tf,
                    {
                        integration: e,
                        editedIntegration: n,
                        guild: i,
                        isExpanded: n?.id === e.id,
                        onEnable: h,
                        onDisable: x,
                        onToggleExpand: () => A(e.id),
                    },
                    e.id,
                ),
            ),
            (0, l.jsx)(T.E, { className: tj.BK, color: "text-muted", variant: "body-sm/normal", children: c }),
        ],
    });
}
var tC = n(462887),
    tv = n(736653),
    tE = n(945235);
function tI(e) {
    var t;
    let n,
        { followedChannelWebhooks: i, editedWebhook: s, selectableWebhookChannels: a, errors: r, canNavigate: o } = e,
        d = (0, tv.Ay)();
    return (0, l.jsxs)("div", {
        children: [
            (0, l.jsx)(T.E, {
                variant: "body-sm/normal",
                children: en.intl.format(en.t["5u+aV1"], {
                    helpdeskArticle: j.A.getArticleURL(ef.MVz.CHANNEL_FOLLOWING),
                }),
            }),
            (0, l.jsx)(k.c, { className: tE.zN }),
            i.length > 0
                ? (0, l.jsx)(e7, {
                      webhooks: i,
                      editedWebhook: s,
                      selectableWebhookChannels: a,
                      errors: r,
                      canNavigate: o,
                  })
                : ((t = () => open(j.A.getArticleURL(ef.MVz.CHANNEL_FOLLOWING))),
                  (n = (0, tC.M)(d) ? "/assets/a29cabf3e1357986.svg" : "/assets/c733a28e6fcba3ef.svg"),
                  (0, l.jsxs)(g.A, {
                      direction: g.A.Direction.VERTICAL,
                      align: g.A.Align.CENTER,
                      children: [
                          (0, l.jsx)("img", { alt: "", src: n, className: tE.QT }),
                          (0, l.jsx)(c.D, { variant: "heading-sm/semibold", children: en.intl.string(en.t.gzuVH0) }),
                          (0, l.jsx)("div", {
                              "data-button-hoisted-classname-wrapper": !0,
                              className: tE.nM,
                              children: (0, l.jsx)(y.$, {
                                  variant: "primary",
                                  text: en.intl.string(en.t["ZwSt+T"]),
                                  onClick: t,
                              }),
                          }),
                      ],
                  })),
        ],
    });
}
var tT = n(22231),
    ty = n(429913),
    tS = n(713654),
    tk = n(769015),
    tO = n(887501),
    tw = n(514810),
    tL = n(43105),
    tR = n(431527),
    tM = n(320448),
    t_ = n(149468),
    tP = n(264322),
    tW = n(129230),
    tG = n(320426),
    tB = n(187679);
function tD(e) {
    var t, n, i;
    let {
            name: a,
            icon: r,
            imageSrc: c,
            iconBackgroundColor: d,
            iconClassName: u,
            iconWrapperClassName: m,
            details: g,
            integration: h,
            buttonText: x,
            buttonDisabled: p,
            hasNextSection: b,
            onButtonClick: f,
            guildId: j,
            isScrolling: N,
            canShowMigrationTooltip: C,
            trailing: v,
        } = e,
        [E, S] = s.useState(!1),
        k = C && !N && !E && void 0 !== j && null != h,
        L = s.useRef(null),
        R = s.useRef(null),
        M =
            null == x || null == f
                ? null
                : b
                  ? (0, l.jsxs)(ej.B, {
                        direction: "horizontal",
                        fullWidth: !1,
                        align: "center",
                        ref: R,
                        children: [
                            (0, l.jsx)(T.E, { variant: "body-sm/normal", children: x }),
                            (0, l.jsx)(tM.ChevronSmallRightIcon, {
                                size: "custom",
                                color: "currentColor",
                                width: 10,
                                height: 10,
                                className: tB.OW,
                            }),
                        ],
                    })
                  : (0, l.jsx)(y.$, { size: "sm", buttonRef: L, disabled: p, onClick: f, text: x });
    s.useEffect(() => {
        k &&
            tW.default.track(ef.HAw.COMMANDS_MIGRATION_TOOLTIP_VIEWED, {
                ...(0, t_.H$)(j),
                application_id: h?.application.id,
                location: "overview",
            });
    }, [j, h?.application.id, k]);
    let _ =
            k && (null != R.current || null != L.current)
                ? (0, l.jsx)(tL.A, {
                      targetElementRef: b ? R : L,
                      title: en.intl.string(en.t.ufFDiC),
                      body: en.intl.string(en.t.TyMJwC),
                      onRequestClose: () => {
                          (S(!0), tG.A.dismissOverviewTooltip(j, h.integration));
                      },
                      position: "bottom",
                      align: "center",
                      caretConfig: { align: "center" },
                  })
                : null,
        P = (0, o.yK)([A.A], () =>
            null != h && null != j ? (A.A.getApplicationEntitlementsForGuild(h.application.id, j) ?? []) : [],
        ),
        W = (0, tP.ON)(j, !0),
        B =
            null != h &&
            ((t = h.application),
            (n = h.integration),
            (i = W.result?.sections),
            eb(n) && Object.keys(i?.[t.id]?.commands ?? {}).length > 0),
        U = (0, l.jsxs)(ej.B, {
            direction: "horizontal",
            align: "center",
            children: [
                (0, l.jsx)(eE, {
                    name: a,
                    icon: r,
                    imageSrc: c,
                    iconBackgroundColor: d,
                    iconClassName: u,
                    iconWrapperClassName: m,
                    details: g,
                    isPremium: P.length > 0,
                    children: (function (e, t) {
                        if (null == e) return null;
                        let n = [],
                            { application: i, integration: s, webhooks: a } = e;
                        return (
                            ep(i, s) &&
                                n.push({
                                    id: "bot",
                                    label: new eL.A(i.bot).isVerifiedBot()
                                        ? en.intl.string(en.t.xxcTGy)
                                        : en.intl.string(en.t.AOdOYr),
                                    icon: O.RobotIcon,
                                }),
                            a.length > 0 &&
                                n.push({
                                    id: "webhooks",
                                    label: en.intl.formatToPlainString(en.t["6HqDfT"], { count: a.length }),
                                    icon: w.WebhookIcon,
                                }),
                            t &&
                                n.push({ id: "commands", label: en.intl.string(en.t["0hKkS+"]), icon: G.SlashBoxIcon }),
                            (0, l.jsx)(ej.B, {
                                direction: "horizontal",
                                gap: 4,
                                children: (0, l.jsx)(tR.C, {
                                    label: en.intl.string(en.t.G8u3Jf),
                                    layout: "inline",
                                    items: n,
                                }),
                            })
                        );
                    })(h, B),
                }),
                _,
                M,
                v,
            ],
        });
    return b
        ? (0, l.jsx)(X.D, {
              onClick: () => {
                  (C && null != j && null != h && tG.A.dismissOverviewTooltip(j, h.integration), f?.());
              },
              children: (0, l.jsx)(I.Z, { editable: !0, className: D()(tB.Nr, tB.vk), children: U }),
          })
        : (0, l.jsx)(I.Z, { editable: !0, className: tB.Nr, children: U });
}
function tU(e) {
    let { channel: t, application: i, showApplicationImage: a, ...r } = e,
        o = (0, tw.N)(t),
        c = s.useCallback(
            () =>
                (0, C.mM)(async () => {
                    let { default: e } = await Promise.all([n.e(243486), n.e(922297), n.e(754456), n.e(48057)]).then(
                        n.bind(n, 513440),
                    );
                    return (n) => (0, l.jsx)(e, { ...n, channel: t, application: i });
                }),
            [i, t],
        ),
        d = a ? (i.getIconURL(48) ?? eg.vI["0"]) : void 0;
    return (0, l.jsx)(tD, { imageSrc: d, onButtonClick: c, details: null != o ? [{ text: o }] : void 0, ...r });
}
var tH = n(577020);
function tV(e) {
    let { applicationId: t, channels: n } = e,
        i = (0, ty.h)(t);
    return 0 === n.length || null == i
        ? null
        : (0, l.jsxs)("div", {
              className: tH.kF,
              children: [
                  (0, l.jsxs)("div", {
                      className: tH.wx,
                      children: [
                          (0, l.jsx)(tk.A, { game: i, size: tk.M.XSMALL }),
                          (0, l.jsx)(c.D, { variant: "heading-sm/semibold", children: i?.name }),
                      ],
                  }),
                  n.map((e) => {
                      let t, n;
                      return (0, l.jsx)(
                          tU,
                          {
                              channel: e,
                              application: i,
                              name:
                                  ((t = (0, eG.m1)(e, eD.default, eB.A)),
                                  null == (n = e.linkedLobby?.lobby_name)
                                      ? t
                                      : (0, l.jsx)(T.E, {
                                            tag: "span",
                                            variant: "heading-sm/medium",
                                            color: "text-subtle",
                                            children: en.intl.format(en.t.enMskr, {
                                                channelName: t,
                                                chatName: n,
                                                channelHook: (e, t) =>
                                                    (0, l.jsx)(
                                                        T.E,
                                                        {
                                                            tag: "span",
                                                            variant: "heading-sm/semibold",
                                                            color: "text-strong",
                                                            children: e,
                                                        },
                                                        t,
                                                    ),
                                                chatHook: (e, t) =>
                                                    (0, l.jsx)(
                                                        T.E,
                                                        {
                                                            tag: "span",
                                                            variant: "heading-sm/medium",
                                                            color: "text-strong",
                                                            children: e,
                                                        },
                                                        t,
                                                    ),
                                            }),
                                        })),
                              icon: (0, tS.gU)(e) ?? void 0,
                              iconWrapperClassName: tH.N3,
                              hasNextSection: !0,
                              trailing: (0, l.jsx)(tT.PencilIcon, { size: "xs" }),
                          },
                          e.id,
                      );
                  }),
              ],
          });
}
function tz(e) {
    let { guild: t } = e;
    s.useEffect(() => () => W.A.clearReturnTo(), []);
    let n = (0, tO.A)(t.id),
        i = r().groupBy(n, (e) => e.linkedLobby?.application_id),
        a = Object.keys(i);
    return (
        s.useEffect(() => {
            0 === n.length && u.A.setSection(ef.wLn.OVERVIEW);
        }, [n]),
        (0, l.jsxs)("div", {
            children: [
                (0, l.jsx)(T.E, {
                    variant: "body-sm/normal",
                    children: en.intl.format(en.t["9gsSLu"], {
                        helpdeskArticle: j.A.getArticleURL(ef.MVz.LINKED_LOBBIES),
                    }),
                }),
                (0, l.jsx)(k.c, { className: tH.zN }),
                a.map((e) => (0, l.jsx)(tV, { applicationId: e, channels: i[e] }, e)),
            ],
        })
    );
}
var tK = n(62617);
function tF(e) {
    let { alt: t, ariaLabel: n, ariaHidden: i, role: a, width: r, height: o, className: c, style: d } = e,
        u = s.useMemo(
            () => (0, tK.H)({ width: r, height: o, intrinsicWidth: 288, intrinsicHeight: 162, style: d }),
            [r, o, d],
        );
    return (0, l.jsx)("img", {
        style: u,
        src: "https://cdn.discordapp.com/assets/content/21f7110f79ffef19fffd9358370afbf23891b43abf872f3c8e77ccc59807b058.svg",
        className: (0, tK.Z)(c),
        alt: t,
        "aria-label": n,
        "aria-hidden": i,
        role: a ?? "img",
    });
}
tF.asset = { kind: "illustration", width: 288, height: 162 };
var tY = n(881636),
    tq = n(184940),
    tQ = n(289873),
    tZ = n(398590),
    tJ = n(587895),
    tX = n(945810),
    t$ = n(499466),
    t0 = n(537129),
    t1 = n(837057),
    t2 = n(310419),
    t5 = n(526132),
    t8 = n(95701),
    t3 = n(417869),
    t6 = n(91871),
    t7 = n.n(t6),
    t4 = n(381616),
    t9 = n(488995),
    ne = n(638594);
function nt(e) {
    let { query: t, setQuery: n } = e,
        i = s.useCallback(
            (e) => {
                n(e);
            },
            [n],
        );
    return (0, l.jsx)("div", {
        className: ne.MT,
        children: (0, l.jsx)(F.I, {
            query: t,
            onChange: i,
            onClear: function () {
                return n("");
            },
            placeholder: en.intl.string(en.t["5prvKe"]),
            "aria-label": en.intl.string(en.t["5prvKe"]),
        }),
    });
}
function nn(e) {
    var t, n, i, a, r;
    let d,
        u,
        h,
        x,
        A,
        p,
        f,
        N,
        E,
        y,
        S,
        O,
        L,
        R,
        M,
        {
            guild: _,
            channel: P,
            applicationIntegrations: W,
            builtInIntegrations: G,
            customWebhooks: B,
            followedChannelWebhooks: D,
            isLoadingWebhooks: U,
            canCreateWebhook: H,
            onManageBuiltIn: V,
            onManageCustomWebhooks: z,
            onManageFollowedChannels: K,
            onManageApplication: F,
            onManageLobbiesLinked: Y,
        } = e,
        q = (0, tv.Ay)(),
        [Q, Z] = s.useState(""),
        { isFetchingConnections: J, accounts: X } = (0, o.cf)(
            [t3.A],
            () => ({ isFetchingConnections: t3.A.isFetching(), accounts: t3.A.getAccounts() }),
            [],
        ),
        { canManageWebhooks: $, canManageGuild: ee } = (0, o.cf)(
            [b.A],
            () => ({
                canManageWebhooks:
                    (null != _ && b.A.can(ef.xBc.MANAGE_WEBHOOKS, _)) ||
                    (null != P && b.A.can(ef.xBc.MANAGE_WEBHOOKS, P)),
                canManageGuild: null != _ && null == P && b.A.can(ef.xBc.MANAGE_GUILD, _),
            }),
            [_, P],
        ),
        et = (0, t5.e)(P),
        ei = (0, ty.h)(P?.linkedLobby?.application_id),
        el = (0, tO.A)(_?.id),
        {
            availableTwitchIntegrations: es,
            availableYoutubeIntegrations: ea,
            guildTwitchIntegrations: er,
            guildYoutubeIntegrations: eo,
        } = s.useMemo(
            () => ({
                availableTwitchIntegrations: G.twitch?.length ?? 0,
                availableYoutubeIntegrations: G.youtube?.length ?? 0,
                guildTwitchIntegrations: G.twitch?.filter((e) => e.enabled).length ?? 0,
                guildYoutubeIntegrations: G.youtube?.filter((e) => e.enabled).length ?? 0,
            }),
            [G.twitch, G.youtube],
        ),
        { showTwitchCard: ec, showYoutubeCard: ed } = s.useMemo(() => {
            if (J || !ee) return { showTwitchCard: !1, showYoutubeCard: !1 };
            let e = _?.features.has(ef.GuildFeatures.COMMUNITY),
                t = X.filter((e) => e.type === ef.fg2.TWITCH).length > 0,
                n = X.filter((e) => e.type === ef.fg2.YOUTUBE).length > 0;
            return { showTwitchCard: es > 0 || (!t && e), showYoutubeCard: ea > 0 || (!n && e) };
        }, [J, ee, _, X, es, ea]),
        eu = Object.values(W).length,
        em =
            ((t = _?.id),
            (d = (ee ? Object.keys(W) : []).join(",")),
            (u = (0, o.bG)([tX.Bt], () => null != t && (0, t$.cx)(t, "ConjureServerApplicationIds"), [t])),
            s.useEffect(() => {
                if (u && "" !== d) for (let e of d.split(",")) (0, t0.A)(e);
            }, [u, d]),
            (0, o.yK)(
                [tJ.A],
                () =>
                    u && "" !== d ? d.split(",").filter((e) => tJ.A.getApplication(e)?.conjureProjectId != null) : [],
                [u, d],
            )),
        eA = em.length,
        ep = s.useMemo(() => {
            var e;
            let t;
            return (
                (e = Object.values(W)),
                "" === (t = Q.trim().toLowerCase())
                    ? [...e]
                    : e.filter((e) => {
                          let { application: n } = e;
                          return (
                              n.id === t ||
                              t7()(t, n.name.toLowerCase()) ||
                              (null != n.bot && t7()(t, n.bot.username.toLowerCase()))
                          );
                      })
            );
        }, [W, Q]),
        eb = (0, o.bG)(
            [t4.A],
            () => {
                if (null != _) return ep.find((e) => t4.A.canShowOverviewTooltip(_.id, e.integration.id));
            },
            [ep, _],
        ),
        ej = s.useMemo(
            () => (void 0 !== eb ? [eb, ...ep.filter((e) => e.integration.id !== eb.integration.id)] : ep),
            [ep, eb],
        ),
        eN = (0, C.re)(C.DX),
        [eC, ev] = s.useState(!1),
        eE = s.useRef(0);
    function eI() {
        (ev(!0),
            clearTimeout(eE.current),
            (eE.current = setTimeout(() => {
                ev(!1);
            }, 200)));
    }
    function eT(e) {
        return e.map((e) => {
            let t = !eN && e.integration.id === eb?.integration.id;
            return (function (e, t, n, i, s) {
                let a,
                    { application: r, integration: o } = t,
                    c = [
                        {
                            icon: v.ClockIcon,
                            text:
                                ((a = eh.default.extractTimestamp(o.id)),
                                null != o.user
                                    ? en.intl.formatToPlainString(en.t.Nu9sat, {
                                          timestamp: a,
                                          user: ex.Ay.getUserTag(o.user),
                                      })
                                    : en.intl.formatToPlainString(en.t.gcdJ8J, { timestamp: a })),
                        },
                    ];
                return (0, l.jsx)(
                    tD,
                    {
                        name: r.name,
                        imageSrc: eg.Ay.getApplicationIconURL({ id: r.id, icon: r.icon, size: 48 }),
                        integration: t,
                        buttonText: en.intl.string(en.t["Z/qRnM"]),
                        hasNextSection: !0,
                        onButtonClick: () => {
                            (n(r.id),
                                tW.default.track(ef.HAw.APP_MANAGE_CTA_CLICKED, {
                                    application_id: r.id,
                                    guild_id: e?.id,
                                    is_admin: null != e ? b.A.can(ef.xBc.ADMINISTRATOR, e) : void 0,
                                }));
                        },
                        details: c,
                        guildId: e?.id,
                        isScrolling: i,
                        canShowMigrationTooltip: s,
                    },
                    `integration-${o.id}`,
                );
            })(_, e, F, eC, t);
        });
    }
    function ey(e) {
        let { application: t } = e;
        return em.includes(t.id);
    }
    s.useEffect(() => (window.addEventListener("scroll", eI, !0), () => window.removeEventListener("scroll", eI)));
    let eS = eT(ej.filter(ey)),
        ek = eT(ej.filter((e) => !ey(e))),
        eO = ek;
    0 === ek.length &&
        ee &&
        ((n = _?.id),
        (h = (0, tC.M)(q) ? "/assets/35c8990288849b40.svg" : "/assets/9d2bd46b521600c7.svg"),
        (x = (0, l.jsxs)(g.A, {
            direction: g.A.Direction.VERTICAL,
            align: g.A.Align.CENTER,
            className: ne.Kl,
            children: [
                (0, l.jsx)("img", { alt: "", src: h, className: ne.s1 }),
                (0, l.jsx)(I.Z, {
                    editable: !0,
                    className: ne.$N,
                    children: (0, l.jsx)(T.E, {
                        color: "text-muted",
                        variant: "body-sm/normal",
                        children: en.intl.string(en.t.EVWFNr),
                    }),
                }),
            ],
        })),
        (A = (0, l.jsx)(I.Z, {
            editable: !0,
            className: ne.$N,
            children: (0, l.jsxs)("div", {
                className: ne.q6,
                children: [
                    (0, l.jsx)(tF, { alt: "", ariaHidden: !0, height: 140, className: ne.QT }),
                    (0, l.jsx)(c.D, {
                        color: "text-default",
                        variant: "heading-xl/semibold",
                        children: en.intl.string(en.t.nQQeFM),
                    }),
                    (0, l.jsx)(T.E, {
                        color: "text-default",
                        variant: "body-sm/normal",
                        children: en.intl.format(en.t.snvKU3, {
                            handleGoToAppDirectory: function () {
                                ((0, t1.transitionToGlobalDiscovery)({
                                    tab: t9.GlobalDiscoveryTab.APPS,
                                    newSessionState: {
                                        entrypoint: { name: t2.sW.GUILD_INTEGRATION_SETTINGS },
                                        guildId: n,
                                    },
                                }),
                                    (0, tZ.jH)());
                            },
                        }),
                    }),
                ],
            }),
        })),
        (eO = eu > 0 ? x : A));
    let ew = ek.length > 0 || 0 === eS.length,
        eL = eu > 4 ? (0, l.jsx)(nt, { query: Q, setQuery: Z }) : null,
        eR = j.A.getArticleURL(ef.MVz.INTEGRATIONS),
        eM = null != P ? en.t.YV0vh6 : en.t.FnZEJs,
        e_ = [];
    if ($) {
        let e, t, n, s, r;
        (e_.push(
            ((i = B.length),
            i > 0 ? (t = (0, l.jsx)(tY.ChevronLargeRightIcon, { size: "xs" })) : (e = en.intl.string(en.t.lOQqJK)),
            (0, l.jsx)(
                tD,
                {
                    name: en.intl.string(en.t.xOg4SP),
                    icon: w.WebhookIcon,
                    buttonText: e,
                    buttonDisabled: !H,
                    trailing: t,
                    onButtonClick: z,
                    hasNextSection: i > 0,
                    details: [{ text: en.intl.formatToPlainString(en.t["6HqDfT"], { count: i }) }],
                },
                "webhooks",
            )),
        ),
            (null == P || t8.XD.has(P.type) || D.length > 0) &&
                e_.push(
                    ((a = D.length),
                    a > 0
                        ? ((r = (0, l.jsx)(tY.ChevronLargeRightIcon, { size: "xs" })), (s = K))
                        : ((n = en.intl.string(en.t["ZwSt+T"])),
                          (s = () => open(j.A.getArticleURL(ef.MVz.CHANNEL_FOLLOWING)))),
                    (0, l.jsx)(
                        tD,
                        {
                            name: en.intl.string((0, tg.dU)(en.t.OrV60r, tA.default.vxD0gq)),
                            icon: tq.ChannelsFollowedIcon,
                            buttonText: n,
                            onButtonClick: s,
                            trailing: r,
                            hasNextSection: a > 0,
                            details: [{ text: en.intl.formatToPlainString(en.t.JUNGIZ, { count: a }) }],
                        },
                        "channels-followed",
                    )),
                ));
    }
    (null == P &&
        el.length > 0 &&
        e_.push(
            ((r = el.length),
            (0, l.jsx)(
                tD,
                {
                    name: en.intl.string((0, tg.dU)(en.t.tqtDXC, tA.default["0qbdVt"])),
                    icon: td.RefreshIcon,
                    trailing: (0, l.jsx)(tY.ChevronLargeRightIcon, { size: "xs" }),
                    onButtonClick: Y,
                    hasNextSection: !0,
                    details: [{ text: en.intl.formatToPlainString(en.t["puxS4+"], { count: r }) }],
                },
                "channels-syncing",
            )),
        ),
        ec &&
            e_.push(
                ((y = tn.A.get(ef.fg2.TWITCH)),
                es > 0
                    ? ((E = (0, l.jsx)(tY.ChevronLargeRightIcon, { size: "xs" })),
                      (f = en.intl.formatToPlainString(en.t.FFpnT8, { count: er })),
                      (N = () => V(ef.fg2.TWITCH)))
                    : ((p = en.intl.string(en.t.bkvGkn)),
                      (f = en.intl.string(en.t.Qq3X2M)),
                      (N = () => (0, m.A)({ platformType: ef.fg2.TWITCH, location: "Integration Settings" }))),
                (0, l.jsx)(
                    tD,
                    {
                        name: en.intl.string(en.t.q4pBG3),
                        icon: y.icon.whiteSVG,
                        iconBackgroundColor: y.color,
                        iconClassName: ne.tV,
                        buttonText: p,
                        onButtonClick: N,
                        trailing: E,
                        hasNextSection: es > 0,
                        details: [{ text: f }],
                    },
                    "integrations-twitch",
                )),
            ),
        ed &&
            e_.push(
                ((M = tn.A.get(ef.fg2.YOUTUBE)),
                ea > 0
                    ? ((R = (0, l.jsx)(tY.ChevronLargeRightIcon, { size: "xs" })),
                      (O = en.intl.formatToPlainString(en.t.b2g5vC, { count: eo })),
                      (L = () => V(ef.fg2.YOUTUBE)))
                    : ((S = en.intl.string(en.t.xEyQ3X)),
                      (O = en.intl.string(en.t.T0ivgQ)),
                      (L = () => (0, m.A)({ platformType: ef.fg2.YOUTUBE, location: "Integration Settings" }))),
                (0, l.jsx)(
                    tD,
                    {
                        name: en.intl.string(en.t.aS6cK4),
                        icon: M.icon.whiteSVG,
                        iconBackgroundColor: M.color,
                        iconClassName: ne.tV,
                        buttonText: S,
                        onButtonClick: L,
                        trailing: R,
                        hasNextSection: ea > 0,
                        details: [{ text: O }],
                    },
                    "integrations-youtube",
                )),
            ));
    let eP = null != P && et && null != ei;
    return (0, l.jsxs)(l.Fragment, {
        children: [
            (0, l.jsx)(T.E, { variant: "body-sm/normal", children: en.intl.format(eM, { helpdeskArticle: eR }) }),
            (0, l.jsx)(k.c, { className: ne.yF }),
            U || J || null == _
                ? (0, l.jsx)(tQ.y, { className: ne.__invalid_spinner, type: tQ.y.Type.SPINNING_CIRCLE })
                : (0, l.jsxs)(l.Fragment, {
                      children: [
                          e_,
                          eP &&
                              (0, l.jsxs)(l.Fragment, {
                                  children: [
                                      e_.length > 0 ? (0, l.jsx)(k.c, { className: ne.yF }) : null,
                                      (0, l.jsx)(c.D, {
                                          variant: "heading-sm/semibold",
                                          className: ne.bV,
                                          children: en.intl.string(en.t.oAvIAg),
                                      }),
                                      (0, l.jsx)(tU, {
                                          channel: P,
                                          application: ei,
                                          showApplicationImage: !0,
                                          name: ei.name,
                                          hasNextSection: !0,
                                          iconClassName: ne.d0,
                                          trailing: (0, l.jsx)(tT.PencilIcon, { size: "xs" }),
                                      }),
                                  ],
                              }),
                          ee
                              ? (0, l.jsxs)(l.Fragment, {
                                    children: [
                                        e_.length > 0 || eP ? (0, l.jsx)(k.c, { className: ne.yF }) : null,
                                        eA > 0 ? eL : null,
                                        ew
                                            ? (0, l.jsxs)(l.Fragment, {
                                                  children: [
                                                      (0, l.jsx)(c.D, {
                                                          variant: "heading-sm/semibold",
                                                          className: ne.bV,
                                                          children: en.intl.string(en.t.pUBKht),
                                                      }),
                                                      eA > 0 ? null : eL,
                                                      eO,
                                                  ],
                                              })
                                            : null,
                                        eS.length > 0
                                            ? (0, l.jsxs)(l.Fragment, {
                                                  children: [
                                                      ew ? (0, l.jsx)(k.c, { className: ne.yF }) : null,
                                                      (0, l.jsx)(c.D, {
                                                          variant: "heading-sm/semibold",
                                                          className: ne.bV,
                                                          children: en.intl.string(e4.default.EPSYTs),
                                                      }),
                                                      eS,
                                                  ],
                                              })
                                            : null,
                                    ],
                                })
                              : null,
                      ],
                  }),
        ],
    });
}
var ni = n(964486),
    nl = n(580807);
function ns(e) {
    let t,
        {
            guild: n,
            channel: i,
            customWebhooks: a,
            editedWebhook: r,
            selectableWebhookChannels: o,
            refToScroller: d,
            errors: u,
            canNavigate: m,
        } = e,
        [h, x] = s.useState(null);
    if (null != i) t = i;
    else {
        let e = Object.values(o);
        t = e.length > 0 ? e[0] : null;
    }
    let A = s.useCallback(async () => {
        if (m() && null !== t) {
            let e = await eF.A.create(n.id, t.id);
            null != e && x(e);
        }
    }, [m, t, n]);
    (0, ni.Ay)(() => {
        0 === a.length && A();
    });
    let p = null !== t;
    return (0, l.jsxs)("div", {
        children: [
            (0, l.jsx)(T.E, {
                variant: "body-sm/normal",
                children: en.intl.format(en.t.WL0d0e, {
                    helpdeskArticle: j.A.getArticleURL(ef.MVz.WEBHOOKS),
                    developersArticle: ef.X7G.API_DOCS_WEBHOOKS,
                }),
            }),
            (0, l.jsx)(k.c, { className: nl.zN }),
            a.length > 0
                ? (0, l.jsxs)(l.Fragment, {
                      children: [
                          (0, l.jsx)("div", {
                              "data-button-hoisted-classname-wrapper": !0,
                              className: nl.Tf,
                              children: (0, l.jsx)(y.$, {
                                  variant: "primary",
                                  size: "sm",
                                  text: en.intl.string(en.t["nrO/HH"]),
                                  disabled: !p,
                                  onClick: A,
                              }),
                          }),
                          (0, l.jsx)(e7, {
                              webhooks: a,
                              editedWebhook: r,
                              selectableWebhookChannels: o,
                              lastCreatedWebhookId: h?.id,
                              errors: u,
                              canNavigate: m,
                          }),
                      ],
                  })
                : (0, l.jsxs)(g.A, {
                      direction: g.A.Direction.VERTICAL,
                      align: g.A.Align.CENTER,
                      children: [
                          (0, l.jsx)(c.D, { variant: "heading-sm/semibold", children: en.intl.string(en.t.LzmsWl) }),
                          (0, l.jsx)("div", {
                              "data-button-hoisted-classname-wrapper": !0,
                              className: nl.nM,
                              children: (0, l.jsx)(y.$, {
                                  variant: "primary",
                                  text: en.intl.string(en.t.lOQqJK),
                                  disabled: !p,
                                  onClick: A,
                              }),
                          }),
                      ],
                  }),
        ],
    });
}
n(46121);
var na = n(494192);
function nr(e, t) {
    switch (e) {
        case ef.wLn.APPLICATION:
            return t?.application.name ?? "";
        case ef.wLn.OVERVIEW:
            return en.intl.string(en.t.s69NLF);
        case ef.wLn.CHANNEL_FOLLOWING:
            return en.intl.string(en.t.OrV60r);
        case ef.wLn.TWITCH:
            return en.intl.string(en.t.q4pBG3);
        case ef.wLn.WEBHOOKS:
            return en.intl.string(en.t.xOg4SP);
        case ef.wLn.YOUTUBE:
            return en.intl.string(en.t.aS6cK4);
        case ef.wLn.LOBBIES_LINKED:
            return en.intl.string(en.t.tqtDXC);
        default:
            return "";
    }
}
let no = s.memo(function (e) {
    let {
            section: t,
            onBack: n,
            backLabel: i,
            sectionId: a,
            guild: N,
            channel: C,
            integrations: v,
            editedIntegration: E,
            webhooks: I,
            editedWebhook: T,
            isFetchingWebhooks: y,
            refToScroller: S,
            errors: k,
            hasChanges: O,
        } = e,
        w = (0, o.bG)([p.A], () => (null != N ? p.A.getDefaultChannel(N.id) : null)),
        L = (0, o.cf)([p.A], () => p.A.getChannels(N?.id)),
        R = (0, o.cf)([b.A], () =>
            r().keyBy(
                L.SELECTABLE.map((e) => e.channel).filter((e) => b.A.can(ef.xBc.MANAGE_WEBHOOKS, e)),
                "id",
            ),
        ),
        M = (0, o.cf)([b.A], () =>
            r().keyBy(
                L.VOCAL.map((e) => e.channel).filter((e) => e.isGuildVocal() && b.A.can(ef.xBc.MANAGE_WEBHOOKS, e)),
                "id",
            ),
        ),
        _ = C ?? w,
        P = t === ef.wLn.APPLICATION ? a : null,
        [W, G] = s.useState(1.4),
        B = s.useCallback(
            () =>
                O()
                    ? (f._.dispatch(ef.jej.SHAKE_APP, { duration: 300, intensity: W }),
                      G(Math.min(W + 2, 15)),
                      f._.dispatch(ef.jej.EMPHASIZE_NOTICE),
                      !1)
                    : (G(1.4), !0),
            [O, W],
        ),
        D = s.useCallback((e) => !!B() && (u.A.setSection(e), !0), [B]),
        {
            applicationIntegrations: U,
            applicationBotIds: H,
            builtInIntegrations: V,
            customWebhooks: z,
            followedChannelWebhooks: K,
        } = s.useMemo(() => {
            let e = {},
                t = {},
                n = {},
                i = [],
                l = [];
            if (null != v)
                for (let i of v)
                    "discord" === i.type
                        ? null != i.application &&
                          ((e[i.application.id] = { application: i.application, integration: i, webhooks: [] }),
                          i.application.bot?.id !== void 0 && (t[i.application.bot.id] = i.application.id))
                        : (i.type in n || (n[i.type] = []), n[i.type].push(i));
            for (let t of I)
                (t.channel_id in R || t.channel_id in M) &&
                    (null != t.application_id && t.application_id in e
                        ? e[t.application_id].webhooks.push(t)
                        : t.type === ef.NH1.CHANNEL_FOLLOWER
                          ? l.push(t)
                          : i.push(t));
            return {
                applicationIntegrations: e,
                applicationBotIds: t,
                builtInIntegrations: n,
                customWebhooks: i,
                followedChannelWebhooks: l,
            };
        }, [v, R, M, I]);
    (s.useEffect(() => {
        if (!y)
            switch (t) {
                case ef.wLn.TWITCH:
                    null == V[ef.fg2.TWITCH] && u.A.setSection(ef.wLn.OVERVIEW);
                    break;
                case ef.wLn.YOUTUBE:
                    null == V[ef.fg2.YOUTUBE] && u.A.setSection(ef.wLn.OVERVIEW);
                    break;
                case ef.wLn.APPLICATION:
                    (null != P && (P in H || P in U)) || u.A.setSection(ef.wLn.OVERVIEW);
            }
    }, [U, H, V, P, t, y]),
        s.useEffect(() => {
            N?.id == null || (A.A.getEntitlementsForGuildFetchState(N.id) === A.e.NOT_FETCHED && x.f5(N.id));
        }, [N?.id]),
        s.useEffect(
            () => () => {
                u.A.setSection(ef.wLn.OVERVIEW, null);
            },
            [],
        ));
    let F = null;
    switch (t) {
        case ef.wLn.TWITCH:
            null != V[ef.fg2.TWITCH] &&
                (F = (0, l.jsx)(tN, {
                    guild: N,
                    integrations: V[ef.fg2.TWITCH],
                    editedIntegration: E,
                    labelText: en.intl.string(en.t.q4pBG3),
                    platformType: ef.fg2.TWITCH,
                    descriptionText: en.intl.string(en.t.V9kNqt),
                    helpText: en.intl.format(en.t.ro1jEN, {
                        connectAction: () =>
                            (0, m.A)({ platformType: ef.fg2.TWITCH, location: "Integration Settings" }),
                        helpdeskArticle: j.A.getArticleURL(ef.MVz.TWITCH_INTEGRATION),
                    }),
                    errors: k,
                    canNavigate: B,
                }));
            break;
        case ef.wLn.YOUTUBE:
            null != V[ef.fg2.YOUTUBE] &&
                (F = (0, l.jsx)(tN, {
                    guild: N,
                    integrations: V[ef.fg2.YOUTUBE],
                    editedIntegration: E,
                    labelText: en.intl.string(en.t.aS6cK4),
                    platformType: ef.fg2.YOUTUBE,
                    descriptionText: en.intl.string(en.t["7Tv7JK"]),
                    helpText: en.intl.format(en.t["4OSAQ9"], {
                        connectAction: () => (0, m.A)({ platformType: ef.fg2.YOUTUBE }),
                        helpdeskArticle: j.A.getArticleURL(ef.MVz.YOUTUBE_INTEGRATION),
                    }),
                    errors: k,
                    canNavigate: B,
                }));
            break;
        case ef.wLn.APPLICATION:
            let Y = null != P ? (U[H[P]] ?? U[P]) : null;
            null != Y &&
                (F = (0, l.jsx)(tt, {
                    guild: N,
                    applicationIntegration: Y,
                    editedWebhook: T,
                    selectableWebhookChannels: { ...R, ...M },
                    errors: k,
                    canNavigate: B,
                }));
            break;
        case ef.wLn.CHANNEL_FOLLOWING:
            F = (0, l.jsx)(tI, {
                followedChannelWebhooks: K,
                editedWebhook: T,
                selectableWebhookChannels: R,
                canNavigate: B,
                errors: k,
            });
            break;
        case ef.wLn.WEBHOOKS:
            F = (0, l.jsx)(ns, {
                guild: N,
                channel: C,
                customWebhooks: z,
                editedWebhook: T,
                selectableWebhookChannels: { ...R, ...M },
                canNavigate: B,
                refToScroller: S,
                errors: k,
            });
            break;
        case ef.wLn.LOBBIES_LINKED:
            F = (0, l.jsx)(tz, { guild: N });
            break;
        default:
            F = (0, l.jsx)(nn, {
                guild: N,
                channel: C,
                applicationIntegrations: U,
                builtInIntegrations: V,
                customWebhooks: z,
                followedChannelWebhooks: K,
                isLoadingWebhooks: y || null == N,
                canCreateWebhook: null != _,
                onManageCustomWebhooks: () => {
                    u.A.setSection(ef.wLn.WEBHOOKS);
                },
                onManageFollowedChannels: () => {
                    u.A.setSection(ef.wLn.CHANNEL_FOLLOWING);
                },
                onManageApplication: (e) => {
                    u.A.setSection(ef.wLn.APPLICATION, e);
                },
                onManageBuiltIn: (e) => {
                    switch (e) {
                        case ef.fg2.TWITCH:
                            u.A.setSection(ef.wLn.TWITCH);
                            break;
                        case ef.fg2.YOUTUBE:
                            u.A.setSection(ef.wLn.YOUTUBE);
                    }
                },
                onManageLobbiesLinked: () => {
                    u.A.setSection(ef.wLn.LOBBIES_LINKED);
                },
            });
    }
    return (0, l.jsxs)(l.Fragment, {
        children: [
            t === ef.wLn.LOBBIES_LINKED && null != n && (0, l.jsx)(h.A, { onClick: n, label: i }),
            (0, l.jsx)(g.A, {
                align: g.A.Align.CENTER,
                className: na.jD,
                children:
                    t === ef.wLn.OVERVIEW
                        ? (0, l.jsx)(c.D, { variant: "heading-lg/semibold", children: nr(ef.wLn.OVERVIEW) })
                        : (0, l.jsx)(d.A, {
                              activeId: t.toString(),
                              breadcrumbs: [ef.wLn.OVERVIEW, t].map((e) => ({ id: e.toString(), label: nr(e, U[P]) })),
                              onBreadcrumbClick: (e) => {
                                  t !== parseInt(e.id) && D(parseInt(e.id));
                              },
                              renderCustomBreadcrumb: (e, t) =>
                                  (0, l.jsx)(c.D, {
                                      variant: "heading-lg/semibold",
                                      className: t ? na.q3 : na.fd,
                                      children: e.label,
                                  }),
                          }),
            }),
            F,
        ],
    });
});
