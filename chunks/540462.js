n.r(t);
var i = n(477900),
    l = n(582128),
    a = n(503698),
    s = n.n(a),
    r = n(284009),
    o = n.n(r),
    c = n(404598),
    d = n(855986),
    u = n(554146),
    p = n(451988),
    h = n(821609),
    A = n(858899),
    m = n(38021),
    g = n(367513),
    x = n(442433),
    C = n(966608),
    f = n(597798),
    I = n(401843),
    N = n(817281),
    E = n(820284),
    y = n(765671),
    j = n(475743),
    T = n(646865),
    _ = n(10716),
    v = n(991898),
    S = n(933958),
    P = n(47294),
    O = n(793574),
    R = n(149468),
    L = n(688810),
    b = n(139286),
    U = n(587895),
    M = n(235986),
    w = n(771781),
    D = n(643501),
    V = n(857253),
    G = n(652896),
    k = n(279250),
    B = n(267102),
    F = n(574172),
    H = n(869146),
    z = n(976860),
    W = n(714736),
    Y = n(75139),
    X = n(410828),
    K = n(940518),
    q = n(326567),
    Z = n(964404),
    Q = n(306852),
    J = n(105225),
    $ = n(874739),
    ee = n(461782),
    et = n(447404),
    en = n(401685),
    ei = n(20465),
    el = n(156652),
    ea = n(622770),
    es = n(423562),
    er = n(520006),
    eo = n(128286),
    ec = n(619344),
    ed = n(821747),
    eu = n(418241),
    ep = n(708416),
    eh = n(488947),
    eA = n(12830),
    em = n(125248),
    eg = n(616356),
    ex = n(46653),
    eC = n(249288),
    ef = n(696451),
    eI = n(71393),
    eN = n(576705),
    eE = n(309010),
    ey = n(287809),
    ej = n(977997),
    eT = n(129230),
    e_ = n(147036),
    ev = n(203982),
    eS = n(723702),
    eP = n(253400),
    eO = n(475815),
    eR = n(218394),
    eL = n(628983),
    eb = n(520698),
    eU = n(43189),
    eM = n(518530),
    ew = n(681281),
    eD = n(587837),
    eV = n(675853),
    eG = n(384059),
    ek = n(480890),
    eB = n(806931),
    eF = n(652215),
    eH = n(146587),
    ez = n(880162);
let eW = { [eF.DUB.NORMAL]: ez.qb, [eF.DUB.MINIMUM]: ez.Bp, [eF.DUB.NO_CHAT]: ez.Oo, [eF.DUB.FULL_SCREEN]: ez.iy },
    eY = { [eF.BRT.POPOUT]: ez.SW, [eF.BRT.APP]: null, [eF.BRT.OVERLAY]: null, [eF.BRT.CALL_TILE_POPOUT]: null };
function eX(e) {
    let {
            layout: t,
            channel: n,
            selectedParticipant: l,
            canChangeLayout: a,
            canInvite: s,
            onToggleChat: r,
            maybeLeaveFullScreen: o,
        } = e,
        c = (0, en.Bx)(),
        u = (0, d.bG)([U.A], () => (l?.type === eB.lp.ACTIVITY ? U.A.getApplication(l.applicationId) : void 0)),
        p = t === eF.DUB.NO_CHAT ? ea.A.Directions.UP : ea.A.Directions.DOWN,
        h = [eF.DUB.FULL_SCREEN, eF.DUB.NO_CHAT].includes(t);
    return (0, i.jsxs)(i.Fragment, {
        children: [
            s && c < en.vs.NO_INVITE
                ? (0, i.jsx)(er.A, {
                      channel: n,
                      stream: l?.type === eB.lp.STREAM ? (0, G.Iy)(l.id) : void 0,
                      className: ez.jZ,
                      exitFullScreen: o,
                      analyticsLocation: n.type === eF.rbe.GUILD_VOICE ? eF.liQ.GUILD_CHANNEL : eF.liQ.DM_CHANNEL,
                      applicationId: u?.id,
                  })
                : null,
            a
                ? (0, i.jsx)(M.A, {
                      className: ez.P0,
                      align: M.A.Align.CENTER,
                      grow: 0,
                      children: (0, i.jsx)(ea.A, {
                          label: h ? eH.intl.string(eH.t.kkKapG) : eH.intl.string(eH.t["5MstTl"]),
                          direction: p,
                          className: ez.jZ,
                          onClick: () => {
                              ((0, eG.XJ)(O.A.VOICE_CONTROL_TRAY, eG.OP.CHAT, h), r());
                          },
                      }),
                  })
                : null,
        ],
    });
}
class eK extends l.PureComponent {
    _prevLayout = eF.DUB.MINIMUM;
    _wrapperRef = l.createRef();
    _callContainerRef = l.createRef();
    _channelChatRef = l.createRef();
    _contentRef = l.createRef();
    _videoBackgroundTooltipTimeout = new p.Ep();
    _lastIdleProps = null;
    state = { resizedHeight: Z.Ay.callHeaderHeight };
    getRootNode() {
        return (this.props.popoutWindow?.window ?? window).document.getElementById("app-mount");
    }
    componentDidMount() {
        let { channel: e, layout: t } = this.props;
        (this.currentDocument.addEventListener(eO.Wb, this.handleFullScreenChange),
            eT.default.track(eF.HAw.VIDEO_LAYOUT_TOGGLED, {
                video_layout: this.inPopout ? "popout" : t,
                ...(0, R.QS)(e.id),
            }));
    }
    componentWillUnmount() {
        (this._videoBackgroundTooltipTimeout.stop(),
            this.currentDocument.removeEventListener(eO.Wb, this.handleFullScreenChange),
            (this.inPopout && (0, eS.cX)()) || this.maybeLeaveFullScreen());
    }
    componentDidUpdate(e) {
        let {
                participantsOpen: t,
                inCall: n,
                mode: i,
                layout: l,
                stageAudienceSidebarOpen: a,
                isWindowFocused: s,
                channel: r,
            } = this.props,
            { enabled: o } = (0, W.j)(r.guild_id, "ChannelCall");
        o && n && r.isGuildVoice() && s && !e.isWindowFocused && this._lastIdleProps?.onActive();
        let c = this.getRootNode();
        (null != c &&
            e.mode === eF._Of.VIDEO &&
            i === eF._Of.VOICE &&
            (0, eO._U)(c, this.currentDocument) &&
            (0, eO.sP)(c, this.currentDocument),
            (e.participantsOpen !== t || l !== e.layout || e.stageAudienceSidebarOpen !== a) &&
                this._contentRef.current?.triggerResize(),
            e.inCall && !n && this.inPopout && this.handleClosePopout());
    }
    get nativePopoutSupported() {
        return eS.isPlatformEmbedded && eP.Ay.supportsFeature(eF.BYE.POPOUT_WINDOWS);
    }
    get popoutSupported() {
        return !eS.isPlatformEmbedded || this.nativePopoutSupported;
    }
    get popoutOpen() {
        let { popoutWindow: e } = this.props;
        return null != e && !e.closed;
    }
    get currentDocument() {
        let { popoutWindow: e } = this.props;
        return null != e && this.popoutOpen && this.inPopout ? e.document : document;
    }
    get screenMessage() {
        return this.popoutOpen && !this.inPopout && this.props.inCall
            ? { mainText: eH.intl.string(eH.t.J5bXZU) }
            : null;
    }
    get inPopout() {
        return this.props.appContext === eF.BRT.POPOUT;
    }
    get viewProperties() {
        let { layout: e, mode: t, channel: n, inCall: i, canPopout: l } = this.props,
            a = t === eF._Of.VIDEO && i && !(this.popoutOpen && !this.inPopout),
            s = t === eF._Of.VIDEO && i && this.popoutSupported && l,
            r = t !== eF._Of.VOICE && n.isPrivate() && !this.inPopout && i,
            o = n.type === eF.rbe.GUILD_VOICE,
            c = {
                renderHeader: !0,
                useTheme: !1,
                useExternalHeader: e === eF.DUB.MINIMUM || e === eF.DUB.NORMAL,
                canInvite: o,
                canPopout: s,
                canFullscreen: a,
                canChangeLayout: r,
                canStayOnTop: this.inPopout && this.nativePopoutSupported,
            };
        if (!i) return { ...c, canFullscreen: a, useTheme: !0 };
        switch (e) {
            case eF.DUB.FULL_SCREEN:
                return { ...c, canPopout: !this.inPopout && this.popoutOpen && c.canPopout };
            case eF.DUB.MINIMUM:
                return { ...c, canPopout: !1, useTheme: !0 };
            case eF.DUB.NO_CHAT:
            case eF.DUB.NORMAL:
                return { ...c };
        }
    }
    handleFullScreenChange = () => {
        let e = this.getRootNode();
        null != e &&
            ((0, eO._U)(e, this.currentDocument) ||
                this.props.layout !== eF.DUB.FULL_SCREEN ||
                this.handleFullScreen());
    };
    handleFullScreen = () => {
        let e = this.getRootNode();
        null != e &&
            (this.props.layout !== eF.DUB.FULL_SCREEN
                ? ((this._prevLayout = this.props.layout), this.handleChangeLayout(eF.DUB.FULL_SCREEN), (0, eO.tl)(e))
                : this.maybeLeaveFullScreen());
    };
    maybeLeaveFullScreen = () => {
        let e = this.getRootNode();
        null == e ||
            (this.props.layout === eF.DUB.FULL_SCREEN &&
                (this.handleChangeLayout(this._prevLayout), (0, eO.sP)(e, this.currentDocument)));
    };
    handleToggleLayout = () => {
        this.handleChangeLayout(this.props.layout === eF.DUB.NORMAL ? eF.DUB.NO_CHAT : eF.DUB.NORMAL);
    };
    handleChangeLayout = (e) => {
        let { channel: t, appContext: n, layout: i } = this.props;
        i !== e &&
            (g.A.updateLayout(t.id, e, n),
            e === eF.DUB.FULL_SCREEN && t.isPrivate() && ev._.dispatch(eF.jej.TEXTAREA_BLUR));
    };
    handleDisconnect = () => {
        this.props.layout === eF.DUB.FULL_SCREEN && this.handleFullScreen();
    };
    trackCallTileContextMenuImpression = (e, t) => {
        (0, b.x)({
            type: c.ImpressionTypes.MENU,
            name: c.ImpressionNames.CALL_TILE_CONTEXT_MENU,
            properties: {
                location: "ChannelCall",
                is_tile_owner: e.type !== eB.lp.ACTIVITY && e.user.id === this.props.currentUserId,
                tile_type: t,
            },
        });
    };
    getCallTileMenuActionHandler = function (e, t, n) {
        let i = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : eB.GK.CONTEXT_MENU;
        return (0, ek.s)(e, O.A.CHANNEL_CALL, {
            entrypoint: i,
            tileType: n,
            targetUserId: t.type !== eB.lp.ACTIVITY ? t.user.id : void 0,
        });
    };
    handleContextMenu = (e, t, l, a) => {
        let { channel: s, appContext: r, layout: c } = this.props,
            d = { onClose: () => this._lastIdleProps?.onAllowIdle("menu"), context: r };
        switch ((this._lastIdleProps?.onPreventIdle("menu"), this._lastIdleProps?.onActive(), e.type)) {
            case eB.lp.HIDDEN_STREAM:
            case eB.lp.STREAM:
                (this.trackCallTileContextMenuImpression(e, eB.qs.STREAM),
                    (0, x.L3)(
                        t,
                        async () => {
                            let { default: t } = await Promise.all([
                                n.e(189673),
                                n.e(245996),
                                n.e(529422),
                                n.e(58315),
                                n.e(338618),
                            ]).then(n.bind(n, 16001));
                            return (n) =>
                                (0, i.jsx)(t, {
                                    ...n,
                                    stream: e.stream,
                                    exitFullscreen: this.maybeLeaveFullScreen,
                                    appContext: r,
                                    minimal: l,
                                    onInteraction: this.getCallTileMenuActionHandler(
                                        "StreamContextMenu",
                                        e,
                                        eB.qs.STREAM,
                                        a,
                                    ),
                                });
                        },
                        d,
                    ));
                return;
            case eB.lp.USER:
                this.trackCallTileContextMenuImpression(e, eB.qs.USER);
                let u = ey.default.getUser(e.id);
                if (null != u) {
                    if (l)
                        return (0, q.r)(t, u, s, d, (e, t) =>
                            (0, ek.Y)({
                                menuItemProps: t,
                                menuName: e,
                                entrypoint: eB.GK.THREE_DOT,
                                tileType: eB.qs.USER,
                                targetUserId: u.id,
                                location: O.A.CHANNEL_CALL,
                            }),
                        );
                    switch (s.type) {
                        case eF.rbe.DM:
                            return (0, x.L3)(
                                t,
                                async () => {
                                    let { default: t } = await Promise.all([
                                        n.e(463317),
                                        n.e(926132),
                                        n.e(893190),
                                        n.e(146652),
                                        n.e(391763),
                                        n.e(491001),
                                        n.e(375441),
                                        n.e(189673),
                                        n.e(797558),
                                        n.e(576432),
                                        n.e(229787),
                                        n.e(451162),
                                        n.e(576665),
                                        n.e(947502),
                                        n.e(715038),
                                        n.e(965789),
                                        n.e(245996),
                                        n.e(935483),
                                        n.e(242204),
                                        n.e(150773),
                                        n.e(529422),
                                        n.e(823427),
                                        n.e(97009),
                                        n.e(307059),
                                        n.e(275289),
                                        n.e(17244),
                                        n.e(996028),
                                        n.e(298199),
                                        n.e(861649),
                                        n.e(439778),
                                    ]).then(n.bind(n, 385913));
                                    return (n) =>
                                        (0, i.jsx)(t, {
                                            ...n,
                                            showChannelCallItems: !0,
                                            showMediaItems: !0,
                                            user: u,
                                            channel: s,
                                            showModalItems: !0,
                                            onInteraction: this.getCallTileMenuActionHandler(
                                                "DMUserContextMenu",
                                                e,
                                                eB.qs.USER,
                                            ),
                                        });
                                },
                                d,
                            );
                        case eF.rbe.GROUP_DM:
                            return (0, x.L3)(
                                t,
                                async () => {
                                    let { default: t } = await Promise.all([
                                        n.e(463317),
                                        n.e(926132),
                                        n.e(893190),
                                        n.e(146652),
                                        n.e(189673),
                                        n.e(797558),
                                        n.e(576432),
                                        n.e(229787),
                                        n.e(451162),
                                        n.e(576665),
                                        n.e(715038),
                                        n.e(624198),
                                        n.e(245996),
                                        n.e(242204),
                                        n.e(529422),
                                        n.e(823427),
                                        n.e(307059),
                                        n.e(843326),
                                    ]).then(n.bind(n, 183245));
                                    return (n) =>
                                        (0, i.jsx)(t, {
                                            ...n,
                                            showChannelCallItems: !0,
                                            showMediaItems: !0,
                                            showChatItems: c === eF.DUB.MINIMUM || c === eF.DUB.NORMAL,
                                            user: u,
                                            channel: s,
                                            showModalItems: !0,
                                            onInteraction: this.getCallTileMenuActionHandler(
                                                "GroupDMUserContextMenu",
                                                e,
                                                eB.qs.USER,
                                            ),
                                        });
                                },
                                d,
                            );
                        case eF.rbe.GUILD_VOICE:
                        case eF.rbe.GUILD_STAGE_VOICE:
                        case eF.rbe.PUBLIC_THREAD:
                        case eF.rbe.PRIVATE_THREAD:
                            let a = s.getGuildId();
                            return (
                                o()(null != a, "GuildID null for guild voice channel"),
                                (0, x.L3)(
                                    t,
                                    async () => {
                                        let { default: t } = await Promise.all([
                                            n.e(463317),
                                            n.e(893190),
                                            n.e(189673),
                                            n.e(797558),
                                            n.e(576432),
                                            n.e(229787),
                                            n.e(451162),
                                            n.e(576665),
                                            n.e(715038),
                                            n.e(624198),
                                            n.e(144472),
                                            n.e(245996),
                                            n.e(242204),
                                            n.e(529422),
                                            n.e(823427),
                                            n.e(495861),
                                            n.e(307059),
                                            n.e(343116),
                                            n.e(470314),
                                            n.e(70515),
                                            n.e(404524),
                                            n.e(654148),
                                            n.e(666939),
                                            n.e(281165),
                                            n.e(184841),
                                        ]).then(n.bind(n, 107632));
                                        return (n) =>
                                            (0, i.jsx)(t, {
                                                ...n,
                                                showMediaItems: !0,
                                                showChannelCallItems: !0,
                                                showStageChannelItems: s.isGuildStageVoice(),
                                                showChatItems: !1,
                                                user: u,
                                                channel: s,
                                                guildId: a,
                                                showModalItems: !0,
                                                onInteraction: this.getCallTileMenuActionHandler(
                                                    "GuildChannelUserContextMenu",
                                                    e,
                                                    eB.qs.USER,
                                                ),
                                            });
                                    },
                                    d,
                                )
                            );
                    }
                }
        }
    };
    handleCallResize = (e) => {
        this.setState({ resizedHeight: e });
    };
    handleSelectParticipant = (e, t) => {
        let { channel: n, selectedParticipant: i, allActiveStreams: l, inCall: a, mode: s } = this.props;
        ((0, eB.Ay)(e) &&
            (0, k.eo)(n, ej.A, eI.A, eN.A, D.default)[0] &&
            (f.default.selectVoiceChannel(n.id),
            0 === l.filter((t) => (0, G._z)(t) === e.id && t.state !== eF.XYD.ENDED).length &&
                (0, I.A9)((0, G.Iy)(e.id), { forceMultiple: t.shiftKey })),
            a &&
                s === eF._Of.VIDEO &&
                (i?.id === e.id ? g.A.selectParticipant(n.id, null) : g.A.selectParticipant(n.id, e.id)));
    };
    handleSelectVoiceChannelAppPipParticipant = (e, t) => {
        let { channel: n, selectedParticipant: i } = this.props;
        ((0, eu.s)(n.id), i?.id !== e.id && this.handleSelectParticipant(e, t));
    };
    handleOpenPopout = () => {
        let { channel: e, connectedEmbeddedActivity: t } = this.props;
        async function n() {
            t?.applicationId != null && (await (0, v.od)(t.applicationId, e.id));
            let n = e.getGuildId();
            (null == n || ef.Ay.isCurrentUserGuest(n) || (0, z.pX)((0, e_.vJ)(n)), F.d8(e));
        }
        null == t || (0, T.f)() ? n() : (0, P.A)({ onConfirm: n });
    };
    handleStayOnTop = (e) => {
        ((0, eG.XJ)(O.A.VOICE_CONTROL_TRAY, eG.OP.STAY_ON_TOP, e), F.uR(eF.MLl.CHANNEL_CALL_POPOUT, e));
    };
    handleClosePopout = () => {
        F.close(eF.MLl.CHANNEL_CALL_POPOUT);
    };
    handleFullscreenParticipant = (e, t) => {
        let { layout: n, selectedParticipant: i } = this.props,
            l = n === eF.DUB.FULL_SCREEN;
        (((!l && i?.id !== e.id) || (l && i?.id === e.id)) && this.handleSelectParticipant(e, t),
            this.handleFullScreen());
    };
    renderBottomCenter = () => {
        let { channel: e, inCall: t, layout: n } = this.props;
        return e.isGuildStageVoice()
            ? t
                ? (0, i.jsx)(X.Ti, { channel: e })
                : null
            : t || n === eF.DUB.MINIMUM || n === eF.DUB.NORMAL
              ? (0, i.jsx)(J.Ay, {
                    exitFullScreen: this.maybeLeaveFullScreen,
                    channel: e,
                    onDisconnectCall: this.handleDisconnect,
                    idleProps: this._lastIdleProps,
                })
              : null;
    };
    renderBottomLeft = () => {
        let { layout: e, channel: t, selectedParticipant: n, inCall: l } = this.props,
            { canChangeLayout: a, canInvite: s } = this.viewProperties,
            r =
                e === eF.DUB.FULL_SCREEN
                    ? () => {
                          ((this._prevLayout = eF.DUB.NORMAL), this.handleFullScreen());
                      }
                    : this.handleToggleLayout;
        return !l || t.isGuildStageVoice()
            ? null
            : (0, i.jsx)(eX, {
                  layout: e,
                  channel: t,
                  selectedParticipant: n,
                  canChangeLayout: a,
                  canInvite: s,
                  onToggleChat: r,
                  maybeLeaveFullScreen: this.maybeLeaveFullScreen,
              });
    };
    renderBottomRight = () => {
        let { popoutWindow: e, popoutWindowAlwaysOnTop: t, currentUserId: n, selectedParticipant: l } = this.props,
            { canFullscreen: a, canStayOnTop: s, canPopout: r, useTheme: o } = this.viewProperties;
        return (0, i.jsxs)(i.Fragment, {
            children: [
                null != l && l.type !== eB.lp.ACTIVITY && l.user.id !== n
                    ? (0, i.jsx)(ed.A, {
                          context: (0, eb.A)(l.type),
                          userId: l.user.id,
                          currentWindow: this.inPopout ? (e ?? void 0) : window,
                          sliderClassName: ez.MQ,
                          className: ez.iq,
                          location: O.A.VOICE_CONTROL_TRAY,
                      })
                    : null,
                s
                    ? (0, i.jsx)(ec.A, {
                          className: ez.iq,
                          popoutWindowAlwaysOnTop: t,
                          onToggleStayOnTop: this.handleStayOnTop,
                      })
                    : null,
                r
                    ? (0, i.jsx)(eo.A, {
                          themeable: o,
                          popoutOpen: this.popoutOpen,
                          className: ez.iq,
                          onOpenPopout: () => {
                              ((0, eG.XJ)(O.A.VOICE_CONTROL_TRAY, eG.OP.POPOUT, !0), this.handleOpenPopout());
                          },
                          onClosePopout: () => {
                              ((0, eG.XJ)(O.A.VOICE_CONTROL_TRAY, eG.OP.POPOUT, !1), this.handleClosePopout());
                          },
                      })
                    : null,
                a
                    ? (0, i.jsx)(es.A, {
                          themeable: o,
                          node: this.getRootNode(),
                          guestWindow: e,
                          className: ez.iq,
                          onClick: () => {
                              ((0, eG.XJ)(
                                  O.A.VOICE_CONTROL_TRAY,
                                  eG.OP.FULL_SCREEN,
                                  this.props.layout !== eF.DUB.FULL_SCREEN,
                              ),
                                  this.handleFullScreen());
                          },
                      })
                    : null,
            ],
        });
    };
    handleToastClick = (e) => {
        (g.A.updateChatOpen(e.channel_id, !0),
            C.A.jumpToMessage({ channelId: e.channel_id, messageId: e.id, flash: !0 }));
    };
    renderChatToasts = () => {
        let { showChatToasts: e, chatOpen: t, channel: n, inCall: l } = this.props;
        return !e || t || (this.popoutOpen && !this.inPopout && l)
            ? null
            : (0, i.jsx)(eU.Ay, {
                  children: (0, i.jsx)(ei.A, {
                      className: ez.T6,
                      channelId: n.id,
                      onToastClick: this.handleToastClick,
                  }),
              });
    };
    renderVoiceChannelEffects = () => {
        let { channel: e, callContainerDimensions: t } = this.props;
        return (0, i.jsx)(eV.Ay, { children: (0, i.jsx)(em.A, { callHeight: t.height, channelId: e.id }) });
    };
    renderHeader = () => {
        let {
                renderExternalHeader: e,
                channel: t,
                guild: n,
                appContext: l,
                chatOpen: a,
                stageAudienceSidebarOpen: s,
                inCall: r,
            } = this.props,
            { useExternalHeader: o, renderHeader: c } = this.viewProperties;
        return c
            ? (0, i.jsx)(et.A, {
                  children: (0, i.jsx)("div", {
                      className: ez.dL,
                      children: o
                          ? e?.()
                          : (0, i.jsx)(ew.A, {
                                channel: t,
                                guild: n,
                                appContext: l,
                                inCall: r,
                                isChatOpen: a || (this.popoutOpen && !this.inPopout && r),
                                isStageAudienceSidebarOpen: s || (this.popoutOpen && !this.inPopout && r),
                                exitFullScreen: this.maybeLeaveFullScreen,
                            }),
                  }),
              })
            : null;
    };
    renderContent(e) {
        let {
                popoutType: t,
                selectedParticipant: n,
                inCall: l,
                hasConnectPermission: a,
                mode: s,
                participantsOpen: r,
                participants: o,
                filteredParticipants: c,
                participantsVersion: d,
                channel: u,
                guild: p,
                layout: h,
                forceShowControls: A,
                awaitingRemoteSessionInfo: m,
                currentChannelActivities: g,
                callContainerDimensions: x,
            } = this.props,
            C = u.isGuildStageVoice(),
            f = h === eF.DUB.MINIMUM,
            I = f || h === eF.DUB.NORMAL,
            N = l && s === eF._Of.VIDEO,
            E = (g?.length ?? 0) > 0 && u.isPrivate();
        this._lastIdleProps = e;
        let y = !l || !(this.popoutOpen && !this.inPopout),
            j = !A && l && !f && e.idle,
            T = (0, i.jsx)($.A, {
                ref: this._contentRef,
                inCall: l,
                channel: u,
                hasConnectPermission: a,
                guild: p,
                participants: o,
                filteredParticipants: c,
                participantsVersion: d,
                selectedParticipant: N ? n : null,
                layout: h,
                idle: e.idle,
                mode: s,
                onSelectParticipant: this.handleSelectParticipant,
                onContextMenuParticipant: this.handleContextMenu,
                showParticipants: r && (!I || E),
                popoutType: t,
                awaitingRemoteSessionInfo: m,
                callContainerDimensions: x,
            }),
            _ = T;
        return (
            C &&
                (_ = (0, i.jsx)(X.nM, {
                    channel: u,
                    inCall: l,
                    hasConnectPermission: a,
                    hasSpeakers: o.length > 0,
                    children: T,
                })),
            (0, i.jsx)(el.A, {
                renderHeader: this.renderHeader,
                renderBottomLeft: this.renderBottomLeft,
                renderBottomCenter: this.renderBottomCenter,
                renderBottomRight: this.renderBottomRight,
                renderChatToasts: u.isGuildVoiceOrThread() || C ? this.renderChatToasts : void 0,
                renderVoiceChannelEffects: this.renderVoiceChannelEffects,
                ...e,
                screenMessage: this.screenMessage,
                disableGradients: !l || f,
                idle: j,
                children: y && (this.renderVoiceChannelAppSurface() ?? _),
            })
        );
    }
    renderVoiceChannelAppSurface() {
        let { channel: e, currentVoiceChannelApplicationId: t } = this.props;
        return null == t
            ? null
            : (0, i.jsx)(eA.A, {
                  applicationId: t,
                  channelId: e.id,
                  guildId: e.guild_id ?? void 0,
                  renderPipOverlay: (t, n) => {
                      let { width: l, height: a } = n;
                      return (0, i.jsx)(Q.A, {
                          channel: e,
                          participants: t,
                          width: l,
                          height: a,
                          onSelectParticipant: this.handleSelectVoiceChannelAppPipParticipant,
                          onContextMenuParticipant: this.handleContextMenu,
                      });
                  },
              });
    }
    render() {
        let {
                layout: e,
                channel: t,
                guild: n,
                mode: l,
                chatOpen: a,
                appContext: r,
                maxSidebarWidth: o,
                maxHeight: c,
                inCall: d,
                stageAudienceSidebarOpen: u,
            } = this.props,
            { resizedHeight: p } = this.state,
            A = l === eF._Of.VIDEO,
            m = e !== eF.DUB.NO_CHAT && e !== eF.DUB.FULL_SCREEN && null != c,
            g = eF.NJ8.ONYX,
            x = !d || !this.popoutOpen || this.inPopout,
            C = t.getGuildId(),
            f = u && x && null != C;
        return (0, i.jsxs)("div", {
            className: s()(ez.iE, eW[e], eY[r], {
                [ez.XW]: this.popoutOpen && !this.inPopout && e !== eF.DUB.NO_CHAT && t.isPrivate(),
                [ez.Ki]: A,
                [ez.vc]: a || f,
                [ez.ty]: m,
            }),
            ref: (e) => {
                ((this._wrapperRef.current = e), (this.props.wrapperRef.current = e));
            },
            style: m && null != p ? { minHeight: 230, maxHeight: c, height: p } : void 0,
            children: [
                (0, i.jsx)(h.N, {
                    theme: g,
                    children: (t) =>
                        (0, i.jsx)("div", {
                            className: s()(ez.ik, a || f || e !== eF.DUB.FULL_SCREEN ? void 0 : ez.iy, t),
                            ref: (e) => {
                                ((this._callContainerRef.current = e), (this.props.callContainerRef.current = e));
                            },
                            children: (0, i.jsx)(ee.Ay, { timeout: 2e3, children: (e) => this.renderContent(e) }),
                        }),
                }),
                m &&
                    (0, i.jsx)(eD.A, {
                        minHeight: 230,
                        maxHeight: c,
                        resizableNode: this._wrapperRef,
                        onResize: this.handleCallResize,
                        onResizeEnd: this.props.updateStoredCallHeaderHeight,
                    }),
                (0, i.jsxs)("div", {
                    className: ez.B2,
                    ref: (e) => {
                        ((this._channelChatRef.current = e), (this.props.channelChatRef.current = e));
                    },
                    children: [
                        f && (0, i.jsx)(Y.A, { channel: t, guildId: C, maxWidth: o }),
                        x && a && (0, i.jsx)(eM.A, { channel: t, guild: n, maxWidth: o }),
                    ],
                }),
            ],
        });
    }
}
n.d(
    t,
    {},
    {
        IDLE_TIMEOUT: 2e3,
        default: function (e) {
            let { channel: t, renderExternalHeader: n, maxHeight: a, canPopout: s = !0, popoutType: r } = e,
                { width: o = 0, ref: c } = (0, y.Ay)(),
                { width: p = 0, height: h = 0, ref: g } = (0, y.Ay)(),
                { ref: x } = (0, y.Ay)(),
                C = (0, B.Us)(),
                f = (0, V.A)(),
                I = (0, d.bG)([eE.Ay], () => (f?.channelId ?? eE.Ay.getVoiceChannelId()) === t.id),
                T = t.isGuildStageVoice();
            (0, K.A)(T);
            let {
                    participants: v,
                    filteredParticipants: P,
                    participantsVersion: R,
                    mode: b,
                    layout: U,
                    participantsOpen: M,
                    chatOpen: G,
                    stageAudienceSidebarOpen: k,
                    selectedParticipant: F,
                } = (0, d.cf)(
                    [eL.A],
                    () => {
                        let e = C === eF.BRT.POPOUT,
                            n = eL.A.getMode(t.id),
                            i = eL.A.getLayout(t.id, C);
                        e && (n = eF._Of.VIDEO);
                        let l = n === eF._Of.VIDEO ? i : eF.DUB.MINIMUM;
                        e && l !== eF.DUB.FULL_SCREEN && (l = eF.DUB.NO_CHAT);
                        let a = T ? eL.A.getStageSpeakerParticipants(t.id) : null,
                            s = n !== eF._Of.VOICE ? eL.A.getSelectedParticipant(t.id) : null;
                        return (
                            null == s || null == a || a.includes(s) || (s = null),
                            {
                                mode: n,
                                layout: l,
                                selectedParticipant: s,
                                participants: a ?? eL.A.getParticipants(t.id),
                                filteredParticipants: a ?? eL.A.getFilteredParticipants(t.id),
                                participantsOpen: eL.A.getParticipantsOpen(t.id),
                                chatOpen: eL.A.getChatOpen(t.id),
                                stageAudienceSidebarOpen: T && eL.A.getStageAudienceSidebarOpen(t.id),
                                participantsVersion: eL.A.getParticipantsVersion(t.id),
                            }
                        );
                    },
                    [C, t.id, T],
                ),
                z = (0, d.yK)([eg.A], () => eg.A.getAllActiveStreams()),
                { selectedStream: W } = (0, d.cf)(
                    [eg.A],
                    () => ({ selectedStream: null != F ? eg.A.getActiveStreamForStreamKey(F.id) : null }),
                    [F],
                ),
                Y = (0, d.bG)([eI.A], () => eI.A.getGuild(t.getGuildId())),
                X = (0, d.bG)([ex.default], () => ex.default.getId()),
                { popoutWindow: q, popoutWindowAlwaysOnTop: Q } = (0, d.cf)([H.A], () => ({
                    popoutWindow: H.A.getWindow(eF.MLl.CHANNEL_CALL_POPOUT),
                    popoutWindowAlwaysOnTop: H.A.getIsAlwaysOnTop(eF.MLl.CHANNEL_CALL_POPOUT),
                })),
                J = (0, d.bG)([eN.A], () => eN.A.can(eF.xBc.CONNECT, t)),
                $ = (0, d.bG)([eC.A], () => eC.A.getToastsEnabled(t.id)),
                ee = (0, d.bG)([D.default], () => D.default.getAwaitingRemoteSessionInfo()),
                et = (0, d.bG)([Z.Ay], () => Z.Ay.callHeaderHeight),
                en = l.useCallback((e) => {
                    N.Ay.updatedUnsyncedSettings({ callHeaderHeight: e });
                }, []),
                ei = (0, d.bG)([_.A], () => _.A.getFetchState(), []),
                el = (0, j.Ay)(ei);
            l.useEffect(() => {
                ei === _.$.ERROR &&
                    el !== _.$.ERROR &&
                    (0, A.P0)({ text: eH.intl.string(eH.t["AlJyI+"]), variant: "critical" });
            }, [ei, el]);
            let ea = (0, d.bG)([S.Ay], () => S.Ay.getSelfEmbeddedActivityForChannel(t.id), [t]),
                es = (0, w.mB)(u.M.CALL_CHAT_BUTTON_TEXT_IN_VOICE_COACH_MARK),
                { analyticsLocations: er } = (0, L.Ay)(O.A.CHANNEL_CALL),
                eo = S.Ay.getEmbeddedActivitiesForChannel(t.id),
                ec = (0, eR.j)(),
                ed = (0, ep.d7)(t, I),
                eu = (0, ep.kM)(t),
                eA = (0, eh.F)(C) && eu ? ed : null,
                { theme: em } = (0, m.wR)();
            return (0, i.jsx)(L.f5, {
                value: er,
                children: (0, i.jsx)(E.A, {
                    page: eF.liQ.CHANNEL_CALL,
                    children: (0, i.jsx)(eU.qh, {
                        children: (0, i.jsxs)(eV.CB, {
                            children: [
                                (0, i.jsx)(eK, {
                                    channel: t,
                                    guild: Y,
                                    hasConnectPermission: J,
                                    participantsOpen: M,
                                    renderExternalHeader: n,
                                    appContext: C,
                                    popoutWindow: q,
                                    popoutWindowAlwaysOnTop: Q,
                                    selectedStream: W,
                                    mode: b,
                                    inCall: I,
                                    participants: v,
                                    filteredParticipants: P,
                                    participantsVersion: R,
                                    layout: U,
                                    chatOpen: G,
                                    maxSidebarWidth: o - 550,
                                    currentUserId: X,
                                    selectedParticipant: F,
                                    allActiveStreams: z,
                                    connectedEmbeddedActivity: ea ?? void 0,
                                    showChatToasts: $,
                                    storedCallHeaderHeight: et,
                                    updateStoredCallHeaderHeight: en,
                                    wrapperRef: c,
                                    callContainerDimensions: { width: p, height: h },
                                    callContainerRef: g,
                                    channelChatRef: x,
                                    width: o,
                                    maxHeight: a,
                                    forceShowControls: es,
                                    awaitingRemoteSessionInfo: ee,
                                    currentChannelActivities: eo,
                                    theme: em,
                                    canPopout: s,
                                    popoutType: r,
                                    isWindowFocused: ec,
                                    currentVoiceChannelApplicationId: eA,
                                    stageAudienceSidebarOpen: k,
                                }),
                                !t.isPrivate() && (0, i.jsx)(eV.wQ, {}),
                                (0, i.jsx)(eU.WD, {}),
                            ],
                        }),
                    }),
                }),
            });
        },
    },
);
