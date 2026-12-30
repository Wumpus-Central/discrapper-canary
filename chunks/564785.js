t.d(n, { z9: () => eF, ls: () => ez, th: () => eV, w_: () => eO, Ay: () => eW });
var i = t(477900),
    l = t(582128),
    s = t(503698),
    a = t.n(s),
    r = t(284009),
    o = t.n(r);
if (588245 != t.j) var u = t(561028);
var c = t(404598);
if (588245 != t.j) var d = t(837381);
var A = t(612324),
    m = t(607399),
    f = t(855986);
if (588245 != t.j) var N = t(3026);
var v = t(97808);
if (588245 != t.j) var g = t(939249);
if (588245 != t.j) var j = t(866665);
if (588245 != t.j) var p = t(43990);
if (588245 != t.j) var h = t(366605);
if (588245 != t.j) var x = t(952270);
if (588245 != t.j) var y = t(428678);
var C = t(646514),
    I = t(704007);
if (588245 != t.j) var _ = t(445529);
if (588245 != t.j) var S = t(778712);
if (588245 != t.j) var T = t(192308);
if (588245 != t.j) var R = t(834730);
if (588245 != t.j) var E = t(789645);
var M = t(308528),
    D = t(442433),
    b = t(765671),
    G = t(736653),
    k = t(960076),
    w = t(397244),
    O = t(714114),
    P = t(755388),
    U = t(709066),
    B = t(262295),
    L = t(620982),
    z = t(343328),
    H = t(963027),
    F = t(571694),
    V = t(47167);
if (588245 != t.j) var W = t(858899);
var Y = t(966608),
    J = t(976860),
    Q = t(330001),
    X = t(536637),
    K = t.n(X),
    $ = t(74114),
    Z = t(596344),
    q = t(994500),
    ee = t(5377),
    en = t(661191),
    et = t(746080),
    ei = t(652215);
let el = 588245 != t.j ? 18144e5 : null;
var es = t(381941),
    ea = t(146587),
    er = t(449582),
    eo = t(351952),
    eu = t(88686),
    ec = t(118555);
if (588245 != t.j) var ed = t(559106);
var eA = t(351278);
let em =
    588245 != t.j
        ? function (e) {
              let { className: n, focusProps: t, ref: l, ...s } = e;
              return (0, i.jsx)(ed.vN, { ...t, children: (0, i.jsx)("li", { className: a()(n, eA.k), ...s, ref: l }) });
          }
        : null;
var ef = t(713517),
    eN = t(824994),
    ev = t(922301),
    eg = t(16371),
    ej = t(954376),
    ep = t(534400),
    eh = t(365571),
    ex = t(753502),
    ey = t(854627),
    eC = t(616356),
    eI = t(470710),
    e_ = t(290863),
    eS = t(217366),
    eT = t(309010),
    eR = t(741961),
    eE = t(543465),
    eM = t(287809),
    eD = t(240248),
    eb = t(253400),
    eG = t(763097);
let ek = eb.Ay.getEnableHardwareAcceleration() ? v.Js : v.eu,
    ew = 588245 != t.j ? { offset: { top: 2, bottom: 2, right: 4 } } : null;
function eO(e) {
    let { nameplate: n, icon: t, forceShow: l = !1, visibleElementRef: s, ...r } = e,
        o = (0, eo.K)(n);
    return (0, i.jsx)(g.D, {
        className: a()(eG.b, { [eG.DQ]: null != n, [eG.by]: l }),
        style: o,
        ...r,
        children: (0, i.jsx)("div", {
            ref: s,
            className: a()(eG.b3, { [eG.PJ]: null != n }),
            children: (0, i.jsx)(t, {
                size: "sm",
                color: "currentColor",
                className: a()(eG.ut, { [eG.Uq]: null != n }),
            }),
        }),
    });
}
function eP(e) {
    let { onClick: n, channelName: t, showNameplate: l } = e;
    return (0, i.jsx)("div", {
        className: eG.KQ,
        children: (0, i.jsx)(j.m, {
            text: ea.intl.formatToPlainString(ea.t.m0zYbV, { username: t }),
            children: (0, i.jsx)(p.$, {
                size: "sm",
                variant: l ? "overlay-secondary" : "secondary",
                onClick: n,
                text: ea.intl.string(ea.t.pVlP58),
            }),
        }),
    });
}
function eU() {
    return (0, i.jsx)(h.PinIcon, { size: "xs", color: "currentColor", className: eG.wB });
}
function eB() {
    return (0, i.jsx)(x.EyeSlashIcon, { size: "xs", color: "currentColor", className: eG.wB });
}
function eL() {
    return (0, i.jsx)(y.DenyIcon, { size: "xs", color: "currentColor", className: eG.wB });
}
function ez(e) {
    let {
            eventTargetRef: n,
            isNitro: t,
            contentWidth: s,
            hoverGradientStart: a,
            hoverGradientMiddle: r,
            hoverGradientEnd: o,
        } = e,
        u = l.useMemo(
            () =>
                null != a && null != r && null != o
                    ? {
                          Color_GradientCenter: a,
                          Color_InnerRing: r ?? C.A.colors.NITRO_TAB_GRADIENT_INNER_RING ?? r,
                          Color_OuterRing: o,
                          NitroVFX: !1,
                      }
                    : t
                      ? {
                            Color_GradientCenter: C.A.colors.NITRO_TAB_GRADIENT_CENTER,
                            Color_InnerRing: C.A.colors.NITRO_TAB_GRADIENT_INNER_RING,
                            Color_OuterRing: C.A.colors.NITRO_TAB_GRADIENT_OUTER_RING,
                            NitroVFX: !0,
                        }
                      : {
                            Color_GradientCenter: C.A.colors.STANDARD_TAB_GRADIENT_CENTER,
                            Color_InnerRing: C.A.colors.STANDARD_TAB_GRADIENT_INNER_RING,
                            Color_OuterRing: C.A.colors.STANDARD_TAB_GRADIENT_OUTER_RING,
                            NitroVFX: !1,
                        },
            [t, a, r, o],
        );
    return (0, i.jsx)(I.U, { eventTargetRef: n, className: eG.a1, dataBinding: { ...u, DimmerWidth: (s ?? 0) + 32 } });
}
function eH(e) {
    let { eventTargetRef: n, src: t } = e,
        { isHoveringOrFocusing: l } = (0, ef.A)(n);
    return !l || (0, eD.uJ)(t) ? null : (0, i.jsx)("img", { src: t, className: eG.hS, alt: "", "aria-hidden": !0 });
}
function eF(e) {
    let {
            route: n,
            selected: t,
            icon: s,
            iconClassName: r,
            interactiveClassName: o,
            linkClassName: c,
            text: d,
            children: f,
            locationState: N,
            onClick: v,
            className: g,
            role: j,
            "aria-posinset": p,
            "aria-setsize": h,
            listItemRef: x,
            showHoverGradient: y = !1,
            nitroHoverGradient: C = !1,
            hoverGradientStart: I,
            hoverGradientMiddle: S,
            hoverGradientEnd: T,
            backgroundImageSrc: R,
            ...E
        } = e,
        { width: M, ref: D } = (0, b.Ay)(),
        G = l.useRef(null),
        k = l.useRef(null),
        w = (0, A.A)(x, G);
    return (0, i.jsx)(em, {
        className: a()(eG.Ix, { [eG.Ij]: m.Fr }, g),
        onClick: v,
        role: j,
        focusProps: { ...ew, focusTarget: k, ringTarget: G },
        "aria-posinset": p,
        "aria-setsize": h,
        ref: w,
        children: (0, i.jsxs)(_.H, {
            as: "div",
            selected: t,
            className: a()(o, eG.bG, eG.$J, { [eG.Q2]: t }),
            children: [
                y &&
                    (0, i.jsx)(ez, {
                        eventTargetRef: G,
                        isNitro: C,
                        contentWidth: M,
                        hoverGradientStart: I,
                        hoverGradientMiddle: S,
                        hoverGradientEnd: T,
                    }),
                (0, i.jsx)(eH, { eventTargetRef: G, src: R }),
                (0, i.jsxs)(u.N_, {
                    to: { pathname: n, state: N },
                    className: a()(eG.nf, c),
                    innerRef: k,
                    onClickCapture: (e) => (0, ex.L5)(e, n),
                    onAuxClick: (e) => (0, ex.L5)(e, n),
                    ...E,
                    children: [
                        (0, i.jsx)(B.A, {
                            ref: y ? D : void 0,
                            muted: !1,
                            avatar: (0, i.jsx)(s, {
                                size: "refresh_sm",
                                className: a()(eG.e_, r),
                                color: "currentColor",
                            }),
                            name: d,
                            innerClassName: eG.xx,
                        }),
                        f,
                    ],
                }),
            ],
        }),
    });
}
function eV(e) {
    let {
            channel: n,
            selected: s = !1,
            user: r,
            activities: A,
            applicationStream: m,
            voiceChannel: v,
            isTyping: g,
            status: j,
            isMobile: p,
            isVR: h,
            nameplate: x,
            ref: y,
            "aria-posinset": C,
            "aria-setsize": I,
        } = e,
        [b, O] = l.useState(!1),
        [X, er] = l.useState(!1),
        [eo, ed] = l.useState(!1),
        eA = l.useRef(null),
        ef = l.useRef(null),
        eC = y ?? ef,
        {
            avatarSrc: e_,
            avatarDecorationSrc: eR,
            eventHandlers: eM,
        } = (0, ey.A)({ userId: r?.id, size: S._3.SIZE_32, animateOnHover: !(s || b || X || eo) }),
        eD = n.isMultiUserDM(),
        eb = n.isSystemDM(),
        ez = !eD && !eb && n.type === ei.rbe.DM,
        eH = ez && r?.primaryGuild != null,
        eF = (0, f.bG)([eE.Ay], () => eE.Ay.isChannelMuted(n.getGuildId(), n.id)),
        eV = (0, f.bG)([eE.Ay], () => eE.Ay.isMessagesFavorite(n.id)),
        { ignored: eW, blocked: eY } = (0, f.cf)([q.A], () => ({
            ignored: q.A.isIgnored(n.getRecipientId()),
            blocked: q.A.isBlocked(n.getRecipientId()),
        })),
        eJ = ez && eW,
        eQ = ez && eY,
        eX = (eF || eJ || eQ) && !(s || b),
        eK = (0, f.bG)([eS.Ay], () => eS.Ay.getMentionCount(n.id) > 0),
        e$ = (0, V.Ay)(n),
        eZ = (0, f.bG)(
            [eI.A, eT.Ay],
            () => (eT.Ay.getVoiceChannelId() === n.id && eI.A.isCallActive(n.id) ? eI.A.getMessageId(n.id) : null),
            [n.id],
        ),
        eq = l.useRef(null),
        e0 = null != x && (s || b || eo),
        e5 = (0, G.Ay)();
    function e2() {
        O(!0);
    }
    function e8() {
        O(!1);
    }
    function e1() {
        er(!0);
    }
    function e6() {
        er(!1);
    }
    function e4(e) {
        let t = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        (null != e && (e.preventDefault(), e.stopPropagation()), M.default.closePrivateChannel(n.id, s, t));
    }
    function e9() {
        M.default.preload(ei.ME, n.id);
    }
    function e3(e) {
        e.stopPropagation();
    }
    function e7(e) {
        e.target === e.currentTarget && eA.current?.click();
    }
    function ne(e) {
        let l =
            "contextmenu" === e.type
                ? c.ImpressionNames.DM_LIST_RIGHT_CLICK_MENU_SHOWN
                : c.ImpressionNames.DM_LIST_KEBAB_MENU_SHOWN;
        (ed(!0),
            n.isMultiUserDM()
                ? (0, D.L3)(
                      e,
                      async () => {
                          let { default: e } = await Promise.all([
                              t.e(926132),
                              t.e(393336),
                              t.e(893190),
                              t.e(146652),
                              t.e(391763),
                              t.e(482861),
                              t.e(491001),
                              t.e(375441),
                              t.e(130674),
                              t.e(708692),
                              t.e(957506),
                              t.e(947502),
                              t.e(965789),
                              t.e(319390),
                              t.e(935483),
                              t.e(150773),
                              t.e(836150),
                              t.e(699011),
                              t.e(275289),
                              t.e(146149),
                              t.e(566378),
                              t.e(17244),
                              t.e(996028),
                              t.e(153416),
                              t.e(760200),
                          ]).then(t.bind(t, 4027));
                          return (t) => (0, i.jsx)(e, { ...t, channel: n, selected: s });
                      },
                      { impressionName: l, noBlurEvent: !0, onClose: () => ed(!1) },
                  )
                : (0, D.L3)(
                      e,
                      async () => {
                          let { default: e } = await Promise.all([
                              t.e(323208),
                              t.e(790484),
                              t.e(147119),
                              t.e(876400),
                              t.e(24312),
                              t.e(622936),
                              t.e(216947),
                              t.e(463317),
                              t.e(676081),
                              t.e(926132),
                              t.e(399082),
                              t.e(393336),
                              t.e(869316),
                              t.e(723625),
                              t.e(713708),
                              t.e(893190),
                              t.e(776273),
                              t.e(146652),
                              t.e(123216),
                              t.e(391763),
                              t.e(592028),
                              t.e(425906),
                              t.e(182408),
                              t.e(482861),
                              t.e(571210),
                              t.e(491001),
                              t.e(936320),
                              t.e(88342),
                              t.e(189673),
                              t.e(375441),
                              t.e(130674),
                              t.e(311802),
                              t.e(698965),
                              t.e(797558),
                              t.e(576432),
                              t.e(41991),
                              t.e(729012),
                              t.e(229787),
                              t.e(366931),
                              t.e(451162),
                              t.e(454625),
                              t.e(235313),
                              t.e(371133),
                              t.e(576665),
                              t.e(708692),
                              t.e(680986),
                              t.e(194667),
                              t.e(957506),
                              t.e(579245),
                              t.e(947502),
                              t.e(692484),
                              t.e(825486),
                              t.e(715038),
                              t.e(752516),
                              t.e(60086),
                              t.e(834552),
                              t.e(493014),
                              t.e(993103),
                              t.e(856753),
                              t.e(245996),
                              t.e(965789),
                              t.e(319390),
                              t.e(468783),
                              t.e(708757),
                              t.e(700792),
                              t.e(935483),
                              t.e(552172),
                              t.e(349644),
                              t.e(854037),
                              t.e(172883),
                              t.e(529422),
                              t.e(823427),
                              t.e(838056),
                              t.e(242204),
                              t.e(522261),
                              t.e(150773),
                              t.e(169103),
                              t.e(309291),
                              t.e(508829),
                              t.e(678195),
                              t.e(307059),
                              t.e(836150),
                              t.e(885533),
                              t.e(699011),
                              t.e(275289),
                              t.e(602016),
                              t.e(717479),
                              t.e(774021),
                              t.e(960816),
                              t.e(324240),
                              t.e(17244),
                              t.e(304866),
                              t.e(298199),
                              t.e(861649),
                              t.e(996028),
                              t.e(439778),
                          ]).then(t.bind(t, 385913));
                          return (t) => (0, i.jsx)(e, { ...t, user: r, channel: n, channelSelected: s });
                      },
                      { impressionName: l, onClose: () => ed(!1) },
                  ));
    }
    function nn(e) {
        (e.preventDefault(), e.stopPropagation());
        let l = ea.intl.formatToPlainString(ea.t.hJ5Ap4, { name: e$ }),
            s = ea.intl.format(ea.t.SSIVOu, { name: e$ });
        (n.isManaged() &&
            ((l = ea.intl.formatToPlainString(ea.t.hVGjEW, { name: e$ })),
            (s = ea.intl.format(ea.t.IK1Qvs, { name: e$ }))),
            (0, T.mM)(async () => {
                let { default: e } = await Promise.all([t.e(446215), t.e(137803)]).then(t.bind(t, 925785));
                return (n) => (0, i.jsx)(e, { title: l, body: s, onSubmit: e4, ...n });
            }));
    }
    let nt = (0, i.jsx)(eg.A, {
            userName: e$,
            displayNameStyles: r?.displayNameStyles,
            effectDisplayType: b || s || eo ? ev.G.ANIMATED : ev.G.PLAIN,
            loop: b,
            boldFontOpacity: 0.9,
        }),
        ni = eH
            ? (0, i.jsxs)(i.Fragment, {
                  children: [
                      nt,
                      (0, i.jsx)(ep.Ay, {
                          primaryGuild: r?.primaryGuild,
                          userId: r?.id,
                          inline: !0,
                          disableGuildProfile: !0,
                          className: a()(eG.fc, { [eG.Y_]: eX }),
                      }),
                  ],
              })
            : nt,
        nl = l.useRef(null),
        ns = (0, eN.W)({ location: "PrivateChannel" }) && r?.displayNameStyles != null,
        { isIncomingCall: na, isOngoingCall: nr } = (0, L.A)(n.id),
        no = [
            (0, H.Ay)({ channel: n, unread: eK, isIncomingCall: na, isOngoingCall: nr, ignored: eJ, blocked: eQ }),
            (0, H.r2)({ channel: n, muted: eF, userStatus: j, isFavorite: eV }),
        ]
            .filter(Boolean)
            .join(", "),
        nu = (0, f.bG)([eS.Ay], () => eS.Ay.lastMessageId(n.id)),
        { waveShouldShow: nc, wavePressed: nd } = (function (e, n) {
            let t,
                i,
                s,
                a,
                r,
                o,
                u,
                c,
                d,
                A,
                [m, N] = l.useState(!1),
                v = l.useCallback(async () => {
                    if (!m) {
                        (N(!0),
                            (0, Q.W)({ channelId: e.id, source: "DM Channel" }),
                            (0, J.pX)(ei.BVt.CHANNEL(ei.ME, e.id)));
                        try {
                            await Y.A.sendStickers(e.id, ["749054660769218631"], "", { location: es.Hx.SEND_WAVE });
                        } catch (e) {
                            e.ok ||
                                429 !== e.status ||
                                (0, W.P0)({ text: ea.intl.string(ea.t.Whhv4w), variant: "critical" });
                        }
                        N(!1);
                    }
                }, [e.id, m]);
            return {
                waveShouldShow:
                    ((i = (t = e.isDM() && !e.isSystemDM() && !e.rawRecipients.some((e) => e.bot))
                        ? e.getRecipientId()
                        : null),
                    (s = (0, f.bG)([q.A], () => null != i && q.A.isFriend(i))),
                    (a = (0, f.bG)([q.A], () => null != i && q.A.isIgnored(i))),
                    (r = (0, f.bG)([Z.A], () => {
                        let n = Z.A.getMessages(e.id);
                        return 1 === n.length && n.first()?.type === ei.lAJ.FRIEND_REQUEST_ACCEPTED;
                    })),
                    (o = e.hasFlag(et.lx.HAS_ONLY_SYSTEM_MESSAGES)),
                    (u = (0, f.bG)([Z.A], () => Z.A.hasCurrentUserSentWaveBlockingMessage(e.id))),
                    (c = en.default.extractTimestamp(e.id)),
                    (d = (0, ee.v0)(K()(), K()(c), el)),
                    (A = (0, $.l)(e.id)),
                    t && s && !a && (o || null == n || r) && !u && d && null == A),
                wavePressed: v,
            };
        })(n, nu);
    return (0, i.jsx)(d.tG, {
        id: n.id,
        children: (e) => {
            let { role: t, ...l } = e;
            return (0, i.jsxs)(em, {
                className: a()(eG.Ix, eG.dm),
                role: t,
                focusProps: { ...ew, focusTarget: eA, ringTarget: eC },
                ref: eC,
                onMouseEnter: e2,
                onMouseLeave: e8,
                onMouseDown: e9,
                onFocus: e1,
                onBlur: e6,
                onContextMenu: ne,
                "aria-setsize": I,
                "aria-posinset": C,
                children: [
                    eK ? (0, i.jsx)("div", { className: a()(eG.dM, { [eG.SU]: eX }) }) : null,
                    (0, i.jsxs)(_.H, {
                        className: a()(eG.bG, { [eG.Q2]: s || eo }),
                        as: "div",
                        onClick: e7,
                        muted: eX,
                        selected: s,
                        children: [
                            (0, i.jsx)(ec.A, {
                                nameplate: e0 ? x : void 0,
                                selected: s,
                                hovered: b,
                                content: nl,
                                placement: eu.u.CHANNEL,
                            }),
                            (0, i.jsx)(u.N_, {
                                innerRef: eA,
                                to: ei.BVt.CHANNEL(ei.ME, n.id),
                                className: a()(eG.nf, eG.Zi),
                                "aria-label": no,
                                onClickCapture: (e) => (0, ex.Ay)(e, n),
                                onAuxClick: (e) => (0, ex.Ay)(e, n),
                                ...l,
                                children: (0, i.jsx)(B.A, {
                                    ref: nl,
                                    avatar: (function () {
                                        let e = S._3.SIZE_32;
                                        if (n.isMultiUserDM())
                                            if (n.recipients.length >= 2 && null == n.icon)
                                                return (0, i.jsx)(ej.A, {
                                                    "aria-hidden": !0,
                                                    recipients: n.recipients,
                                                    size: e,
                                                    isTyping: g,
                                                    status: j,
                                                });
                                            else
                                                return (0, i.jsx)(ek, {
                                                    ...eM,
                                                    src: (0, F.Y)(n),
                                                    "aria-hidden": !0,
                                                    size: e,
                                                    status: g ? ei.clD.ONLINE : j,
                                                    isTyping: g,
                                                });
                                        o()(
                                            null != r,
                                            "PrivateChannel.renderAvatar: Invalid prop configuration - no user or channel",
                                        );
                                        let t = null;
                                        return (
                                            r.isSystemUser() || (t = (0, k.A)(A) ? ei.clD.STREAMING : j),
                                            (0, i.jsx)(ek, {
                                                ...eM,
                                                size: S._3.SIZE_32,
                                                src: e_,
                                                avatarDecoration: eR,
                                                status: t,
                                                isMobile: p,
                                                isVR: h,
                                                isTyping: g,
                                                "aria-label": r.username,
                                                statusTooltip: !0,
                                            })
                                        );
                                    })(),
                                    highlighted: eK && !eX,
                                    muted: eX,
                                    subText: n.isSystemDM()
                                        ? (0, i.jsx)(R.E, {
                                              variant: "body-xs/medium",
                                              color: "none",
                                              className: eG.W$,
                                              children: (0, z.A)(n.id)
                                                  ? ea.intl.string(ea.t.FL5T01)
                                                  : ea.intl.string(ea.t.NnY5lc),
                                          })
                                        : n.isMultiUserDM()
                                          ? (0, i.jsx)(R.E, {
                                                variant: "body-xs/medium",
                                                color: "none",
                                                className: eG.W$,
                                                children: ea.intl.format(ea.t.CxSA5N, {
                                                    members: n.recipients.length + 1,
                                                }),
                                            })
                                          : (0, w.A)({
                                                  activities: A,
                                                  status: j,
                                                  applicationStream: m,
                                                  voiceChannel: v,
                                              })
                                            ? (0, i.jsx)(P.A, {
                                                  user: r,
                                                  activities: A,
                                                  voiceChannel: v,
                                                  applicationStream: m,
                                                  animateEmoji: b || X || eo,
                                                  textClassName: eG.XD,
                                                  iconClassName: eX ? eG.tG : void 0,
                                              })
                                            : null,
                                    name: (0, i.jsx)(N.A, { className: a()(eG.uN, { [eG.e8]: ns }), children: ni }),
                                    decorators: n.isSystemDM()
                                        ? (0, i.jsx)(U.A, { className: eG.G$, type: U.A.Types.SYSTEM_DM, verified: !0 })
                                        : null,
                                    withDisplayNameStyles: ns,
                                }),
                            }),
                            (0, i.jsxs)("div", {
                                className: a()(eG._q, { [eG.EY]: e0 }),
                                children: [
                                    null != eZ &&
                                        (0, i.jsx)(eh.A, {
                                            callMessageId: eZ,
                                            className: a()(eG.R4, { [eG.jd]: e0, [eG.ht]: e0 && e5 === ei.NJ8.LIGHT }),
                                        }),
                                    eQ ? (0, i.jsx)(eL, {}) : eJ ? (0, i.jsx)(eB, {}) : eV ? (0, i.jsx)(eU, {}) : null,
                                    nc && null != e$
                                        ? (0, i.jsx)(eP, { channelName: e$, onClick: nd, showNameplate: e0 })
                                        : null,
                                    nc
                                        ? null
                                        : (0, i.jsx)(eO, {
                                              icon: E.XSmallIcon,
                                              "aria-label": eD
                                                  ? ea.intl.string(ea.t["26C4oi"])
                                                  : ea.intl.string(ea.t.jsvgc3),
                                              onClick: eD ? nn : e4,
                                              onMouseDown: e3,
                                              nameplate: x,
                                              visibleElementRef: eq,
                                          }),
                                ],
                            }),
                        ],
                    }),
                ],
            });
        },
    });
}
let eW =
    221552 == t.j
        ? function (e) {
              let { channel: n, selected: t, ...l } = e,
                  s = (0, f.bG)([eM.default], () => eM.default.getUser(n.getRecipientId())),
                  a = s?.id,
                  r = (0, f.cf)(
                      [e_.A, eC.A],
                      () => {
                          let e;
                          if (n.isMultiUserDM()) {
                              let t = e_.A.getState().statuses;
                              n.recipients.some((e) => t[e] === ei.clD.ONLINE) && (e = ei.clD.ONLINE);
                          } else null != a && (e = e_.A.getStatus(a));
                          return {
                              status: e,
                              activities: null != a ? e_.A.getActivities(a) : null,
                              applicationStream: null != a ? eC.A.getAnyStreamForUser(a) : null,
                              isMobile: null != a && e_.A.isMobileOnline(a),
                              isVR: null != a && e_.A.isVROnline(a),
                          };
                      },
                      [n, a],
                  ),
                  { voiceChannel: o } = (0, O.Ay)({ userId: a }),
                  u = (0, er.r)({ user: s }),
                  c = (0, f.bG)(
                      [eM.default, eR.A],
                      () =>
                          n.isMultiUserDM()
                              ? en.default
                                    .keys(eR.A.getTypingUsers(n.id))
                                    .some((e) => e !== eM.default.getCurrentUser()?.id)
                              : null != s && eR.A.isTyping(n.id, n.getRecipientId()),
                      [n, s],
                  );
              return n.isMultiUserDM()
                  ? (0, i.jsx)(eV, {
                        channel: n,
                        selected: t,
                        isTyping: c,
                        status: r.status === ei.clD.ONLINE ? ei.clD.ONLINE : void 0,
                        ...l,
                    })
                  : (0, i.jsx)(eV, {
                        channel: n,
                        selected: t,
                        user: s,
                        voiceChannel: o,
                        isTyping: c,
                        nameplate: u,
                        ...l,
                        ...r,
                    });
          }
        : null;
