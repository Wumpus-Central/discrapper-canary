n.d(t, { A: () => ec });
var i,
    r = n(477900),
    a = n(582128),
    s = n(503698),
    l = n.n(s),
    o = n(350835),
    d = n(855986),
    u = n(319060),
    c = n(866665),
    _ = n(329177),
    E = n(939249),
    f = n(104510),
    A = n(646514),
    h = n(463930),
    I = n(97808),
    p = n(778712),
    m = n(265872),
    g = n(960076),
    T = n(397244),
    S = n(714114),
    N = n(755388),
    C = n(296948),
    O = n(709066),
    R = n(235986),
    y = n(141504),
    L = (((i = L || {}).SINGLE_AVATAR = "1"), (i.MULTIPLE_AVATAR = "2"), i);
let b = { [p._3.SIZE_32]: y.dT, [p._3.SIZE_40]: y.Jb };
class D extends a.Component {
    placeholderMaxWidth = `${Math.floor(40 * Math.random()) + 40}%`;
    static defaultProps = { type: "1" };
    static Types = L;
    render() {
        let { type: e, avatarSize: t, className: n, childrenClassName: i, doNotAnimate: a } = this.props;
        return "2" === e
            ? (0, r.jsxs)("div", {
                  className: l()(y.ce, y.jO, n),
                  children: [
                      (0, r.jsxs)(R.A, {
                          children: [
                              (0, r.jsx)("div", { className: l()(y.RH, b[t], y.hC) }),
                              (0, r.jsx)("div", { className: l()(y.RH, b[t], y.hC) }),
                              (0, r.jsx)("div", { className: l()(y.RH, b[t]) }),
                          ],
                      }),
                      (0, r.jsx)(R.A, { grow: 1, className: y.eC, style: { maxWidth: this.placeholderMaxWidth } }),
                  ],
              })
            : (0, r.jsxs)(R.A, {
                  className: l()(y.qf, !a && y.lN, n),
                  children: [
                      (0, r.jsx)("div", { className: l()(y.RH, b[t], i) }),
                      (0, r.jsx)(R.A, {
                          grow: 1,
                          className: l()(y.gM, i),
                          style: { maxWidth: this.placeholderMaxWidth },
                      }),
                  ],
              });
    }
}
var v = n(268218),
    P = n(193663),
    M = n(490427),
    U = n(609425),
    w = n(922301),
    G = n(16371),
    x = n(73392),
    k = n(761395),
    F = n(534400),
    B = n(531685),
    V = n(620141),
    H = n(19309),
    j = n(224964);
function W(e) {
    let { confettiSpawnRef: t, shouldFire: n } = e,
        i = (0, d.bG)([B.A], () => B.A.isFocused()),
        r = (0, j.A)();
    return (
        a.useEffect(() => {
            if (i && n) {
                let e = (0, H.A)(t);
                null != e && r.fire(e.x, e.y);
            }
        }, [r, t, i, n]),
        null
    );
}
function Y(e) {
    return (0, r.jsx)(V.A, { confettiLocation: e.confettiLocation, children: (0, r.jsx)(W, { ...e }) });
}
var K = n(967144),
    $ = n(122760),
    z = n(506988),
    X = n(859799),
    q = n(854627),
    Q = n(240248),
    J = n(427262),
    Z = n(652215),
    ee = n(31408),
    et = n(146587),
    en = n(590218);
let ei = (0, v.Fe)({
    createPromise: () =>
        Promise.all([
            n.e(546547),
            n.e(102075),
            n.e(828178),
            n.e(505928),
            n.e(752657),
            n.e(144280),
            n.e(969159),
            n.e(747973),
            n.e(507763),
            n.e(104929),
            n.e(343180),
            n.e(264236),
            n.e(913823),
            n.e(811310),
            n.e(857467),
            n.e(331549),
            n.e(430689),
            n.e(885434),
            n.e(344502),
            n.e(132191),
            n.e(8563),
            n.e(538887),
            n.e(454625),
            n.e(294067),
            n.e(159127),
            n.e(678050),
            n.e(26617),
            n.e(209729),
            n.e(324761),
            n.e(603808),
            n.e(355949),
            n.e(932606),
            n.e(176560),
            n.e(39038),
            n.e(655602),
            n.e(867160),
        ]).then(n.bind(n, 198525)),
    webpackId: 198525,
    name: "QuestMembersListPopout",
    renderLoader: () => null,
});
(0, Q.xI)(u.A.MEMBER_LIST_ITEM_AVATAR_DECORATION_PADDING);
let er = a.memo(function (e) {
        let { isOwner: t, lostPermissionTooltipText: n, ownerTooltipText: i } = e;
        return null != t && t && null == n
            ? (0, r.jsx)(c.m, {
                  __unsupportedReactNodeAsText: i ?? et.intl.string(et.t.pclUFJ),
                  children: (0, r.jsx)(_.CrownIcon, {
                      size: "md",
                      color: "currentColor",
                      className: en.Dd,
                      "aria-label": i ?? et.intl.string(et.t.pclUFJ),
                  }),
              })
            : null;
    }),
    ea = a.memo(function (e) {
        let { premiumSince: t, onClickPremiumGuildIcon: n } = e;
        if (null == t) return null;
        let i = et.intl.formatToPlainString(et.t.IWkAq7, { date: t });
        return (0, r.jsx)(c.m, {
            text: i,
            asContainer: !0,
            ariaHidden: !0,
            children: (0, r.jsx)(E.D, {
                onClick: n,
                tabIndex: -1,
                "aria-label": i,
                children: (0, r.jsx)(f.BoostGemIcon, {
                    color: A.A.unsafe_rawColors.GUILD_BOOSTING_PINK,
                    className: en.PC,
                }),
            }),
        });
    }),
    es = a.memo(function (e) {
        let { user: t } = e;
        if (null == t) return null;
        let n = (0, C.r)(t);
        return null == n ? null : (0, r.jsx)(O.A, { className: en.AO, type: n, verified: t.isVerifiedBot() });
    }),
    el = a.memo(function (e) {
        let {
            user: t,
            isOwner: n,
            lostPermissionTooltipText: i,
            ownerTooltipText: a,
            premiumSince: s,
            onClickPremiumGuildIcon: l,
        } = e;
        return (0, r.jsxs)(r.Fragment, {
            children: [
                (0, r.jsx)(es, { user: t }),
                (0, r.jsx)(er, { isOwner: n, lostPermissionTooltipText: i, ownerTooltipText: a }),
                (0, r.jsx)(ea, { premiumSince: s, onClickPremiumGuildIcon: l }),
            ],
        });
    }),
    eo = a.memo(function (e) {
        let {
                colorRoleName: t,
                colorString: n,
                colorStrings: i,
                name: a,
                hideClanTag: s,
                user: l,
                guildId: o,
                isHovering: d,
            } = e,
            u = (0, U.A)({ userId: l?.id, guildId: o }),
            c = (0, x.a)({ displayNameStyles: u }),
            _ = null == o && null != u;
        return (0, r.jsxs)(r.Fragment, {
            children: [
                _
                    ? (0, r.jsx)(G.A, {
                          userName: a ?? "",
                          displayNameStyles: u,
                          effectDisplayType: d ? w.G.ANIMATED : w.G.STATIC,
                          loop: !0,
                      })
                    : (0, r.jsx)(h.g, {
                          roleName: t,
                          colorString: n,
                          colorStrings: i,
                          name: a,
                          className: en.UU,
                          displayNameStylesFont: c,
                          animateRoleGradient: d,
                      }),
                !s &&
                    (0, r.jsx)(F.Ay, {
                        primaryGuild: l?.primaryGuild,
                        userId: l?.id,
                        contextGuildId: o,
                        disableGuildProfile: !0,
                        className: en.fc,
                    }),
                null != o && l?.id != null && (0, r.jsx)(k.A, { guildId: o, userId: l.id }),
            ],
        });
    }),
    ed = a.memo(function (e) {
        let {
                user: t,
                shouldAnimateStatus: n,
                activities: i,
                status: a,
                eventHandlers: s,
                avatarSrc: l,
                isMobile: o,
                isVR: d,
                isTyping: u,
                avatarDecorationSrc: c,
                handleSetTypingRef: _,
                typingRef: E,
                currentUser: f,
            } = e,
            A = a === Z.clD.OFFLINE,
            h = n ? I.Js : I.eu,
            m = (0, g.A)(i) ? Z.clD.STREAMING : a;
        return (
            (m = A ? void 0 : m),
            (0, r.jsxs)(r.Fragment, {
                children: [
                    (0, r.jsx)(h, {
                        ...s,
                        size: p._3.SIZE_32,
                        src: l,
                        isMobile: o,
                        isVR: d,
                        isTyping: u,
                        status: m,
                        "aria-label": t.username,
                        statusTooltip: !0,
                        avatarDecoration: c,
                        typingIndicatorRef: _,
                    }),
                    (0, r.jsx)(Y, {
                        confettiSpawnRef: E,
                        shouldFire: u && null != f && t.id !== f.id,
                        confettiLocation: ee.k.MEMBER_USER,
                    }),
                ],
            })
        );
    }),
    eu = a.memo(function (e) {
        let {
                hideSubtext: t,
                hideTooltip: n = !1,
                activities: i,
                status: s,
                applicationStream: l,
                voiceStatusChannel: d,
                user: u,
                channel: c,
                isHoveringOrFocusing: _,
                quest: E,
            } = e,
            f = a.useMemo(
                () => (0, T.A)({ activities: i, status: s, applicationStream: l, voiceChannel: d }),
                [i, s, l, d],
            ),
            A = a.useMemo(
                () =>
                    !(0, M.A)({
                        activity: i?.find((e) => {
                            let { type: t } = e;
                            return t === o.$.CUSTOM_STATUS;
                        }),
                        user: u,
                        channel: c,
                    }),
                [i, u, c],
            );
        return t || !f
            ? null
            : (0, r.jsx)(N.A, {
                  user: u,
                  activities: i,
                  applicationStream: l,
                  voiceChannel: d,
                  animateEmoji: _,
                  hideEmoji: A,
                  hasQuest: null != E,
                  hideTooltip: n,
              });
    }),
    ec = a.memo(function (e) {
        let {
                selected: t = !1,
                colorString: n,
                colorStrings: i,
                colorRoleName: s,
                isOwner: o,
                ownerTooltipText: u,
                lostPermissionTooltipText: _,
                isTyping: E = !1,
                nick: f,
                user: A,
                currentUser: h,
                activities: I,
                applicationStream: g,
                status: T,
                shouldAnimateStatus: N = !1,
                isMobile: C,
                isVR: O,
                premiumSince: R,
                channel: y,
                guildId: L,
                className: b,
                nameplate: v,
                hideClanTag: M = !1,
                hideSubtext: U = !1,
                hideTooltip: w = !1,
                onMouseDown: G,
                onKeyDown: x,
                onClick: k,
                onContextMenu: F,
                onClickPremiumGuildIcon: B,
                "aria-controls": V,
                "aria-expanded": H,
                "aria-posinset": j,
                "aria-setsize": W,
                id: Y,
                tabIndex: Q,
                itemProps: ee,
                ref: et,
            } = e,
            er = A?.id,
            ea = J.Ay.useName(A),
            es = a.useRef(null),
            ec = et ?? es,
            [e_, eE] = a.useState(!1),
            [ef, eA] = a.useState(!1),
            [eh, eI] = a.useState(null),
            { voiceChannel: ep } = (0, S.Ay)({ userId: er, guildId: L }),
            {
                avatarDecorationSrc: em,
                avatarSrc: eg,
                eventHandlers: eT,
            } = (0, q.A)({ userId: er, size: p._3.SIZE_32, animateOnHover: !(t || e_), guildId: L }),
            { onFocus: eS, ...eN } = ee ?? {},
            eC = (0, K.gn)(L, er, i ?? null),
            [eO, eR] = a.useState(!1);
        a.useEffect(() => {
            t && eR(!1);
        }, [t]);
        let ey = (0, X.YW)(I),
            eL = (0, d.bG)([$.A], () => $.A.getQuestPreviewOverride(z.uF.MEMBERS_LIST), []),
            eb = null != eL,
            eD = eb ? eL : ey,
            ev = (0, X.Yl)(ey, g, er),
            eP = (eb || ev) && t && !eO,
            eM = a.useCallback(() => {
                eE(!0);
            }, []),
            eU = a.useCallback(() => {
                eE(!1);
            }, []),
            ew = a.useCallback(() => {
                (eA(!0), eS?.());
            }, [eS]),
            eG = a.useCallback(() => {
                eA(!1);
            }, []),
            ex = a.useCallback((e) => {
                eI(e);
            }, []),
            ek = a.useCallback(
                (e) =>
                    null == eD
                        ? null
                        : (0, r.jsx)(ei, {
                              name: f ?? ea,
                              quest: eD,
                              memberListItemRef: ec,
                              applicationStream: g,
                              ...e,
                              closePopout: () => eR(!0),
                          }),
                [eD, ec, g, f, ea],
            );
        return null == A
            ? (0, r.jsx)(D, { avatarSize: p._3.SIZE_32, className: en.qf })
            : (0, r.jsx)(m.Y, {
                  targetElementRef: ec,
                  renderPopout: ek,
                  position: "bottom",
                  shouldShow: eP,
                  nudgeAlignIntoViewport: !1,
                  useRawTargetDimensions: !0,
                  animation: m.Y.Animation.NONE,
                  spacing: -3,
                  children: () =>
                      (0, r.jsx)(P.A, {
                          ref: ec,
                          selected: t,
                          className: l()(en.Dc, b, { [en.WK]: T === Z.clD.OFFLINE && !t, [en.PJ]: eP }),
                          innerClassName: en.Hz,
                          onClick: k,
                          onKeyDown: x,
                          onMouseDown: G,
                          onContextMenu: F,
                          onMouseEnter: eM,
                          onMouseLeave: eU,
                          onBlur: eG,
                          hovered: e_,
                          name:
                              null == _
                                  ? (0, r.jsx)("span", {
                                        className: en.Xh,
                                        children: (0, r.jsx)(eo, {
                                            colorRoleName: s,
                                            colorString: n ?? null,
                                            name: f ?? ea,
                                            colorStrings: eC,
                                            hideClanTag: M,
                                            user: A,
                                            guildId: L,
                                            isHovering: e_,
                                        }),
                                    })
                                  : (0, r.jsx)(c.m, {
                                        text: _,
                                        children: (0, r.jsx)("span", {
                                            className: l()(en.Xh, en.oj),
                                            children: (0, r.jsx)(eo, {
                                                colorRoleName: s,
                                                colorString: n ?? null,
                                                name: f ?? ea,
                                                colorStrings: eC,
                                                hideClanTag: M,
                                                user: A,
                                                guildId: L,
                                                isHovering: e_,
                                            }),
                                        }),
                                    }),
                          avatar: (0, r.jsx)(ed, {
                              user: A,
                              shouldAnimateStatus: N,
                              activities: I,
                              status: T,
                              eventHandlers: eT,
                              avatarSrc: eg,
                              isMobile: C,
                              isVR: O,
                              isTyping: E,
                              avatarDecorationSrc: em,
                              handleSetTypingRef: ex,
                              typingRef: eh,
                              currentUser: h,
                          }),
                          nameplate: v,
                          subText: (0, r.jsx)(eu, {
                              hideSubtext: U,
                              activities: I,
                              status: T,
                              applicationStream: g,
                              voiceStatusChannel: ep,
                              user: A,
                              channel: y,
                              isHoveringOrFocusing: e_ || ef,
                              quest: ey,
                              hideTooltip: w,
                          }),
                          decorators: (0, r.jsx)(el, {
                              user: A,
                              isOwner: o,
                              lostPermissionTooltipText: _,
                              ownerTooltipText: u,
                              premiumSince: R,
                              onClickPremiumGuildIcon: B,
                          }),
                          "aria-controls": V,
                          "aria-expanded": H,
                          "aria-setsize": W,
                          "aria-posinset": j,
                          id: Y,
                          tabIndex: Q,
                          onFocus: ew,
                          focusProps: { offset: { top: 4, bottom: 4, left: 4, right: 4 } },
                          ...eN,
                      }),
              });
    });
