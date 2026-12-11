n.d(t, { E: () => I, A: () => en });
var l = n(477900),
    i = n(582128),
    s = n(503698),
    a = n.n(s),
    r = n(615300),
    o = n(855986),
    c = n(534514),
    d = n(834730),
    u = n(444927),
    h = n(46653),
    m = n(71393),
    g = n(975571),
    p = n(314307),
    A = n(819169),
    f = n(939249),
    C = n(933832),
    E = n(147925),
    x = n(936820);
function I(e) {
    let { className: t, iconUrl: n, icon: s, header: r, completed: o, onClick: c } = e,
        [u, h] = i.useState(!1),
        m = (0, A.A)(o);
    return (
        i.useEffect(() => {
            null != m && o !== m && (h(!0), setTimeout(() => h(!1), 1e3));
        }, [o, m]),
        (0, l.jsxs)(f.D, {
            className: a()(t, x.Nr, { [x.so]: o }),
            onClick: c,
            children: [
                s ?? (0, l.jsx)("img", { className: x.Kk, src: n, alt: "" }),
                (0, l.jsx)(d.E, {
                    color: "text-strong",
                    className: a()(x.t$, x.MY),
                    variant: "body-sm/normal",
                    children: r,
                }),
                o
                    ? (0, l.jsx)(C.CheckmarkLargeIcon, {
                          size: "md",
                          color: "currentColor",
                          className: a()(x.AI, { [x.i0]: u }),
                      })
                    : (0, l.jsx)(E.A, { className: x.UE, direction: E.A.Directions.RIGHT }),
            ],
        })
    );
}
n(321073);
var S = n(51906),
    y = n(554146),
    b = n(192308),
    _ = n(383669),
    v = n(793574),
    j = n(149468),
    T = n(143133),
    N = n(435558),
    M = n.n(N),
    R = n(855687),
    D = n(143413),
    k = n(734057),
    L = n(808728),
    P = n(498642),
    O = n(186111),
    U = n(596344),
    G = n(576705),
    w = n(661191),
    F = n(652215),
    H = n(727419),
    B = n(794967),
    K = n(595818),
    V = n(363487),
    z = n(828162),
    W = n(378570),
    q = n(309010),
    $ = n(287809),
    Z = n(203982),
    J = n(403362),
    X = n(723702),
    Y = n(936649),
    Q = n(146587),
    ee = n(290782);
let et = new S.Zy();
function en(e) {
    let t,
        s,
        A,
        { channel: f } = e,
        C = (0, o.bG)([m.A], () => (null != f ? m.A.getGuild(f.getGuildId()) : null), [f]),
        E = (0, o.bG)([h.default], () => C?.ownerId === h.default.getId(), [C]),
        {
            steps: S,
            shouldAnimate: N,
            isOldGuild: en,
        } = (function (e, t) {
            var s;
            let a,
                r,
                c,
                d,
                u,
                g,
                p,
                A,
                f,
                C,
                E = (function (e) {
                    let t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : F.NOr;
                    return null != e && w.default.extractTimestamp(e) < Date.now() - t;
                })(t?.id),
                {
                    canInvite: x,
                    canManageGuild: I,
                    canMessage: S,
                } = (0, o.cf)(
                    [G.A],
                    () => ({
                        canInvite: (0, R.K)(G.A, t, e),
                        canManageGuild: null != t && G.A.can(F.xBc.MANAGE_GUILD, t),
                        canMessage: null != e && G.A.can(F.xBc.SEND_MESSAGES, e),
                        canCreateChannel: null != t && G.A.can(F.xBc.MANAGE_CHANNELS, t),
                    }),
                    [t, e],
                ),
                N = (0, o.bG)(
                    [$.default],
                    () => $.default.getCurrentUser()?.desktop === !0 || $.default.getCurrentUser()?.mobile === !0,
                ),
                {
                    guildPopulated: en,
                    guildMessaged: el,
                    guildPersonalized: ei,
                } = {
                    guildPopulated:
                        ((a = (0, o.bG)([k.A], () => k.A.getChannel(t?.systemChannelId))),
                        (r = (0, o.yK)([U.A], () => (null != a ? U.A.getMessages(a.id).toArray() : []))),
                        (0, o.bG)(
                            [P.A],
                            () => {
                                let e = P.A.getMemberCount(t?.id) ?? 0,
                                    n = r.some((e) => e.type === F.lAJ.USER_JOIN);
                                return e > 1 || n;
                            },
                            [t, r],
                        )),
                    guildMessaged:
                        ((c = (0, o.bG)([k.A], () =>
                            null != t ? k.A.getMutableBasicGuildChannelsForGuild(t.id) : null,
                        )),
                        (s = i.useMemo(() => (null == c ? [] : M().values(c)), [c])),
                        (d = (0, o.bG)([h.default], () => h.default.getId())),
                        (0, o.bG)([U.A], () =>
                            M().some(s, (e) => {
                                let t = U.A.getMessages(e.id).toArray();
                                return M().some(t, (e) => e.author.id === d && !(0, D.A)(e));
                            }),
                        )),
                    guildPersonalized:
                        ((u = (0, o.bG)([O.A], () => O.A.hasLayers())),
                        (g = (0, o.bG)([m.A], () => m.A.getGuild(t?.id))),
                        g?.icon != null && !u),
                    guildChannelCreated: (0, o.bG)(
                        [L.A],
                        () => {
                            let e = L.A.getChannels(t?.id),
                                n = e.VOCAL;
                            function l(e) {
                                return (
                                    null != t &&
                                    w.default.extractTimestamp(e.channel.id) - w.default.extractTimestamp(t.id) > 500
                                );
                            }
                            return e[L.I].some(l) || n.some(l);
                        },
                        [t],
                    ),
                },
                es = (t?.premiumSubscriberCount ?? 0) > 0,
                ea = !0 === (0, V.A)(t?.id),
                {
                    handleInvite: er,
                    handleMessage: eo,
                    handlePersonalize: ec,
                    handleDownload: ed,
                    handleAddApplication: eu,
                    handleBoost: eh,
                } = ((p = i.useCallback(() => {
                    (j.Ay.trackWithMetadata(F.HAw.SERVER_SETUP_CTA_CLICKED, {
                        setup_type: Y.XT.CHANNEL_WELCOME,
                        action: Y.AG.INVITE,
                    }),
                        null != t &&
                            (0, b.mM)(async () => {
                                let { default: e } = await Promise.all([
                                    n.e(683621),
                                    n.e(711162),
                                    n.e(401425),
                                    n.e(919170),
                                    n.e(258398),
                                    n.e(159957),
                                    n.e(658216),
                                    n.e(728136),
                                    n.e(680029),
                                    n.e(635864),
                                    n.e(447864),
                                    n.e(794704),
                                    n.e(897073),
                                ]).then(n.bind(n, 137811));
                                return (n) =>
                                    (0, l.jsx)(e, {
                                        ...n,
                                        guild: t,
                                        source: F.PE1.CHANNEL_WELCOME,
                                        analyticsLocation: { section: F.JJy.CHANNEL_WELCOME_CTA },
                                    });
                            }));
                }, [t])),
                (A = i.useCallback(() => {
                    (j.Ay.trackWithMetadata(F.HAw.SERVER_SETUP_CTA_CLICKED, {
                        setup_type: Y.XT.CHANNEL_WELCOME,
                        action: Y.AG.SEND_MESSAGE,
                    }),
                        null != e &&
                            (q.Ay.getChannelId(t?.id) === e.id
                                ? Z._.dispatch(F.jej.TEXTAREA_FOCUS, { highlight: !0, channelId: e.id })
                                : (0, W.iN)(e.id)));
                }, [t?.id, e])),
                (f = i.useCallback(() => {
                    (j.Ay.trackWithMetadata(F.HAw.SERVER_SETUP_CTA_CLICKED, {
                        setup_type: Y.XT.CHANNEL_WELCOME,
                        action: Y.AG.PERSONALIZE_SERVER,
                    }),
                        null != t && H.A.open(t.id, (0, K.x)(), { section: F.JJy.CHANNEL_WELCOME_CTA }));
                }, [t])),
                (C = i.useCallback(() => {
                    (j.Ay.trackWithMetadata(F.HAw.SERVER_SETUP_CTA_CLICKED, {
                        setup_type: Y.XT.CHANNEL_WELCOME,
                        action: Y.AG.DOWNLOAD,
                    }),
                        (0, b.mM)(async () => {
                            let { default: e } = await Promise.all([n.e(859484), n.e(944602), n.e(825280)]).then(
                                n.bind(n, 987482),
                            );
                            return (t) => (0, l.jsx)(e, { source: F.JJy.CHANNEL_WELCOME_CTA, ...t });
                        }));
                }, [])),
                {
                    handleInvite: p,
                    handleMessage: A,
                    handlePersonalize: f,
                    handleDownload: C,
                    handleAddApplication: i.useCallback(() => {
                        null != t &&
                            (j.Ay.trackWithMetadata(F.HAw.SERVER_SETUP_CTA_CLICKED, {
                                setup_type: Y.XT.CHANNEL_WELCOME,
                                action: Y.AG.ADD_APP,
                            }),
                            (0, b.mM)(async () => {
                                let { default: e } = await Promise.all([n.e(851503), n.e(300857), n.e(39846)]).then(
                                    n.bind(n, 633605),
                                );
                                return (n) =>
                                    (0, l.jsx)(e, {
                                        guildId: t.id ?? "",
                                        ...n,
                                        analyticsType: y.M.APP_DIRECTORY_SERVER_SETUP_UPSELL_MODAL,
                                    });
                            }));
                    }, [t]),
                    handleBoost: i.useCallback(() => {
                        (j.Ay.trackWithMetadata(F.HAw.SERVER_SETUP_CTA_CLICKED, {
                            setup_type: Y.XT.CHANNEL_WELCOME,
                            action: Y.AG.BOOST,
                        }),
                            null != t && (0, z.A)(t.id, v.A.GUILD_POWERUPS_CHANNEL_WELCOME_CTA));
                    }, [t]),
                }),
                [em, eg] = i.useState({ guildId: "", applicationIds: [] }),
                ep = t?.id ?? "",
                eA = em.guildId === ep && em.applicationIds.length > 0;
            i.useEffect(() => {
                if (!I) return;
                let e = !0;
                return (
                    et
                        .one(ep, () => (0, B.c)(ep))
                        .then((t) => {
                            e && eg({ guildId: ep, applicationIds: t.map((e) => e.id) });
                        })
                        .catch(() => {}),
                    () => {
                        e = !1;
                    }
                );
            }, [ep, I]);
            let ef = !(N || en || el || ei || es),
                eC = [];
            if (!E) {
                (x &&
                    eC.push({
                        key: "invite",
                        iconUrl: "/assets/ea08bfae3e0ab96d.svg",
                        title: Q.intl.string(Q.t.q9n0Ta),
                        completed: en,
                        onClick: er,
                    }),
                    I &&
                        eC.push({
                            key: "customize",
                            iconUrl: "/assets/428a003b3c729aa6.svg",
                            title: Q.intl.string(Q.t.c5kxPh),
                            completed: ei,
                            onClick: ec,
                        }),
                    S &&
                        eC.push({
                            key: "message",
                            iconUrl: "/assets/2ed198e767bd5423.svg",
                            title: Q.intl.string(Q.t["SoP7+l"]),
                            completed: el,
                            onClick: eo,
                        }),
                    (0, X.HZ)() &&
                        eC.push({
                            key: "download",
                            iconUrl: "/assets/eea7561d0cfcff41.svg",
                            title: Q.intl.string(Q.t.pGVNI9),
                            completed: N,
                            onClick: ed,
                        }));
                let e = I
                        ? { key: "addapp", iconUrl: _, title: Q.intl.string(Q.t.IhHDEO), completed: eA, onClick: eu }
                        : null,
                    t = ea
                        ? {
                              key: "boost",
                              iconUrl:
                                  "https://cdn.discordapp.com/assets/content/bc3217e772906510d881b75ebefea754b9c3ba903ddf6f994e46e5c5a85770a3.svg",
                              title: Q.intl.string((0, T.dU)(Q.t["6Qbqxw"], ee.default.ueg72Y)),
                              completed: es,
                              onClick: eh,
                          }
                        : null;
                eC.push(...[e, t].filter(J.Vq));
            }
            return { steps: eC, shouldAnimate: ef, isOldGuild: E };
        })(f, C),
        { titleAnimatedStyle: el, opacities: ei } =
            ((t = (0, u.A)(() => new r.A.Value(0))),
            (s = (0, u.A)(() => new r.A.Value(0))),
            (A = (0, u.A)(() => [
                new r.A.Value(0),
                new r.A.Value(0),
                new r.A.Value(0),
                new r.A.Value(0),
                new r.A.Value(0),
                new r.A.Value(0),
            ])),
            i.useEffect(() => {
                r.A.stagger(300, [
                    r.A.parallel([
                        r.A.timing(s, { toValue: 1, duration: 450 }),
                        r.A.timing(t, { toValue: 1, duration: 450 }),
                    ]),
                    r.A.stagger(
                        100,
                        A.map((e) => r.A.timing(e, { toValue: 1, duration: 300 })),
                    ),
                ]).start();
            }, [s, t, A]),
            {
                titleAnimatedStyle: N
                    ? {
                          transform: [
                              { translateY: t.interpolate({ inputRange: [0, 1], outputRange: ["-20px", "0px"] }) },
                          ],
                          opacity: s,
                      }
                    : {},
                opacities: A,
            });
    if (null == C) return null;
    let es = S.map((e, t) =>
            (0, l.jsx)(
                r.A.div,
                {
                    className: x.cW,
                    style: N ? { opacity: ei[t] } : {},
                    children: (0, l.jsx)(I, {
                        iconUrl: e.iconUrl,
                        header: e.title,
                        completed: e.completed,
                        onClick: e.onClick,
                    }),
                },
                e.key,
            ),
        ),
        ea = E ? Q.intl.string(Q.t["1ach9C"]) : Q.intl.string(Q.t["ezm+/j"]);
    en && (ea = Q.intl.string(Q.t["gwyU/J"]));
    let er = `${g.A.getArticleURL(F.MVz.GUILD_GETTING_STARTED)}?utm_source=discord&utm_medium=blog&utm_campaign=2020-06_help-new-user&utm_content=--t%3Apm`;
    return (0, l.jsx)(p.Ay, {
        channelId: f.id,
        children: (0, l.jsx)("div", {
            className: x.kL,
            children: (0, l.jsxs)("div", {
                className: x.vW,
                children: [
                    (0, l.jsxs)(r.A.div, {
                        style: el,
                        children: [
                            (0, l.jsx)(c.D, {
                                className: x.ud,
                                variant: "heading-xxl/medium",
                                children: Q.intl.format(Q.t.rkHVKf, { guildName: C.name }),
                            }),
                            (0, l.jsxs)(d.E, {
                                color: "text-default",
                                className: a()({ [x.VA]: !0, [x.lg]: 0 === es.length }),
                                variant: "body-sm/normal",
                                children: [ea, " ", es.length > 0 ? Q.intl.format(Q.t.UOtD32, { guideURL: er }) : null],
                            }),
                        ],
                    }),
                    es,
                ],
            }),
        }),
    });
}
