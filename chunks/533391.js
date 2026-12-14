(n.r(e), n.d(e, { default: () => lO }));
var i = n(477900),
    s = n(582128),
    d = n(855986),
    o = n(477782),
    r = n(305866),
    a = n(140735),
    t = n(707554),
    u = n(793574),
    c = n(688810),
    p = n(416733),
    A = n(499466),
    h = n(474047),
    f = n(939249),
    x = n(825484),
    j = n(43990),
    I = n(152367),
    P = n(100663),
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
                        ? (0, i.jsx)(f.D, {
                              className: U.xL,
                              onClick: function () {
                                  null != n &&
                                      (r(),
                                      (0, P.openUserProfileModal)({
                                          userId: n.id,
                                          guildId: o ?? void 0,
                                          appContext: y.BRT.APP,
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
                                            icon: I.MagicWandIcon,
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
let _ = "ConjureBotProfileFooter",
    N = U.IF;
function k(l) {
    let { user: e, guildId: n, onClose: s } = l,
        d = (0, h.A)(e, _);
    return null == d ? null : (0, i.jsx)(L, { application: d, guildId: n ?? null, onClose: s });
}
function L(l) {
    let { application: e, guildId: n, onClose: d } = l,
        o = (0, A.m0)({ guildId: n ?? void 0, location: _ }),
        r = null == n || o,
        { creator: a, remixProject: t, editProject: u, isSettled: c } = (0, p.A)(e, n, r),
        h = s.useCallback(() => d?.(), [d]);
    return !r || (null == a && c)
        ? null
        : (0, i.jsx)(T, { applicationId: e.id, creator: a, remixProject: t, editProject: u, guildId: n, onClose: h });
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
    D = n(946356),
    $ = n(200035),
    H = n(587168),
    X = n(804329),
    q = n(95362),
    J = n(734057),
    K = n(576705);
function Y(l, e) {
    return null != l && l.type === y.rbe.GUILD_APP && l.application_id === e && K.A.can(y.xBc.VIEW_CHANNEL, l);
}
var Z = n(899434);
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
    lt = n(646986),
    lu = n(465829),
    lc = n(570314),
    lp = n(571077),
    lA = n(243166),
    lh = n(442228),
    lf = n(403369),
    lx = n(996988),
    lj = n(96804),
    lI = n(47453);
function lP(l) {
    var e;
    let n,
        o,
        r,
        {
            user: a,
            currentUser: t,
            displayProfile: u,
            guild: c,
            isHoveringOrFocusing: p,
            onOpenProfile: A,
            channelId: f,
            onClose: j,
        } = l,
        I = W.Ay.getName(c?.id, f, a),
        P = (0, d.bG)([li.A], () => li.A.getUserProfile(a.id)?.application),
        g = (0, d.bG)([J.A, le.Ay], () => J.A.getChannel(le.Ay.getChannelId())),
        m =
            ((e = c?.id),
            (n = (0, h.A)(a, "BotUserProfilePopout")),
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
                          })(e, o, f)?.channelId ?? null)
                        : null,
                [e, o, f],
            )),
            s.useMemo(() => (null != e && null != r ? { guildId: e, channelId: r } : null), [e, r])),
        C = (0, d.bG)([ll.Ay], () => ll.Ay.isMember(c?.id, a.id)),
        O = (0, d.bG)([ln.A], () => ln.A.hidePersonalInformation);
    return (0, i.jsxs)(q.Ip, {
        fade: !0,
        className: lI.rf,
        children: [
            (0, i.jsx)(lo.A, { userId: a.id }),
            (0, i.jsx)(lu.Ay, {
                user: a,
                guildId: c?.id,
                displayName: I,
                onClickName: A,
                displayNameTrailing: O ? null : (0, i.jsx)(lA.A, { userId: a.id, isVisible: p, onOpenProfile: A }),
                pronouns: u?.pronouns,
                onClose: j,
                trailing: (0, i.jsx)(ld.A, { displayProfile: u, themeType: lx.d.POPOUT, onClose: j }),
            }),
            (0, i.jsx)(lr.A, { user: a, onOpenProfile: (l) => A?.({ tabSection: l }) }),
            (0, i.jsxs)("div", {
                className: lj.U,
                children: [
                    null != m
                        ? (0, i.jsxs)(x.e, {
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
            (0, i.jsx)(lh.A, { userId: a.id, userBio: u?.bio, hidePersonalInformation: O, onClose: j }),
            (0, i.jsx)(lt.A, { user: a, currentUser: t, guildId: c?.id, onOpenUserProfileModal: A, onClose: j }),
            P?.popularApplicationCommandIds != null &&
                null != g &&
                (0, i.jsx)(ls.A, {
                    applicationId: P.id,
                    commandIds: P.popularApplicationCommandIds,
                    channel: g,
                    guildId: c?.id,
                    onClick: j,
                }),
            null != c &&
                C &&
                (0, i.jsx)(la.A, {
                    heading: b.intl.string(b.t["LPJmL/"]),
                    children: (0, i.jsx)(lf.A, { userId: a.id, guild: c }),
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
            messageId: h,
            roleId: f,
            openedAt: x,
            closePopout: j,
            setPopoutRef: I,
            disableUserProfileLink: g = __OVERLAY__,
            newAnalyticsLocations: m = [],
            disableAutoFocus: C = !1,
            onClickContainer: O,
        } = l,
        { analyticsLocations: v } = (0, c.Ay)([...m, u.A.USER_PROFILE_POPOUT]),
        U = (0, R.aL)(),
        T = (0, w.pb)({ layout: "POPOUT", userId: e.id, guildId: p, channelId: A, messageId: h, roleId: f }),
        _ = (0, B.Ay)(e.id, p);
    (0, F.A)(v, _, lm.R7.POPOUT);
    let L = (0, d.bG)([S.A], () => (null != p ? S.A.getGuild(p) : null)),
        q = s.useRef(null),
        { isHoveringOrFocusing: J } = (0, G.A)(q);
    function K(l) {
        (j?.(),
            U.dispatch(y.jej.POPOUT_CLOSE),
            (0, P.openUserProfileModal)({ sourceAnalyticsLocations: v, hideRestrictedProfile: !0, ...T, ...l }));
    }
    s.useEffect(() => {
        I?.(q?.current);
    }, [q, I]);
    let Y = C ? "div" : r.l,
        Z = (0, E.GV)(),
        Q = W.Ay.useName(p, A, e);
    return (0, i.jsx)(c.f5, {
        value: v,
        children: (0, i.jsx)(w.of, {
            value: T,
            openedAt: x,
            fetchStartedAt: _?.fetchStartedAt,
            fetchEndedAt: _?.fetchEndedAt,
            isLoaded: _?.isLoaded,
            children: (0, i.jsxs)(Y, {
                ref: q,
                "aria-labelledby": Z,
                onClick: O,
                children: [
                    (0, i.jsx)(a.A, {
                        children: (0, i.jsx)(t.H, { id: Z, children: b.intl.format(b.t.KRe1Fk, { name: Q }) }),
                    }),
                    (0, i.jsxs)(D.A, {
                        user: e,
                        displayProfile: _,
                        themeType: lx.d.POPOUT,
                        innerClassName: N,
                        children: [
                            (0, i.jsx)(H.A, {
                                children: (0, i.jsx)($.$, {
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
                                className: lI.wx,
                                children: [
                                    (0, i.jsx)(z.A, { user: e, displayProfile: _, guildId: p, themeType: lx.d.POPOUT }),
                                    (0, i.jsx)(V.A, {
                                        user: e,
                                        displayProfile: _,
                                        guildId: p,
                                        channelId: A,
                                        avatarSize: lC.T[lx.d.POPOUT].avatarSize,
                                        onOpenProfile: g ? void 0 : K,
                                    }),
                                    (0, i.jsx)(X.A, {
                                        user: e,
                                        guildId: p,
                                        channelId: A,
                                        themeType: lx.d.POPOUT,
                                        onCloseProfile: j,
                                        disableToolbar: !0,
                                    }),
                                ],
                            }),
                            (0, i.jsx)(lP, {
                                user: e,
                                currentUser: n,
                                displayProfile: _,
                                guild: L,
                                isHoveringOrFocusing: J,
                                onOpenProfile: g ? void 0 : K,
                                channelId: A,
                                onClose: j,
                            }),
                            (0, i.jsx)(lg.A, { user: e, guildId: p, channelId: A, onClose: j, disableAutoFocus: C }),
                            (0, i.jsx)(k, { user: e, guildId: p, onClose: j }),
                        ],
                    }),
                ],
            }),
        }),
    });
}
