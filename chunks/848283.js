(n.r(e), n.d(e, { default: () => lO }));
var i = n(477900),
    s = n(582128),
    d = n(855986),
    o = n(477782),
    r = n(305866),
    a = n(140735),
    u = n(707554),
    t = n(793574),
    c = n(688810),
    p = n(416733),
    A = n(499466),
    x = n(474047),
    h = n(939249),
    f = n(825484),
    j = n(43990),
    P = n(152367),
    I = n(100663),
    g = n(881116),
    m = n(318774),
    C = n(32639),
    O = n(95264),
    y = n(652215),
    v = n(258576),
    b = n(146587),
    U = n(730201);
function T(l) {
    let { applicationId: e, creator: n, remixProject: s, editProject: d, guildId: o, onClose: r } = l;
    return (0, i.jsxs)("div", {
        className: U.qr,
        children: [
            (0, i.jsx)("div", { className: U.xX, children: (0, i.jsx)(m.Al, {}) }),
            (0, i.jsxs)("div", {
                className: U.OZ,
                children: [
                    null != n
                        ? (0, i.jsx)(h.D, {
                              className: U.xL,
                              onClick: function () {
                                  null != n &&
                                      (r(),
                                      (0, I.openUserProfileModal)({
                                          userId: n.id,
                                          guildId: o ?? void 0,
                                          appContext: y.BRT.APP,
                                      }));
                              },
                              children: (0, i.jsx)(g.A, { creator: n, guildId: o }),
                          })
                        : (0, i.jsx)("span", {}),
                    null != d || null != s
                        ? (0, i.jsxs)(f.e, {
                              size: "sm",
                              wrap: !1,
                              children: [
                                  null != d
                                      ? (0, i.jsx)(j.$, {
                                            variant: "secondary",
                                            icon: P.MagicWandIcon,
                                            text: b.intl.string(b.t.bt75uw),
                                            onClick: function () {
                                                null != d && (r(), (0, C.A)(d, e));
                                            },
                                        })
                                      : null,
                                  null != s
                                      ? (0, i.jsx)(j.$, {
                                            variant: "secondary",
                                            text: b.intl.string(v.default.XWgAfc),
                                            onClick: function () {
                                                null != s && null != o && (r(), (0, O.A)(s, o));
                                            },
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
let k = "ConjureBotProfileFooter",
    N = U.IF;
function _(l) {
    let { user: e, guildId: n, onClose: s } = l,
        d = (0, x.A)(e, k);
    return null == d ? null : (0, i.jsx)(L, { application: d, guildId: n ?? null, onClose: s });
}
function L(l) {
    let { application: e, guildId: n, onClose: d } = l,
        o = (0, A.m0)({ guildId: n ?? void 0, location: k }),
        r = null == n || o,
        { creator: a, remixProject: u, editProject: t, isSettled: c } = (0, p.A)(e, n, r),
        x = s.useCallback(() => d?.(), [d]);
    return !r || (null == a && c)
        ? null
        : (0, i.jsx)(T, { applicationId: e.id, creator: a, remixProject: u, editProject: t, guildId: n, onClose: x });
}
var E = n(915089),
    R = n(713517),
    G = n(267102),
    S = n(397562),
    w = n(71393),
    F = n(562153),
    W = n(183555),
    M = n(741534),
    z = n(527212),
    B = n(718019),
    V = n(915614),
    $ = n(946356),
    D = n(200035),
    X = n(587168),
    q = n(804329),
    H = n(95362),
    J = n(734057),
    K = n(576705),
    Y = n(693241),
    Z = n(899434);
function Q(l) {
    let { appChannel: e, onClose: n } = l;
    return (0, i.jsx)(j.$, {
        variant: "primary",
        text: b.intl.string(b.t["Cia+A8"]),
        onClick: function () {
            (n?.(), (0, Z.D5)({ type: "app_channel", guildId: e.guildId, channelId: e.channelId }));
        },
    });
}
var ll = n(696451),
    le = n(309010),
    ln = n(351906),
    li = n(851767),
    ls = n(987112),
    ld = n(522411),
    lo = n(559506),
    lr = n(791556),
    la = n(900179),
    lu = n(646986),
    lt = n(465829),
    lc = n(570314),
    lp = n(571077),
    lA = n(243166),
    lx = n(442228),
    lh = n(403369),
    lf = n(996988),
    lj = n(96804),
    lP = n(47453);
function lI(l) {
    var e;
    let n,
        o,
        r,
        {
            user: a,
            currentUser: u,
            displayProfile: t,
            guild: c,
            isHoveringOrFocusing: p,
            onOpenProfile: A,
            channelId: h,
            onClose: j,
        } = l,
        P = F.Ay.getName(c?.id, h, a),
        I = (0, d.bG)([li.A], () => li.A.getUserProfile(a.id)?.application),
        g = (0, d.bG)([J.A, le.Ay], () => J.A.getChannel(le.Ay.getChannelId())),
        m =
            ((e = c?.id),
            (n = (0, x.A)(a, "BotUserProfilePopout")),
            (o = n?.id ?? null),
            (r = (0, d.bG)([J.A, K.A], () => (null != e && null != o ? ((0, Y.A)(e, o, h)?.channelId ?? null) : null), [
                e,
                o,
                h,
            ])),
            s.useMemo(() => (null != e && null != r ? { guildId: e, channelId: r } : null), [e, r])),
        C = (0, d.bG)([ll.Ay], () => ll.Ay.isMember(c?.id, a.id)),
        O = (0, d.bG)([ln.A], () => ln.A.hidePersonalInformation);
    return (0, i.jsxs)(H.Ip, {
        fade: !0,
        className: lP.rf,
        children: [
            (0, i.jsx)(lo.A, { userId: a.id }),
            (0, i.jsx)(lt.Ay, {
                user: a,
                guildId: c?.id,
                displayName: P,
                onClickName: A,
                displayNameTrailing: O ? null : (0, i.jsx)(lA.A, { userId: a.id, isVisible: p, onOpenProfile: A }),
                pronouns: t?.pronouns,
                onClose: j,
                trailing: (0, i.jsx)(ld.A, { displayProfile: t, themeType: lf.d.POPOUT, onClose: j }),
            }),
            (0, i.jsx)(lr.A, { user: a, onOpenProfile: (l) => A?.({ tabSection: l }) }),
            (0, i.jsxs)("div", {
                className: lj.U,
                children: [
                    null != m
                        ? (0, i.jsxs)(f.e, {
                              size: "sm",
                              fullWidth: !0,
                              children: [
                                  (0, i.jsx)(Q, { appChannel: m, onClose: j }),
                                  (0, i.jsx)(lc.A, { user: a, closePopout: j, variant: "secondary", hideIcon: !0 }),
                              ],
                          })
                        : (0, i.jsx)(lc.A, { user: a, closePopout: j, fullWidth: !0 }),
                    (0, i.jsx)(lp.A, { user: a, guildId: c?.id, fullWidth: !0 }),
                ],
            }),
            (0, i.jsx)(lx.A, { userId: a.id, userBio: t?.bio, hidePersonalInformation: O, onClose: j }),
            (0, i.jsx)(lu.A, { user: a, currentUser: u, guildId: c?.id, onOpenUserProfileModal: A, onClose: j }),
            I?.popularApplicationCommandIds != null &&
                null != g &&
                (0, i.jsx)(ls.A, {
                    applicationId: I.id,
                    commandIds: I.popularApplicationCommandIds,
                    channel: g,
                    guildId: c?.id,
                    onClick: j,
                }),
            null != c &&
                C &&
                (0, i.jsx)(la.A, {
                    heading: b.intl.string(b.t["LPJmL/"]),
                    children: (0, i.jsx)(lh.A, { userId: a.id, guild: c }),
                }),
        ],
    });
}
var lg = n(74525),
    lm = n(518477),
    lC = n(207634);
function lO(l) {
    let {
            user: e,
            currentUser: n,
            guildId: p,
            channelId: A,
            messageId: x,
            roleId: h,
            openedAt: f,
            closePopout: j,
            setPopoutRef: P,
            disableUserProfileLink: g = __OVERLAY__,
            newAnalyticsLocations: m = [],
            disableAutoFocus: C = !1,
            onClickContainer: O,
        } = l,
        { analyticsLocations: v } = (0, c.Ay)([...m, t.A.USER_PROFILE_POPOUT]),
        U = (0, G.aL)(),
        T = (0, W.pb)({ layout: "POPOUT", userId: e.id, guildId: p, channelId: A, messageId: x, roleId: h }),
        k = (0, z.Ay)(e.id, p);
    (0, S.A)(v, k, lm.R7.POPOUT);
    let L = (0, d.bG)([w.A], () => (null != p ? w.A.getGuild(p) : null)),
        H = s.useRef(null),
        { isHoveringOrFocusing: J } = (0, R.A)(H);
    function K(l) {
        (j?.(),
            U.dispatch(y.jej.POPOUT_CLOSE),
            (0, I.openUserProfileModal)({ sourceAnalyticsLocations: v, hideRestrictedProfile: !0, ...T, ...l }));
    }
    s.useEffect(() => {
        P?.(H?.current);
    }, [H, P]);
    let Y = C ? "div" : r.l,
        Z = (0, E.GV)(),
        Q = F.Ay.useName(p, A, e);
    return (0, i.jsx)(c.f5, {
        value: v,
        children: (0, i.jsx)(W.of, {
            value: T,
            openedAt: f,
            fetchStartedAt: k?.fetchStartedAt,
            fetchEndedAt: k?.fetchEndedAt,
            isLoaded: k?.isLoaded,
            children: (0, i.jsxs)(Y, {
                ref: H,
                "aria-labelledby": Z,
                onClick: O,
                children: [
                    (0, i.jsx)(a.A, {
                        children: (0, i.jsx)(u.H, { id: Z, children: b.intl.format(b.t.KRe1Fk, { name: Q }) }),
                    }),
                    (0, i.jsxs)($.A, {
                        user: e,
                        displayProfile: k,
                        themeType: lf.d.POPOUT,
                        innerClassName: N,
                        children: [
                            (0, i.jsx)(X.A, {
                                children: (0, i.jsx)(D.$, {
                                    user: e,
                                    guildId: p,
                                    viewProfileItem: g
                                        ? null
                                        : (0, i.jsx)(o.Dr, {
                                              id: "view-profile",
                                              label: b.intl.string(b.t["+Xp3hq"]),
                                              action: () => {
                                                  (K(),
                                                      (0, M.Wn)({
                                                          action: "PRESS_VIEW_PROFILE",
                                                          analyticsLocations: v,
                                                          ...T,
                                                      }));
                                              },
                                          }),
                                }),
                            }),
                            (0, i.jsxs)("div", {
                                className: lP.wx,
                                children: [
                                    (0, i.jsx)(V.A, { user: e, displayProfile: k, guildId: p, themeType: lf.d.POPOUT }),
                                    (0, i.jsx)(B.A, {
                                        user: e,
                                        displayProfile: k,
                                        guildId: p,
                                        channelId: A,
                                        avatarSize: lC.T[lf.d.POPOUT].avatarSize,
                                        onOpenProfile: g ? void 0 : K,
                                    }),
                                    (0, i.jsx)(q.A, {
                                        user: e,
                                        guildId: p,
                                        channelId: A,
                                        themeType: lf.d.POPOUT,
                                        onCloseProfile: j,
                                        disableToolbar: !0,
                                    }),
                                ],
                            }),
                            (0, i.jsx)(lI, {
                                user: e,
                                currentUser: n,
                                displayProfile: k,
                                guild: L,
                                isHoveringOrFocusing: J,
                                onOpenProfile: g ? void 0 : K,
                                channelId: A,
                                onClose: j,
                            }),
                            (0, i.jsx)(lg.A, { user: e, guildId: p, channelId: A, onClose: j, disableAutoFocus: C }),
                            (0, i.jsx)(_, { user: e, guildId: p, onClose: j }),
                        ],
                    }),
                ],
            }),
        }),
    });
}
