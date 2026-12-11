(n.r(e), n.d(e, { default: () => lO }));
var i = n(477900),
    s = n(582128),
    d = n(855986),
    o = n(477782),
    r = n(305866),
    t = n(140735),
    u = n(707554),
    a = n(793574),
    c = n(688810),
    A = n(416733),
    p = n(499466),
    f = n(474047),
    h = n(939249),
    x = n(825484),
    j = n(43990),
    P = n(152367),
    I = n(100663),
    g = n(881116),
    m = n(318774),
    C = n(32639),
    O = n(95264),
    v = n(652215),
    y = n(258576),
    b = n(146587),
    U = n(730201);
function N(l) {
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
                                          appContext: v.BRT.APP,
                                      }));
                              },
                              children: (0, i.jsx)(g.A, { creator: n, guildId: o }),
                          })
                        : (0, i.jsx)("span", {}),
                    null != d || null != s
                        ? (0, i.jsxs)(x.e, {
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
                                            text: b.intl.string(y.default.XWgAfc),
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
let T = "ConjureBotProfileFooter",
    _ = U.IF;
function L(l) {
    let { user: e, guildId: n, onClose: s } = l,
        d = (0, f.A)(e, T);
    return null == d ? null : (0, i.jsx)(k, { application: d, guildId: n ?? null, onClose: s });
}
function k(l) {
    let { application: e, guildId: n, onClose: d } = l,
        o = (0, p.m0)({ guildId: n ?? void 0, location: T }),
        r = null == n || o,
        { creator: t, remixProject: u, editProject: a, isSettled: c } = (0, A.A)(e, n, r),
        f = s.useCallback(() => d?.(), [d]);
    return !r || (null == t && c)
        ? null
        : (0, i.jsx)(N, { applicationId: e.id, creator: t, remixProject: u, editProject: a, guildId: n, onClose: f });
}
var E = n(915089),
    G = n(713517),
    R = n(267102),
    F = n(397562),
    S = n(71393),
    W = n(562153),
    w = n(183555),
    M = n(741534),
    B = n(527212),
    V = n(718019),
    z = n(915614),
    H = n(946356),
    X = n(200035),
    $ = n(587168),
    D = n(804329),
    q = n(95362),
    J = n(734057),
    K = n(576705);
function Y(l, e) {
    return null != l && l.type === v.rbe.GUILD_APP && l.application_id === e && K.A.can(v.xBc.VIEW_CHANNEL, l);
}
var Z = n(976860);
function Q(l) {
    let { appChannel: e, onClose: n } = l;
    return (0, i.jsx)(j.$, {
        variant: "primary",
        text: b.intl.string(b.t["Cia+A8"]),
        onClick: function () {
            (n?.(), (0, Z.pX)(v.BVt.CHANNEL(e.guildId, e.channelId)));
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
    lt = n(900179),
    lu = n(646986),
    la = n(465829),
    lc = n(570314),
    lA = n(571077),
    lp = n(243166),
    lf = n(442228),
    lh = n(403369),
    lx = n(996988),
    lj = n(96804),
    lP = n(47453);
function lI(l) {
    var e;
    let n,
        o,
        r,
        {
            user: t,
            currentUser: u,
            displayProfile: a,
            guild: c,
            isHoveringOrFocusing: A,
            onOpenProfile: p,
            channelId: h,
            onClose: j,
        } = l,
        P = W.Ay.getName(c?.id, h, t),
        I = (0, d.bG)([li.A], () => li.A.getUserProfile(t.id)?.application),
        g = (0, d.bG)([J.A, le.Ay], () => J.A.getChannel(le.Ay.getChannelId())),
        m =
            ((e = c?.id),
            (n = (0, f.A)(t, "BotUserProfilePopout")),
            (o = n?.id ?? null),
            (r = (0, d.bG)(
                [J.A, K.A],
                () =>
                    null != e && null != o
                        ? ((function (l, e, n) {
                              let i = J.A.getChannel(n);
                              if (i?.guild_id === l && Y(i, e)) return { guildId: l, channelId: i.id };
                              let s = null;
                              for (let n of Object.values(J.A.getMutableGuildChannelsForGuild(l)))
                                  (null == s || n.position < s.position) && Y(n, e) && (s = n);
                              return null != s ? { guildId: l, channelId: s.id } : null;
                          })(e, o, h)?.channelId ?? null)
                        : null,
                [e, o, h],
            )),
            s.useMemo(() => (null != e && null != r ? { guildId: e, channelId: r } : null), [e, r])),
        C = (0, d.bG)([ll.Ay], () => ll.Ay.isMember(c?.id, t.id)),
        O = (0, d.bG)([ln.A], () => ln.A.hidePersonalInformation);
    return (0, i.jsxs)(q.Ip, {
        fade: !0,
        className: lP.rf,
        children: [
            (0, i.jsx)(lo.A, { userId: t.id }),
            (0, i.jsx)(la.Ay, {
                user: t,
                guildId: c?.id,
                displayName: P,
                onClickName: p,
                displayNameTrailing: O ? null : (0, i.jsx)(lp.A, { userId: t.id, isVisible: A, onOpenProfile: p }),
                pronouns: a?.pronouns,
                onClose: j,
                trailing: (0, i.jsx)(ld.A, { displayProfile: a, themeType: lx.d.POPOUT, onClose: j }),
            }),
            (0, i.jsx)(lr.A, { user: t, onOpenProfile: (l) => p?.({ tabSection: l }) }),
            (0, i.jsxs)("div", {
                className: lj.U,
                children: [
                    null != m
                        ? (0, i.jsxs)(x.e, {
                              size: "sm",
                              fullWidth: !0,
                              children: [
                                  (0, i.jsx)(Q, { appChannel: m, onClose: j }),
                                  (0, i.jsx)(lc.A, { user: t, closePopout: j, variant: "secondary", hideIcon: !0 }),
                              ],
                          })
                        : (0, i.jsx)(lc.A, { user: t, closePopout: j, fullWidth: !0 }),
                    (0, i.jsx)(lA.A, { user: t, guildId: c?.id, fullWidth: !0 }),
                ],
            }),
            (0, i.jsx)(lf.A, { userId: t.id, userBio: a?.bio, hidePersonalInformation: O, onClose: j }),
            (0, i.jsx)(lu.A, { user: t, currentUser: u, guildId: c?.id, onOpenUserProfileModal: p, onClose: j }),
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
                (0, i.jsx)(lt.A, {
                    heading: b.intl.string(b.t["LPJmL/"]),
                    children: (0, i.jsx)(lh.A, { userId: t.id, guild: c }),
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
            guildId: A,
            channelId: p,
            messageId: f,
            roleId: h,
            openedAt: x,
            closePopout: j,
            setPopoutRef: P,
            disableUserProfileLink: g = __OVERLAY__,
            newAnalyticsLocations: m = [],
            disableAutoFocus: C = !1,
            onClickContainer: O,
        } = l,
        { analyticsLocations: y } = (0, c.Ay)([...m, a.A.USER_PROFILE_POPOUT]),
        U = (0, R.aL)(),
        N = (0, w.pb)({ layout: "POPOUT", userId: e.id, guildId: A, channelId: p, messageId: f, roleId: h }),
        T = (0, B.Ay)(e.id, A);
    (0, F.A)(y, T, lm.R7.POPOUT);
    let k = (0, d.bG)([S.A], () => (null != A ? S.A.getGuild(A) : null)),
        q = s.useRef(null),
        { isHoveringOrFocusing: J } = (0, G.A)(q);
    function K(l) {
        (j?.(),
            U.dispatch(v.jej.POPOUT_CLOSE),
            (0, I.openUserProfileModal)({ sourceAnalyticsLocations: y, hideRestrictedProfile: !0, ...N, ...l }));
    }
    s.useEffect(() => {
        P?.(q?.current);
    }, [q, P]);
    let Y = C ? "div" : r.l,
        Z = (0, E.GV)(),
        Q = W.Ay.useName(A, p, e);
    return (0, i.jsx)(c.f5, {
        value: y,
        children: (0, i.jsx)(w.of, {
            value: N,
            openedAt: x,
            fetchStartedAt: T?.fetchStartedAt,
            fetchEndedAt: T?.fetchEndedAt,
            isLoaded: T?.isLoaded,
            children: (0, i.jsxs)(Y, {
                ref: q,
                "aria-labelledby": Z,
                onClick: O,
                children: [
                    (0, i.jsx)(t.A, {
                        children: (0, i.jsx)(u.H, { id: Z, children: b.intl.format(b.t.KRe1Fk, { name: Q }) }),
                    }),
                    (0, i.jsxs)(H.A, {
                        user: e,
                        displayProfile: T,
                        themeType: lx.d.POPOUT,
                        innerClassName: _,
                        children: [
                            (0, i.jsx)($.A, {
                                children: (0, i.jsx)(X.$, {
                                    user: e,
                                    guildId: A,
                                    viewProfileItem: g
                                        ? null
                                        : (0, i.jsx)(o.Dr, {
                                              id: "view-profile",
                                              label: b.intl.string(b.t["+Xp3hq"]),
                                              action: () => {
                                                  (K(),
                                                      (0, M.Wn)({
                                                          action: "PRESS_VIEW_PROFILE",
                                                          analyticsLocations: y,
                                                          ...N,
                                                      }));
                                              },
                                          }),
                                }),
                            }),
                            (0, i.jsxs)("div", {
                                className: lP.wx,
                                children: [
                                    (0, i.jsx)(z.A, { user: e, displayProfile: T, guildId: A, themeType: lx.d.POPOUT }),
                                    (0, i.jsx)(V.A, {
                                        user: e,
                                        displayProfile: T,
                                        guildId: A,
                                        channelId: p,
                                        avatarSize: lC.T[lx.d.POPOUT].avatarSize,
                                        onOpenProfile: g ? void 0 : K,
                                    }),
                                    (0, i.jsx)(D.A, {
                                        user: e,
                                        guildId: A,
                                        channelId: p,
                                        themeType: lx.d.POPOUT,
                                        onCloseProfile: j,
                                        disableToolbar: !0,
                                    }),
                                ],
                            }),
                            (0, i.jsx)(lI, {
                                user: e,
                                currentUser: n,
                                displayProfile: T,
                                guild: k,
                                isHoveringOrFocusing: J,
                                onOpenProfile: g ? void 0 : K,
                                channelId: p,
                                onClose: j,
                            }),
                            (0, i.jsx)(lg.A, { user: e, guildId: A, channelId: p, onClose: j, disableAutoFocus: C }),
                            (0, i.jsx)(L, { user: e, guildId: A, onClose: j }),
                        ],
                    }),
                ],
            }),
        }),
    });
}
