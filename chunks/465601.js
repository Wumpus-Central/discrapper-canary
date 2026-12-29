(i.r(l), i.d(l, { default: () => et }));
var n = i(477900),
    d = i(582128),
    s = i(855986),
    r = i(477782),
    o = i(305866),
    a = i(140735),
    u = i(707554),
    t = i(793574),
    c = i(688810),
    A = i(362613),
    p = i(915089),
    h = i(713517),
    P = i(267102),
    f = i(397562),
    I = i(71393),
    j = i(562153),
    x = i(183555),
    m = i(741534),
    g = i(527212),
    O = i(100663),
    y = i(718019),
    C = i(915614),
    b = i(946356),
    v = i(200035),
    T = i(587168),
    U = i(804329),
    _ = i(95362),
    E = i(825484),
    L = i(734057),
    k = i(576705),
    N = i(693241),
    R = i(474047),
    G = i(43990),
    S = i(899434),
    w = i(146587);
function F(e) {
    let { appChannel: l, onClose: i } = e;
    return (0, n.jsx)(G.$, {
        variant: "primary",
        text: w.intl.string(w.t["Cia+A8"]),
        onClick: function () {
            (i?.(), (0, S.D5)({ type: "app_channel", guildId: l.guildId, channelId: l.channelId }));
        },
    });
}
var W = i(648579),
    z = i(696451),
    M = i(309010),
    V = i(351906),
    B = i(851767),
    D = i(987112),
    H = i(522411),
    $ = i(559506),
    q = i(791556),
    J = i(900179),
    K = i(646986),
    X = i(465829),
    Y = i(570314),
    Q = i(571077),
    Z = i(243166),
    ee = i(442228),
    el = i(403369),
    ei = i(996988),
    en = i(96804),
    ed = i(47453);
function es(e) {
    var l;
    let i,
        r,
        o,
        {
            user: a,
            currentUser: u,
            displayProfile: t,
            guild: c,
            isHoveringOrFocusing: A,
            onOpenProfile: p,
            channelId: h,
            onClose: P,
        } = e,
        f = j.Ay.getName(c?.id, h, a),
        I = (0, s.bG)([B.A], () => B.A.getUserProfile(a.id)?.application),
        x = (0, s.bG)([L.A, M.Ay], () => L.A.getChannel(M.Ay.getChannelId())),
        m =
            ((l = c?.id),
            (i = (0, R.A)(a, "BotUserProfilePopout")),
            (r = i?.id ?? null),
            (o = (0, s.bG)([L.A, k.A], () => (null != l && null != r ? ((0, N.A)(l, r, h)?.channelId ?? null) : null), [
                l,
                r,
                h,
            ])),
            d.useMemo(() => (null != l && null != o ? { guildId: l, channelId: o } : null), [l, o])),
        g = (0, s.bG)([z.Ay], () => z.Ay.isMember(c?.id, a.id)),
        O = (0, s.bG)([V.A], () => V.A.hidePersonalInformation);
    return (0, n.jsxs)(_.Ip, {
        fade: !0,
        className: ed.rf,
        children: [
            (0, n.jsx)($.A, { userId: a.id }),
            (0, n.jsx)(X.Ay, {
                user: a,
                guildId: c?.id,
                displayName: f,
                onClickName: p,
                displayNameTrailing: O ? null : (0, n.jsx)(Z.A, { userId: a.id, isVisible: A, onOpenProfile: p }),
                pronouns: t?.pronouns,
                onClose: P,
                trailing: (0, n.jsx)(H.A, { displayProfile: t, themeType: ei.d.POPOUT, onClose: P }),
            }),
            (0, n.jsx)(q.A, { user: a, onOpenProfile: (e) => p?.({ tabSection: e }) }),
            (0, n.jsxs)("div", {
                className: en.U,
                children: [
                    null != m
                        ? (0, n.jsxs)(E.e, {
                              size: "sm",
                              fullWidth: !0,
                              children: [
                                  (0, n.jsx)(F, { appChannel: m, onClose: P }),
                                  (0, n.jsx)(Y.A, { user: a, closePopout: P, variant: "secondary", hideIcon: !0 }),
                              ],
                          })
                        : (0, n.jsx)(Y.A, { user: a, closePopout: P, fullWidth: !0 }),
                    (0, n.jsx)(Q.A, { user: a, guildId: c?.id, fullWidth: !0 }),
                ],
            }),
            (0, n.jsx)(ee.A, { userId: a.id, userBio: t?.bio, hidePersonalInformation: O, onClose: P }),
            (0, n.jsx)(W.A, { user: a, guildId: c?.id }),
            (0, n.jsx)(K.A, { user: a, currentUser: u, guildId: c?.id, onOpenUserProfileModal: p, onClose: P }),
            I?.popularApplicationCommandIds != null &&
                null != x &&
                (0, n.jsx)(D.A, {
                    applicationId: I.id,
                    commandIds: I.popularApplicationCommandIds,
                    channel: x,
                    guildId: c?.id,
                    onClick: P,
                }),
            null != c &&
                g &&
                (0, n.jsx)(J.A, {
                    heading: w.intl.string(w.t["LPJmL/"]),
                    children: (0, n.jsx)(el.A, { userId: a.id, guild: c }),
                }),
        ],
    });
}
var er = i(74525),
    eo = i(518477),
    ea = i(652215),
    eu = i(207634);
function et(e) {
    let {
            user: l,
            currentUser: i,
            guildId: _,
            channelId: E,
            messageId: L,
            roleId: k,
            openedAt: N,
            closePopout: R,
            setPopoutRef: G,
            disableUserProfileLink: S = __OVERLAY__,
            newAnalyticsLocations: F = [],
            disableAutoFocus: W = !1,
            onClickContainer: z,
        } = e,
        { analyticsLocations: M } = (0, c.Ay)([...F, t.A.USER_PROFILE_POPOUT]),
        V = (0, P.aL)(),
        B = (0, x.pb)({ layout: "POPOUT", userId: l.id, guildId: _, channelId: E, messageId: L, roleId: k }),
        D = (0, g.Ay)(l.id, _);
    (0, f.A)(M, D, eo.R7.POPOUT);
    let H = (0, s.bG)([I.A], () => (null != _ ? I.A.getGuild(_) : null)),
        $ = d.useRef(null),
        { isHoveringOrFocusing: q } = (0, h.A)($);
    function J(e) {
        (R?.(),
            V.dispatch(ea.jej.POPOUT_CLOSE),
            (0, O.openUserProfileModal)({ sourceAnalyticsLocations: M, hideRestrictedProfile: !0, ...B, ...e }));
    }
    d.useEffect(() => {
        G?.($?.current);
    }, [$, G]);
    let K = W ? "div" : o.l,
        X = (0, p.GV)(),
        Y = j.Ay.useName(_, E, l);
    return (0, n.jsx)(c.f5, {
        value: M,
        children: (0, n.jsx)(x.of, {
            value: B,
            openedAt: N,
            fetchStartedAt: D?.fetchStartedAt,
            fetchEndedAt: D?.fetchEndedAt,
            isLoaded: D?.isLoaded,
            children: (0, n.jsxs)(K, {
                ref: $,
                "aria-labelledby": X,
                onClick: z,
                children: [
                    (0, n.jsx)(a.A, {
                        children: (0, n.jsx)(u.H, { id: X, children: w.intl.format(w.t.KRe1Fk, { name: Y }) }),
                    }),
                    (0, n.jsxs)(b.A, {
                        user: l,
                        displayProfile: D,
                        themeType: ei.d.POPOUT,
                        innerClassName: A.zT,
                        children: [
                            (0, n.jsx)(T.A, {
                                children: (0, n.jsx)(v.$, {
                                    user: l,
                                    guildId: _,
                                    viewProfileItem: S
                                        ? null
                                        : (0, n.jsx)(r.Dr, {
                                              id: "view-profile",
                                              label: w.intl.string(w.t["+Xp3hq"]),
                                              action: () => {
                                                  (J(),
                                                      (0, m.Wn)({
                                                          action: "PRESS_VIEW_PROFILE",
                                                          analyticsLocations: M,
                                                          ...B,
                                                      }));
                                              },
                                          }),
                                }),
                            }),
                            (0, n.jsxs)("div", {
                                className: ed.wx,
                                children: [
                                    (0, n.jsx)(C.A, { user: l, displayProfile: D, guildId: _, themeType: ei.d.POPOUT }),
                                    (0, n.jsx)(y.A, {
                                        user: l,
                                        displayProfile: D,
                                        guildId: _,
                                        channelId: E,
                                        avatarSize: eu.T[ei.d.POPOUT].avatarSize,
                                        onOpenProfile: S ? void 0 : J,
                                    }),
                                    (0, n.jsx)(U.A, {
                                        user: l,
                                        guildId: _,
                                        channelId: E,
                                        themeType: ei.d.POPOUT,
                                        onCloseProfile: R,
                                        disableToolbar: !0,
                                    }),
                                ],
                            }),
                            (0, n.jsx)(es, {
                                user: l,
                                currentUser: i,
                                displayProfile: D,
                                guild: H,
                                isHoveringOrFocusing: q,
                                onOpenProfile: S ? void 0 : J,
                                channelId: E,
                                onClose: R,
                            }),
                            (0, n.jsx)(er.A, { user: l, guildId: _, channelId: E, onClose: R, disableAutoFocus: W }),
                            (0, n.jsx)(A.Ay, { user: l, guildId: _, onClose: R }),
                        ],
                    }),
                ],
            }),
        }),
    });
}
