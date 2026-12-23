(n.d(t, { A: () => ns }), n(321073));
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
    v = n(192308),
    C = n(406810),
    E = n(950305),
    I = n(993077),
    T = n(834730),
    y = n(404778),
    S = n(430392),
    k = n(39619),
    O = n(43990),
    w = n(157559),
    L = n(298702),
    R = n(266990),
    M = n(727419),
    _ = n(633018),
    P = n(503698),
    G = n.n(P),
    W = n(178686);
function U(e) {
    let { children: t, icon: n, title: i } = e;
    return (0, l.jsxs)("header", {
        className: W.wx,
        children: [
            (0, l.jsxs)("div", {
                className: W.UU,
                children: [
                    s.cloneElement(n, { className: G()(n.props.className, W.Kk), height: 24, width: 24 }),
                    (0, l.jsx)(c.D, { variant: "heading-sm/semibold", className: W.DD, children: i }),
                ],
            }),
            t,
        ],
    });
}
var B = n(542580),
    D = n(803378),
    H = n(825453),
    V = n(683438),
    z = n(485845),
    K = n(155718),
    F = n(633334);
function Y(e) {
    return { id: e.id, names: [e.displayName] };
}
var q = n(261958),
    Q = n(939249),
    Z = n(885574),
    J = n(442433),
    X = n(200662),
    $ = n(146587),
    ee = n(634968);
function et(e) {
    let { applicationIcon: t, applicationName: i, canNavigate: a, command: r, guildId: o } = e,
        c = s.useMemo(() => 0 !== Object.keys(r.permissions ?? {}).length, [r.permissions]),
        d = s.useCallback(() => {
            null != r &&
                a() &&
                (0, v.mM)(async () => {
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
                (0, J.L3)(e, async () => {
                    let { default: e } = await n.e(715687).then(n.bind(n, 646938));
                    return (t) => (0, l.jsx)(e, { ...t, id: r.id, label: $.intl.string($.t.oJ1Muw) });
                });
            },
            [r],
        ),
        m = r.type === K.kc.CHAT ? _.SlashBoxIcon : q.PaperIcon,
        g = (0, X.p6)(r.type, r.displayName);
    return (0, l.jsxs)(Q.D, {
        onClick: d,
        className: ee.AS,
        onContextMenu: u,
        children: [
            (0, l.jsxs)("div", {
                className: ee.Cv,
                children: [
                    (0, l.jsx)(m, { className: ee.Kk, size: "md", color: "currentColor" }),
                    (0, l.jsx)(T.E, { variant: "body-md/normal", children: g }),
                ],
            }),
            (0, l.jsx)("div", {
                className: ee.II,
                children: c
                    ? (0, l.jsxs)("div", {
                          className: ee.Bs,
                          children: [
                              (0, l.jsx)(T.E, { variant: "body-md/normal", children: $.intl.string($.t.jH4B9O) }),
                              (0, l.jsx)(Z.CircleInformationIcon, {
                                  size: "sm",
                                  color: "currentColor",
                                  className: ee.I8,
                              }),
                          ],
                      })
                    : null,
            }),
        ],
    });
}
var en = n(636547),
    ei = n(747414);
function el(e) {
    let { applicationIcon: t, applicationName: n, canNavigate: i, guildId: a } = e,
        {
            results: r,
            query: c,
            setQuery: d,
            unfilteredCount: u,
            isLoaded: m,
        } = (function () {
            let e = (0, o.bG)([D.A], () => null != D.A.getCommands()),
                t = (0, o.cf)([D.A], () => Object.values(D.A.getCommands() ?? {})),
                [n, i] = s.useState(""),
                l = s.useMemo(
                    () =>
                        t.filter(
                            (e) =>
                                (null == e.integration_types || e.integration_types.includes(z.b.GUILD_INSTALL)) &&
                                (null == e.contexts || e.contexts?.includes(K.OL.GUILD)),
                        ),
                    [t],
                ),
                a = s.useMemo(
                    () =>
                        [...l].sort((e, t) => {
                            let n = K.kc.CHAT + 1,
                                i = (t.type > n ? n : t.type) - (e.type > n ? n : e.type);
                            return 0 !== i ? i : e.untranslatedName.localeCompare(t.untranslatedName);
                        }),
                    [l],
                ),
                r = s.useMemo(() => (n.startsWith("/") ? a.filter((e) => e.type === K.kc.CHAT) : a), [n, a]),
                c = s.useMemo(() => (n.startsWith("/") ? n.substring(1) : n), [n]);
            return {
                query: n,
                results: s.useMemo(() => (0, F.I)(r, Y, c), [r, c]),
                setQuery: i,
                unfilteredCount: t.length,
                isLoaded: e,
            };
        })();
    return m && null != r && u > 0
        ? (0, l.jsx)(en.A, {
              bar: (0, l.jsx)(V.I, { size: "sm", query: c, onChange: d, onClear: () => d("") }),
              inModal: !1,
              title: $.intl.string($.t["0hKkS+"]),
              children: r.map((e, o) =>
                  (0, l.jsxs)(
                      s.Fragment,
                      {
                          children: [
                              (0, l.jsx)(et, {
                                  applicationIcon: t,
                                  applicationName: n,
                                  canNavigate: i,
                                  command: e,
                                  guildId: a,
                              }),
                              o < r.length - 1 ? (0, l.jsx)(y.c, {}) : null,
                          ],
                      },
                      e.id,
                  ),
              ),
          })
        : (0, l.jsx)(I.Z, {
              className: ei.a,
              editable: !0,
              children: (0, l.jsx)(T.E, {
                  color: "text-muted",
                  variant: "body-sm/normal",
                  children: m ? $.intl.string($.t["x78c+J"]) : $.intl.string($.t.NyYbcx),
              }),
          });
}
var es = n(118661),
    ea = n(16101);
function er(e) {
    let { application: t, canNavigate: n, guildId: i, hasCommandsScope: a } = e,
        r = (0, o.bG)([D.A], () => D.A.isUnavailable()),
        c = (0, o.bG)([D.A], () => null != D.A.getApplicationPermissions() && null != D.A.getCommands());
    return (s.useEffect(() => (B.hu(t.id), B.AL), [t.id]),
    s.useEffect(() => {
        (B.gV(t.id, i, t.id), B.Jw(i, t.id));
    }, [t.id, i]),
    !r && (c || a))
        ? (0, l.jsxs)(s.Fragment, {
              children: [
                  (0, l.jsx)(U, {
                      icon: (0, l.jsx)(_.SlashBoxIcon, { size: "md", color: "currentColor" }),
                      title: $.intl.string($.t.RGoJNN),
                  }),
                  (0, l.jsx)(T.E, {
                      color: "text-muted",
                      variant: "body-sm/normal",
                      children: $.intl.string($.t.sCkD3Z),
                  }),
                  (0, l.jsx)(eo, { guildId: i, applicationId: t.id }),
                  (0, l.jsx)(el, { applicationIcon: t.icon, applicationName: t.name, canNavigate: n, guildId: i }),
              ],
          })
        : null;
}
function eo(e) {
    let { applicationId: t, guildId: n } = e,
        { originalApplicationPermissions: i, editedTargetPermissions: s, selectedPermissionCount: a } = (0, H.A)(n, t);
    return (0, l.jsx)("div", {
        className: ea.zi,
        children: (0, l.jsx)(es.A, {
            applicationId: t,
            guildId: n,
            inModal: !1,
            editedTargetPermissions: s,
            originalApplicationPermissions: i,
            selectedPermissionCount: a,
        }),
    });
}
var ec = n(501925),
    ed = n(486020),
    eu = n(661191),
    em = n(427262),
    eg = n(179771);
function eh(e, t) {
    return null != e.bot && (t.scopes?.includes(eg.F.BOT) ?? !1);
}
function ex(e) {
    return e.scopes?.includes(eg.F.APPLICATIONS_COMMANDS) ?? !1;
}
var eA = n(652215),
    ep = n(331322),
    eb = n(866665),
    ef = n(638916),
    ej = n(783734);
function eN(e) {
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
    return (0, l.jsxs)(ep.B, {
        direction: "horizontal",
        fullWidth: !0,
        gap: 16,
        children: [
            null != i || null != s
                ? (function (e, t, n, i, s) {
                      if (null != t) return (0, l.jsx)("img", { alt: "", src: t, className: G()(ej.P0, i) });
                      let a = null;
                      return (
                          null != e &&
                              (a =
                                  "string" == typeof e
                                      ? (0, l.jsx)("img", { alt: "", src: e, className: G()(ej.Kk, i) })
                                      : (0, l.jsx)(e, { className: G()(ej.Kk, i), color: "currentColor" })),
                          (0, l.jsx)("div", { style: { backgroundColor: n }, className: G()(ej.P0, s), children: a })
                      );
                  })(i, s, a, r, o)
                : null,
            (0, l.jsxs)(ep.B, {
                justify: "center",
                children: [
                    (function (e) {
                        let { name: t, description: n, details: i, detailsClassName: s, isHeader: a, isPremium: r } = e,
                            o = i?.map((e, t) => {
                                let { icon: n, text: i } = e;
                                return (0, l.jsxs)(
                                    "div",
                                    {
                                        className: G()(ej.yM, a ? ej.Vw : null),
                                        children: [
                                            null != n
                                                ? (0, l.jsx)(n, { size: "xs", color: "currentColor", className: ej.Ul })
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
                        return (0, l.jsxs)(ep.B, {
                            gap: 0,
                            children: [
                                (0, l.jsxs)(c.D, {
                                    variant: a ? "heading-xl/semibold" : "heading-sm/medium",
                                    className: a ? ej.wx : ej.K8,
                                    children: [
                                        t,
                                        r &&
                                            (0, l.jsx)(eb.m, {
                                                text: $.intl.string($.t.VFuFum),
                                                children: (0, l.jsx)(ef.TicketIcon, {
                                                    size: "xs",
                                                    color: "currentColor",
                                                    className: ej.PC,
                                                }),
                                            }),
                                    ],
                                }),
                                null != n
                                    ? (0, l.jsx)(T.E, { variant: "body-sm/normal", color: "text-default", children: n })
                                    : null,
                                (0, l.jsx)(ep.B, { direction: "horizontal", children: o }),
                            ],
                        });
                    })({ name: t, description: n, details: d, detailsClassName: u, isHeader: m, isPremium: g }),
                    h,
                ],
            }),
        ],
    });
}
var ev = n(452027),
    eC = n(417454),
    eE = n(709066),
    eI = n(760711),
    eT = n(136722),
    ey = n(778858),
    eS = n(376092),
    ek = n(619019),
    eO = n(696451),
    ew = n(317525);
let eL = [];
var eR = n(737496);
function eM(e) {
    let { guild: t, applicationIntegration: n } = e,
        { application: i } = n,
        a = (function (e, t) {
            let n = t.bot,
                i = s.useMemo(() => (null != n ? new ek.A(n) : null), [n]),
                l = i?.id,
                a = (0, o.bG)([eO.Ay], () => (null != l ? eO.Ay.getMember(e.id, l) : null), [l, e.id]),
                r = (0, o.bG)([ew.A], () => ew.A.getEveryoneRole(e), [e]),
                c = a?.roles ?? eL,
                d = (0, o.yK)([ew.A], () => ew.A.getManyRoles(e.id, c), [e.id, c]);
            s.useEffect(() => {
                null != l && ey.A.requestMembersById(e.id, l);
            }, [e.id, l]);
            let { grantedPermissions: u, deniedPermissions: m } = s.useMemo(() => {
                let e = eT.kg(r.permissions, ...d.map((e) => e.permissions)),
                    t = [],
                    n = [];
                for (let i of eS.Q) eT.zy(e, i) ? t.push(i) : n.push(i);
                return { grantedPermissions: t, deniedPermissions: n };
            }, [r, d]);
            return null == i ? null : { bot: i, member: a, roleIds: c, grantedPermissions: u, deniedPermissions: m };
        })(t, i);
    if (null == a) return null;
    let { bot: r, member: c, roleIds: d, grantedPermissions: u, deniedPermissions: m } = a,
        h = ed.Ay.getApplicationIconURL({ id: i.id, guildMember: c, bot: i.bot, icon: i.icon, size: 32 });
    return (0, l.jsx)(I.Z, {
        editable: !0,
        className: eR.Nr,
        children: (0, l.jsxs)(g.A, {
            direction: g.A.Direction.VERTICAL,
            children: [
                (0, l.jsxs)(g.A, {
                    align: g.A.Align.CENTER,
                    children: [
                        (0, l.jsx)("img", { alt: "", src: h, className: eR.P0 }),
                        (0, l.jsx)(T.E, {
                            color: "text-strong",
                            variant: "body-sm/normal",
                            children: $.intl.format($.t.GyhzGw, { user: r.toString() }),
                        }),
                        (0, l.jsx)(eE.A, { className: eR.Tc, verified: r.isVerifiedBot() }),
                    ],
                }),
                (0, l.jsx)(y.c, { className: eR.yF }),
                d.length > 0
                    ? (0, l.jsx)(ev.D, {
                          label: $.intl.format($.t.PCs0oo, { numRoles: d.length }),
                          children: (0, l.jsx)(eC.Ay, {
                              className: eR.pf,
                              user: r,
                              guild: t,
                              userRoleIds: d,
                              wrap: !1,
                              readOnly: !0,
                          }),
                      })
                    : null,
                u.length > 0 || m.length > 0
                    ? (0, l.jsx)(eI.A, {
                          grantedPermissions: u,
                          grantedPermissionsHeader: $.intl.string($.t["hA4+su"]),
                          disabledPermissions: m,
                          disabledPermissionsHeader: $.intl.string($.t["/rEZ2i"]),
                          guild: t,
                      })
                    : null,
            ],
        }),
    });
}
var e_ = n(47167),
    eP = n(994500),
    eG = n(287809),
    eW = n(314116),
    eU = n(778492),
    eB = n(95477),
    eD = n(691885),
    eH = n(123292),
    eV = n(824953),
    ez = n(147925),
    eK = n(440193);
function eF(e) {
    let { webhook: t, editedWebhook: n, channelOptions: i, isExpanded: a, errors: r, onToggleExpand: o } = e,
        c = s.useMemo(() => {
            var e;
            return null != (e = t.avatar) && /^data:/.test(e)
                ? e
                : (0, ed.ku)({ id: t.id, avatar: e, discriminator: "0000" });
        }, [t]),
        d = s.useCallback(() => {
            (0, eW.A)({
                title: $.intl.formatToPlainString($.t.gBKqZ0, { name: t.name }),
                subtitle: $.intl.string($.t.zO9jrD),
                confirmText: $.intl.string($.t.CMy0Cj),
                onConfirm: () => {
                    eV.A.delete(t.guild_id, t.id).catch(() => {
                        w.A.show({ title: $.intl.string($.t.LpbaFV), body: $.intl.string($.t["/4TwKf"]) });
                    });
                },
            });
        }, [t.guild_id, t.id, t.name]),
        m = [];
    null != t.source_channel &&
        null != t.source_guild &&
        (m.push({ icon: eU.AnnouncementsIcon, text: t.source_channel.name }),
        m.push({
            text: (0, l.jsx)(
                "span",
                {
                    className: eK.lM,
                    children: $.intl.format($.t["H/jJ6R"], {
                        guildHook: () => (0, l.jsx)("span", { className: eK.VZ, children: t.source_guild.name }, t.id),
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
                className: eK.rf,
                children: [
                    (0, l.jsx)(y.c, { className: eK.fV }),
                    (0, l.jsxs)(ep.B, {
                        gap: 24,
                        children: [
                            (0, l.jsxs)(ep.B, {
                                direction: "horizontal",
                                gap: 16,
                                children: [
                                    (0, l.jsx)(eB.k, {
                                        label: $.intl.string($.t.I1o5gV),
                                        value: n.name,
                                        onChange: (e) => {
                                            u.A.updateWebhook({ name: e });
                                        },
                                        maxLength: 80,
                                        error: r.name,
                                    }),
                                    (0, l.jsx)(eD.l, {
                                        label: $.intl.string($.t["4TuWfc"]),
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
                            (0, l.jsx)(y.c, { className: eK.Bd }),
                            (0, l.jsx)(eH.Q, {
                                onClick: d,
                                size: "sm",
                                variant: "critical",
                                text: $.intl.string($.t.CMy0Cj),
                            }),
                        ],
                    }),
                ],
            })),
        (0, l.jsx)(I.Z, {
            editable: !0,
            className: eK.Nr,
            children: (0, l.jsxs)(ep.B, {
                children: [
                    (0, l.jsx)(Q.D, {
                        className: eK.wx,
                        "aria-expanded": a,
                        onClick: o,
                        children: (0, l.jsxs)(ep.B, {
                            direction: "horizontal",
                            justify: "space-between",
                            align: "center",
                            children: [
                                (0, l.jsx)(eN, { name: t.name, imageSrc: c, details: m }),
                                (0, l.jsx)(ez.A, { className: eK.eO, expanded: a, "aria-hidden": !0 }),
                            ],
                        }),
                    }),
                    g,
                ],
            }),
        })
    );
}
var eY = n(935399),
    eq = n(620632),
    eQ = n(451988),
    eZ = n(890497),
    eJ = n(765178),
    eX = n(342298),
    e$ = n(957565),
    e0 = n(423959);
function e1(e, t) {
    return null != t && /^data:/.test(t) ? t : (0, ed.ku)({ id: e.id, avatar: t, discriminator: "0000" });
}
function e2(e) {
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
        [x] = s.useState(new eQ.Ep());
    s.useEffect(() => () => x.stop(), [x]);
    let A = s.useRef(null);
    (0, eY.Ay)(() => {
        !0 === o && (u.A.startEditingWebhook(n.id), A.current?.scrollIntoView({ behavior: "smooth", block: "center" }));
    });
    let p = s.useMemo(() => e1(n, n.avatar), [n]),
        b = s.useCallback(() => {
            let e = `${(0, eq.TP)(!1)}${eA.Rsh.WEBHOOK_INTEGRATION(n.id, n.token)}`;
            (0, e$.C)(e);
        }, [n]),
        f = s.useCallback(() => {
            (0, eW.A)({
                title: $.intl.formatToPlainString($.t.QVFjHh, { name: n.name }),
                subtitle: $.intl.format($.t["rIWe+5"], { name: n.name }),
                confirmText: $.intl.string($.t["W+K1Fs"]),
                cancelText: $.intl.string($.t.xNhj0O),
                onConfirm: () => {
                    eV.A.delete(n.guild_id, n.id).catch((e) => {
                        let { status: t } = e;
                        429 === t
                            ? w.A.show({ title: $.intl.string($.t.N5riYn), body: $.intl.string($.t.eAxcCc) })
                            : w.A.show({ title: $.intl.string($.t.N5riYn), body: $.intl.string($.t["/4TwKf"]) });
                    });
                },
            });
        }, [n.guild_id, n.id, n.name]),
        j = [];
    null != n.user
        ? j.push({
              icon: C.ClockIcon,
              text: $.intl.formatToPlainString($.t["7EcUbr"], {
                  user: (function (e) {
                      if (null == e) return null;
                      let t = new ek.A(e);
                      return em.Ay.getUserTag(t);
                  })(n.user),
                  timestamp: eu.default.extractTimestamp(n.id),
              }),
          })
        : j.push({
              icon: C.ClockIcon,
              text: $.intl.formatToPlainString($.t["7mv59O"], { timestamp: eu.default.extractTimestamp(n.id) }),
          });
    let N = null;
    return (
        r &&
            null != i &&
            (N = (0, l.jsxs)("div", {
                className: e0.rf,
                children: [
                    (0, l.jsx)(y.c, { className: e0.fV }),
                    (0, l.jsxs)(g.A, {
                        children: [
                            (0, l.jsx)(g.A.Child, {
                                shrink: 1,
                                grow: 0,
                                children: (0, l.jsxs)(g.A, {
                                    className: e0.R3,
                                    direction: g.A.Direction.VERTICAL,
                                    children: [
                                        (0, l.jsx)(eX.A, {
                                            image: i.avatar,
                                            onChange: (e) => {
                                                u.A.updateWebhook({ avatar: e });
                                            },
                                            makeURL: (e) => e1(n, e),
                                            imageClassName: e0.mr,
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
                                                children: (0, l.jsx)(eB.k, {
                                                    label: $.intl.string($.t.ukdxuo),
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
                                                    children: (0, l.jsx)(eZ.Z, {
                                                        label: $.intl.string($.t.GK18KJ),
                                                        value: i.channel_id,
                                                        options: a,
                                                        formatOption: (e) => {
                                                            let { value: t, label: n } = e;
                                                            return { id: t.toString(), value: t, label: n };
                                                        },
                                                        onSelectionChange: (e) => {
                                                            u.A.updateWebhook({ channelId: e });
                                                        },
                                                        placeholder: $.intl.string($.t.r2ptsz),
                                                        selectionMode: "single",
                                                    }),
                                                }),
                                            }),
                                        ],
                                    }),
                                    (0, l.jsx)(y.c, { className: e0.Bd }),
                                    (0, l.jsxs)(g.A, {
                                        children: [
                                            (0, l.jsx)(eb.m, {
                                                text: $.intl.string($.t.wwdb3g),
                                                shouldShow: m,
                                                hideOnClick: !1,
                                                forceOpen: m,
                                                children: (0, l.jsx)("div", {
                                                    "data-button-hoisted-classname-wrapper": !0,
                                                    className: e0.cL,
                                                    children: (0, l.jsx)(O.$, {
                                                        variant: "secondary",
                                                        size: "sm",
                                                        text: $.intl.string($.t.Ae9rUW),
                                                        "aria-label": "",
                                                        onClick: () => {
                                                            (h(!0),
                                                                eJ.O.announce($.intl.string($.t.wwdb3g)),
                                                                x.start(1e3, () => h(!1)),
                                                                b());
                                                        },
                                                        disabled: null == n.token || "" === n.token,
                                                    }),
                                                }),
                                            }),
                                            (0, l.jsx)(O.$, {
                                                variant: "critical-secondary",
                                                size: "sm",
                                                text: $.intl.string($.t.jVrUnC),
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
            className: G()(e0.Nr, o ? e0.U6 : null),
            children: (0, l.jsxs)(g.A, {
                direction: g.A.Direction.VERTICAL,
                children: [
                    (0, l.jsx)(Q.D, {
                        className: e0.wx,
                        "aria-expanded": r,
                        onClick: d,
                        children: (0, l.jsxs)(g.A, {
                            align: g.A.Align.CENTER,
                            children: [
                                (0, l.jsx)(eN, { name: n.name, imageSrc: p, details: j }),
                                (0, l.jsx)(ez.A, { className: e0.eO, expanded: r, "aria-hidden": !0 }),
                            ],
                        }),
                    }),
                    N,
                ],
            }),
        })
    );
}
var e5 = n(140659);
function e8(e) {
    let {
            webhooks: t,
            selectableWebhookChannels: n,
            lastCreatedWebhookId: i,
            editedWebhook: a,
            errors: r,
            canNavigate: o,
        } = e,
        c = s.useMemo(
            () => Object.values(n).map((e) => ({ id: e.id, value: e.id, label: (0, e_.m1)(e, eG.default, eP.A, !0) })),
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
        className: e5.__invalid_list,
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
                                className: e5.x,
                                children: $.intl.format($.t.TKDIZg, {
                                    channelHook: () =>
                                        (0, l.jsx)(
                                            "span",
                                            { className: e5.H, children: (0, e_.m1)(t, eG.default, eP.A, !0) },
                                            t.id,
                                        ),
                                }),
                            }),
                            n.map((e) =>
                                e.type === eA.NH1.CHANNEL_FOLLOWER
                                    ? (0, l.jsx)(
                                          eF,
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
                                          e2,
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
var e3 = n(710135);
function e6(e) {
    let { application: t, guild: n, integration: i, ...s } = e,
        a = (0, L.iD)(n.id, t.id);
    function r() {
        M.A.disableIntegration(n.id, i.id).catch(() => {
            w.A.show({ title: $.intl.string($.t.wYqMmI), body: $.intl.string($.t.A4Mnst) });
        });
    }
    return null != a
        ? (0, l.jsx)(R.VI, { ...s, app: a, onPlainConfirm: r })
        : (0, l.jsx)(N.u, {
              ...s,
              title: $.intl.formatToPlainString($.t["rL9d/1"], { applicationName: t.name }),
              subtitle: $.intl.format($.t.FGE8ya, { applicationName: t.name }),
              confirmText: $.intl.string($.t.ebGf4m),
              onConfirm: r,
          });
}
function e7(e) {
    let {
            guild: t,
            applicationIntegration: n,
            selectableWebhookChannels: i,
            editedWebhook: a,
            errors: r,
            canNavigate: c,
        } = e,
        { application: d, integration: u, webhooks: m } = n,
        h = (0, o.bG)([b.A], () => b.A.can(eA.xBc.MANAGE_ROLES, t), [t]),
        x = (0, o.bG)(
            [b.A],
            () => null != t && null != d && (null == d.bot || b.A.canManageUser(eA.xBc.MANAGE_GUILD, d.bot.id, t)),
            [d, t],
        ),
        A = (0, o.bG)([b.A], () => b.A.can(eA.xBc.MANAGE_WEBHOOKS, t), [t]),
        p = s.useCallback(() => {
            c() && (0, v.qf)((e) => (0, l.jsx)(e6, { guild: t, application: d, integration: u, ...e }));
        }, [d, c, t, u]),
        f = s.useMemo(() => {
            let e = [
                {
                    icon: C.ClockIcon,
                    text: $.intl.formatToPlainString($.t.gcdJ8J, { timestamp: eu.default.extractTimestamp(u.id) }),
                },
            ];
            return (
                null != u.user &&
                    e.push({
                        icon: E.UserIcon,
                        text: $.intl.formatToPlainString($.t.qE7oqs, { user: em.Ay.getUserTag(u.user) }),
                    }),
                e
            );
        }, [u.id, u.user]),
        j = s.useMemo(
            () =>
                eh(d, u)
                    ? (0, l.jsx)(eM, { guild: t, applicationIntegration: n })
                    : (0, l.jsx)(I.Z, {
                          className: e3.aM,
                          editable: !0,
                          children: (0, l.jsx)(T.E, {
                              color: "text-muted",
                              variant: "body-sm/normal",
                              children: $.intl.string($.t.pfLnza),
                          }),
                      }),
            [d, n, t, u],
        );
    return (0, l.jsxs)(l.Fragment, {
        children: [
            (0, l.jsx)(eN, {
                name: d.name,
                imageSrc: ed.Ay.getApplicationIconURL({ id: d.id, icon: d.icon, size: 32 }),
                details: f,
                isHeader: !0,
            }),
            d?.description != null ? (0, l.jsx)(ec.A, { userBio: d.description, className: e3.ux }) : null,
            h ? (0, l.jsx)(er, { application: d, canNavigate: c, guildId: t.id, hasCommandsScope: ex(u) }) : null,
            (0, l.jsx)(y.c, { className: e3.zN }),
            null != d.bot
                ? (0, l.jsxs)("div", {
                      className: e3.uW,
                      children: [
                          (0, l.jsx)(U, {
                              icon: (0, l.jsx)(S.RobotIcon, { size: "xs", color: "currentColor" }),
                              title: $.intl.string($.t.AOdOYr),
                          }),
                          j,
                      ],
                  })
                : null,
            (0, l.jsxs)("div", {
                className: e3.uW,
                children: [
                    (0, l.jsx)(U, {
                        icon: (0, l.jsx)(k.WebhookIcon, { size: "md", color: "currentColor" }),
                        title: $.intl.string($.t["t9ZX/I"]),
                    }),
                    m.length > 0
                        ? (0, l.jsx)(e8, {
                              webhooks: m,
                              editedWebhook: a,
                              selectableWebhookChannels: i,
                              errors: r,
                              canNavigate: c,
                          })
                        : (0, l.jsx)(I.Z, {
                              className: e3.aM,
                              editable: !0,
                              children: (0, l.jsx)(T.E, {
                                  color: "text-muted",
                                  variant: "body-sm/normal",
                                  children: A ? $.intl.string($.t.ahPd2Y) : $.intl.string($.t.axqYMl),
                              }),
                          }),
                ],
            }),
            (0, l.jsx)(y.c, { className: e3.zN }),
            (0, l.jsxs)(g.A, {
                className: e3.uW,
                justify: g.A.Justify.BETWEEN,
                align: g.A.Align.CENTER,
                children: [
                    (0, l.jsx)(T.E, {
                        color: "text-default",
                        variant: "body-sm/normal",
                        children: x ? $.intl.string($.t.hdneL4) : $.intl.string($.t.xRCMqx),
                    }),
                    (0, l.jsx)(g.A.Child, {
                        grow: 0,
                        shrink: 0,
                        children: (0, l.jsx)(O.$, {
                            variant: "critical-primary",
                            size: "sm",
                            text: $.intl.string($.t.ebGf4m),
                            disabled: !x,
                            onClick: p,
                        }),
                    }),
                ],
            }),
        ],
    });
}
var e4 = n(573648);
(n(323874), n(14289), n(35956));
var e9 = n(536637),
    te = n.n(e9),
    tt = n(788373),
    tn =
        (((i = {})[(i.ONE_DAY = 1)] = "ONE_DAY"),
        (i[(i.THREE_DAYS = 3)] = "THREE_DAYS"),
        (i[(i.SEVEN_DAYS = 7)] = "SEVEN_DAYS"),
        (i[(i.FOURTEEN_DAYS = 14)] = "FOURTEEN_DAYS"),
        (i[(i.THIRTY_DAYS = 30)] = "THIRTY_DAYS"),
        i),
    ti = n(125744),
    tl = n(139033),
    ts = n(408278),
    ta = n(663417),
    tr = n(150934),
    to = n(28863),
    tc = n(143133),
    td = n(121681),
    tu = n(351906),
    tm = n(664490),
    tg = n(445884),
    th = n(221851);
function tx(e) {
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
        p = (0, o.bG)([tu.A], () => tu.A.hidePersonalInformation),
        f = (0, o.bG)([b.A], () => b.A.can(eA.xBc.KICK_MEMBERS, n)),
        j = s.useCallback(() => {
            (A(!0), h(i));
        }, [i, h]),
        N = s.useCallback(() => {
            if (!i.syncing)
                if (f || i.expire_behavior !== tt.F.KICK) {
                    let e =
                        i.expire_behavior === tt.F.REMOVE_ROLE
                            ? $.intl.string($.t["6kpw4i"])
                            : $.intl.string($.t.fQUQIJ);
                    (0, eW.A)({
                        title: $.intl.string($.t.emx3lN),
                        subtitle: i.type === ti.s.YOUTUBE ? $.intl.string($.t.anKQWU) : $.intl.string($.t["BW/xtn"]),
                        confirmText: e,
                        onConfirm: () => m(i),
                        variant: "critical",
                    });
                } else
                    (0, tl.A)({
                        title: $.intl.string($.t.emx3lN),
                        subtitle: i.type === ti.s.YOUTUBE ? $.intl.string($.t.pDCiEf) : $.intl.string($.t.sQqHFk),
                    });
        }, [i, m, f]),
        v = s.useCallback(() => {
            M.A.syncIntegration(n.id, i.id);
        }, [n.id, i.id]),
        E = s.useCallback(() => {
            null != i.role_id && (M.A.setSection(eA.BEX.ROLES), M.A.selectRole(i.role_id));
        }, [i.role_id]),
        {
            serviceName: S,
            channelURL: k,
            expireBehaviorLabel: w,
            syncLabel: L,
            subscribersText: R,
        } = s.useMemo(() => {
            let e = e4.A.get(i.type)?.getPlatformUserUrl?.({ id: i.account.id, name: i.account.name }) ?? "";
            switch (i.type) {
                case ti.s.YOUTUBE:
                    return {
                        serviceName: $.intl.string($.t.aS6cK4),
                        expireBehaviorLabel: $.intl.string($.t.A5MiqO),
                        syncLabel: $.intl.string($.t["7vHKVe"]),
                        subscribersText: $.intl.formatToPlainString($.t["7lNtce"], {
                            subscribers: i.subscriber_count ?? 0,
                        }),
                        channelURL: e,
                    };
                case ti.s.TWITCH:
                default:
                    return {
                        serviceName: $.intl.string($.t.q4pBG3),
                        expireBehaviorLabel: $.intl.string($.t["S/WCrG"]),
                        syncLabel: $.intl.string($.t["0jbPK4"]),
                        subscribersText: $.intl.formatToPlainString($.t.RdUTrl, {
                            subscribers: i.subscriber_count ?? 0,
                        }),
                        channelURL: e,
                    };
            }
        }, [i.account, i.subscriber_count, i.type]),
        _ = (0, o.bG)([ew.A], () => (null != i.role_id ? ew.A.getRole(n.id, i.role_id) : void 0)),
        { roleLink: P, syncDescriptionText: W } = s.useMemo(() => {
            let e;
            e = null != _ ? (0, l.jsx)(to.Anchor, { onClick: E, children: _.name }) : $.intl.string($.t.PoWNfe);
            let t = e4.A.get(i.type);
            return {
                roleLink: e,
                syncDescriptionText:
                    i.revoked && null != t
                        ? $.intl.formatToPlainString($.t.G16Wji, { user: i.user, platformName: t.name })
                        : $.intl.formatToPlainString($.t.unl3AP, { datetime: te()(i.synced_at).calendar() }),
            };
        }, [_, E, i.revoked, i.synced_at, i.type, i.user]),
        U = (0, o.bG)([ew.A], () => ew.A.getSortedRoles(n.id)),
        B = s.useMemo(() => {
            let e = td.Ay.getGuildEmoji(n.id),
                t = U.filter((e) => null != e.tags && e.tags.integration_id === i.id).map((e) => e.id);
            return i.enable_emoticons
                ? e
                      .filter((e) => null != i.role_id && e?.roles.some((e) => t.includes(e)))
                      .sort((e, t) => e.name.localeCompare(t.name))
                : [];
        }, [n.id, U, i.enable_emoticons, i.id, i.role_id]);
    if (
        (s.useEffect(() => {
            a?.id === i.id && a?.enabled === !0 && A(!1);
        }, [a, i.id]),
        i.enabled && null != i.user)
    )
        t = [
            {
                icon: C.ClockIcon,
                text: p
                    ? $.intl.formatToPlainString($.t.gcdJ8J, { timestamp: eu.default.extractTimestamp(i.id) })
                    : $.intl.formatToPlainString($.t.Nu9sat, {
                          user: null != i.user ? new ek.A(i.user).tag : null,
                          timestamp: eu.default.extractTimestamp(i.id),
                      }),
            },
        ];
    else {
        let e = new URL(k);
        t = [
            {
                text: $.intl.format($.t.BegylZ, {
                    serviceName: S,
                    accountUrl: k,
                    accountUrlText: e.hostname + e.pathname,
                }),
            },
        ];
    }
    let D = (0, l.jsxs)(g.A, {
            className: tg.wx,
            align: g.A.Align.CENTER,
            children: [
                (0, l.jsx)(eN, { name: `${i.name}`, detailsClassName: tg.h_, details: t }),
                i.enabled
                    ? (0, l.jsx)(g.A.Child, {
                          shrink: 0,
                          grow: 0,
                          children: (0, l.jsx)(ez.A, { className: tg.eO, expanded: r && !x, "aria-hidden": !0 }),
                      })
                    : (0, l.jsx)(g.A.Child, {
                          shrink: 0,
                          grow: 0,
                          children: x
                              ? (0, l.jsx)(ts.K, {
                                    variant: "primary",
                                    size: "sm",
                                    disabled: !0,
                                    icon: ta.RefreshIcon,
                                    "aria-label": $.intl.string($.t["7sCN8m"]),
                                })
                              : (0, l.jsx)(O.$, {
                                    variant: "primary",
                                    size: "sm",
                                    onClick: j,
                                    text: $.intl.string($.t["7sCN8m"]),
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
                className: tg.rf,
                direction: g.A.Direction.VERTICAL,
                children: [
                    (0, l.jsx)(y.c, { className: tg.fV }),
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
                                            className: th.QB,
                                            children: $.intl.string($.t.eBtNBa),
                                        }),
                                        (0, l.jsx)(T.E, {
                                            className: tg.RZ,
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
                                            className: th.QB,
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
                                                    ? (0, l.jsx)(ts.K, {
                                                          size: "sm",
                                                          variant: "primary",
                                                          icon: ta.RefreshIcon,
                                                          "aria-label": $.intl.string($.t.BkuOO6),
                                                          disabled: !0,
                                                      })
                                                    : (0, l.jsx)(O.$, {
                                                          size: "sm",
                                                          variant: "primary",
                                                          text: $.intl.string($.t.BkuOO6),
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
                        descriptionText: W,
                        roleLink: P,
                        onSync: v,
                    }),
                    (0, l.jsx)(y.c, { className: tg.W7 }),
                    (function (e) {
                        let { integration: t, labelText: n, onBehaviorChange: i, onGracePeriodChange: s } = e;
                        return (0, l.jsxs)(g.A, {
                            children: [
                                (0, l.jsx)(g.A.Child, {
                                    basis: "50%",
                                    children: (0, l.jsx)(eD.l, {
                                        selectionMode: "single",
                                        label: n,
                                        placeholder: n,
                                        value: `${t.expire_behavior}`,
                                        options: [
                                            {
                                                id: "remove-role",
                                                value: tt.F.REMOVE_ROLE.toString(),
                                                label: $.intl.string((0, tc.dU)($.t["6kpw4i"], tm.default.mqspLf)),
                                            },
                                            {
                                                id: "kick",
                                                value: tt.F.KICK.toString(),
                                                label: $.intl.string($.t.fQUQIJ),
                                            },
                                        ],
                                        disabled: t.syncing,
                                        onSelectionChange: (e) => i(parseInt(e)),
                                    }),
                                }),
                                (0, l.jsx)(g.A.Child, {
                                    basis: "50%",
                                    children: (0, l.jsx)(eD.l, {
                                        selectionMode: "single",
                                        label: $.intl.string($.t.uiXMow),
                                        placeholder: $.intl.string($.t.uiXMow),
                                        maxOptionsVisible: 5,
                                        value: `${t.expire_grace_period}`,
                                        options: Object.values(tn)
                                            .filter(Number.isInteger)
                                            .map((e) => ({
                                                id: `${e}`,
                                                value: `${e}`,
                                                label: $.intl.formatToPlainString($.t.eGjmy5, { days: e }),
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
                        a.expire_behavior === tt.F.KICK &&
                        (0, l.jsx)(T.E, {
                            className: tg.Ce,
                            color: "text-feedback-critical",
                            variant: "body-sm/normal",
                            children: $.intl.string($.t.mThMlB),
                        }),
                    i.type === ti.s.TWITCH
                        ? (function (e) {
                              let { integration: t, emojis: n, onToggle: i } = e;
                              return (0, l.jsxs)(g.A, {
                                  direction: g.A.Direction.VERTICAL,
                                  children: [
                                      (0, l.jsx)("div", {
                                          className: G()(th.QX, th.QB),
                                          children: (0, l.jsx)(tr.S, {
                                              checked: !!t.enable_emoticons,
                                              disabled: t.syncing,
                                              onChange: (e) => i(e),
                                              label: $.intl.string($.t["7r4OKg"]),
                                          }),
                                      }),
                                      (0, l.jsx)(g.A, {
                                          wrap: g.A.Wrap.WRAP,
                                          className: tg.__invalid_twitchEmojis,
                                          children: n.map((e, t) =>
                                              (0, l.jsx)(
                                                  eb.m,
                                                  {
                                                      text: e.name,
                                                      children: (0, l.jsx)(
                                                          "img",
                                                          {
                                                              alt: $.intl.formatToPlainString($.t.n6ZZn4, {
                                                                  name: e.name,
                                                              }),
                                                              draggable: !1,
                                                              className: G()(tg.Zg, "emoji", "jumboable"),
                                                              src: ed.Ay.getEmojiURL({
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
                    (0, l.jsx)(y.c, { className: tg.Bd }),
                    (0, l.jsx)(g.A, {
                        children: (0, l.jsx)(O.$, {
                            size: "sm",
                            variant: "critical-secondary",
                            text: $.intl.string($.t.M6q6eX),
                            onClick: N,
                        }),
                    }),
                ],
            })),
        (0, l.jsx)(I.Z, {
            editable: !0,
            className: tg.Nr,
            children: (0, l.jsxs)(g.A, {
                direction: g.A.Direction.VERTICAL,
                children: [
                    i.enabled
                        ? (0, l.jsx)(Q.D, { className: tg._S, "aria-expanded": r && !x, onClick: d, children: D })
                        : D,
                    H,
                ],
            }),
        })
    );
}
var tA = n(260294);
function tp(e) {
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
        g = e4.A.get(a),
        h = s.useCallback(
            async (e) => {
                m() && (await M.A.enableIntegration(i.id, e.type, e.id), u.A.startEditingIntegration(e.id));
            },
            [m, i.id],
        ),
        x = s.useCallback(
            (e) => {
                m() && (e.id === n?.id && u.A.stopEditingIntegration(), M.A.disableIntegration(i.id, e.id));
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
            (0, l.jsx)(eN, {
                name: r,
                icon: g?.icon.whiteSVG,
                iconBackgroundColor: g?.color,
                iconClassName: tA.tV,
                description: o,
                isHeader: !0,
            }),
            (0, l.jsx)(y.c, { className: tA.zN }),
            "message" in d &&
                (0, l.jsx)(T.E, {
                    className: tA.kc,
                    color: "text-feedback-critical",
                    variant: "body-sm/normal",
                    children: d.message,
                }),
            t.map((e) =>
                (0, l.jsx)(
                    tx,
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
            (0, l.jsx)(T.E, { className: tA.BK, color: "text-muted", variant: "body-sm/normal", children: c }),
        ],
    });
}
var tb = n(462887),
    tf = n(736653),
    tj = n(945235);
function tN(e) {
    var t;
    let n,
        { followedChannelWebhooks: i, editedWebhook: s, selectableWebhookChannels: a, errors: r, canNavigate: o } = e,
        d = (0, tf.Ay)();
    return (0, l.jsxs)("div", {
        children: [
            (0, l.jsx)(T.E, {
                variant: "body-sm/normal",
                children: $.intl.format($.t["5u+aV1"], {
                    helpdeskArticle: j.A.getArticleURL(eA.MVz.CHANNEL_FOLLOWING),
                }),
            }),
            (0, l.jsx)(y.c, { className: tj.zN }),
            i.length > 0
                ? (0, l.jsx)(e8, {
                      webhooks: i,
                      editedWebhook: s,
                      selectableWebhookChannels: a,
                      errors: r,
                      canNavigate: o,
                  })
                : ((t = () => open(j.A.getArticleURL(eA.MVz.CHANNEL_FOLLOWING))),
                  (n = (0, tb.M)(d) ? "/assets/a29cabf3e1357986.svg" : "/assets/c733a28e6fcba3ef.svg"),
                  (0, l.jsxs)(g.A, {
                      direction: g.A.Direction.VERTICAL,
                      align: g.A.Align.CENTER,
                      children: [
                          (0, l.jsx)("img", { alt: "", src: n, className: tj.QT }),
                          (0, l.jsx)(c.D, { variant: "heading-sm/semibold", children: $.intl.string($.t.gzuVH0) }),
                          (0, l.jsx)("div", {
                              "data-button-hoisted-classname-wrapper": !0,
                              className: tj.nM,
                              children: (0, l.jsx)(O.$, {
                                  variant: "primary",
                                  text: $.intl.string($.t["ZwSt+T"]),
                                  onClick: t,
                              }),
                          }),
                      ],
                  })),
        ],
    });
}
var tv = n(22231),
    tC = n(429913),
    tE = n(713654),
    tI = n(769015),
    tT = n(887501),
    ty = n(514810),
    tS = n(43105),
    tk = n(431527),
    tO = n(320448),
    tw = n(149468),
    tL = n(264322),
    tR = n(129230),
    tM = n(320426),
    t_ = n(187679);
function tP(e) {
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
            canShowMigrationTooltip: v,
            trailing: C,
        } = e,
        [E, y] = s.useState(!1),
        w = v && !N && !E && void 0 !== j && null != h,
        L = s.useRef(null),
        R = s.useRef(null),
        M =
            null == x || null == f
                ? null
                : b
                  ? (0, l.jsxs)(ep.B, {
                        direction: "horizontal",
                        fullWidth: !1,
                        align: "center",
                        ref: R,
                        children: [
                            (0, l.jsx)(T.E, { variant: "body-sm/normal", children: x }),
                            (0, l.jsx)(tO.ChevronSmallRightIcon, {
                                size: "custom",
                                color: "currentColor",
                                width: 10,
                                height: 10,
                                className: t_.OW,
                            }),
                        ],
                    })
                  : (0, l.jsx)(O.$, { size: "sm", buttonRef: L, disabled: p, onClick: f, text: x });
    s.useEffect(() => {
        w &&
            tR.default.track(eA.HAw.COMMANDS_MIGRATION_TOOLTIP_VIEWED, {
                ...(0, tw.H$)(j),
                application_id: h?.application.id,
                location: "overview",
            });
    }, [j, h?.application.id, w]);
    let P =
            w && (null != R.current || null != L.current)
                ? (0, l.jsx)(tS.A, {
                      targetElementRef: b ? R : L,
                      title: $.intl.string($.t.ufFDiC),
                      body: $.intl.string($.t.TyMJwC),
                      onRequestClose: () => {
                          (y(!0), tM.A.dismissOverviewTooltip(j, h.integration));
                      },
                      position: "bottom",
                      align: "center",
                      caretConfig: { align: "center" },
                  })
                : null,
        W = (0, o.yK)([A.A], () =>
            null != h && null != j ? (A.A.getApplicationEntitlementsForGuild(h.application.id, j) ?? []) : [],
        ),
        U = (0, tL.ON)(j, !0),
        B =
            null != h &&
            ((t = h.application),
            (n = h.integration),
            (i = U.result?.sections),
            ex(n) && Object.keys(i?.[t.id]?.commands ?? {}).length > 0),
        D = (0, l.jsxs)(ep.B, {
            direction: "horizontal",
            align: "center",
            children: [
                (0, l.jsx)(eN, {
                    name: a,
                    icon: r,
                    imageSrc: c,
                    iconBackgroundColor: d,
                    iconClassName: u,
                    iconWrapperClassName: m,
                    details: g,
                    isPremium: W.length > 0,
                    children: (function (e, t) {
                        if (null == e) return null;
                        let n = [],
                            { application: i, integration: s, webhooks: a } = e;
                        return (
                            eh(i, s) &&
                                n.push({
                                    id: "bot",
                                    label: new ek.A(i.bot).isVerifiedBot()
                                        ? $.intl.string($.t.xxcTGy)
                                        : $.intl.string($.t.AOdOYr),
                                    icon: S.RobotIcon,
                                }),
                            a.length > 0 &&
                                n.push({
                                    id: "webhooks",
                                    label: $.intl.formatToPlainString($.t["6HqDfT"], { count: a.length }),
                                    icon: k.WebhookIcon,
                                }),
                            t && n.push({ id: "commands", label: $.intl.string($.t["0hKkS+"]), icon: _.SlashBoxIcon }),
                            (0, l.jsx)(ep.B, {
                                direction: "horizontal",
                                gap: 4,
                                children: (0, l.jsx)(tk.C, {
                                    label: $.intl.string($.t.G8u3Jf),
                                    layout: "inline",
                                    items: n,
                                }),
                            })
                        );
                    })(h, B),
                }),
                P,
                M,
                C,
            ],
        });
    return b
        ? (0, l.jsx)(Q.D, {
              onClick: () => {
                  (v && null != j && null != h && tM.A.dismissOverviewTooltip(j, h.integration), f?.());
              },
              children: (0, l.jsx)(I.Z, { editable: !0, className: G()(t_.Nr, t_.vk), children: D }),
          })
        : (0, l.jsx)(I.Z, { editable: !0, className: t_.Nr, children: D });
}
function tG(e) {
    let { channel: t, application: i, showApplicationImage: a, ...r } = e,
        o = (0, ty.N)(t),
        c = s.useCallback(
            () =>
                (0, v.mM)(async () => {
                    let { default: e } = await Promise.all([n.e(243486), n.e(922297), n.e(754456), n.e(48057)]).then(
                        n.bind(n, 513440),
                    );
                    return (n) => (0, l.jsx)(e, { ...n, channel: t, application: i });
                }),
            [i, t],
        ),
        d = a ? (i.getIconURL(48) ?? ed.vI["0"]) : void 0;
    return (0, l.jsx)(tP, { imageSrc: d, onButtonClick: c, details: null != o ? [{ text: o }] : void 0, ...r });
}
var tW = n(577020);
function tU(e) {
    let { applicationId: t, channels: n } = e,
        i = (0, tC.h)(t);
    return 0 === n.length || null == i
        ? null
        : (0, l.jsxs)("div", {
              className: tW.kF,
              children: [
                  (0, l.jsxs)("div", {
                      className: tW.wx,
                      children: [
                          (0, l.jsx)(tI.A, { game: i, size: tI.M.XSMALL }),
                          (0, l.jsx)(c.D, { variant: "heading-sm/semibold", children: i?.name }),
                      ],
                  }),
                  n.map((e) => {
                      let t, n;
                      return (0, l.jsx)(
                          tG,
                          {
                              channel: e,
                              application: i,
                              name:
                                  ((t = (0, e_.m1)(e, eG.default, eP.A)),
                                  null == (n = e.linkedLobby?.lobby_name)
                                      ? t
                                      : (0, l.jsx)(T.E, {
                                            tag: "span",
                                            variant: "heading-sm/medium",
                                            color: "text-subtle",
                                            children: $.intl.format($.t.enMskr, {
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
                              icon: (0, tE.gU)(e) ?? void 0,
                              iconWrapperClassName: tW.N3,
                              hasNextSection: !0,
                              trailing: (0, l.jsx)(tv.PencilIcon, { size: "xs" }),
                          },
                          e.id,
                      );
                  }),
              ],
          });
}
function tB(e) {
    let { guild: t } = e;
    s.useEffect(() => () => M.A.clearReturnTo(), []);
    let n = (0, tT.A)(t.id),
        i = r().groupBy(n, (e) => e.linkedLobby?.application_id),
        a = Object.keys(i);
    return (
        s.useEffect(() => {
            0 === n.length && u.A.setSection(eA.wLn.OVERVIEW);
        }, [n]),
        (0, l.jsxs)("div", {
            children: [
                (0, l.jsx)(T.E, {
                    variant: "body-sm/normal",
                    children: $.intl.format($.t["9gsSLu"], {
                        helpdeskArticle: j.A.getArticleURL(eA.MVz.LINKED_LOBBIES),
                    }),
                }),
                (0, l.jsx)(y.c, { className: tW.zN }),
                a.map((e) => (0, l.jsx)(tU, { applicationId: e, channels: i[e] }, e)),
            ],
        })
    );
}
var tD = n(62617);
function tH(e) {
    let { alt: t, ariaLabel: n, ariaHidden: i, role: a, width: r, height: o, className: c, style: d } = e,
        u = s.useMemo(
            () => (0, tD.H)({ width: r, height: o, intrinsicWidth: 288, intrinsicHeight: 162, style: d }),
            [r, o, d],
        );
    return (0, l.jsx)("img", {
        style: u,
        src: "https://cdn.discordapp.com/assets/content/21f7110f79ffef19fffd9358370afbf23891b43abf872f3c8e77ccc59807b058.svg",
        className: (0, tD.Z)(c),
        alt: t,
        "aria-label": n,
        "aria-hidden": i,
        role: a ?? "img",
    });
}
tH.asset = { kind: "illustration", width: 288, height: 162 };
var tV = n(881636),
    tz = n(184940),
    tK = n(289873),
    tF = n(398590),
    tY = n(587895),
    tq = n(945810),
    tQ = n(499466),
    tZ = n(537129),
    tJ = n(837057),
    tX = n(310419),
    t$ = n(526132),
    t0 = n(95701),
    t1 = n(417869),
    t2 = n(91871),
    t5 = n.n(t2),
    t8 = n(381616),
    t3 = n(488995),
    t6 = n(215380),
    t7 = n(638594);
function t4(e) {
    let { query: t, setQuery: n } = e,
        i = s.useCallback(
            (e) => {
                n(e);
            },
            [n],
        );
    return (0, l.jsx)("div", {
        className: t7.MT,
        children: (0, l.jsx)(V.I, {
            query: t,
            onChange: i,
            onClear: function () {
                return n("");
            },
            placeholder: $.intl.string($.t["5prvKe"]),
            "aria-label": $.intl.string($.t["5prvKe"]),
        }),
    });
}
function t9(e) {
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
        S,
        O,
        w,
        L,
        R,
        M,
        {
            guild: _,
            channel: P,
            applicationIntegrations: G,
            builtInIntegrations: W,
            customWebhooks: U,
            followedChannelWebhooks: B,
            isLoadingWebhooks: D,
            canCreateWebhook: H,
            onManageBuiltIn: V,
            onManageCustomWebhooks: z,
            onManageFollowedChannels: K,
            onManageApplication: F,
            onManageLobbiesLinked: Y,
        } = e,
        q = (0, tf.Ay)(),
        [Q, Z] = s.useState(""),
        { isFetchingConnections: J, accounts: X } = (0, o.cf)(
            [t1.A],
            () => ({ isFetchingConnections: t1.A.isFetching(), accounts: t1.A.getAccounts() }),
            [],
        ),
        { canManageWebhooks: ee, canManageGuild: et } = (0, o.cf)(
            [b.A],
            () => ({
                canManageWebhooks:
                    (null != _ && b.A.can(eA.xBc.MANAGE_WEBHOOKS, _)) ||
                    (null != P && b.A.can(eA.xBc.MANAGE_WEBHOOKS, P)),
                canManageGuild: null != _ && null == P && b.A.can(eA.xBc.MANAGE_GUILD, _),
            }),
            [_, P],
        ),
        en = (0, t$.e)(P),
        ei = (0, tC.h)(P?.linkedLobby?.application_id),
        el = (0, tT.A)(_?.id),
        {
            availableTwitchIntegrations: es,
            availableYoutubeIntegrations: ea,
            guildTwitchIntegrations: er,
            guildYoutubeIntegrations: eo,
        } = s.useMemo(
            () => ({
                availableTwitchIntegrations: W.twitch?.length ?? 0,
                availableYoutubeIntegrations: W.youtube?.length ?? 0,
                guildTwitchIntegrations: W.twitch?.filter((e) => e.enabled).length ?? 0,
                guildYoutubeIntegrations: W.youtube?.filter((e) => e.enabled).length ?? 0,
            }),
            [W.twitch, W.youtube],
        ),
        { showTwitchCard: ec, showYoutubeCard: eg } = s.useMemo(() => {
            if (J || !et) return { showTwitchCard: !1, showYoutubeCard: !1 };
            let e = _?.features.has(eA.GuildFeatures.COMMUNITY),
                t = X.filter((e) => e.type === eA.fg2.TWITCH).length > 0,
                n = X.filter((e) => e.type === eA.fg2.YOUTUBE).length > 0;
            return { showTwitchCard: es > 0 || (!t && e), showYoutubeCard: ea > 0 || (!n && e) };
        }, [J, et, _, X, es, ea]),
        eh = Object.values(G).length,
        ex =
            ((t = _?.id),
            (d = (et ? Object.keys(G) : []).join(",")),
            (u = (0, o.bG)([tq.Bt], () => null != t && (0, tQ.cx)(t, "ConjureServerApplicationIds"), [t])),
            s.useEffect(() => {
                if (u && "" !== d) for (let e of d.split(",")) (0, tZ.A)(e);
            }, [u, d]),
            (0, o.yK)(
                [tY.A],
                () =>
                    u && "" !== d ? d.split(",").filter((e) => tY.A.getApplication(e)?.conjureProjectId != null) : [],
                [u, d],
            )),
        ep = ex.length,
        eb = s.useMemo(() => {
            var e;
            let t;
            return (
                (e = Object.values(G)),
                "" === (t = Q.trim().toLowerCase())
                    ? [...e]
                    : e.filter((e) => {
                          let { application: n } = e;
                          return (
                              n.id === t ||
                              t5()(t, n.name.toLowerCase()) ||
                              (null != n.bot && t5()(t, n.bot.username.toLowerCase()))
                          );
                      })
            );
        }, [G, Q]),
        ef = (0, o.bG)(
            [t8.A],
            () => {
                if (null != _) return eb.find((e) => t8.A.canShowOverviewTooltip(_.id, e.integration.id));
            },
            [eb, _],
        ),
        ej = s.useMemo(
            () => (void 0 !== ef ? [ef, ...eb.filter((e) => e.integration.id !== ef.integration.id)] : eb),
            [eb, ef],
        ),
        eN = (0, v.re)(v.DX),
        [ev, eC] = s.useState(!1),
        eE = s.useRef(0);
    function eI() {
        (eC(!0),
            clearTimeout(eE.current),
            (eE.current = setTimeout(() => {
                eC(!1);
            }, 200)));
    }
    function eT(e) {
        return e.map((e) => {
            let t = !eN && e.integration.id === ef?.integration.id;
            return (function (e, t, n, i, s) {
                let a,
                    { application: r, integration: o } = t,
                    c = [
                        {
                            icon: C.ClockIcon,
                            text:
                                ((a = eu.default.extractTimestamp(o.id)),
                                null != o.user
                                    ? $.intl.formatToPlainString($.t.Nu9sat, {
                                          timestamp: a,
                                          user: em.Ay.getUserTag(o.user),
                                      })
                                    : $.intl.formatToPlainString($.t.gcdJ8J, { timestamp: a })),
                        },
                    ];
                return (0, l.jsx)(
                    tP,
                    {
                        name: r.name,
                        imageSrc: ed.Ay.getApplicationIconURL({ id: r.id, icon: r.icon, size: 48 }),
                        integration: t,
                        buttonText: $.intl.string($.t["Z/qRnM"]),
                        hasNextSection: !0,
                        onButtonClick: () => {
                            (n(r.id),
                                tR.default.track(eA.HAw.APP_MANAGE_CTA_CLICKED, {
                                    application_id: r.id,
                                    guild_id: e?.id,
                                    is_admin: null != e ? b.A.can(eA.xBc.ADMINISTRATOR, e) : void 0,
                                }));
                        },
                        details: c,
                        guildId: e?.id,
                        isScrolling: i,
                        canShowMigrationTooltip: s,
                    },
                    `integration-${o.id}`,
                );
            })(_, e, F, ev, t);
        });
    }
    function ey(e) {
        let { application: t } = e;
        return ex.includes(t.id);
    }
    s.useEffect(() => (window.addEventListener("scroll", eI, !0), () => window.removeEventListener("scroll", eI)));
    let eS = eT(ej.filter(ey)),
        ek = eT(ej.filter((e) => !ey(e))),
        eO = ek;
    0 === ek.length &&
        et &&
        ((n = _?.id),
        (h = (0, tb.M)(q) ? "/assets/35c8990288849b40.svg" : "/assets/9d2bd46b521600c7.svg"),
        (x = (0, l.jsxs)(g.A, {
            direction: g.A.Direction.VERTICAL,
            align: g.A.Align.CENTER,
            className: t7.Kl,
            children: [
                (0, l.jsx)("img", { alt: "", src: h, className: t7.s1 }),
                (0, l.jsx)(I.Z, {
                    editable: !0,
                    className: t7.$N,
                    children: (0, l.jsx)(T.E, {
                        color: "text-muted",
                        variant: "body-sm/normal",
                        children: $.intl.string($.t.EVWFNr),
                    }),
                }),
            ],
        })),
        (A = (0, l.jsx)(I.Z, {
            editable: !0,
            className: t7.$N,
            children: (0, l.jsxs)("div", {
                className: t7.q6,
                children: [
                    (0, l.jsx)(tH, { alt: "", ariaHidden: !0, height: 140, className: t7.QT }),
                    (0, l.jsx)(c.D, {
                        color: "text-default",
                        variant: "heading-xl/semibold",
                        children: $.intl.string($.t.nQQeFM),
                    }),
                    (0, l.jsx)(T.E, {
                        color: "text-default",
                        variant: "body-sm/normal",
                        children: $.intl.format($.t.snvKU3, {
                            handleGoToAppDirectory: function () {
                                ((0, tJ.transitionToGlobalDiscovery)({
                                    tab: t3.GlobalDiscoveryTab.APPS,
                                    newSessionState: {
                                        entrypoint: { name: tX.sW.GUILD_INTEGRATION_SETTINGS },
                                        guildId: n,
                                    },
                                }),
                                    (0, tF.jH)());
                            },
                        }),
                    }),
                ],
            }),
        })),
        (eO = eh > 0 ? x : A));
    let ew = ek.length > 0 || 0 === eS.length,
        eL = eh > 4 ? (0, l.jsx)(t4, { query: Q, setQuery: Z }) : null,
        eR = j.A.getArticleURL(eA.MVz.INTEGRATIONS),
        eM = null != P ? $.t.YV0vh6 : $.t.FnZEJs,
        e_ = [];
    if (ee) {
        let e, t, n, s, r;
        (e_.push(
            ((i = U.length),
            i > 0 ? (t = (0, l.jsx)(tV.ChevronLargeRightIcon, { size: "xs" })) : (e = $.intl.string($.t.lOQqJK)),
            (0, l.jsx)(
                tP,
                {
                    name: $.intl.string($.t.xOg4SP),
                    icon: k.WebhookIcon,
                    buttonText: e,
                    buttonDisabled: !H,
                    trailing: t,
                    onButtonClick: z,
                    hasNextSection: i > 0,
                    details: [{ text: $.intl.formatToPlainString($.t["6HqDfT"], { count: i }) }],
                },
                "webhooks",
            )),
        ),
            (null == P || t0.XD.has(P.type) || B.length > 0) &&
                e_.push(
                    ((a = B.length),
                    a > 0
                        ? ((r = (0, l.jsx)(tV.ChevronLargeRightIcon, { size: "xs" })), (s = K))
                        : ((n = $.intl.string($.t["ZwSt+T"])),
                          (s = () => open(j.A.getArticleURL(eA.MVz.CHANNEL_FOLLOWING)))),
                    (0, l.jsx)(
                        tP,
                        {
                            name: $.intl.string((0, tc.dU)($.t.OrV60r, tm.default.vxD0gq)),
                            icon: tz.ChannelsFollowedIcon,
                            buttonText: n,
                            onButtonClick: s,
                            trailing: r,
                            hasNextSection: a > 0,
                            details: [{ text: $.intl.formatToPlainString($.t.JUNGIZ, { count: a }) }],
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
                tP,
                {
                    name: $.intl.string((0, tc.dU)($.t.tqtDXC, tm.default["0qbdVt"])),
                    icon: ta.RefreshIcon,
                    trailing: (0, l.jsx)(tV.ChevronLargeRightIcon, { size: "xs" }),
                    onButtonClick: Y,
                    hasNextSection: !0,
                    details: [{ text: $.intl.formatToPlainString($.t["puxS4+"], { count: r }) }],
                },
                "channels-syncing",
            )),
        ),
        ec &&
            e_.push(
                ((S = e4.A.get(eA.fg2.TWITCH)),
                es > 0
                    ? ((E = (0, l.jsx)(tV.ChevronLargeRightIcon, { size: "xs" })),
                      (f = $.intl.formatToPlainString($.t.FFpnT8, { count: er })),
                      (N = () => V(eA.fg2.TWITCH)))
                    : ((p = $.intl.string($.t.bkvGkn)),
                      (f = $.intl.string($.t.Qq3X2M)),
                      (N = () => (0, m.A)({ platformType: eA.fg2.TWITCH, location: "Integration Settings" }))),
                (0, l.jsx)(
                    tP,
                    {
                        name: $.intl.string($.t.q4pBG3),
                        icon: S.icon.whiteSVG,
                        iconBackgroundColor: S.color,
                        iconClassName: t7.tV,
                        buttonText: p,
                        onButtonClick: N,
                        trailing: E,
                        hasNextSection: es > 0,
                        details: [{ text: f }],
                    },
                    "integrations-twitch",
                )),
            ),
        eg &&
            e_.push(
                ((M = e4.A.get(eA.fg2.YOUTUBE)),
                ea > 0
                    ? ((R = (0, l.jsx)(tV.ChevronLargeRightIcon, { size: "xs" })),
                      (w = $.intl.formatToPlainString($.t.b2g5vC, { count: eo })),
                      (L = () => V(eA.fg2.YOUTUBE)))
                    : ((O = $.intl.string($.t.xEyQ3X)),
                      (w = $.intl.string($.t.T0ivgQ)),
                      (L = () => (0, m.A)({ platformType: eA.fg2.YOUTUBE, location: "Integration Settings" }))),
                (0, l.jsx)(
                    tP,
                    {
                        name: $.intl.string($.t.aS6cK4),
                        icon: M.icon.whiteSVG,
                        iconBackgroundColor: M.color,
                        iconClassName: t7.tV,
                        buttonText: O,
                        onButtonClick: L,
                        trailing: R,
                        hasNextSection: ea > 0,
                        details: [{ text: w }],
                    },
                    "integrations-youtube",
                )),
            ));
    let eP = null != P && en && null != ei;
    return (0, l.jsxs)(l.Fragment, {
        children: [
            (0, l.jsx)(T.E, { variant: "body-sm/normal", children: $.intl.format(eM, { helpdeskArticle: eR }) }),
            (0, l.jsx)(y.c, { className: t7.yF }),
            D || J || null == _
                ? (0, l.jsx)(tK.y, { className: t7.__invalid_spinner, type: tK.y.Type.SPINNING_CIRCLE })
                : (0, l.jsxs)(l.Fragment, {
                      children: [
                          e_,
                          eP &&
                              (0, l.jsxs)(l.Fragment, {
                                  children: [
                                      e_.length > 0 ? (0, l.jsx)(y.c, { className: t7.yF }) : null,
                                      (0, l.jsx)(c.D, {
                                          variant: "heading-sm/semibold",
                                          className: t7.bV,
                                          children: $.intl.string($.t.oAvIAg),
                                      }),
                                      (0, l.jsx)(tG, {
                                          channel: P,
                                          application: ei,
                                          showApplicationImage: !0,
                                          name: ei.name,
                                          hasNextSection: !0,
                                          iconClassName: t7.d0,
                                          trailing: (0, l.jsx)(tv.PencilIcon, { size: "xs" }),
                                      }),
                                  ],
                              }),
                          et
                              ? (0, l.jsxs)(l.Fragment, {
                                    children: [
                                        e_.length > 0 || eP ? (0, l.jsx)(y.c, { className: t7.yF }) : null,
                                        ep > 0 ? eL : null,
                                        ew
                                            ? (0, l.jsxs)(l.Fragment, {
                                                  children: [
                                                      (0, l.jsx)(c.D, {
                                                          variant: "heading-sm/semibold",
                                                          className: t7.bV,
                                                          children: $.intl.string($.t.pUBKht),
                                                      }),
                                                      ep > 0 ? null : eL,
                                                      eO,
                                                  ],
                                              })
                                            : null,
                                        eS.length > 0
                                            ? (0, l.jsxs)(l.Fragment, {
                                                  children: [
                                                      ew ? (0, l.jsx)(y.c, { className: t7.yF }) : null,
                                                      (0, l.jsx)(c.D, {
                                                          variant: "heading-sm/semibold",
                                                          className: t7.bV,
                                                          children: $.intl.string(t6.default.EPSYTs),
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
var ne = n(964486),
    nt = n(580807);
function nn(e) {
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
            let e = await eV.A.create(n.id, t.id);
            null != e && x(e);
        }
    }, [m, t, n]);
    (0, ne.Ay)(() => {
        0 === a.length && A();
    });
    let p = null !== t;
    return (0, l.jsxs)("div", {
        children: [
            (0, l.jsx)(T.E, {
                variant: "body-sm/normal",
                children: $.intl.format($.t.WL0d0e, {
                    helpdeskArticle: j.A.getArticleURL(eA.MVz.WEBHOOKS),
                    developersArticle: eA.X7G.API_DOCS_WEBHOOKS,
                }),
            }),
            (0, l.jsx)(y.c, { className: nt.zN }),
            a.length > 0
                ? (0, l.jsxs)(l.Fragment, {
                      children: [
                          (0, l.jsx)("div", {
                              "data-button-hoisted-classname-wrapper": !0,
                              className: nt.Tf,
                              children: (0, l.jsx)(O.$, {
                                  variant: "primary",
                                  size: "sm",
                                  text: $.intl.string($.t["nrO/HH"]),
                                  disabled: !p,
                                  onClick: A,
                              }),
                          }),
                          (0, l.jsx)(e8, {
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
                          (0, l.jsx)(c.D, { variant: "heading-sm/semibold", children: $.intl.string($.t.LzmsWl) }),
                          (0, l.jsx)("div", {
                              "data-button-hoisted-classname-wrapper": !0,
                              className: nt.nM,
                              children: (0, l.jsx)(O.$, {
                                  variant: "primary",
                                  text: $.intl.string($.t.lOQqJK),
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
var ni = n(494192);
function nl(e, t) {
    switch (e) {
        case eA.wLn.APPLICATION:
            return t?.application.name ?? "";
        case eA.wLn.OVERVIEW:
            return $.intl.string($.t.s69NLF);
        case eA.wLn.CHANNEL_FOLLOWING:
            return $.intl.string($.t.OrV60r);
        case eA.wLn.TWITCH:
            return $.intl.string($.t.q4pBG3);
        case eA.wLn.WEBHOOKS:
            return $.intl.string($.t.xOg4SP);
        case eA.wLn.YOUTUBE:
            return $.intl.string($.t.aS6cK4);
        case eA.wLn.LOBBIES_LINKED:
            return $.intl.string($.t.tqtDXC);
        default:
            return "";
    }
}
let ns = s.memo(function (e) {
    let {
            section: t,
            onBack: n,
            backLabel: i,
            sectionId: a,
            guild: N,
            channel: v,
            integrations: C,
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
                L.SELECTABLE.map((e) => e.channel).filter((e) => b.A.can(eA.xBc.MANAGE_WEBHOOKS, e)),
                "id",
            ),
        ),
        M = (0, o.cf)([b.A], () =>
            r().keyBy(
                L.VOCAL.map((e) => e.channel).filter((e) => e.isGuildVocal() && b.A.can(eA.xBc.MANAGE_WEBHOOKS, e)),
                "id",
            ),
        ),
        _ = v ?? w,
        P = t === eA.wLn.APPLICATION ? a : null,
        [G, W] = s.useState(1.4),
        U = s.useCallback(
            () =>
                O()
                    ? (f._.dispatch(eA.jej.SHAKE_APP, { duration: 300, intensity: G }),
                      W(Math.min(G + 2, 15)),
                      f._.dispatch(eA.jej.EMPHASIZE_NOTICE),
                      !1)
                    : (W(1.4), !0),
            [O, G],
        ),
        B = s.useCallback((e) => !!U() && (u.A.setSection(e), !0), [U]),
        {
            applicationIntegrations: D,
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
            if (null != C)
                for (let i of C)
                    "discord" === i.type
                        ? null != i.application &&
                          ((e[i.application.id] = { application: i.application, integration: i, webhooks: [] }),
                          i.application.bot?.id !== void 0 && (t[i.application.bot.id] = i.application.id))
                        : (i.type in n || (n[i.type] = []), n[i.type].push(i));
            for (let t of I)
                (t.channel_id in R || t.channel_id in M) &&
                    (null != t.application_id && t.application_id in e
                        ? e[t.application_id].webhooks.push(t)
                        : t.type === eA.NH1.CHANNEL_FOLLOWER
                          ? l.push(t)
                          : i.push(t));
            return {
                applicationIntegrations: e,
                applicationBotIds: t,
                builtInIntegrations: n,
                customWebhooks: i,
                followedChannelWebhooks: l,
            };
        }, [C, R, M, I]);
    (s.useEffect(() => {
        if (!y)
            switch (t) {
                case eA.wLn.TWITCH:
                    null == V[eA.fg2.TWITCH] && u.A.setSection(eA.wLn.OVERVIEW);
                    break;
                case eA.wLn.YOUTUBE:
                    null == V[eA.fg2.YOUTUBE] && u.A.setSection(eA.wLn.OVERVIEW);
                    break;
                case eA.wLn.APPLICATION:
                    (null != P && (P in H || P in D)) || u.A.setSection(eA.wLn.OVERVIEW);
            }
    }, [D, H, V, P, t, y]),
        s.useEffect(() => {
            N?.id == null || (A.A.getEntitlementsForGuildFetchState(N.id) === A.e.NOT_FETCHED && x.f5(N.id));
        }, [N?.id]),
        s.useEffect(
            () => () => {
                u.A.setSection(eA.wLn.OVERVIEW, null);
            },
            [],
        ));
    let F = null;
    switch (t) {
        case eA.wLn.TWITCH:
            null != V[eA.fg2.TWITCH] &&
                (F = (0, l.jsx)(tp, {
                    guild: N,
                    integrations: V[eA.fg2.TWITCH],
                    editedIntegration: E,
                    labelText: $.intl.string($.t.q4pBG3),
                    platformType: eA.fg2.TWITCH,
                    descriptionText: $.intl.string($.t.V9kNqt),
                    helpText: $.intl.format($.t.ro1jEN, {
                        connectAction: () =>
                            (0, m.A)({ platformType: eA.fg2.TWITCH, location: "Integration Settings" }),
                        helpdeskArticle: j.A.getArticleURL(eA.MVz.TWITCH_INTEGRATION),
                    }),
                    errors: k,
                    canNavigate: U,
                }));
            break;
        case eA.wLn.YOUTUBE:
            null != V[eA.fg2.YOUTUBE] &&
                (F = (0, l.jsx)(tp, {
                    guild: N,
                    integrations: V[eA.fg2.YOUTUBE],
                    editedIntegration: E,
                    labelText: $.intl.string($.t.aS6cK4),
                    platformType: eA.fg2.YOUTUBE,
                    descriptionText: $.intl.string($.t["7Tv7JK"]),
                    helpText: $.intl.format($.t["4OSAQ9"], {
                        connectAction: () => (0, m.A)({ platformType: eA.fg2.YOUTUBE }),
                        helpdeskArticle: j.A.getArticleURL(eA.MVz.YOUTUBE_INTEGRATION),
                    }),
                    errors: k,
                    canNavigate: U,
                }));
            break;
        case eA.wLn.APPLICATION:
            let Y = null != P ? (D[H[P]] ?? D[P]) : null;
            null != Y &&
                (F = (0, l.jsx)(e7, {
                    guild: N,
                    applicationIntegration: Y,
                    editedWebhook: T,
                    selectableWebhookChannels: { ...R, ...M },
                    errors: k,
                    canNavigate: U,
                }));
            break;
        case eA.wLn.CHANNEL_FOLLOWING:
            F = (0, l.jsx)(tN, {
                followedChannelWebhooks: K,
                editedWebhook: T,
                selectableWebhookChannels: R,
                canNavigate: U,
                errors: k,
            });
            break;
        case eA.wLn.WEBHOOKS:
            F = (0, l.jsx)(nn, {
                guild: N,
                channel: v,
                customWebhooks: z,
                editedWebhook: T,
                selectableWebhookChannels: { ...R, ...M },
                canNavigate: U,
                refToScroller: S,
                errors: k,
            });
            break;
        case eA.wLn.LOBBIES_LINKED:
            F = (0, l.jsx)(tB, { guild: N });
            break;
        default:
            F = (0, l.jsx)(t9, {
                guild: N,
                channel: v,
                applicationIntegrations: D,
                builtInIntegrations: V,
                customWebhooks: z,
                followedChannelWebhooks: K,
                isLoadingWebhooks: y || null == N,
                canCreateWebhook: null != _,
                onManageCustomWebhooks: () => {
                    u.A.setSection(eA.wLn.WEBHOOKS);
                },
                onManageFollowedChannels: () => {
                    u.A.setSection(eA.wLn.CHANNEL_FOLLOWING);
                },
                onManageApplication: (e) => {
                    u.A.setSection(eA.wLn.APPLICATION, e);
                },
                onManageBuiltIn: (e) => {
                    switch (e) {
                        case eA.fg2.TWITCH:
                            u.A.setSection(eA.wLn.TWITCH);
                            break;
                        case eA.fg2.YOUTUBE:
                            u.A.setSection(eA.wLn.YOUTUBE);
                    }
                },
                onManageLobbiesLinked: () => {
                    u.A.setSection(eA.wLn.LOBBIES_LINKED);
                },
            });
    }
    return (0, l.jsxs)(l.Fragment, {
        children: [
            t === eA.wLn.LOBBIES_LINKED && null != n && (0, l.jsx)(h.A, { onClick: n, label: i }),
            (0, l.jsx)(g.A, {
                align: g.A.Align.CENTER,
                className: ni.jD,
                children:
                    t === eA.wLn.OVERVIEW
                        ? (0, l.jsx)(c.D, { variant: "heading-lg/semibold", children: nl(eA.wLn.OVERVIEW) })
                        : (0, l.jsx)(d.A, {
                              activeId: t.toString(),
                              breadcrumbs: [eA.wLn.OVERVIEW, t].map((e) => ({ id: e.toString(), label: nl(e, D[P]) })),
                              onBreadcrumbClick: (e) => {
                                  t !== parseInt(e.id) && B(parseInt(e.id));
                              },
                              renderCustomBreadcrumb: (e, t) =>
                                  (0, l.jsx)(c.D, {
                                      variant: "heading-lg/semibold",
                                      className: t ? ni.q3 : ni.fd,
                                      children: e.label,
                                  }),
                          }),
            }),
            F,
        ],
    });
});
