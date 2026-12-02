(n.r(e), n.d(e, { default: () => lm }));
var i = n(477900),
    s = n(582128),
    d = n(855986),
    u = n(477782),
    r = n(305866),
    t = n(140735),
    o = n(707554),
    a = n(793574),
    c = n(688810),
    A = n(316980),
    f = n(474047),
    p = n(939249),
    j = n(825484),
    x = n(821609),
    P = n(152367),
    h = n(100663),
    I = n(881116),
    m = n(318774),
    g = n(32639),
    C = n(95264),
    v = n(652215),
    y = n(258576),
    O = n(792996),
    b = n(730201);
function U(l) {
    let { applicationId: e, creator: n, remixProject: s, editProject: d, guildId: u, onClose: r } = l;
    return (0, i.jsxs)("div", {
        className: b.qr,
        children: [
            (0, i.jsx)("div", { className: b.xX, children: (0, i.jsx)(m.Al, {}) }),
            (0, i.jsxs)("div", {
                className: b.OZ,
                children: [
                    null != n
                        ? (0, i.jsx)(p.D, {
                              className: b.xL,
                              onClick: function () {
                                  null != n &&
                                      (r(),
                                      (0, h.openUserProfileModal)({
                                          userId: n.id,
                                          guildId: u ?? void 0,
                                          appContext: v.BRT.APP,
                                      }));
                              },
                              children: (0, i.jsx)(I.A, { creator: n, guildId: u }),
                          })
                        : (0, i.jsx)("span", {}),
                    null != d || null != s
                        ? (0, i.jsxs)(j.e, {
                              size: "sm",
                              wrap: !1,
                              children: [
                                  null != d
                                      ? (0, i.jsx)(x.$, {
                                            variant: "secondary",
                                            icon: P.MagicWandIcon,
                                            text: O.intl.string(O.t.bt75uw),
                                            onClick: function () {
                                                null != d && (r(), (0, g.A)(d, e));
                                            },
                                        })
                                      : null,
                                  null != s
                                      ? (0, i.jsx)(x.$, {
                                            variant: "secondary",
                                            text: O.intl.string(y.default.XWgAfc),
                                            onClick: function () {
                                                null != s && null != u && (r(), (0, C.A)(s, u));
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
let T = b.IF;
function N(l) {
    let { user: e, guildId: n, onClose: d } = l,
        u = (0, f.A)(e, "ConjureBotProfileFooter"),
        { creator: r, remixProject: t, editProject: o, isSettled: a } = (0, A.A)(u, n ?? null, null != u),
        c = s.useCallback(() => d?.(), [d]);
    return null == u || (null == r && a)
        ? null
        : (0, i.jsx)(U, {
              applicationId: u.id,
              creator: r,
              remixProject: t,
              editProject: o,
              guildId: n ?? null,
              onClose: c,
          });
}
var _ = n(915089),
    E = n(713517),
    k = n(267102),
    L = n(397562),
    S = n(71393),
    R = n(562153),
    w = n(183555),
    G = n(741534),
    F = n(527212),
    M = n(718019),
    W = n(915614),
    V = n(946356),
    B = n(200035),
    H = n(587168),
    z = n(804329),
    X = n(95362),
    $ = n(734057),
    q = n(576705),
    D = n(693241),
    Y = n(976860);
function J(l) {
    let { appChannel: e, onClose: n } = l;
    return (0, i.jsx)(x.$, {
        variant: "primary",
        text: O.intl.string(O.t["Cia+A8"]),
        onClick: function () {
            (n?.(), (0, Y.pX)(v.BVt.CHANNEL(e.guildId, e.channelId)));
        },
    });
}
var K = n(696451),
    Z = n(309010),
    Q = n(351906),
    ll = n(851767),
    le = n(987112),
    ln = n(56810),
    li = n(559506),
    ls = n(791556),
    ld = n(900179),
    lu = n(646986),
    lr = n(465829),
    lt = n(570314),
    lo = n(571077),
    la = n(243166),
    lc = n(442228),
    lA = n(403369),
    lf = n(996988),
    lp = n(96804),
    lj = n(47453);
function lx(l) {
    var e;
    let n,
        u,
        r,
        {
            user: t,
            currentUser: o,
            displayProfile: a,
            guild: c,
            isHoveringOrFocusing: A,
            onOpenProfile: p,
            channelId: x,
            onClose: P,
        } = l,
        h = R.Ay.getName(c?.id, x, t),
        I = (0, d.bG)([ll.A], () => ll.A.getUserProfile(t.id)?.application),
        m = (0, d.bG)([$.A, Z.Ay], () => $.A.getChannel(Z.Ay.getChannelId())),
        g =
            ((e = c?.id),
            (n = (0, f.A)(t, "BotUserProfilePopout")),
            (u = n?.id ?? null),
            (r = (0, d.bG)([$.A, q.A], () => (null != e && null != u ? ((0, D.A)(e, u, x)?.channelId ?? null) : null), [
                e,
                u,
                x,
            ])),
            s.useMemo(() => (null != e && null != r ? { guildId: e, channelId: r } : null), [e, r])),
        C = (0, d.bG)([K.Ay], () => K.Ay.isMember(c?.id, t.id)),
        v = (0, d.bG)([Q.A], () => Q.A.hidePersonalInformation);
    return (0, i.jsxs)(X.Ip, {
        fade: !0,
        className: lj.rf,
        children: [
            (0, i.jsx)(li.A, { userId: t.id }),
            (0, i.jsx)(lr.Ay, {
                user: t,
                guildId: c?.id,
                displayName: h,
                onClickName: p,
                displayNameTrailing: v ? null : (0, i.jsx)(la.A, { userId: t.id, isVisible: A, onOpenProfile: p }),
                pronouns: a?.pronouns,
                onClose: P,
                trailing: (0, i.jsx)(ln.A, { displayProfile: a, themeType: lf.d.POPOUT, onClose: P }),
            }),
            (0, i.jsx)(ls.A, { user: t, onOpenProfile: (l) => p?.({ tabSection: l }) }),
            (0, i.jsxs)("div", {
                className: lp.U,
                children: [
                    null != g
                        ? (0, i.jsxs)(j.e, {
                              size: "sm",
                              fullWidth: !0,
                              children: [
                                  (0, i.jsx)(J, { appChannel: g, onClose: P }),
                                  (0, i.jsx)(lt.A, { user: t, closePopout: P, variant: "secondary", hideIcon: !0 }),
                              ],
                          })
                        : (0, i.jsx)(lt.A, { user: t, closePopout: P, fullWidth: !0 }),
                    (0, i.jsx)(lo.A, { user: t, guildId: c?.id, fullWidth: !0 }),
                ],
            }),
            (0, i.jsx)(lc.A, { userId: t.id, userBio: a?.bio, hidePersonalInformation: v, onClose: P }),
            (0, i.jsx)(lu.A, { user: t, currentUser: o, guildId: c?.id, onOpenUserProfileModal: p, onClose: P }),
            I?.popularApplicationCommandIds != null &&
                null != m &&
                (0, i.jsx)(le.A, {
                    applicationId: I.id,
                    commandIds: I.popularApplicationCommandIds,
                    channel: m,
                    guildId: c?.id,
                    onClick: P,
                }),
            null != c &&
                C &&
                (0, i.jsx)(ld.A, {
                    heading: O.intl.string(O.t["LPJmL/"]),
                    children: (0, i.jsx)(lA.A, { userId: t.id, guild: c }),
                }),
        ],
    });
}
var lP = n(74525),
    lh = n(518477),
    lI = n(207634);
function lm(l) {
    let {
            user: e,
            currentUser: n,
            guildId: A,
            channelId: f,
            messageId: p,
            roleId: j,
            openedAt: x,
            closePopout: P,
            setPopoutRef: I,
            disableUserProfileLink: m = __OVERLAY__,
            newAnalyticsLocations: g = [],
            disableAutoFocus: C = !1,
            onClickContainer: y,
        } = l,
        { analyticsLocations: b } = (0, c.Ay)([...g, a.A.USER_PROFILE_POPOUT]),
        U = (0, k.aL)(),
        X = (0, w.pb)({ layout: "POPOUT", userId: e.id, guildId: A, channelId: f, messageId: p, roleId: j }),
        $ = (0, F.Ay)(e.id, A);
    (0, L.A)(b, $, lh.R7.POPOUT);
    let q = (0, d.bG)([S.A], () => (null != A ? S.A.getGuild(A) : null)),
        D = s.useRef(null),
        { isHoveringOrFocusing: Y } = (0, E.A)(D);
    function J(l) {
        (P?.(),
            U.dispatch(v.jej.POPOUT_CLOSE),
            (0, h.openUserProfileModal)({ sourceAnalyticsLocations: b, hideRestrictedProfile: !0, ...X, ...l }));
    }
    s.useEffect(() => {
        I?.(D?.current);
    }, [D, I]);
    let K = C ? "div" : r.l,
        Z = (0, _.GV)(),
        Q = R.Ay.useName(A, f, e);
    return (0, i.jsx)(c.f5, {
        value: b,
        children: (0, i.jsx)(w.of, {
            value: X,
            openedAt: x,
            fetchStartedAt: $?.fetchStartedAt,
            fetchEndedAt: $?.fetchEndedAt,
            isLoaded: $?.isLoaded,
            children: (0, i.jsxs)(K, {
                ref: D,
                "aria-labelledby": Z,
                onClick: y,
                children: [
                    (0, i.jsx)(t.A, {
                        children: (0, i.jsx)(o.H, { id: Z, children: O.intl.format(O.t.KRe1Fk, { name: Q }) }),
                    }),
                    (0, i.jsxs)(V.A, {
                        user: e,
                        displayProfile: $,
                        themeType: lf.d.POPOUT,
                        innerClassName: T,
                        children: [
                            (0, i.jsx)(H.A, {
                                children: (0, i.jsx)(B.$, {
                                    user: e,
                                    guildId: A,
                                    viewProfileItem: m
                                        ? null
                                        : (0, i.jsx)(u.Dr, {
                                              id: "view-profile",
                                              label: O.intl.string(O.t["+Xp3hq"]),
                                              action: () => {
                                                  (J(),
                                                      (0, G.Wn)({
                                                          action: "PRESS_VIEW_PROFILE",
                                                          analyticsLocations: b,
                                                          ...X,
                                                      }));
                                              },
                                          }),
                                }),
                            }),
                            (0, i.jsxs)("div", {
                                className: lj.wx,
                                children: [
                                    (0, i.jsx)(W.A, { user: e, displayProfile: $, guildId: A, themeType: lf.d.POPOUT }),
                                    (0, i.jsx)(M.A, {
                                        user: e,
                                        displayProfile: $,
                                        guildId: A,
                                        channelId: f,
                                        avatarSize: lI.T[lf.d.POPOUT].avatarSize,
                                        onOpenProfile: m ? void 0 : J,
                                    }),
                                    (0, i.jsx)(z.A, {
                                        user: e,
                                        guildId: A,
                                        channelId: f,
                                        themeType: lf.d.POPOUT,
                                        onCloseProfile: P,
                                        disableToolbar: !0,
                                    }),
                                ],
                            }),
                            (0, i.jsx)(lx, {
                                user: e,
                                currentUser: n,
                                displayProfile: $,
                                guild: q,
                                isHoveringOrFocusing: Y,
                                onOpenProfile: m ? void 0 : J,
                                channelId: f,
                                onClose: P,
                            }),
                            (0, i.jsx)(lP.A, { user: e, guildId: A, channelId: f, onClose: P, disableAutoFocus: C }),
                            (0, i.jsx)(N, { user: e, guildId: A, onClose: P }),
                        ],
                    }),
                ],
            }),
        }),
    });
}
