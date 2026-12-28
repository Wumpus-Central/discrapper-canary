(n.r(t), n.d(t, { TextChannel: () => eP, default: () => ew }));
var i = n(477900),
    l = n(582128),
    s = n(503698),
    r = n.n(s),
    a = n(855986),
    o = n(954040),
    d = n(308528),
    c = n(442433),
    u = n(676002),
    h = n(811024),
    g = n(685399),
    m = n(323073),
    p = n(911040),
    A = n(963027),
    C = n(47167),
    f = n(5932),
    E = n(758347),
    I = n(982844),
    _ = n(91242),
    x = n(218583),
    S = n(731640),
    N = n(182025),
    b = n(534645),
    y = n(499211),
    G = n(648787),
    v = n(454058),
    T = n(824865),
    j = n(406704),
    L = n(734057),
    U = n(696451),
    R = n(71393),
    D = n(576705),
    M = n(495867),
    O = n(217366),
    P = n(994500),
    V = n(543465),
    w = n(287809),
    H = n(435558),
    B = n.n(H),
    k = n(56059),
    F = n(163328),
    Y = n(192308),
    W = n(834730),
    z = n(939249),
    K = n(778712),
    X = n(730134),
    q = n(378570),
    J = n(863005),
    $ = n(707539),
    Z = n(747926),
    Q = n(486020),
    ee = n(661191),
    et = n(652215),
    en = n(37411),
    ei = n(146587),
    el = n(98098);
function es(e) {
    let { channel: t } = e,
        s = (0, a.yK)([J.A, O.Ay, D.A], () => {
            let e = J.A.getActiveJoinedRelevantThreadsForParent(t.guild_id, t.id);
            return B()(J.A.getActiveJoinedThreadsForParent(t.guild_id, t.id))
                .values()
                .map((e) => e.channel)
                .concat(B().values(J.A.getActiveUnjoinedThreadsForParent(t.guild_id, t.id)))
                .filter((t) => !(t.id in e) && D.A.can(et.xBc.VIEW_CHANNEL, t))
                .sort((e, t) => {
                    let n = O.Ay.lastMessageId(e.id),
                        i = O.Ay.lastMessageId(t.id);
                    return ee.default.compare(n, i);
                })
                .reverse()
                .value();
        }),
        r = t.isForumLikeChannel() ? 5 : 3,
        o = t.isForumLikeChannel() ? k.ForumIcon : F.ThreadIcon;
    return (
        l.useEffect(() => {
            (0, $.TE)();
        }, []),
        (0, i.jsxs)("div", {
            className: el.SW,
            children: [
                (0, i.jsx)(W.E, {
                    variant: "body-sm/medium",
                    color: "text-muted",
                    className: el.DD,
                    children: t.isForumLikeChannel() ? ei.intl.string(ei.t.ioVdO2) : ei.intl.string(ei.t.VNYs2v),
                }),
                (0, i.jsxs)("div", {
                    className: el.p_,
                    children: [
                        s
                            .slice(0, t.isForumLikeChannel() ? s.length : r)
                            .map((e) => (0, i.jsx)(er, { thread: e }, e.id))
                            .filter((e) => l.isValidElement(e))
                            .slice(0, r),
                        (0, i.jsxs)(z.D, {
                            className: el.nM,
                            onClick: function () {
                                t.isForumLikeChannel()
                                    ? (0, q.iN)(t.id)
                                    : (0, Y.mM)(async () => {
                                          let { default: e } = await Promise.all([
                                              n.e(327744),
                                              n.e(619079),
                                              n.e(461815),
                                              n.e(524434),
                                              n.e(849162),
                                              n.e(927517),
                                              n.e(552705),
                                              n.e(126437),
                                              n.e(481647),
                                              n.e(749248),
                                              n.e(704434),
                                              n.e(900361),
                                              n.e(139970),
                                              n.e(508371),
                                              n.e(179049),
                                              n.e(412743),
                                              n.e(294857),
                                              n.e(935948),
                                              n.e(144989),
                                              n.e(472789),
                                              n.e(803191),
                                              n.e(895851),
                                              n.e(258528),
                                              n.e(65225),
                                          ]).then(n.bind(n, 126768));
                                          return (n) => (0, i.jsx)(e, { channel: t, ...n });
                                      });
                            },
                            children: [
                                (0, i.jsx)("div", {
                                    className: el.R4,
                                    children: (0, i.jsx)(o, { size: "custom", className: el.Kk }),
                                }),
                                (0, i.jsx)("div", {
                                    className: el.Pf,
                                    children: (0, i.jsx)(W.E, {
                                        variant: "body-sm/normal",
                                        color: "none",
                                        children: ei.intl.string(ei.t["4qdZ93"]),
                                    }),
                                }),
                            ],
                        }),
                    ],
                }),
            ],
        })
    );
}
function er(e) {
    let { thread: t } = e,
        n = (0, a.bG)([w.default], () => w.default.getUser(t.ownerId)),
        l = (0, $.JO)(t);
    return (0, i.jsxs)(z.D, {
        className: el.nM,
        onClick: function (e) {
            (0, Z.JA)(t, t.isForumPost() ? e.shiftKey : !e.shiftKey, en.H9.POPOUT);
        },
        children: [
            (0, i.jsx)("div", {
                className: el.R4,
                children:
                    null == n
                        ? (0, i.jsx)("img", {
                              className: el.my,
                              src: Q.Ay.getDefaultAvatarURL(void 0, void 0),
                              alt: "",
                          })
                        : (0, i.jsx)(X.A, { className: el.my, user: n, size: K._3.SIZE_16 }),
            }),
            (0, i.jsxs)("div", {
                className: el.Pf,
                children: [
                    (0, i.jsx)(W.E, { className: el.UU, variant: "body-sm/normal", color: "none", children: t.name }),
                    (0, i.jsx)(W.E, { variant: "body-sm/normal", color: "text-muted", children: "\u2022" }),
                    (0, i.jsx)(W.E, {
                        className: el.vE,
                        variant: "body-sm/normal",
                        color: "text-muted",
                        children: (0, $.aK)(l),
                    }),
                ],
            }),
        ],
    });
}
var ea = n(866665),
    eo = n(789645),
    ed = n(723766),
    ec = n(964306);
function eu(e) {
    let { channel: t, frameId: n } = e;
    return (0, i.jsx)(ea.m, {
        asContainer: !0,
        text: ei.intl.string(ei.t.VkMnR2),
        children: (0, i.jsx)(z.D, {
            className: r()(ec.Xs, ec.Tf),
            onClick: () => (0, ed.A)(t, { frameId: n }),
            "aria-label": ei.intl.string(ei.t.VkMnR2),
            focusProps: { offset: 2 },
            children: (0, i.jsx)(eo.XSmallIcon, { size: "xs", color: "currentColor", className: ec.gE }),
        }),
    });
}
var eh = n(534890),
    eg = n(664699);
function em(e) {
    let { channel: t, isSuggestedSection: n } = e;
    return (0, i.jsx)(ea.m, {
        asContainer: !0,
        text: ei.intl.string(ei.t.ZXxLQg),
        children: (0, i.jsx)(z.D, {
            className: ec.Xs,
            onClick: () => (0, eg.A)(t, n ? T.A.CHANNEL_LIST_SUGGESTED_SECTION : void 0),
            "aria-label": ei.intl.string(ei.t.ZXxLQg),
            children: (0, i.jsx)(eh.ChatIcon, { size: "xs", color: "currentColor", className: ec.gE }),
        }),
    });
}
var ep = n(557534),
    eA = n(875303),
    eC = n(166444),
    ef = n(95362),
    eE = n(302959),
    eI = n(961272),
    e_ = n(534514),
    ex = n(104171),
    eS = n(913659),
    eN = n(403362),
    eb = n(427262),
    ey = n(641635);
let eG = ex.DN.SIZE_24;
function ev(e) {
    let { activity: t, embeddedApp: n } = e,
        l = t?.assets,
        s = t?.application_id;
    if (null == l || (null == l.large_image && null == l.small_image)) {
        let e = Q.Ay.getApplicationIconURL({ id: n.application.id, icon: n.application.icon }),
            t = n.application.name;
        return (0, i.jsx)(ea.m, {
            text: t,
            position: "top",
            asContainer: !0,
            children: (0, i.jsx)("img", { alt: t, src: e, className: ey.P3 }),
        });
    }
    let r = l.large_image ?? l.small_image;
    return null != r
        ? (0, i.jsx)("img", { alt: l.large_text ?? "", src: (0, eS.uD)(s, r, [128, 128]), className: ey.P3 })
        : null;
}
function eT(e) {
    let { activity: t, embeddedApp: n, channel: l } = e,
        s = Array.from(n.embeddedActivity.userIds),
        r = (0, a.yK)([w.default], () => s.map((e) => w.default.getUser(e)).filter(eN.Vq));
    return (0, i.jsx)("div", {
        className: ey.ec,
        children: (0, i.jsxs)("div", {
            className: ey.Wh,
            children: [
                (0, i.jsx)(ev, { activity: t, embeddedApp: n }),
                (0, i.jsxs)("div", {
                    className: ey.X0,
                    children: [
                        (0, i.jsx)(e_.D, {
                            variant: "heading-xs/semibold",
                            color: "text-strong",
                            className: ey.wx,
                            lineClamp: 1,
                            children: n.application.name,
                        }),
                        t?.details != null &&
                            "" !== t.details &&
                            (0, i.jsx)(W.E, {
                                variant: "body-xs/normal",
                                color: "text-strong",
                                lineClamp: 1,
                                children: t.details,
                            }),
                        t?.state != null &&
                            "" !== t.state &&
                            (0, i.jsx)(W.E, {
                                variant: "body-xs/normal",
                                color: "text-strong",
                                lineClamp: 1,
                                children: t.state,
                            }),
                        s.length > 0 &&
                            (0, i.jsx)(ex.Ay, {
                                className: ey.TN,
                                guildId: l.guild_id,
                                users: r,
                                size: eG,
                                max: 7,
                                renderUser: function (e) {
                                    if (null == e || e === ex.mt) return null;
                                    let t = eb.Ay.getName(e);
                                    return (0, i.jsx)(
                                        ea.m,
                                        {
                                            asContainer: !0,
                                            text: t,
                                            position: "bottom",
                                            children: (0, i.jsx)("img", {
                                                src: e.getAvatarURL(l.guild_id, eG),
                                                alt: t,
                                                className: ey.my,
                                            }),
                                        },
                                        e.id,
                                    );
                                },
                            }),
                    ],
                }),
            ],
        }),
    });
}
var ej = n(584960);
function eL(e) {
    let { channel: t, presenceActivity: n, embeddedApp: l, onAction: s } = e,
        r = Array.from(l.embeddedActivity.userIds),
        o = (0, a.bG)([w.default], () => w.default.getUser(r[0]));
    return null == o
        ? null
        : (0, i.jsxs)("div", {
              className: ej.Eb,
              children: [
                  (0, i.jsx)("div", {
                      className: ej.Il,
                      children: (0, i.jsx)(eT, { activity: n, embeddedApp: l, channel: t }),
                  }),
                  (0, i.jsx)("div", {
                      className: ej.M4,
                      children: (0, i.jsx)(eI.A, {
                          type: eE.M.VOICE_CHANNEL,
                          activity: n,
                          embeddedActivity: l.embeddedActivity,
                          user: o,
                          guildId: t.getGuildId(),
                          channelId: t.id,
                          buttonVariant: "primary",
                          onAction: s,
                      }),
                  }),
              ],
          });
}
var eU = n(713654),
    eR = n(744399);
function eD(e) {
    let { channel: t } = e,
        n = (0, a.bG)([R.A], () => R.A.getGuild(t.guild_id)),
        l = (0, C.Ay)(t),
        s = (0, eU.gU)(t, n);
    return null == s
        ? null
        : (0, i.jsxs)("div", {
              className: eR.hY,
              children: [
                  (0, i.jsx)(s, { className: eR.p }),
                  (0, i.jsx)(W.E, {
                      variant: "body-md/semibold",
                      color: "interactive-text-default",
                      className: eR.HA,
                      children: l,
                  }),
              ],
          });
}
var eM = n(220650);
function eO(e) {
    let { channel: t, onAction: n } = e,
        l = (0, g.Ay)(t),
        s = Array.from((0, g.Rz)(l).values());
    return 0 === s.length
        ? null
        : (0, i.jsxs)(ef.Ip, {
              className: eM.kL,
              children: [
                  (0, i.jsx)("div", { className: eM.oT, children: (0, i.jsx)(eD, { channel: t }) }),
                  (0, i.jsx)("div", { className: eM.zN }),
                  s.map((e, l) =>
                      (0, i.jsx)(
                          eL,
                          { embeddedApp: e, presenceActivity: e.presenceActivity ?? void 0, channel: t, onAction: n },
                          l,
                      ),
                  ),
              ],
          });
}
n(281405);
class eP extends ep.Ay {
    state = { shouldShowThreadsPopout: !1, shouldShowActivities: !1 };
    channelItemRef = l.createRef();
    enterTimer = null;
    exitTimer = null;
    handleMouseEnter = () => {
        (this.props.channelIsContentGated && null == this.props.embeddedApps) ||
            (this.resetTextChannelPopoutTimers(),
            (this.enterTimer = setTimeout(() => {
                null != this.props.embeddedApps && this.props.embeddedApps.length > 0
                    ? this.setState({ shouldShowActivities: !0 })
                    : this.props.channelIsContentGated || this.setState({ shouldShowThreadsPopout: !0 });
            }, 200)));
    };
    handleMouseLeave = () => {
        (this.resetTextChannelPopoutTimers(),
            (this.exitTimer = setTimeout(() => {
                (this.state.shouldShowActivities && this.setState({ shouldShowActivities: !1 }),
                    this.state.shouldShowThreadsPopout && this.setState({ shouldShowThreadsPopout: !1 }));
            }, 250)));
    };
    handleThreadsPopoutClose = () => {
        (this.resetTextChannelPopoutTimers(), this.setState({ shouldShowThreadsPopout: !1 }));
    };
    handleActivitiesPopoutClose = () => {
        (this.resetTextChannelPopoutTimers(), this.setState({ shouldShowActivities: !1 }));
    };
    handleClosePopout = () => {
        (this.state.shouldShowActivities && this.handleActivitiesPopoutClose(),
            this.state.shouldShowThreadsPopout && this.handleThreadsPopoutClose());
    };
    handleMouseDown = () => {
        (this.handleActivitiesPopoutClose(), this.handleThreadsPopoutClose());
        let { channel: e } = this.props,
            t = e.getGuildId();
        (d.default.preload(t ?? et.ME, e.id),
            (function (e) {
                let t = (0, x.A)(e);
                if (null == t) return;
                let { frameId: n, applicationId: i, surface: l } = t;
                if (null != _.A.getFrame(n)) {
                    let e = (0, S.zN)(n);
                    (null == e && (e = (0, S.U)(N.cu.SIDEBAR_MOUSEDOWN, n, i, l)), e.finish({ type: N.Vj.REUSED }));
                    return;
                }
                (0, b.a)(N.cu.SIDEBAR_MOUSEDOWN, i, l);
            })(e.id));
    };
    handleChannelItemMouseEnter = () => {
        var e;
        let t;
        ((e = this.props.channel.id),
            null != (t = (0, x.A)(e)) && null == _.A.getFrame(t.frameId) && (0, I.eA)(t.applicationId));
    };
    renderPopout = (e) => {
        let { channel: t, sorting: n, embeddedApps: l, channelIsContentGated: s } = this.props,
            { shouldShowActivities: r } = this.state;
        return t.isModeratorReportChannel() || s
            ? null
            : null != l && l.length > 0 && r && !n
              ? (0, i.jsx)(eO, { onAction: this.handleActivitiesPopoutClose, channel: t })
              : (0, i.jsx)(es, { ...e, channel: this.props.channel });
    };
    componentWillUnmount() {
        this.resetTextChannelPopoutTimers();
    }
    resetTextChannelPopoutTimers() {
        (null != this.enterTimer && (clearTimeout(this.enterTimer), (this.enterTimer = null)),
            null != this.exitTimer && (clearTimeout(this.exitTimer), (this.exitTimer = null)));
    }
    handleContextMenu = (e) => {
        if (null != this.props.onContextMenu) return void this.props.onContextMenu(e);
        let { channel: t } = this.props;
        if (t.type === et.rbe.GROUP_DM)
            return void (0, c.L3)(e, async () => {
                let { default: e } = await Promise.all([
                    n.e(926132),
                    n.e(393336),
                    n.e(893190),
                    n.e(146652),
                    n.e(391763),
                    n.e(491001),
                    n.e(947502),
                    n.e(965789),
                    n.e(319390),
                    n.e(150773),
                    n.e(566378),
                    n.e(146149),
                    n.e(17244),
                    n.e(153416),
                    n.e(760200),
                ]).then(n.bind(n, 4027));
                return (n) => (0, i.jsx)(e, { ...n, channel: t, selected: !0 });
            });
        if (t.type === et.rbe.DM) {
            let l = w.default.getUser(t.getRecipientId());
            null != l &&
                (0, c.L3)(e, async () => {
                    let { default: e } = await Promise.all([
                        n.e(790484),
                        n.e(24312),
                        n.e(622936),
                        n.e(216947),
                        n.e(463317),
                        n.e(676081),
                        n.e(926132),
                        n.e(393336),
                        n.e(869316),
                        n.e(723625),
                        n.e(713708),
                        n.e(893190),
                        n.e(776273),
                        n.e(146652),
                        n.e(391763),
                        n.e(571210),
                        n.e(491001),
                        n.e(88342),
                        n.e(189673),
                        n.e(311802),
                        n.e(698965),
                        n.e(797558),
                        n.e(576432),
                        n.e(229787),
                        n.e(451162),
                        n.e(235313),
                        n.e(576665),
                        n.e(579245),
                        n.e(947502),
                        n.e(715038),
                        n.e(245996),
                        n.e(965789),
                        n.e(319390),
                        n.e(700792),
                        n.e(552172),
                        n.e(529422),
                        n.e(823427),
                        n.e(838056),
                        n.e(242204),
                        n.e(150773),
                        n.e(309291),
                        n.e(508829),
                        n.e(307059),
                        n.e(324240),
                        n.e(17244),
                        n.e(304866),
                        n.e(298199),
                        n.e(703168),
                        n.e(861649),
                        n.e(960816),
                        n.e(439778),
                        n.e(363071),
                    ]).then(n.bind(n, 385913));
                    return (n) => (0, i.jsx)(e, { ...n, user: l, channel: t, showModalItems: !1 });
                });
            return;
        }
        if (t.isModeratorReportChannel())
            return void (0, c.L3)(e, async () => {
                let { default: e } = await Promise.all([
                    n.e(926132),
                    n.e(393336),
                    n.e(146652),
                    n.e(391763),
                    n.e(491001),
                    n.e(676156),
                    n.e(947502),
                    n.e(343266),
                    n.e(550033),
                    n.e(319390),
                    n.e(430997),
                    n.e(379995),
                    n.e(473217),
                    n.e(578580),
                ]).then(n.bind(n, 907647));
                return (n) => (0, i.jsx)(e, { ...n, channel: t });
            });
        let l = R.A.getGuild(t.getGuildId());
        null != l &&
            (0, c.L3)(e, async () => {
                let { default: e } = await Promise.all([
                    n.e(926132),
                    n.e(393336),
                    n.e(893190),
                    n.e(146652),
                    n.e(391763),
                    n.e(763096),
                    n.e(491001),
                    n.e(676156),
                    n.e(603998),
                    n.e(916758),
                    n.e(356664),
                    n.e(947502),
                    n.e(343266),
                    n.e(550033),
                    n.e(965789),
                    n.e(319390),
                    n.e(356675),
                    n.e(412255),
                    n.e(63340),
                    n.e(309004),
                    n.e(443643),
                    n.e(741111),
                    n.e(150773),
                    n.e(626198),
                    n.e(414712),
                    n.e(430997),
                    n.e(127671),
                    n.e(379995),
                    n.e(381821),
                    n.e(697367),
                    n.e(544058),
                    n.e(967874),
                    n.e(591377),
                    n.e(899202),
                    n.e(35723),
                    n.e(566378),
                    n.e(736621),
                    n.e(536478),
                    n.e(231140),
                    n.e(256372),
                    n.e(29542),
                    n.e(771150),
                    n.e(473217),
                    n.e(588251),
                    n.e(117928),
                    n.e(350695),
                    n.e(248804),
                    n.e(638114),
                    n.e(122574),
                    n.e(611036),
                ]).then(n.bind(n, 823255));
                return (n) => (0, i.jsx)(e, { ...n, channel: t, guild: l });
            });
    };
    renderChannelInfo() {
        let { channelInfo: e } = this.props;
        return null == e ? null : (0, i.jsx)("div", { className: ec.yW, children: e });
    }
    renderChannelItemWrapper(e) {
        return this.props.renderChannelItemWrapper?.(e) ?? e;
    }
    render() {
        let {
                channel: e,
                guild: t,
                selected: n,
                muted: l,
                unread: s,
                hasActiveThreads: a,
                hasMoreActiveThreads: d,
                mentionCount: c,
                connectChannelDropTarget: u,
                connectChannelDragSource: h,
                connectDragPreview: g,
                canReorderChannel: m,
                isSubscriptionGated: p,
                isFavoriteSuggestion: I,
                subtitle: _,
                forceTopLevelThread: x,
                embeddedApps: S,
                resolvedUnreadSetting: N,
                enableActivities: b,
                isSuggestedSection: y,
                sorting: G,
                appFrameId: v,
                appRunningLabel: j,
            } = this.props,
            { shouldShowThreadsPopout: L, shouldShowActivities: U } = this.state,
            R = b && null != S && S.length > 0,
            D = (0, f.M)(_),
            M = y ? { source: T.A.CHANNEL_LIST_SUGGESTED_SECTION } : void 0,
            O = (0, A.Ay)({
                channel: e,
                unread: s,
                mentionCount: c,
                isSubscriptionGated: p,
                embeddedActivitiesCount: S?.length,
            }),
            V = {
                className: ec.Ki,
                channel: e,
                guild: t,
                selected: !I && n,
                muted: l,
                unread: s,
                mentionCount: c,
                hasActiveThreads: a,
                subtitle: D?.subtitle,
                subtitleColor: D?.color,
                onMouseDown: this.handleMouseDown,
                onMouseEnter: this.handleChannelItemMouseEnter,
                onContextMenu: this.handleContextMenu,
                connectDragPreview: m ? g : null,
                isFavoriteSuggestion: I,
                channelTypeOverride: x ? et.rbe.GUILD_TEXT : void 0,
                resolvedUnreadSetting: N,
                transitionExtras: M,
                iconClassName: null != j ? ec.Gj : void 0,
                iconTooltipText: j ?? void 0,
                "aria-label": null != j ? `${O}, ${j}` : O,
            },
            H = this.props.getChannelItemOverrides?.(V),
            B = (0, i.jsxs)("li", {
                className: r()(this.getClassName(), { [ec.r9]: this.isDisabled(), [ec.wH]: n }),
                "data-dnd-name": (0, C.m1)(e, w.default, P.A),
                onMouseEnter: d || R ? this.handleMouseEnter : void 0,
                onMouseLeave: d || R ? this.handleMouseLeave : void 0,
                children: [
                    (0, i.jsx)(o.Y, {
                        targetElementRef: this.channelItemRef,
                        position: "right",
                        renderPopout: this.renderPopout,
                        onRequestClose: this.handleClosePopout,
                        spacing: 17,
                        shouldShow: (d && this.state.shouldShowThreadsPopout) || (R && this.state.shouldShowActivities),
                        children: () =>
                            this.renderChannelItemWrapper(
                                (0, i.jsxs)(eC.Ay, {
                                    ref: this.channelItemRef,
                                    ...V,
                                    ...H,
                                    children: [
                                        I &&
                                            (0, i.jsxs)(i.Fragment, {
                                                children: [
                                                    this.renderAcceptSuggestionButton(),
                                                    this.renderRemoveSuggestionButton(),
                                                ],
                                            }),
                                        !I &&
                                            (0, i.jsxs)(i.Fragment, {
                                                children: [
                                                    this.props.renderTrailingAccessory?.(e),
                                                    this.renderChannelInfo(),
                                                    e.type === et.rbe.GUILD_APP
                                                        ? (0, i.jsxs)(i.Fragment, {
                                                              children: [
                                                                  (0, i.jsx)(em, { channel: e, isSuggestedSection: y }),
                                                                  this.renderEditButton({ hoverOnly: !0 }),
                                                                  null != v
                                                                      ? (0, i.jsx)(eu, { channel: e, frameId: v })
                                                                      : null,
                                                              ],
                                                          })
                                                        : (0, i.jsxs)(i.Fragment, {
                                                              children: [
                                                                  this.renderInviteButton(),
                                                                  this.renderEditButton(),
                                                              ],
                                                          }),
                                                ],
                                            }),
                                    ],
                                }),
                            ),
                    }),
                    e.type !== et.rbe.GUILD_APP || I
                        ? null
                        : (0, i.jsx)(E.A, {
                              applicationId: e.application_id,
                              guildId: e.guild_id,
                              targetElementRef: this.channelItemRef,
                              disabled: !0 === G || L || U,
                              position: "right",
                              spacing: 17,
                          }),
                ],
            }),
            k = this.props.renderRow?.(B) ?? B;
        return m ? u(h(k)) : k;
    }
}
let eV = (0, u.a)(eP);
function ew(e) {
    let { TextChannelRow: t, ...n } = e,
        { channel: l, guild: s, disableSorting: r, isFavoriteCategory: o, muted: d, selected: c } = n,
        { hasActiveThreads: u, hasMoreActiveThreads: A } = (0, j.NR)(l),
        C = (0, a.cf)([O.Ay], () => ({
            unread: O.Ay.hasUnread(l.id),
            ackMessageId: O.Ay.ackMessageId(l.id),
            isLowImportanceMention: O.Ay.getIsMentionLowImportance(l.id),
        })),
        f = (0, a.bG)([V.Ay], () => V.Ay.resolveUnreadSetting(l)),
        E = (0, a.cf)([L.A, D.A], () => {
            let e = L.A.getChannel(l.parent_id);
            return {
                canManageChannel: D.A.can(et.xBc.MANAGE_CHANNELS, l),
                canReorderChannel:
                    !0 !== r &&
                    ((0, G.s8)(s.id) ||
                        (null != e ? D.A.can(et.xBc.MANAGE_CHANNELS, e) : D.A.can(et.xBc.MANAGE_CHANNELS, s))),
            };
        }),
        I = (0, a.bG)([v.A], () => v.A.shouldIndicateNewChannel(s.id, l.id)),
        { needSubscriptionToAccess: _, isSubscriptionGated: x } = (0, y.A)(l.id),
        S = (0, a.bG)([V.Ay], () => V.Ay.isFavorite(s.id, l.id)),
        N = (0, m.ni)(l),
        b = (0, h.Gp)(l.id),
        T = (0, eA.A)({
            channel: l,
            isChannelCollapsed: !1,
            isChannelSelected: c,
            isSubscriptionGated: x,
            needSubscriptionToAccess: _,
            isNewChannel: I,
            muted: d,
            enableActivities: b,
            resolvedUnreadSetting: f,
        }),
        R = (0, g.Ay)(l),
        P = (0, a.bG)([M.A, U.Ay], () => M.A.getChannelId() !== l.id && U.Ay.isCurrentUserGuest(l.getGuildId())),
        { frameId: w, runningLabel: H } = (0, p.A)(l);
    return P
        ? null
        : (0, i.jsx)(t ?? eV, {
              ...C,
              ...E,
              ...n,
              hasActiveThreads: u,
              hasMoreActiveThreads: A,
              isSubscriptionGated: x,
              needSubscriptionToAccess: _,
              isNewChannel: I && n.canBeNewChannel,
              isFavoriteSuggestion: o && !S,
              channelIsContentGated: N,
              channelInfo: T,
              embeddedApps: R,
              resolvedUnreadSetting: f,
              hasChannelInfo: null != T,
              enableActivities: b,
              appFrameId: w,
              appRunningLabel: H,
          });
}
