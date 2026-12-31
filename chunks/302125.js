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
    x = n(146587),
    S = n(936820);
function I(e) {
    let { className: t, iconUrl: n, icon: s, header: r, isChecklistStep: o = !1, completed: c, onClick: u } = e,
        [h, m] = i.useState(!1),
        g = (0, A.A)(c);
    i.useEffect(() => {
        null != g && c !== g && (m(!0), setTimeout(() => m(!1), 1e3));
    }, [c, g]);
    let p = o
        ? x.intl.formatToPlainString(x.t.FXFkPg, {
              title: r,
              status: c ? x.intl.string(x.t.g62IJl) : x.intl.string(x.t.DaELnU),
          })
        : void 0;
    return (0, l.jsxs)(f.D, {
        "aria-label": p,
        className: a()(t, S.Nr, { [S.so]: c }),
        onClick: u,
        children: [
            s ?? (0, l.jsx)("img", { className: S.Kk, src: n, alt: "" }),
            (0, l.jsx)(d.E, {
                color: "text-strong",
                className: a()(S.t$, S.MY),
                variant: "body-sm/normal",
                children: r,
            }),
            c
                ? (0, l.jsx)(C.CheckmarkLargeIcon, {
                      size: "md",
                      color: "currentColor",
                      className: a()(S.AI, { [S.i0]: h }),
                  })
                : (0, l.jsx)(E.A, { className: S.UE, direction: E.A.Directions.RIGHT }),
        ],
    });
}
n(321073);
var b = n(51906),
    y = n(554146),
    _ = n(192308),
    T = n(383669),
    j = n(793574),
    v = n(149468),
    N = n(143133),
    M = n(435558),
    R = n.n(M),
    D = n(855687),
    L = n(143413),
    k = n(734057),
    O = n(808728),
    P = n(498642),
    U = n(186111),
    G = n(596344),
    w = n(576705),
    F = n(661191),
    H = n(652215),
    B = n(727419),
    V = n(794967),
    K = n(595818),
    z = n(363487),
    W = n(828162),
    $ = n(378570),
    q = n(309010),
    Z = n(287809),
    X = n(203982),
    Y = n(403362),
    J = n(723702),
    Q = n(936649),
    ee = n(664490);
let et = new b.Zy();
function en(e) {
    let t,
        s,
        A,
        { channel: f } = e,
        C = (0, o.bG)([m.A], () => (null != f ? m.A.getGuild(f.getGuildId()) : null), [f]),
        E = (0, o.bG)([h.default], () => C?.ownerId === h.default.getId(), [C]),
        {
            steps: b,
            shouldAnimate: M,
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
                    let t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : H.NOr;
                    return null != e && F.default.extractTimestamp(e) < Date.now() - t;
                })(t?.id),
                {
                    canInvite: S,
                    canManageGuild: I,
                    canMessage: b,
                } = (0, o.cf)(
                    [w.A],
                    () => ({
                        canInvite: (0, D.K)(w.A, t, e),
                        canManageGuild: null != t && w.A.can(H.xBc.MANAGE_GUILD, t),
                        canMessage: null != e && w.A.can(H.xBc.SEND_MESSAGES, e),
                        canCreateChannel: null != t && w.A.can(H.xBc.MANAGE_CHANNELS, t),
                    }),
                    [t, e],
                ),
                M = (0, o.bG)(
                    [Z.default],
                    () => Z.default.getCurrentUser()?.desktop === !0 || Z.default.getCurrentUser()?.mobile === !0,
                ),
                {
                    guildPopulated: en,
                    guildMessaged: el,
                    guildPersonalized: ei,
                } = {
                    guildPopulated:
                        ((a = (0, o.bG)([k.A], () => k.A.getChannel(t?.systemChannelId))),
                        (r = (0, o.yK)([G.A], () => (null != a ? G.A.getMessages(a.id).toArray() : []))),
                        (0, o.bG)(
                            [P.A],
                            () => {
                                let e = P.A.getMemberCount(t?.id) ?? 0,
                                    n = r.some((e) => e.type === H.lAJ.USER_JOIN);
                                return e > 1 || n;
                            },
                            [t, r],
                        )),
                    guildMessaged:
                        ((c = (0, o.bG)([k.A], () =>
                            null != t ? k.A.getMutableBasicGuildChannelsForGuild(t.id) : null,
                        )),
                        (s = i.useMemo(() => (null == c ? [] : R().values(c)), [c])),
                        (d = (0, o.bG)([h.default], () => h.default.getId())),
                        (0, o.bG)([G.A], () =>
                            R().some(s, (e) => {
                                let t = G.A.getMessages(e.id).toArray();
                                return R().some(t, (e) => e.author.id === d && !(0, L.A)(e));
                            }),
                        )),
                    guildPersonalized:
                        ((u = (0, o.bG)([U.A], () => U.A.hasLayers())),
                        (g = (0, o.bG)([m.A], () => m.A.getGuild(t?.id))),
                        g?.icon != null && !u),
                    guildChannelCreated: (0, o.bG)(
                        [O.A],
                        () => {
                            let e = O.A.getChannels(t?.id),
                                n = e.VOCAL;
                            function l(e) {
                                return (
                                    null != t &&
                                    F.default.extractTimestamp(e.channel.id) - F.default.extractTimestamp(t.id) > 500
                                );
                            }
                            return e[O.I].some(l) || n.some(l);
                        },
                        [t],
                    ),
                },
                es = (t?.premiumSubscriberCount ?? 0) > 0,
                ea = !0 === (0, z.A)(t?.id),
                {
                    handleInvite: er,
                    handleMessage: eo,
                    handlePersonalize: ec,
                    handleDownload: ed,
                    handleAddApplication: eu,
                    handleBoost: eh,
                } = ((p = i.useCallback(() => {
                    (v.Ay.trackWithMetadata(H.HAw.SERVER_SETUP_CTA_CLICKED, {
                        setup_type: Q.XT.CHANNEL_WELCOME,
                        action: Q.AG.INVITE,
                    }),
                        null != t &&
                            (0, _.mM)(async () => {
                                let { default: e } = await Promise.all([
                                    n.e(683621),
                                    n.e(711162),
                                    n.e(684119),
                                    n.e(919170),
                                    n.e(258398),
                                    n.e(658216),
                                    n.e(159957),
                                    n.e(728136),
                                    n.e(680029),
                                    n.e(635864),
                                    n.e(897073),
                                    n.e(447864),
                                    n.e(794704),
                                    n.e(643104),
                                    n.e(847158),
                                ]).then(n.bind(n, 137811));
                                return (n) =>
                                    (0, l.jsx)(e, {
                                        ...n,
                                        guild: t,
                                        source: H.PE1.CHANNEL_WELCOME,
                                        analyticsLocation: { section: H.JJy.CHANNEL_WELCOME_CTA },
                                    });
                            }));
                }, [t])),
                (A = i.useCallback(() => {
                    (v.Ay.trackWithMetadata(H.HAw.SERVER_SETUP_CTA_CLICKED, {
                        setup_type: Q.XT.CHANNEL_WELCOME,
                        action: Q.AG.SEND_MESSAGE,
                    }),
                        null != e &&
                            (q.Ay.getChannelId(t?.id) === e.id
                                ? X._.dispatch(H.jej.TEXTAREA_FOCUS, { highlight: !0, channelId: e.id })
                                : (0, $.iN)(e.id)));
                }, [t?.id, e])),
                (f = i.useCallback(() => {
                    (v.Ay.trackWithMetadata(H.HAw.SERVER_SETUP_CTA_CLICKED, {
                        setup_type: Q.XT.CHANNEL_WELCOME,
                        action: Q.AG.PERSONALIZE_SERVER,
                    }),
                        null != t && B.A.open(t.id, (0, K.x)(), { section: H.JJy.CHANNEL_WELCOME_CTA }));
                }, [t])),
                (C = i.useCallback(() => {
                    (v.Ay.trackWithMetadata(H.HAw.SERVER_SETUP_CTA_CLICKED, {
                        setup_type: Q.XT.CHANNEL_WELCOME,
                        action: Q.AG.DOWNLOAD,
                    }),
                        (0, _.mM)(async () => {
                            let { default: e } = await Promise.all([n.e(133780), n.e(944602), n.e(825280)]).then(
                                n.bind(n, 987482),
                            );
                            return (t) => (0, l.jsx)(e, { source: H.JJy.CHANNEL_WELCOME_CTA, ...t });
                        }));
                }, [])),
                {
                    handleInvite: p,
                    handleMessage: A,
                    handlePersonalize: f,
                    handleDownload: C,
                    handleAddApplication: i.useCallback(() => {
                        null != t &&
                            (v.Ay.trackWithMetadata(H.HAw.SERVER_SETUP_CTA_CLICKED, {
                                setup_type: Q.XT.CHANNEL_WELCOME,
                                action: Q.AG.ADD_APP,
                            }),
                            (0, _.mM)(async () => {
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
                        (v.Ay.trackWithMetadata(H.HAw.SERVER_SETUP_CTA_CLICKED, {
                            setup_type: Q.XT.CHANNEL_WELCOME,
                            action: Q.AG.BOOST,
                        }),
                            null != t && (0, W.A)(t.id, j.A.GUILD_POWERUPS_CHANNEL_WELCOME_CTA));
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
                        .one(ep, () => (0, V.c)(ep))
                        .then((t) => {
                            e && eg({ guildId: ep, applicationIds: t.map((e) => e.id) });
                        })
                        .catch(() => {}),
                    () => {
                        e = !1;
                    }
                );
            }, [ep, I]);
            let ef = !(M || en || el || ei || es),
                eC = [];
            if (!E) {
                (S &&
                    eC.push({
                        key: "invite",
                        iconUrl: "/assets/ea08bfae3e0ab96d.svg",
                        title: x.intl.string(x.t.q9n0Ta),
                        completed: en,
                        onClick: er,
                    }),
                    I &&
                        eC.push({
                            key: "customize",
                            iconUrl: "/assets/428a003b3c729aa6.svg",
                            title: x.intl.string(x.t.c5kxPh),
                            completed: ei,
                            onClick: ec,
                        }),
                    b &&
                        eC.push({
                            key: "message",
                            iconUrl: "/assets/2ed198e767bd5423.svg",
                            title: x.intl.string(x.t["SoP7+l"]),
                            completed: el,
                            onClick: eo,
                        }),
                    (0, J.HZ)() &&
                        eC.push({
                            key: "download",
                            iconUrl: "/assets/eea7561d0cfcff41.svg",
                            title: x.intl.string(x.t.pGVNI9),
                            completed: M,
                            onClick: ed,
                        }));
                let e = I
                        ? { key: "addapp", iconUrl: T, title: x.intl.string(x.t.IhHDEO), completed: eA, onClick: eu }
                        : null,
                    t = ea
                        ? {
                              key: "boost",
                              iconUrl:
                                  "https://cdn.discordapp.com/assets/content/bc3217e772906510d881b75ebefea754b9c3ba903ddf6f994e46e5c5a85770a3.svg",
                              title: x.intl.string((0, N.dU)(x.t["6Qbqxw"], ee.default.ueg72Y)),
                              completed: es,
                              onClick: eh,
                          }
                        : null;
                eC.push(...[e, t].filter(Y.Vq));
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
                titleAnimatedStyle: M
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
    let es = b.map((e, t) =>
            (0, l.jsx)(
                r.A.div,
                {
                    className: S.cW,
                    style: M ? { opacity: ei[t] } : {},
                    children: (0, l.jsx)(I, {
                        isChecklistStep: !0,
                        iconUrl: e.iconUrl,
                        header: e.title,
                        completed: e.completed,
                        onClick: e.onClick,
                    }),
                },
                e.key,
            ),
        ),
        ea = E ? x.intl.string(x.t["1ach9C"]) : x.intl.string(x.t["ezm+/j"]);
    en && (ea = x.intl.string(x.t["gwyU/J"]));
    let er = `${g.A.getArticleURL(H.MVz.GUILD_GETTING_STARTED)}?utm_source=discord&utm_medium=blog&utm_campaign=2020-06_help-new-user&utm_content=--t%3Apm`;
    return (0, l.jsx)(p.Ay, {
        channelId: f.id,
        children: (0, l.jsx)("div", {
            className: S.kL,
            children: (0, l.jsxs)("div", {
                className: S.vW,
                children: [
                    (0, l.jsxs)(r.A.div, {
                        style: el,
                        children: [
                            (0, l.jsx)(c.D, {
                                className: S.ud,
                                variant: "heading-xxl/medium",
                                children: x.intl.format(x.t.rkHVKf, { guildName: C.name }),
                            }),
                            (0, l.jsxs)(d.E, {
                                color: "text-default",
                                className: a()({ [S.VA]: !0, [S.lg]: 0 === es.length }),
                                variant: "body-sm/normal",
                                children: [ea, " ", es.length > 0 ? x.intl.format(x.t.UOtD32, { guideURL: er }) : null],
                            }),
                        ],
                    }),
                    es,
                ],
            }),
        }),
    });
}
