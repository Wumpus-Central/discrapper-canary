(i.r(l), i.d(l, { default: () => eu }));
var n = i(477900),
    s = i(582128),
    d = i(855986),
    r = i(477782),
    o = i(305866),
    a = i(140735),
    u = i(707554),
    t = i(793574),
    c = i(688810),
    A = i(654421),
    p = i(915089),
    h = i(713517),
    P = i(267102),
    f = i(397562),
    I = i(71393),
    j = i(562153),
    x = i(183555),
    m = i(741534),
    O = i(527212),
    g = i(100663),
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
var W = i(696451),
    z = i(309010),
    M = i(351906),
    V = i(851767),
    B = i(987112),
    D = i(522411),
    H = i(559506),
    $ = i(791556),
    q = i(900179),
    J = i(646986),
    K = i(465829),
    X = i(570314),
    Y = i(571077),
    Q = i(243166),
    Z = i(442228),
    ee = i(403369),
    el = i(996988),
    ei = i(96804),
    en = i(47453);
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
        I = (0, d.bG)([V.A], () => V.A.getUserProfile(a.id)?.application),
        x = (0, d.bG)([L.A, z.Ay], () => L.A.getChannel(z.Ay.getChannelId())),
        m =
            ((l = c?.id),
            (i = (0, R.A)(a, "BotUserProfilePopout")),
            (r = i?.id ?? null),
            (o = (0, d.bG)([L.A, k.A], () => (null != l && null != r ? ((0, N.A)(l, r, h)?.channelId ?? null) : null), [
                l,
                r,
                h,
            ])),
            s.useMemo(() => (null != l && null != o ? { guildId: l, channelId: o } : null), [l, o])),
        O = (0, d.bG)([W.Ay], () => W.Ay.isMember(c?.id, a.id)),
        g = (0, d.bG)([M.A], () => M.A.hidePersonalInformation);
    return (0, n.jsxs)(_.Ip, {
        fade: !0,
        className: en.rf,
        children: [
            (0, n.jsx)(H.A, { userId: a.id }),
            (0, n.jsx)(K.Ay, {
                user: a,
                guildId: c?.id,
                displayName: f,
                onClickName: p,
                displayNameTrailing: g ? null : (0, n.jsx)(Q.A, { userId: a.id, isVisible: A, onOpenProfile: p }),
                pronouns: t?.pronouns,
                onClose: P,
                trailing: (0, n.jsx)(D.A, { displayProfile: t, themeType: el.d.POPOUT, onClose: P }),
            }),
            (0, n.jsx)($.A, { user: a, onOpenProfile: (e) => p?.({ tabSection: e }) }),
            (0, n.jsxs)("div", {
                className: ei.U,
                children: [
                    null != m
                        ? (0, n.jsxs)(E.e, {
                              size: "sm",
                              fullWidth: !0,
                              children: [
                                  (0, n.jsx)(F, { appChannel: m, onClose: P }),
                                  (0, n.jsx)(X.A, { user: a, closePopout: P, variant: "secondary", hideIcon: !0 }),
                              ],
                          })
                        : (0, n.jsx)(X.A, { user: a, closePopout: P, fullWidth: !0 }),
                    (0, n.jsx)(Y.A, { user: a, guildId: c?.id, fullWidth: !0 }),
                ],
            }),
            (0, n.jsx)(Z.A, { userId: a.id, userBio: t?.bio, hidePersonalInformation: g, onClose: P }),
            (0, n.jsx)(J.A, { user: a, currentUser: u, guildId: c?.id, onOpenUserProfileModal: p, onClose: P }),
            I?.popularApplicationCommandIds != null &&
                null != x &&
                (0, n.jsx)(B.A, {
                    applicationId: I.id,
                    commandIds: I.popularApplicationCommandIds,
                    channel: x,
                    guildId: c?.id,
                    onClick: P,
                }),
            null != c &&
                O &&
                (0, n.jsx)(q.A, {
                    heading: w.intl.string(w.t["LPJmL/"]),
                    children: (0, n.jsx)(ee.A, { userId: a.id, guild: c }),
                }),
        ],
    });
}
var ed = i(74525),
    er = i(518477),
    eo = i(652215),
    ea = i(207634);
function eu(e) {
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
        D = (0, O.Ay)(l.id, _);
    (0, f.A)(M, D, er.R7.POPOUT);
    let H = (0, d.bG)([I.A], () => (null != _ ? I.A.getGuild(_) : null)),
        $ = s.useRef(null),
        { isHoveringOrFocusing: q } = (0, h.A)($);
    function J(e) {
        (R?.(),
            V.dispatch(eo.jej.POPOUT_CLOSE),
            (0, g.openUserProfileModal)({ sourceAnalyticsLocations: M, hideRestrictedProfile: !0, ...B, ...e }));
    }
    s.useEffect(() => {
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
                        themeType: el.d.POPOUT,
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
                                className: en.wx,
                                children: [
                                    (0, n.jsx)(C.A, { user: l, displayProfile: D, guildId: _, themeType: el.d.POPOUT }),
                                    (0, n.jsx)(y.A, {
                                        user: l,
                                        displayProfile: D,
                                        guildId: _,
                                        channelId: E,
                                        avatarSize: ea.T[el.d.POPOUT].avatarSize,
                                        onOpenProfile: S ? void 0 : J,
                                    }),
                                    (0, n.jsx)(U.A, {
                                        user: l,
                                        guildId: _,
                                        channelId: E,
                                        themeType: el.d.POPOUT,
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
                            (0, n.jsx)(ed.A, { user: l, guildId: _, channelId: E, onClose: R, disableAutoFocus: W }),
                            (0, n.jsx)(A.Ay, { user: l, guildId: _, onClose: R }),
                        ],
                    }),
                ],
            }),
        }),
    });
}
