(n.r(e), n.d(e, { default: () => lg }));
var i = n(477900),
    s = n(582128),
    d = n(855986),
    r = n(477782),
    o = n(305866),
    t = n(140735),
    u = n(707554),
    a = n(793574),
    c = n(688810),
    A = n(416733),
    p = n(474047),
    f = n(939249),
    h = n(825484),
    x = n(821609),
    j = n(152367),
    P = n(100663),
    I = n(881116),
    g = n(318774),
    m = n(32639),
    C = n(95264),
    O = n(652215),
    y = n(258576),
    v = n(792996),
    b = n(730201);
function U(l) {
    let { applicationId: e, creator: n, remixProject: s, editProject: d, guildId: r, onClose: o } = l;
    return (0, i.jsxs)("div", {
        className: b.qr,
        children: [
            (0, i.jsx)("div", { className: b.xX, children: (0, i.jsx)(g.Al, {}) }),
            (0, i.jsxs)("div", {
                className: b.OZ,
                children: [
                    null != n
                        ? (0, i.jsx)(f.D, {
                              className: b.xL,
                              onClick: function () {
                                  null != n &&
                                      (o(),
                                      (0, P.openUserProfileModal)({
                                          userId: n.id,
                                          guildId: r ?? void 0,
                                          appContext: O.BRT.APP,
                                      }));
                              },
                              children: (0, i.jsx)(I.A, { creator: n, guildId: r }),
                          })
                        : (0, i.jsx)("span", {}),
                    null != d || null != s
                        ? (0, i.jsxs)(h.e, {
                              size: "sm",
                              wrap: !1,
                              children: [
                                  null != d
                                      ? (0, i.jsx)(x.$, {
                                            variant: "secondary",
                                            icon: j.MagicWandIcon,
                                            text: v.intl.string(v.t.bt75uw),
                                            onClick: function () {
                                                null != d && (o(), (0, m.A)(d, e));
                                            },
                                        })
                                      : null,
                                  null != s
                                      ? (0, i.jsx)(x.$, {
                                            variant: "secondary",
                                            text: v.intl.string(y.default.XWgAfc),
                                            onClick: function () {
                                                null != s && null != r && (o(), (0, C.A)(s, r));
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
let N = b.IF;
function T(l) {
    let { user: e, guildId: n, onClose: d } = l,
        r = (0, p.A)(e, "ConjureBotProfileFooter"),
        { creator: o, remixProject: t, editProject: u, isSettled: a } = (0, A.A)(r, n ?? null, null != r),
        c = s.useCallback(() => d?.(), [d]);
    return null == r || (null == o && a)
        ? null
        : (0, i.jsx)(U, {
              applicationId: r.id,
              creator: o,
              remixProject: t,
              editProject: u,
              guildId: n ?? null,
              onClose: c,
          });
}
var _ = n(915089),
    L = n(713517),
    k = n(267102),
    E = n(397562),
    G = n(71393),
    R = n(562153),
    F = n(183555),
    S = n(741534),
    W = n(527212),
    w = n(718019),
    M = n(915614),
    B = n(946356),
    V = n(200035),
    z = n(587168),
    H = n(804329),
    X = n(95362),
    $ = n(734057),
    D = n(576705);
function q(l, e) {
    return null != l && l.type === O.rbe.GUILD_APP && l.application_id === e && D.A.can(O.xBc.VIEW_CHANNEL, l);
}
var J = n(976860);
function K(l) {
    let { appChannel: e, onClose: n } = l;
    return (0, i.jsx)(x.$, {
        variant: "primary",
        text: v.intl.string(v.t["Cia+A8"]),
        onClick: function () {
            (n?.(), (0, J.pX)(O.BVt.CHANNEL(e.guildId, e.channelId)));
        },
    });
}
var Y = n(696451),
    Z = n(309010),
    Q = n(351906),
    ll = n(851767),
    le = n(987112),
    ln = n(522411),
    li = n(559506),
    ls = n(791556),
    ld = n(900179),
    lr = n(646986),
    lo = n(465829),
    lt = n(570314),
    lu = n(571077),
    la = n(243166),
    lc = n(442228),
    lA = n(403369),
    lp = n(996988),
    lf = n(96804),
    lh = n(47453);
function lx(l) {
    var e;
    let n,
        r,
        o,
        {
            user: t,
            currentUser: u,
            displayProfile: a,
            guild: c,
            isHoveringOrFocusing: A,
            onOpenProfile: f,
            channelId: x,
            onClose: j,
        } = l,
        P = R.Ay.getName(c?.id, x, t),
        I = (0, d.bG)([ll.A], () => ll.A.getUserProfile(t.id)?.application),
        g = (0, d.bG)([$.A, Z.Ay], () => $.A.getChannel(Z.Ay.getChannelId())),
        m =
            ((e = c?.id),
            (n = (0, p.A)(t, "BotUserProfilePopout")),
            (r = n?.id ?? null),
            (o = (0, d.bG)(
                [$.A, D.A],
                () =>
                    null != e && null != r
                        ? ((function (l, e, n) {
                              let i = $.A.getChannel(n);
                              if (i?.guild_id === l && q(i, e)) return { guildId: l, channelId: i.id };
                              let s = null;
                              for (let n of Object.values($.A.getMutableGuildChannelsForGuild(l)))
                                  (null == s || n.position < s.position) && q(n, e) && (s = n);
                              return null != s ? { guildId: l, channelId: s.id } : null;
                          })(e, r, x)?.channelId ?? null)
                        : null,
                [e, r, x],
            )),
            s.useMemo(() => (null != e && null != o ? { guildId: e, channelId: o } : null), [e, o])),
        C = (0, d.bG)([Y.Ay], () => Y.Ay.isMember(c?.id, t.id)),
        O = (0, d.bG)([Q.A], () => Q.A.hidePersonalInformation);
    return (0, i.jsxs)(X.Ip, {
        fade: !0,
        className: lh.rf,
        children: [
            (0, i.jsx)(li.A, { userId: t.id }),
            (0, i.jsx)(lo.Ay, {
                user: t,
                guildId: c?.id,
                displayName: P,
                onClickName: f,
                displayNameTrailing: O ? null : (0, i.jsx)(la.A, { userId: t.id, isVisible: A, onOpenProfile: f }),
                pronouns: a?.pronouns,
                onClose: j,
                trailing: (0, i.jsx)(ln.A, { displayProfile: a, themeType: lp.d.POPOUT, onClose: j }),
            }),
            (0, i.jsx)(ls.A, { user: t, onOpenProfile: (l) => f?.({ tabSection: l }) }),
            (0, i.jsxs)("div", {
                className: lf.U,
                children: [
                    null != m
                        ? (0, i.jsxs)(h.e, {
                              size: "sm",
                              fullWidth: !0,
                              children: [
                                  (0, i.jsx)(K, { appChannel: m, onClose: j }),
                                  (0, i.jsx)(lt.A, { user: t, closePopout: j, variant: "secondary", hideIcon: !0 }),
                              ],
                          })
                        : (0, i.jsx)(lt.A, { user: t, closePopout: j, fullWidth: !0 }),
                    (0, i.jsx)(lu.A, { user: t, guildId: c?.id, fullWidth: !0 }),
                ],
            }),
            (0, i.jsx)(lc.A, { userId: t.id, userBio: a?.bio, hidePersonalInformation: O, onClose: j }),
            (0, i.jsx)(lr.A, { user: t, currentUser: u, guildId: c?.id, onOpenUserProfileModal: f, onClose: j }),
            I?.popularApplicationCommandIds != null &&
                null != g &&
                (0, i.jsx)(le.A, {
                    applicationId: I.id,
                    commandIds: I.popularApplicationCommandIds,
                    channel: g,
                    guildId: c?.id,
                    onClick: j,
                }),
            null != c &&
                C &&
                (0, i.jsx)(ld.A, {
                    heading: v.intl.string(v.t["LPJmL/"]),
                    children: (0, i.jsx)(lA.A, { userId: t.id, guild: c }),
                }),
        ],
    });
}
var lj = n(74525),
    lP = n(518477),
    lI = n(207634);
function lg(l) {
    let {
            user: e,
            currentUser: n,
            guildId: A,
            channelId: p,
            messageId: f,
            roleId: h,
            openedAt: x,
            closePopout: j,
            setPopoutRef: I,
            disableUserProfileLink: g = __OVERLAY__,
            newAnalyticsLocations: m = [],
            disableAutoFocus: C = !1,
            onClickContainer: y,
        } = l,
        { analyticsLocations: b } = (0, c.Ay)([...m, a.A.USER_PROFILE_POPOUT]),
        U = (0, k.aL)(),
        X = (0, F.pb)({ layout: "POPOUT", userId: e.id, guildId: A, channelId: p, messageId: f, roleId: h }),
        $ = (0, W.Ay)(e.id, A);
    (0, E.A)(b, $, lP.R7.POPOUT);
    let D = (0, d.bG)([G.A], () => (null != A ? G.A.getGuild(A) : null)),
        q = s.useRef(null),
        { isHoveringOrFocusing: J } = (0, L.A)(q);
    function K(l) {
        (j?.(),
            U.dispatch(O.jej.POPOUT_CLOSE),
            (0, P.openUserProfileModal)({ sourceAnalyticsLocations: b, hideRestrictedProfile: !0, ...X, ...l }));
    }
    s.useEffect(() => {
        I?.(q?.current);
    }, [q, I]);
    let Y = C ? "div" : o.l,
        Z = (0, _.GV)(),
        Q = R.Ay.useName(A, p, e);
    return (0, i.jsx)(c.f5, {
        value: b,
        children: (0, i.jsx)(F.of, {
            value: X,
            openedAt: x,
            fetchStartedAt: $?.fetchStartedAt,
            fetchEndedAt: $?.fetchEndedAt,
            isLoaded: $?.isLoaded,
            children: (0, i.jsxs)(Y, {
                ref: q,
                "aria-labelledby": Z,
                onClick: y,
                children: [
                    (0, i.jsx)(t.A, {
                        children: (0, i.jsx)(u.H, { id: Z, children: v.intl.format(v.t.KRe1Fk, { name: Q }) }),
                    }),
                    (0, i.jsxs)(B.A, {
                        user: e,
                        displayProfile: $,
                        themeType: lp.d.POPOUT,
                        innerClassName: N,
                        children: [
                            (0, i.jsx)(z.A, {
                                children: (0, i.jsx)(V.$, {
                                    user: e,
                                    guildId: A,
                                    viewProfileItem: g
                                        ? null
                                        : (0, i.jsx)(r.Dr, {
                                              id: "view-profile",
                                              label: v.intl.string(v.t["+Xp3hq"]),
                                              action: () => {
                                                  (K(),
                                                      (0, S.Wn)({
                                                          action: "PRESS_VIEW_PROFILE",
                                                          analyticsLocations: b,
                                                          ...X,
                                                      }));
                                              },
                                          }),
                                }),
                            }),
                            (0, i.jsxs)("div", {
                                className: lh.wx,
                                children: [
                                    (0, i.jsx)(M.A, { user: e, displayProfile: $, guildId: A, themeType: lp.d.POPOUT }),
                                    (0, i.jsx)(w.A, {
                                        user: e,
                                        displayProfile: $,
                                        guildId: A,
                                        channelId: p,
                                        avatarSize: lI.T[lp.d.POPOUT].avatarSize,
                                        onOpenProfile: g ? void 0 : K,
                                    }),
                                    (0, i.jsx)(H.A, {
                                        user: e,
                                        guildId: A,
                                        channelId: p,
                                        themeType: lp.d.POPOUT,
                                        onCloseProfile: j,
                                        disableToolbar: !0,
                                    }),
                                ],
                            }),
                            (0, i.jsx)(lx, {
                                user: e,
                                currentUser: n,
                                displayProfile: $,
                                guild: D,
                                isHoveringOrFocusing: J,
                                onOpenProfile: g ? void 0 : K,
                                channelId: p,
                                onClose: j,
                            }),
                            (0, i.jsx)(lj.A, { user: e, guildId: A, channelId: p, onClose: j, disableAutoFocus: C }),
                            (0, i.jsx)(T, { user: e, guildId: A, onClose: j }),
                        ],
                    }),
                ],
            }),
        }),
    });
}
