n.d(t, { A: () => eh });
var l = n(477900),
    i = n(582128),
    s = n(284009),
    a = n.n(s),
    r = n(855986),
    o = n(139033),
    c = n(314116),
    d = n(477155),
    u = n(192308),
    h = n(725570),
    m = n(265872),
    g = n(939249),
    p = n(830215),
    A = n(857182),
    f = n(778858),
    C = n(775602),
    E = n(315982),
    x = n(480900),
    I = n(311043),
    S = n(60465),
    b = n(409626),
    y = n(422069),
    _ = n(652215),
    T = n(624458),
    j = n(821124),
    N = n(202384),
    v = n(513461),
    M = n(709977),
    R = n(212455),
    D = n(617020),
    L = n(116833),
    k = n(146587);
let O = function (e) {
    let { guild: t, onAccept: n, onClose: i, ...s } = e;
    return (0, l.jsx)(D.k, {
        ...s,
        onClose: function () {
            return (n(), i());
        },
        graphic: {
            type: "dynamic",
            component: L.DynamicGraphicComponent.MEMBER_VERIFICATION_SUCCESS,
            props: { guild: t },
        },
        title: k.intl.formatToPlainString(k.t.TMNpew, { guildName: t.name }),
        subtitle: k.intl.string(k.t.cLuoAc),
    });
};
var P = n(73153),
    U = n(857071);
let G = null,
    w = null;
function F() {
    let e = U.A.mostRecentLurkedGuildId();
    null != e ? ((G = e), (w = null)) : ((w = null != G ? G : null), (G = null));
}
class H extends r.Ay.Store {
    static displayName = "LurkerModePopoutStore";
    initialize() {
        this.syncWith([U.A], F);
    }
    shouldShowPopout(e) {
        return w === e;
    }
}
let B = new H(P.h);
var V = n(534514),
    K = n(834730),
    z = n(43990),
    W = n(521790);
let $ = function (e) {
    let { guild: t, onClose: i } = e;
    return (0, l.jsxs)("div", {
        className: W.kL,
        children: [
            (0, l.jsx)("img", { alt: "", className: W.Sl, src: n(960416) }),
            (0, l.jsxs)("div", {
                className: W.Qs,
                children: [
                    (0, l.jsx)(V.D, {
                        variant: "heading-sm/semibold",
                        children: k.intl.format(k.t.THgVCC, { guild: t.name }),
                    }),
                    (0, l.jsx)(K.E, {
                        color: "text-default",
                        variant: "body-sm/normal",
                        children: k.intl.string(k.t["1yq3nO"]),
                    }),
                    (0, l.jsx)("div", {
                        className: W.UD,
                        children: (0, l.jsx)(z.$, { variant: "primary", text: k.intl.string(k.t.hLw0wc), onClick: i }),
                    }),
                ],
            }),
        ],
    });
};
var q = n(698405),
    Z = n(557722),
    X = n(976860),
    Y = n(413599),
    J = n(560010),
    Q = n(696451),
    ee = n(71393),
    et = n(834942),
    en = n(576705),
    el = n(287809),
    ei = n(488926),
    es = n(137577),
    ea = n(786051),
    er = n(487887),
    eo = n(53516),
    ec = n(514559);
function ed(e, t) {
    (null != t.gameIconUrl && (e.imageSrc = t.gameIconUrl),
        (e.message = k.intl.format(k.t["qxH/YE"], { gameName: t.gameName })),
        (e.buttonText = k.intl.string(k.t.DjifDP)),
        (e.buttonIcon = d.ArrowSmallLeftIcon),
        (e.buttonVariant = "primary"),
        (e.onButtonClick = t.onReturnToGameProfile));
}
class eu extends i.PureComponent {
    state = { submitting: !1, shouldShowLurkerModeUpsellPopout: !1, shouldShowLurkerModeSuccessPopout: !1 };
    textAreaContainerRef = i.createRef();
    upsellTargetRef = i.createRef();
    componentDidMount() {
        let { isFollowable: e, channelFollowingUsersSeen: t, channel: n } = this.props;
        e && null == t && A.A.fetchChannelFollowerStats(n.id);
    }
    componentDidUpdate(e) {
        let { shouldShowLurkerModeSuccessPopout: t, guild: n, showMemberVerificationModal: l } = this.props;
        l ||
            e.shouldShowLurkerModeSuccessPopout ||
            !t ||
            null == n ||
            this.setState({ shouldShowLurkerModeSuccessPopout: !0 });
    }
    renderSuccessPopout = (e) => {
        let { closePopout: t } = e,
            { guild: n } = this.props;
        return (a()(null != n, "This guildID cannot be null"), (0, l.jsx)($, { onClose: t, guild: n }));
    };
    handleCancelApplication = () => {
        let { guild: e } = this.props;
        null != e &&
            (0, c.A)({
                title: k.intl.string(k.t.aIz1oV),
                subtitle: k.intl.string(k.t["13tjTU"]),
                variant: "primary",
                confirmText: k.intl.string(k.t["cY+Oob"]),
                onConfirm: () => T.A.removeGuildJoinRequest(e.id),
            });
    };
    handleViewApplicationRejection = () => {
        let { guild: e } = this.props;
        null != e &&
            (0, u.mM)(async () => {
                let { default: t } = await Promise.all([n.e(298903), n.e(94360)]).then(n.bind(n, 267));
                return (n) => (0, l.jsx)(t, { guildId: e.id, ...n });
            });
    };
    handleShowMemberVerification = () => {
        let { guild: e } = this.props;
        null != e && (0, N.Ze)(e.id);
    };
    handleClaimAccount = () => {
        E.R();
    };
    handleVerifyPhone = () => {
        (0, u.mM)(
            async () => {
                let { default: e } = await Promise.all([
                    n.e(619213),
                    n.e(766806),
                    n.e(14775),
                    n.e(989545),
                    n.e(991531),
                    n.e(757786),
                    n.e(84704),
                    n.e(286197),
                ]).then(n.bind(n, 615715));
                return (t) => (0, l.jsx)(e, { reason: Z.d.GUILD_PHONE_REQUIRED, ...t });
            },
            { modalKey: eo.V },
        );
    };
    handleResendVerification = () => {
        p.A.verifyResend();
        let e = el.default.getCurrentUser()?.email;
        null != e && (0, o.A)({ title: k.intl.string(k.t.LykQYk), subtitle: k.intl.format(k.t.azKEPy, { email: e }) });
    };
    handleTextAreaClick = () => {
        let { showLurkerModeUpsellPopout: e } = this.props;
        this.setState({ shouldShowLurkerModeUpsellPopout: e });
    };
    handleJoinServer = async () => {
        this.setState({ submitting: !0 });
        let e = this.props.channel.getGuildId();
        try {
            await f.A.joinGuild(e, { source: _.Q4z.CHAT_INPUT_BLOCKER });
        } catch {
            this.setState({ submitting: !1 });
        }
    };
    handleGoBack = () => {
        (this.setState({ submitting: !0 }), (0, X.JK)().goBack());
    };
    handleFollowAnnouncement = () => {
        let { channel: e } = this.props;
        (0, u.mM)(async () => {
            let { default: t } = await Promise.all([n.e(836178), n.e(670774)]).then(n.bind(n, 464035));
            return (n) => (0, l.jsx)(t, { channel: e, ...n });
        });
    };
    closeLurkerModeUpsellPopout = () => {
        this.setState({ shouldShowLurkerModeUpsellPopout: !1 });
    };
    renderLurkerModeUpsellPopout = () => {
        let { guild: e } = this.props;
        return (
            a()(null != e, "GuildVerification.renderLurkerModeUpsellPopout - guild cannot be undefined"),
            (0, l.jsx)(q.A, { type: q.w.CHAT, guild: e, closePopout: this.closeLurkerModeUpsellPopout })
        );
    };
    renderMemberVerificationSuccessModal = () => {
        let { guild: e, guildJoinRequest: t } = this.props,
            n = t?.applicationStatus === v.B5.APPROVED;
        if (null == e || null == t || !n || (0, j.NK)(t)) return null;
        function i() {
            null != e && null != t && T.A.ackUserGuildJoinRequest(e.id, t.joinRequestId);
        }
        return (0, l.jsx)(h.aF, {
            renderModal: (t) => (0, l.jsx)(O, { ...t, onAccept: i, guild: e }),
            onCloseRequest: i,
        });
    };
    render() {
        let {
                isFollowable: e,
                isLurking: t,
                notClaimed: n,
                notPhoneVerified: i,
                notEmailVerified: s,
                newMember: a,
                memberDeadline: r,
                newAccount: o,
                accountDeadline: c,
                theme: d,
                children: u,
                canSendMessages: h,
                channelFollowingUsersSeen: p,
                showLurkerModeUpsellPopout: A,
                showMemberVerificationModal: f,
                missingVerificationRole: C,
                verificationRole: E,
                useReducedMotion: I,
                isStaff: S,
                guildJoinRequest: b,
                showLinkedLobbyApplicationLoadingIndicator: y,
                requiredLinkedLobbyApplication: T,
                shouldRelaunchLinkedLobbyApplication: j,
                pendingGameProfileReturn: N,
                guild: M,
            } = this.props,
            { shouldShowLurkerModeUpsellPopout: R, shouldShowLurkerModeSuccessPopout: D } = this.state,
            L = { theme: d, useReducedMotion: I };
        if (null != N && ((e && !h) || t)) ed(L, N);
        else if (e && !h) {
            if (((L.message = k.intl.string(k.t.Hl0Mqh)), null != p && p >= 1e3)) {
                let e = 1e3 * Math.floor(p / 1e3);
                L.subtitle = k.intl.formatToPlainString(k.t.C5bgrC, { count: e.toLocaleString() });
            }
            ((L.buttonText = k.intl.string(k.t["3aOv+h"])),
                (L.onButtonClick = this.handleFollowAnnouncement),
                t &&
                    ((L.onSecondaryButtonClick = this.handleJoinServer),
                    (L.secondaryButtonText = k.intl.string(k.t.RLch70))));
        } else if (n)
            ((L.message = k.intl.string(k.t["Eg3/c9"])),
                (L.buttonText = k.intl.string(k.t.fiNVin)),
                (L.onButtonClick = f ? this.handleShowMemberVerification : this.handleClaimAccount));
        else if (f)
            switch (b?.applicationStatus) {
                case v.B5.SUBMITTED:
                    ((L.message = k.intl.string(k.t["5iLvSx"])),
                        (L.subtitle = k.intl.string(k.t.FdsK4h)),
                        (L.buttonText = k.intl.string(k.t.mqtdmQ)),
                        (L.onButtonClick = this.handleCancelApplication));
                    break;
                case v.B5.REJECTED:
                    ((L.message = k.intl.string(k.t.lk30cY)),
                        (L.buttonText = k.intl.string(k.t["8RrsHr"])),
                        (L.onButtonClick = this.handleViewApplicationRejection));
                    break;
                default:
                    ((L.message = k.intl.string(k.t.rEBKvg)),
                        (L.buttonText = k.intl.string(k.t["r8/DT+"])),
                        (L.buttonVariant = "primary"),
                        (L.onButtonClick = this.handleShowMemberVerification));
            }
        else
            null != M && null != E && C
                ? ((L.message = k.intl.format(k.t.HbivnU, { roleName: `@${E.name}` })),
                  null === E.tags.guild_connections &&
                      ((L.buttonText = k.intl.string(k.t["6Ge2LG"])), (L.onButtonClick = () => (0, x.b)(E, M.id))))
                : y || null == T
                  ? i && !S
                      ? ((L.message = k.intl.string(k.t["2dThMM"])),
                        (L.buttonText = k.intl.string(k.t["50gfOv"])),
                        (L.onButtonClick = this.handleVerifyPhone))
                      : s
                        ? ((L.message = k.intl.string(k.t.FkGPS5)),
                          (L.buttonText = k.intl.string(k.t.lm1UKt)),
                          (L.onButtonClick = this.handleResendVerification))
                        : a
                          ? ((L.message = k.intl.formatToPlainString(k.t.IH7RMF, { min: _.$8o.MEMBER_AGE })),
                            (L.countdown = r))
                          : o
                            ? ((L.message = k.intl.formatToPlainString(k.t["2JA2GH"], { min: _.$8o.ACCOUNT_AGE })),
                              (L.countdown = c))
                            : null != N && ed(L, N)
                  : ((L.imageSrc = T.getIconURL(er.iu.SMALL) ?? void 0),
                    j
                        ? (L.message = k.intl.format(k.t["SU2mY/"], { name: T.name }))
                        : ((L.message = k.intl.format(k.t.EvDn1D, { name: T.name })),
                          null != T.connectionEntrypointUrl &&
                              ((L.buttonText = k.intl.string(k.t.S0W8Z5)),
                              (L.onButtonClick = () => {
                                  window.open(T.connectionEntrypointUrl, "_blank");
                              }))));
        return (0, l.jsx)(m.Y, {
            targetElementRef: this.textAreaContainerRef,
            position: "top",
            align: "left",
            shouldShow: D,
            onRequestClose: () => this.setState({ shouldShowLurkerModeSuccessPopout: !1 }),
            renderPopout: this.renderSuccessPopout,
            children: (e) =>
                (0, l.jsx)(ea.A, {
                    ...L,
                    children: (0, l.jsxs)("div", {
                        ref: this.textAreaContainerRef,
                        children: [
                            this.renderMemberVerificationSuccessModal(),
                            A
                                ? (0, l.jsx)(m.Y, {
                                      targetElementRef: this.upsellTargetRef,
                                      renderPopout: this.renderLurkerModeUpsellPopout,
                                      shouldShow: R,
                                      position: "top",
                                      children: (e) =>
                                          (0, l.jsx)(g.D, {
                                              innerRef: this.upsellTargetRef,
                                              ...e,
                                              className: ec._,
                                              onClick: this.handleTextAreaClick,
                                              children: u,
                                          }),
                                  })
                                : u,
                        ],
                    }),
                }),
        });
    }
}
function eh(e) {
    let { channel: t, children: n } = e,
        s = t.getGuildId(),
        a = (0, r.bG)([ee.A], () => ee.A.getGuild(s)),
        o = (0, r.bG)([et.A], () => et.A.getCheck(s)),
        c = t.type === _.rbe.GUILD_ANNOUNCEMENT && null != a && a.features.has(_.GuildFeatures.NEWS),
        d = (0, r.bG)([J.A], () => (c ? J.A.getFollowerStatsForChannel(t.id) : null)),
        u = (0, r.bG)([U.A], () => U.A.isLurking(s)),
        h = (0, r.bG)([el.default], () => el.default.getCurrentUser()),
        m = h?.isStaff() ?? !1,
        g = (0, r.bG)([Q.Ay], () => null != h && (Q.Ay.getMember(s, h.id)?.isPending ?? !1)),
        p = !!(0, M.Qd)(a),
        A = (0, r.bG)([B], () => B.shouldShowPopout(s)),
        f = (0, r.bG)([en.A], () => en.A.can(_.xBc.SEND_MESSAGES, t)),
        E = (0, r.bG)([R.A], () => R.A.getRequest(s)),
        {
            showLinkedLobbyApplicationLoadingIndicator: x,
            requiredLinkedLobbyApplication: T,
            shouldRelaunchLinkedLobbyApplication: j,
        } = (0, es.A)(t.linkedLobby),
        N = (function (e) {
            let { channelId: t } = e,
                n = (0, r.bG)([y.A], () => {
                    let e = y.A.getPendingReturn();
                    return null == e || e.channelId !== t ? null : e;
                }),
                [l, s] = i.useState(null),
                a = null != n && l === n,
                o = i.useCallback(() => {
                    null == n ||
                        a ||
                        (s(n),
                        S.default.returnToGameProfile({
                            gameId: n.gameId,
                            source: n.source ?? b.GameProfileSources.AnnouncementChannelReturn,
                            initialScrollOffset: n.initialScrollOffset,
                            initialTab: n.tab,
                        }));
                }, [n, a]),
                c = (0, r.bG)([I.A], () => (n?.gameId != null ? I.A.getGame(n.gameId) : null));
            i.useEffect(() => {
                if (c?.id != null) return () => S.default.clearGameProfilePendingReturn(c.id);
            }, [c?.id]);
            let d = c?.name;
            if (null == c || null == d) return null;
            let u = c?.getIconURL(128) ?? void 0;
            return { gameId: c.id, gameName: d, gameIconUrl: u, isReturning: a, onReturnToGameProfile: o };
        })({ channelId: t.id }),
        D = {
            ...o,
            guild: a,
            isLurking: u,
            isFollowable: c,
            shouldShowLurkerModeSuccessPopout: A,
            showLurkerModeUpsellPopout: u && null != a && ei.MJ(_.xBc.SEND_MESSAGES, t),
            theme: Y.A.theme,
            canSendMessages: f,
            channelFollowingUsersSeen: null != d ? d.usersSeenEver : null,
            hasVerificationGate: p,
            showMemberVerificationModal: g && p,
            guildJoinRequestStatus: E?.applicationStatus ?? v.B5.STARTED,
            guildJoinRequest: E,
            showLinkedLobbyApplicationLoadingIndicator: x,
            requiredLinkedLobbyApplication: T,
            shouldRelaunchLinkedLobbyApplication: j,
            useReducedMotion: C.Ay.useReducedMotion,
            isStaff: m,
            pendingGameProfileReturn: N,
        };
    return (0, l.jsx)(eu, { ...D, channel: t, children: n });
}
