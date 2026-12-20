n.d(t, { A: () => c0 });
var i = n(477900),
    l = n(582128),
    r = n(503698),
    s = n.n(r),
    a = n(855986),
    o = n(935462),
    d = n(778712),
    u = n(866323),
    c = n(95362),
    g = n(695366),
    m = n(140735),
    f = n(707554),
    p = n(738188),
    h = n(646514),
    x = n(231723),
    A = n(241524),
    I = n(770178),
    v = n(80682),
    j = n(793574),
    b = n(688810),
    y = n(248284),
    C = n(287809),
    E = n(620632),
    S = n(73153),
    N = n(627784),
    k = n(39418),
    P = n(652215),
    T = n(938595),
    O = n(971217),
    R = n(577390),
    _ = n(287727),
    L = n(31956),
    w = n(744808),
    D = n(875741),
    M = n(915089),
    G = n(713517),
    U = n(645507),
    F = n(922590),
    W = n(821269),
    B = n(397562),
    H = n(433380),
    V = n(634110),
    z = n(696451),
    Y = n(71393),
    K = n(994500),
    q = n(351906),
    X = n(562153),
    Z = n(474090),
    $ = n(927578),
    J = n(183555),
    Q = n(741534),
    ee = n(851767),
    et = n(527212),
    en = n(164636),
    ei = n(370480),
    el = n(773669),
    er = n(101928),
    es = n(837529);
let ea = [];
var eo = n(573648),
    ed = n(429913),
    eu = n(321078),
    ec = n(403362),
    eg = n(643068);
let em = [];
var ef = n(267102),
    ep = n(46653);
function eh(e) {
    let t = (0, a.bG)([ep.default], () => ep.default.getId() === e),
        n = (0, ef.Us)();
    return t && n !== P.BRT.OVERLAY;
}
var ex = n(83931),
    eA = n(991988),
    eI = n(917445),
    ev = n(919395),
    ej = n(101058),
    eb = n(836602),
    ey = n(996988),
    eC = n(207634);
let eE = (0, d.FT)(eC.T[ey.d.MODAL_V2].avatarSize),
    eS = {
        pendingThemeColors: void 0,
        avatarOverride: void 0,
        avatarDecorationOverride: void 0,
        bannerOverride: void 0,
        accentColorOverride: void 0,
        profileEffectOverride: void 0,
        profileFrameOverride: void 0,
    };
var eN = n(716804),
    ek = n(679492),
    eP = n(355942),
    eT = n(554146),
    eO = n(43105),
    eR = n(844222),
    e_ = n(381791),
    eL = n(139523),
    ew = n(327791),
    eD = n(70283),
    eM = n(982240);
function eG() {
    return (0, a.bG)([C.default, eM.Ay], () => {
        let e = C.default.getCurrentUser()?.id;
        return null != e && (eM.Ay.getBadgeById(eD.$.PREMIUM_TENURE, e)?.auto_unhidden ?? !1);
    });
}
var eU = n(262),
    eF = n(263775),
    eW = n(49999),
    eB = n(146587);
function eH(e) {
    let t,
        n,
        r,
        s,
        { targetElementRef: o } = e,
        d = (0, ew.A)(),
        u =
            ((t = (0, a.bG)([C.default], () => C.default.getCurrentUser()?.id)),
            (n = (0, a.bG)(
                [eM.Ay],
                () => (null != t && eM.Ay.hasCatalogFor(t) ? eM.Ay.getBadges(t).some((e) => e.owned) : null),
                [t],
            )),
            (r = (0, et.Ay)(t)),
            (s = (0, eU.A)(r)),
            n ?? s.length > 0),
        c = (0, a.bG)([C.default], () => C.default.getCurrentUser()?.id),
        g = (0, eL.V)({ currentUserId: c }),
        m = eG(),
        { reducedMotion: f } = l.useContext(eR.C),
        p = (0, y.A)((e) => e.isOpen),
        h = u && !g.isPending && !m,
        [x, A] = (0, eF.kn)(h && !p ? [eT.M.BADGE_CUSTOMIZATION_WEB_COACHMARK] : []),
        I = x === eT.M.BADGE_CUSTOMIZATION_WEB_COACHMARK;
    return (l.useLayoutEffect(() => {
        if (I)
            return () => {
                y.A.getState().isOpen && A(eW.i.TAKE_ACTION);
            };
    }, [I, A]),
    I)
        ? (0, i.jsx)(eO.A, {
              targetElementRef: o,
              position: "right",
              gradientColor: "blue",
              graphic: { type: "rive", rive: e_.U, props: { dataBinding: { on: !0, reducedMotion: f.enabled } } },
              title: eB.intl.string(eB.t["9JoKQb"]),
              body: eB.intl.string(d ? eB.t.p82vky : eB.t.IDh31t),
              onRequestClose: () => A(eW.i.USER_DISMISS),
              actions: [
                  {
                      text: eB.intl.string(eB.t["4P5I8V"]),
                      onClick: function () {
                          y.A.setState({ isOpen: !0 });
                      },
                  },
              ],
          })
        : null;
}
var eV = n(975571);
function ez(e) {
    let { targetElementRef: t } = e,
        n = eG(),
        [l, r] = (0, eF.kn)(n ? [eT.M.NITRO_BADGE_UNHIDDEN_NOTICE] : [], { bypassAutoDismiss: !0 });
    return l !== eT.M.NITRO_BADGE_UNHIDDEN_NOTICE
        ? null
        : (0, i.jsx)(eO.A, {
              targetElementRef: t,
              position: "right",
              title: eB.intl.string(eB.t.ZRLAIy),
              body: eB.intl.string(eB.t.sEGQaJ),
              onRequestClose: () => r(eW.i.USER_DISMISS),
              actions: [
                  {
                      text: eB.intl.string(eB.t.hvVgAZ),
                      onClick: function () {
                          (r(eW.i.TAKE_ACTION),
                              window.open(
                                  eV.A.getArticleURL(P.MVz.PROFILE_BADGES_MANAGEMENT),
                                  "_blank",
                                  "noopener,noreferrer",
                              ));
                      },
                  },
              ],
          });
}
var eY = n(718019),
    eK = n(522411),
    eq = n(915614),
    eX = n(24444),
    eZ = n(834730);
function e$(e) {
    let { friendsSinceDate: t } = e;
    return (0, i.jsx)(eZ.E, { variant: "body-sm/normal", children: t });
}
var eJ = n(361311),
    eQ = n(477534),
    e0 = n(439053),
    e1 = n(743987),
    e6 = n(312381),
    e4 = n(501193),
    e3 = n(383448),
    e2 = n(946356),
    e8 = n(804329),
    e7 = n(317525),
    e5 = n(576705),
    e9 = n(7864),
    te = n(166005),
    tt = n(900179),
    tn = n(518477);
function ti(e) {
    let { userId: t, guildId: n, ...l } = e,
        { trackUserProfileAction: r } = (0, J.NJ)(),
        s = (0, a.bG)([Y.A], () => Y.A.getGuild(n)),
        o = (0, a.bG)([z.Ay], () => z.Ay.getMember(n, t)),
        d = o?.roles,
        u = (0, a.yK)([e7.A], () => e7.A.getManyRoles(n, d ?? []).sort(e9.AT), [d, n]),
        [c] = (0, a.yK)([e5.A], () => [e5.A.can(P.xBc.MANAGE_ROLES, s), e5.A.getGuildVersion(n)]);
    if (null == s) return null;
    let g = c && null != o;
    return 0 !== u.length || g
        ? (0, i.jsx)(tt.A, {
              heading: eB.intl.string(eB.t["LPJmL/"]),
              scrollTargetId: tn.bk.ROLES,
              ...l,
              children: (0, i.jsx)(te.YR, {
                  userId: t,
                  guild: s,
                  roles: u,
                  onAddRole: () => {
                      r({ action: "ADD_ROLE" });
                  },
                  onRemoveRole: () => {
                      r({ action: "REMOVE_ROLE" });
                  },
                  allowEditing: !0,
              }),
          })
        : null;
}
var tl = n(305385),
    tr = n(109112),
    ts = n(939249),
    ta = n(730134),
    to = n(169869),
    td = n(837057),
    tu = n(310419),
    tc = n(619019),
    tg = n(967198),
    tm = n(488995),
    tf = n(576849);
function tp(e) {
    let { applicationRoleConnection: t, locale: n, onApplicationClicked: l, selectedGuildId: r } = e,
        s = (0, to.VW)(t, n);
    return (0, i.jsxs)(i.Fragment, {
        children: [
            (0, i.jsx)("div", {
                className: tf.k_,
                children:
                    null != t.application.bot
                        ? (0, i.jsx)(ta.A, { user: new tc.A(t.application.bot), size: d._3.SIZE_16 })
                        : (0, i.jsx)(tr.UnknownGameIcon, { color: "currentColor", size: "sm" }),
            }),
            (0, i.jsxs)("div", {
                className: tf.Hd,
                children: [
                    (0, i.jsxs)(ts.D, {
                        className: tf.OB,
                        onClick: function () {
                            (l?.(),
                                (0, td.transitionToGlobalDiscovery)({
                                    tab: tm.GlobalDiscoveryTab.APPS,
                                    applicationId: t.application.id,
                                    newSessionState: {
                                        entrypoint: { name: tu.sW.APPLICATION_DIRECTORY_URL },
                                        guildId: r,
                                    },
                                }));
                        },
                        children: [
                            null != t.platform_name
                                ? (0, i.jsx)(eZ.E, {
                                      variant: "body-sm/normal",
                                      color: "text-default",
                                      children: t.platform_name,
                                  })
                                : null,
                            null != t.platform_username
                                ? (0, i.jsx)(eZ.E, {
                                      variant: "body-sm/normal",
                                      color: "text-default",
                                      children: t.platform_username,
                                  })
                                : null,
                            (0, i.jsx)(eZ.E, {
                                variant: "footnote/normal",
                                color: "text-default",
                                className: tf.nk,
                                children: eB.intl.format(eB.t.zIT9YA, { applicationHook: () => t.application.name }),
                            }),
                        ],
                    }),
                    null != s && s.length > 0 ? (0, i.jsx)("div", { className: tf.yu, children: s }) : null,
                ],
            }),
        ],
    });
}
function th(e) {
    let { applicationRoleConnections: t, className: n, onClose: l } = e,
        { trackUserProfileAction: r } = (0, J.NJ)(),
        o = (0, a.bG)([el.default], () => el.default.locale),
        d = (0, a.bG)([tg.A], () => tg.A.getGuildId());
    return 0 === t.length
        ? null
        : (0, i.jsx)("ul", {
              className: s()(tf.kL, n),
              children: t.map((e, t) =>
                  (0, i.jsx)(
                      "li",
                      {
                          className: tf.FI,
                          children: (0, i.jsx)(tp, {
                              applicationRoleConnection: e,
                              locale: o,
                              onApplicationClicked: () => {
                                  (r({ action: "PRESS_APP_CONNECTION" }), l());
                              },
                              selectedGuildId: d ?? void 0,
                          }),
                      },
                      `${t}-${e.application.id}`,
                  ),
              ),
          });
}
var tx = n(403581),
    tA = n(240248),
    tI = n(501925),
    tv = n(677295);
function tj(e) {
    let { className: t, ...n } = e;
    return (0, i.jsx)(tt.A, {
        className: s()(tv.u, t),
        headingVariant: "body-xs/medium",
        headingColor: "text-subtle",
        ...n,
    });
}
var tb = n(81400),
    ty = n(84540),
    tC = n(290386),
    tE = n(621466);
n(321073);
var tS = n(775602),
    tN = n(404760);
function tk(e) {
    let { id: t, message: n, type: l } = e,
        r = "error" === l,
        s = r ? g.CircleErrorIcon : p.WarningIcon;
    return (0, i.jsxs)(eZ.E, {
        id: t,
        role: r ? "alert" : void 0,
        variant: "body-xs/normal",
        color: r ? "text-feedback-critical" : "text-feedback-warning",
        className: tN.VP,
        children: [(0, i.jsx)(s, { size: "xs", color: "currentColor", className: r ? tN.ik : tN.QW }), n],
    });
}
function tP(e) {
    let {
            isEditing: t,
            preview: n,
            placeholder: r,
            input: a,
            editButtonRef: o,
            editButtonAriaLabel: d,
            onStartEditing: u,
            previewErrorMessage: c,
            previewWarningMessage: g,
            className: m,
            wrapperRef: f,
            onBlur: p,
            onKeyDown: h,
        } = e,
        x = l.useRef(null),
        A = l.useId(),
        I = l.useId(),
        v = null == n,
        j = null != c,
        b = null != g && !j,
        y = j ? "error" : b ? "warning" : null,
        C = j ? c : g,
        E = null != y && null != C,
        S = [];
    (v && S.push(A), E && S.push(I));
    let N = S.length > 0 ? S.join(" ") : void 0;
    function k() {
        let { activeElement: e } = x.current?.ownerDocument ?? document;
        ((0, tE.vq)(e, HTMLElement) && e.blur(), u());
    }
    let P = (0, i.jsxs)("div", {
        ref: x,
        className: s()(tN.LL, { [tN.JD]: j, [tN.xe]: b }),
        onMouseDown: function (e) {
            e.preventDefault();
        },
        onClick: k,
        children: [
            v
                ? (0, i.jsx)(eZ.E, {
                      id: A,
                      variant: "body-sm/normal",
                      color: "text-muted",
                      className: tN.qf,
                      children: r,
                  })
                : n,
            (0, i.jsx)(ts.D, {
                innerRef: o,
                "aria-label": d,
                "aria-describedby": N,
                "aria-expanded": !1,
                onClick: (e) => {
                    (e.stopPropagation(), k());
                },
                focusProps: { ringTarget: x },
            }),
        ],
    });
    return (0, i.jsx)("div", {
        ref: f,
        className: s()(tN.kL, m),
        onBlur: p,
        onKeyDown: h,
        children: (0, i.jsx)(
            "div",
            {
                children: t
                    ? a
                    : (0, i.jsxs)(i.Fragment, {
                          children: [
                              (0, i.jsx)("div", { className: tN.VH, children: P }),
                              E && (0, i.jsx)(tk, { id: I, message: C, type: y }),
                          ],
                      }),
            },
            t ? "editing" : "preview",
        ),
    });
}
var tT = n(786826);
function tO(e) {
    return e?.querySelector('[aria-expanded="true"][aria-controls]') ?? null;
}
function tR(e) {
    var t;
    let {
            isEditing: n,
            committedValue: l,
            editedValue: r,
            setEditedValue: s,
            editButtonRef: a,
            handleStartEditing: o,
            wrapperRef: d,
            onBlur: u,
            onContainerKeyDown: c,
            inputRef: g,
            onInputFocus: m,
            onInputKeyDown: f,
            preview: p,
            placeholder: h,
            editButtonAriaLabel: x,
            label: A,
            maxLength: I,
            emojiPickerIntention: v,
            error: j,
            warning: b,
            className: y,
        } = e,
        C =
            ((t = n ? r : l),
            (null != I && t.length > I ? eB.intl.formatToPlainString(eB.t.ICT5S6, { maxLength: I }) : void 0) ?? j);
    return (0, i.jsx)(tP, {
        isEditing: n,
        preview: p,
        placeholder: h,
        editButtonRef: a,
        editButtonAriaLabel: x,
        onStartEditing: o,
        className: y,
        wrapperRef: d,
        onBlur: u,
        onKeyDown: c,
        previewErrorMessage: C,
        previewWarningMessage: b,
        input: (0, i.jsx)(tT.f, {
            editorRef: g,
            label: A,
            hideLabel: !0,
            value: n ? r : l,
            onChange: s,
            onFocus: m,
            onKeyDown: f,
            maxLength: I,
            error: C,
            helperText: b,
            placeholder: h,
            emojiPickerIntention: v,
        }),
    });
}
let t_ = [
    { value: "HAIKU", label: () => eB.intl.string(eB.t["azW8+y"]) },
    { value: "GAME_CHARACTER", label: () => eB.intl.string(eB.t.CXkR1L) },
    { value: "TELL_US", label: () => eB.intl.string(eB.t.eutr4P) },
    { value: "FUN_FACT", label: () => eB.intl.string(eB.t.wA2XhW) },
    { value: "THREE_EMOJI", label: () => eB.intl.string(eB.t["ZPB6+J"]) },
    { value: "LIFE_ONE_SENTENCE", label: () => eB.intl.string(eB.t.qqCBRd) },
    { value: "VILLAIN_ORIGIN", label: () => eB.intl.string(eB.t.lnZQ9J) },
    { value: "BRIEF_INTRO", label: () => eB.intl.string(eB.t.w0Xxhk) },
    { value: "VIBE_CHAOTIC_OR_CALM", label: () => eB.intl.string(eB.t.ul8ANJ) },
    { value: "VIBE_FIVE_WORDS", label: () => eB.intl.string(eB.t.u7WCGI) },
];
var tL = n(307731);
function tw(e) {
    let t,
        n,
        r,
        s,
        o,
        { displayProfile: d, className: u } = e,
        c = (0, a.bG)([C.default], () => C.default.getCurrentUser()),
        g = d?.guildId != null,
        m = d?.guildId ?? null,
        f = $.Ay.canUsePremiumProfileCustomization(c),
        p = (0, tC.U)({ location: "user_profile_modal_edit" }),
        {
            value: h,
            previewValue: x,
            onCommit: A,
        } = ((t = d?.guildId ?? null),
        (n = d?.guildId != null),
        (r = (0, a.bG)([eb.A], () => eb.A.getPendingChanges(t).pendingBio)),
        (s = n ? d?._guildMemberProfile?.bio : d?.bio),
        (o = d?.getPreviewBio(r) ?? void 0),
        {
            value: r ?? s ?? "",
            previewValue: o,
            onCommit: l.useCallback(
                (e) => {
                    (0, ty.p)({ bio: e.trim(), guildId: d?.guildId ?? void 0 });
                },
                [d?.guildId],
            ),
        }),
        I = (function (e) {
            let {
                    isEditing: t,
                    wrapperRef: n,
                    handleCommit: i,
                    ...r
                } = (function (e) {
                    let { value: t, onCommit: n, disabled: i = !1 } = e,
                        [r, s] = l.useState("idle"),
                        [o, d] = l.useState(t),
                        u = "editing" === r && !i,
                        c = (0, a.bG)([tS.Ay], () => tS.Ay.useReducedMotion),
                        g = l.useRef(null),
                        m = l.useRef(null),
                        f = l.useRef(null),
                        p = l.useRef(!1),
                        h = l.useRef(!0),
                        x = l.useRef(!1),
                        A = l.useCallback(() => {
                            ((h.current = !1), d(t), s("editing"));
                        }, [t]),
                        I = l.useRef(o);
                    l.useLayoutEffect(() => {
                        I.current = o;
                    });
                    let v = l.useCallback(() => {
                            h.current || ((h.current = !0), n(I.current), s("done"));
                        }, [n]),
                        j = l.useCallback(() => {
                            h.current || ((h.current = !0), s("done"));
                        }, []);
                    (l.useEffect(() => {
                        "done" === r && (p.current && g.current?.focus({ preventScroll: !0 }), (p.current = !1));
                    }, [r]),
                        l.useEffect(() => {
                            let e = x.current;
                            ((x.current = !1),
                                u &&
                                    (m.current?.scrollIntoView({ block: "nearest", behavior: c ? "auto" : "smooth" }),
                                    e || f.current?.focus({ preventScroll: !0 })));
                        }, [u, c]));
                    let b = l.useCallback(
                            (e) => {
                                u &&
                                    "Escape" === e.key &&
                                    (e.preventDefault(), e.stopPropagation(), (p.current = !0), j());
                            },
                            [u, j],
                        ),
                        y = l.useCallback(() => {
                            ((p.current = !0), v(), f.current?.blur());
                        }, [v]),
                        C = l.useCallback(() => {
                            ((p.current = !0), j(), f.current?.blur());
                        }, [j]),
                        E = l.useCallback(() => {
                            u || ((x.current = !0), A());
                        }, [u, A]);
                    return {
                        isEditing: u,
                        committedValue: t,
                        editedValue: o,
                        setEditedValue: d,
                        onCommit: n,
                        editButtonRef: g,
                        wrapperRef: m,
                        inputRef: f,
                        handleStartEditing: A,
                        handleCommit: v,
                        handleCancel: j,
                        onInputFocus: E,
                        onInputKeyDown: l.useCallback(
                            (e) => {
                                "Enter" !== e.key || e.shiftKey
                                    ? "Escape" === e.key && (e.preventDefault(), e.stopPropagation(), C())
                                    : (e.preventDefault(), y());
                            },
                            [y, C],
                        ),
                        onContainerKeyDown: b,
                    };
                })(e),
                s = l.useCallback(
                    (e) =>
                        (function (e, t) {
                            if (t?.contains(e)) return !0;
                            let n = tO(t),
                                i = n?.getAttribute("aria-controls");
                            return null != i && null != e.closest(`#${i}`);
                        })(e, n.current),
                    [n],
                );
            l.useEffect(() => {
                if (!t) return;
                let e = n.current?.ownerDocument ?? document;
                function l(e) {
                    (0, tE.vq)(e.target) && !s(e.target) && i();
                }
                return (e.addEventListener("mousedown", l), () => e.removeEventListener("mousedown", l));
            }, [t, n, s, i]);
            let o = l.useCallback(
                (e) => {
                    if (!t) return;
                    let l = e.relatedTarget;
                    !(0, tE.vq)(l) || s(l) || (null == tO(n.current) && i());
                },
                [t, s, i, n],
            );
            return { isEditing: t, wrapperRef: n, handleCommit: i, ...r, onBlur: o };
        })({ value: h, onCommit: A }),
        v = !(0, tA.uJ)(x),
        j = (0, a.bG)([eb.A], () => eb.A.getErrors(m)),
        b = (0, tb.EC)(m),
        y = j.bio?.[0],
        E = b?.bio?.[0],
        S = l.useMemo(() => {
            let e;
            return ((e = Math.floor(Math.random() * t_.length)), t_[e]);
        }, []),
        N = g ? eB.intl.string(eB.t.yPJ9xr) : S.label();
    return !g || f
        ? (0, i.jsx)(tR, {
              ...I,
              className: u,
              preview: v ? (0, i.jsx)(tI.A, { userBio: x, setLineClamp: !1 }) : null,
              placeholder: N,
              editButtonAriaLabel: eB.intl.string(eB.t.lO3n7a),
              label: eB.intl.string(eB.t["YWo+Zd"]),
              emojiPickerIntention: tL.EmojiIntention.PROFILE,
              maxLength: p,
              error: y,
              warning: E,
          })
        : v
          ? (0, i.jsx)(tI.A, { userBio: x, setLineClamp: !1, textColor: "text-muted" })
          : null;
}
var tD = n(430626);
function tM(e) {
    let { currentUser: t, displayProfile: n, canEditInPlace: l } = e,
        { context: r } = (0, J.NJ)(),
        s = n?.bio,
        a = !(0, tA.uJ)(s),
        o = n?.guildId != null,
        d = o && $.Ay.canUsePremiumProfileCustomization(t),
        u = d ? eB.intl.string(eB.t.jVai8N) : eB.intl.string(eB.t.ZzAR2Y),
        c = (0, $.TW)(t) ? eB.intl.string(eB.t["5AFxuK"]) : eB.intl.string(eB.t.N6ixy8),
        g = l && d ? { icon: tx.NitroWheelIcon, tooltip: c } : void 0;
    return (l || a) && (!l || !o || a || d)
        ? (0, i.jsx)(tj, {
              heading: u,
              hideHeading: !l,
              headingIcon: g,
              children: l
                  ? (0, i.jsx)(tw, { displayProfile: n, className: tD.u })
                  : (0, i.jsx)(tI.A, { userBio: s, guildId: r?.guildId, setLineClamp: !1 }),
          })
        : null;
}
var tG = n(514042),
    tU = n(194261),
    tF = n(9578),
    tW = n(125369);
function tB(e) {
    let { termsOfServiceUrl: t, privacyPolicyUrl: n, sectionComponent: l = tt.A } = e;
    return null == t && null == n
        ? null
        : (0, i.jsx)(l, {
              heading: eB.intl.string(eB.t.l6DP2n),
              children: (0, i.jsxs)("div", {
                  className: tW.p_,
                  children: [
                      null != t && (0, i.jsx)(tH, { icon: tG.FileIcon, url: t, children: eB.intl.string(eB.t.s7STcY) }),
                      null != n && (0, i.jsx)(tH, { icon: tU.LockIcon, url: n, children: eB.intl.string(eB.t.kH3JR5) }),
                  ],
              }),
          });
}
function tH(e) {
    let { icon: t, url: n, children: l } = e;
    return (0, i.jsxs)(tF.A, {
        href: n,
        className: tW.SF,
        useDefaultUnderlineStyles: !1,
        trusted: !1,
        children: [
            (0, i.jsx)(t, { className: tW.wP, color: "currentColor", width: 20, height: 20, size: "custom" }),
            (0, i.jsx)(eZ.E, { variant: "body-sm/medium", color: "text-default", selectable: !0, children: l }),
        ],
    });
}
function tV(e) {
    let { userId: t } = e,
        n = (0, a.bG)([ee.A], () => ee.A.getUserProfile(t)?.application);
    return (0, i.jsx)(tB, {
        termsOfServiceUrl: n?.termsOfServiceUrl,
        privacyPolicyUrl: n?.privacyPolicyUrl,
        sectionComponent: tj,
    });
}
var tz = n(136969),
    tY = n(658575),
    tK = n(738676),
    tq = n(708645),
    tX = n(771855),
    tZ = n(477782),
    t$ = n(100663),
    tJ = n(570314),
    tQ = n(200035),
    t0 = n(571077),
    t1 = n(603131),
    t6 = n(192308),
    t4 = n(534890),
    t3 = n(308528),
    t2 = n(993401);
function t8(e) {
    let { userId: t, onClose: n } = e,
        i = l.useCallback(() => {
            (t3.default.openPrivateChannel({ recipientIds: t }), n?.(), (0, t6.s7)());
        }, [t, n]);
    return { action: tn.pt.SEND_MESSAGE, icon: t4.ChatIcon, onClick: i, text: eB.intl.string(eB.t.zROXEV) };
}
function t7(e) {
    let { userId: t, onClose: n, variant: l = "primary", ...r } = e,
        s = t8({ userId: t, onClose: n });
    return (0, i.jsx)(t2.FD, { variant: l, ...s, ...r });
}
function t5(e) {
    let { userId: t, onClose: n, variant: l = "primary", ...r } = e,
        { text: s, ...a } = t8({ userId: t, onClose: n });
    return (0, i.jsx)(t2.q3, { tooltipText: s, "aria-label": s, variant: l, ...a, ...r });
}
var t9 = n(706482),
    ne = n(34188),
    nt = n(969935);
function nn(e) {
    let { analyticsLocations: t, newestAnalyticsLocation: n } = (0, b.Ay)(),
        r = l.useCallback(() => {
            (0, nt.Cz)({ analyticsLocations: t, analyticsSource: n });
        }, [t, n]);
    return (0, i.jsx)(t2.q3, {
        action: "VISIT_SHOP",
        icon: ne.ShopIcon,
        tooltipText: eB.intl.string(eB.t.b2d0N0),
        onClick: r,
        ...e,
    });
}
var ni = n(508882),
    nl = n(102951);
function nr(e) {
    let { user: t, guildId: n, viewProfileItem: l } = e,
        { application: r, isVisible: s } = (0, tX.A)(t),
        a = (0, tY.G)(r?.id ?? ""),
        o = null != r && !s && !a;
    return (0, i.jsxs)(i.Fragment, {
        children: [
            (0, i.jsx)(tJ.A, { user: t, variant: a ? "secondary" : "primary" }),
            (0, i.jsx)(t0.A, { user: t, guildId: n }),
            o
                ? (0, i.jsx)(t7, { userId: t.id, onClose: tz.A.popAll, variant: "secondary", autoFocus: !0 })
                : (0, i.jsx)(t5, { userId: t.id, onClose: tz.A.popAll, variant: "secondary" }),
            (0, i.jsx)(tK.kc, { user: t, guildId: n }),
            (0, i.jsx)(tQ.A, { user: t, guildId: n, viewProfileItem: l }),
        ],
    });
}
function ns(e) {
    let {
            user: t,
            currentUser: n,
            guildId: l,
            originGuildId: r,
            channelId: s,
            displayProfile: a,
            relationshipType: o,
            onClose: d,
        } = e,
        { newestAnalyticsLocation: u } = (0, b.Ay)(),
        c = (function (e) {
            let { user: t, guildId: n, channelId: l, displayProfile: r, onClose: s } = e,
                { analyticsLocations: a, sourceAnalyticsLocations: o } = (0, b.Ay)(),
                { context: d, trackUserProfileAction: u } = (0, J.NJ)(),
                c = (0, et.Ay)(t.id, n);
            return eh(t.id) || c?.guildId == null
                ? null
                : r?.guildId != null
                  ? (0, i.jsx)(tZ.Dr, {
                        id: "view-main-profile",
                        label: eB.intl.string(eB.t.GISTta),
                        subtext: eB.intl.formatToPlainString(eB.t["mn/nW2"], {
                            displayName: X.Ay.getName(void 0, void 0, t),
                        }),
                        action: () => {
                            (s?.(),
                                (0, t$.openUserProfileModal)({
                                    userId: t.id,
                                    ...d,
                                    guildId: void 0,
                                    originGuildId: n,
                                    sourceAnalyticsLocations: o,
                                }),
                                u({ action: "PRESS_VIEW_MAIN_PROFILE", analyticsLocations: a, ...d }));
                        },
                    })
                  : r?.guildId != null
                    ? null
                    : (0, i.jsx)(tZ.Dr, {
                          id: "view-server-profile",
                          label: eB.intl.string(eB.t.DisZzB),
                          subtext: eB.intl.formatToPlainString(eB.t["mn/nW2"], { displayName: X.Ay.getName(n, l, t) }),
                          action: () => {
                              (s?.(),
                                  (0, t$.openUserProfileModal)({
                                      userId: t.id,
                                      ...d,
                                      guildId: n,
                                      sourceAnalyticsLocations: o,
                                  }),
                                  u({ action: "PRESS_VIEW_SERVER_PROFILE", analyticsLocations: a, ...d }));
                          },
                      });
        })({ user: t, guildId: r, channelId: s, displayProfile: a, onClose: d }),
        {
            gameFriends: g,
            hasOutgoingPendingGameFriends: m,
            hasIncomingPendingGameFriends: f,
        } = (0, nl.J)({ userId: t.id }),
        p = g.length > 0 || m || f;
    return t.isNonUserBot()
        ? (0, i.jsx)(t1.l, { user: t, viewProfileItem: c })
        : t.bot
          ? (0, i.jsx)(nr, { user: t, guildId: l, viewProfileItem: c })
          : o === P.eA$.BLOCKED
            ? null
            : t.id === n.id
              ? (0, i.jsxs)(i.Fragment, {
                    children: [
                        (0, i.jsx)(t7, { userId: t.id, variant: "primary", disabled: !0 }),
                        (0, i.jsx)(nn, {}),
                        (0, i.jsx)(t9.Zt, { user: t, guildId: l, viewProfileItem: c }),
                    ],
                })
              : o === P.eA$.PENDING_INCOMING
                ? (0, i.jsxs)(i.Fragment, {
                      children: [
                          (0, i.jsx)(t7, { userId: t.id, onClose: tz.A.popAll, autoFocus: !0 }),
                          (0, i.jsx)(tK.kc, { user: t, guildId: l }),
                          (0, i.jsx)(t9.Zt, { user: t, guildId: l }),
                      ],
                  })
                : o === P.eA$.FRIEND || o === P.eA$.PENDING_OUTGOING
                  ? (0, i.jsxs)(i.Fragment, {
                        children: [
                            (0, i.jsx)(t7, { userId: t.id, onClose: tz.A.popAll, autoFocus: !0 }),
                            (0, i.jsx)(ni.Ef, { user: t, relationshipType: o, analyticsLocation: u }),
                            (0, i.jsx)(tK.kc, { user: t, guildId: l }),
                            (0, i.jsx)(t9.Zt, { user: t, guildId: l, viewProfileItem: c }),
                        ],
                    })
                  : o === P.eA$.NONE && p
                    ? (0, i.jsxs)(i.Fragment, {
                          children: [
                              (0, i.jsx)(t7, { userId: t.id, onClose: tz.A.popAll, autoFocus: !0 }),
                              (0, i.jsx)(ni.ES, {
                                  user: t,
                                  analyticsLocation: u,
                                  gameFriends: g,
                                  tooltipPosition: "top",
                                  tooltipAlign: "center",
                                  hasIncomingPendingGameFriends: f,
                                  hasOutgoingPendingGameFriends: m,
                              }),
                              (0, i.jsx)(tK.kc, { user: t, guildId: l }),
                              (0, i.jsx)(t9.Zt, { user: t, guildId: l, viewProfileItem: c }),
                          ],
                      })
                    : (0, i.jsxs)(i.Fragment, {
                          children: [
                              (0, i.jsx)(ni.cO, {
                                  variant: "primary",
                                  userId: t.id,
                                  analyticsLocation: u,
                                  autoFocus: !0,
                              }),
                              (0, i.jsx)(t5, { userId: t.id, onClose: tz.A.popAll, variant: "secondary" }),
                              (0, i.jsx)(tK.kc, { user: t, guildId: l }),
                              (0, i.jsx)(t9.Zt, { user: t, guildId: l, viewProfileItem: c }),
                          ],
                      });
}
function na(e) {
    return e.user.id === e.currentUser.id || e.relationshipType === P.eA$.BLOCKED
        ? (0, i.jsx)(ns, { ...e })
        : (0, i.jsx)(tq.ZQ, {
              user: e.user,
              guildId: e.guildId,
              location: "FullProfileShopThisLook",
              children: (0, i.jsx)(tK.vy, { user: e.user, guildId: e.guildId, children: (0, i.jsx)(ns, { ...e }) }),
          });
}
var no = n(463156),
    nd = n(866665),
    nu = n(28863),
    nc = n(509434),
    ng = n(307301),
    nm = n(149468),
    nf = n(522978),
    np = n(129230),
    nh = n(486020),
    nx = n(421682),
    nA = n(783419);
let nI = "User Profile Modal V2";
function nv(e) {
    let t = eo.A.get(e);
    ((0, nf.A)({ platformType: t.type, location: nI }),
        np.default.track(P.HAw.ACCOUNT_LINK_STEP, {
            previous_step: nI,
            current_step: "desktop oauth",
            platform_type: t.type,
        }));
}
function nj() {
    S.h.dispatch({ type: "CONNECTIONS_GRID_MODAL_SHOW", onComplete: nv, stackingBehavior: "stack" });
}
function nb(e) {
    let { account: t, locale: n, userId: l } = e,
        r = t.metadata ?? {},
        s = (0, ei.An)(r[nA.pK.CREATED_AT], n),
        a = eo.A.get((0, eg.ML)(t.type));
    return (0, i.jsx)(nC, {
        renderAccountName: function () {
            let e = a?.getPlatformUserUrl?.(t);
            return null == e
                ? (0, i.jsx)(nd.m, {
                      overflowOnly: !0,
                      text: t.name,
                      children: (0, i.jsx)(eZ.E, { variant: "body-sm/normal", className: tf.GW, children: t.name }),
                  })
                : (0, i.jsx)(nu.Anchor, {
                      href: e,
                      className: tf.Y2,
                      useDefaultUnderlineStyles: !1,
                      "aria-label":
                          a?.name != null
                              ? `${a.name}, ${t.name}, ${eB.intl.string(eB.t.q5jLJB)}`
                              : `${t.name}, ${eB.intl.string(eB.t.q5jLJB)}`,
                      onClick: (n) => {
                          ((0, nm.zV)(P.HAw.CONNECTED_ACCOUNT_VIEWED, { platform_type: t.type, other_user_id: l }),
                              (0, nx.h)({ href: e, trusted: a?.type !== P.fg2.DOMAIN }, n));
                      },
                      children: (0, i.jsxs)("div", {
                          className: tf.vi,
                          children: [
                              (0, i.jsx)(nd.m, {
                                  overflowOnly: !0,
                                  text: t.name,
                                  children: (0, i.jsx)(eZ.E, {
                                      variant: "body-sm/normal",
                                      className: tf.GW,
                                      children: t.name,
                                  }),
                              }),
                              (0, i.jsx)(nc.LinkExternalSmallIcon, {
                                  size: "xs",
                                  color: "currentColor",
                                  className: tf.wP,
                              }),
                          ],
                      }),
                  });
        },
        renderMetadata: function () {
            return t.type === P.fg2.REDDIT
                ? (0, to.xE)(r)
                : t.type === P.fg2.STEAM
                  ? (0, to.dy)(r)
                  : t.type === P.fg2.LETTERBOXD
                    ? (0, to.uq)(r)
                    : t.type === P.fg2.BLUESKY || t.type === P.fg2.MASTODON || t.type === P.fg2.TWITTER
                      ? (0, to.ED)(r)
                      : t.type === P.fg2.PAYPAL
                        ? (0, to.gZ)(r)
                        : t.type === P.fg2.EBAY
                          ? (0, to.ub)(r)
                          : t.type === P.fg2.TIKTOK
                            ? (0, to.HU)(r)
                            : null;
        },
        platformIcon: a?.icon.lightPNG,
        platformName: a?.name,
        createdAtDate: s,
    });
}
function ny(e) {
    let { identityWithApplication: t } = e,
        { identity: n, application: l } = t;
    if (null == n.profile || null == n.profile.username || null == l) return null;
    let r = nh.Ay.getApplicationIconURL({ id: l.id, icon: l.icon });
    return (0, i.jsx)(nC, {
        renderAccountName: function () {
            return (0, i.jsx)(nd.m, {
                overflowOnly: !0,
                text: n.profile.username,
                children: (0, i.jsx)(eZ.E, {
                    variant: "body-sm/normal",
                    className: tf.GW,
                    children: n.profile.username,
                }),
            });
        },
        renderMetadata: function () {
            return null;
        },
        platformIcon: r,
        platformName: l.name,
        createdAtDate: void 0,
        applyIconBorderRadius: !0,
    });
}
function nC(e) {
    let {
        renderAccountName: t,
        renderMetadata: n,
        platformName: l,
        platformIcon: r,
        createdAtDate: a,
        applyIconBorderRadius: o = !1,
    } = e;
    return (0, i.jsxs)("li", {
        className: tf.FI,
        children: [
            (0, i.jsx)(nd.m, {
                __unsupportedReactNodeAsText: l,
                children: (0, i.jsx)("div", {
                    className: tf.k_,
                    children: (0, i.jsx)("img", {
                        alt: eB.intl.formatToPlainString(eB.t.rtm15P, { name: l }),
                        className: s()(tf.tV, o ? tf.sN : null),
                        src: r,
                    }),
                }),
            }),
            (0, i.jsxs)("div", {
                className: tf.Hd,
                children: [
                    (0, i.jsxs)("div", {
                        children: [
                            t(),
                            null != a &&
                                (0, i.jsx)(eZ.E, {
                                    variant: "body-xs/normal",
                                    children: eB.intl.format(eB.t["9rfonh"], { date: a }),
                                }),
                        ],
                    }),
                    (0, i.jsx)("div", { className: tf.yu, children: n() }),
                ],
            }),
        ],
    });
}
function nE(e) {
    let { connections: t, applicationIdentities: n, userId: l, allowEditing: r, className: o } = e,
        d = (0, a.bG)([el.default], () => el.default.locale);
    if (!r && 0 === t.length && 0 === n.length) return null;
    let u = t.length > 0 || n.length > 0;
    return (0, i.jsxs)("div", {
        className: s()(tf.kL, o),
        children: [
            u &&
                (0, i.jsxs)("ul", {
                    className: tf.V,
                    children: [
                        t.map((e) => (0, i.jsx)(nb, { account: e, userId: l, locale: d }, `${e.type}:${e.id}`)),
                        n?.map((e) => (0, i.jsx)(ny, { identityWithApplication: e }, e.identity.application_id)),
                    ],
                }),
            r &&
                (0, i.jsxs)(ts.D, {
                    className: tf.qG,
                    onClick: nj,
                    children: [
                        (0, i.jsx)(ng.PlusSmallIcon, { size: "sm", color: "currentColor" }),
                        (0, i.jsx)(eZ.E, {
                            variant: "body-xs/medium",
                            color: "none",
                            children: eB.intl.string(eB.t.syl6HS),
                        }),
                    ],
                }),
        ],
    });
}
var nS = n(193885),
    nN = n(408278),
    nk = n(23722);
let nP = { id: "default" },
    nT = l.createContext(null),
    nO = l.createContext(null);
function nR(e) {
    let { children: t } = e,
        [n, r] = l.useState(nP),
        [s, o] = l.useState(null),
        d = (0, nk.A)((e) => {
            r(e);
        }),
        u = l.useCallback(() => {
            r(nP);
        }, []),
        c = (0, a.bG)([C.default], () => $.Ay.canUsePremiumProfileCustomization(C.default.getCurrentUser())),
        g = c ? nP : n,
        m = !c && s?.id === "premiumTryItOut",
        f = l.useCallback(() => {
            o(g);
        }, [g]),
        p = l.useMemo(
            () => ({ selectedPanel: g, readyPanel: s, handlePanelTransitionComplete: f, navigate: d, goBack: u }),
            [g, s, f, d, u],
        );
    return (0, i.jsx)(nO.Provider, { value: m, children: (0, i.jsx)(nT.Provider, { value: p, children: t }) });
}
function n_() {
    let e = l.useContext(nO);
    if (null == e)
        throw Error(
            "useIsUserProfileModalV2PremiumTryItOut must be used within UserProfileModalV2EditingPanelNavigationProvider",
        );
    return e;
}
function nL() {
    let {
        selectedPanel: e,
        readyPanel: t,
        handlePanelTransitionComplete: n,
        navigate: i,
        goBack: r,
    } = (function () {
        let e = l.useContext(nT);
        if (null == e)
            throw Error("useNavigationContext must be used within UserProfileModalV2EditingPanelNavigationProvider");
        return e;
    })();
    return {
        selectedPanel: e,
        readyPanel: t,
        initialTarget: t?.initialTarget ?? null,
        handlePanelTransitionComplete: n,
        navigate: i,
        goBack: r,
    };
}
var nw = n(789645),
    nD = n(534514),
    nM = n(805251),
    nG = n(43990),
    nU = n(39623),
    nF = n(890377),
    nW = n(517461),
    nB = n(609425),
    nH = n(145359),
    nV = n(804661),
    nz = n(465794),
    nY = n(468450),
    nK = n(462887),
    nq = n(765178),
    nX = n(736653),
    nZ = n(461797),
    n$ = n(469054),
    nJ = n(601298),
    nQ = n(207803);
function n0() {
    let e = (0, nX.Ay)(),
        t = (0, nK.q)(e),
        n = l.useCallback(
            (e) => {
                let n = (0, nZ.Wt)(e);
                (0, nQ.w5)({
                    banner: (0, nJ.X)({
                        assetOrigin: n$.E.NEW_ASSET,
                        imageUri: n.getBannerSrc(!1),
                        staticImageUri: n.getBannerSrc(!0),
                        description: n.getBannerAltText(),
                        originalAsset: void 0,
                    }),
                    themeColors: t ? n.themeColors.light : n.themeColors.dark,
                    displayNameStyles: n.displayNameStyles,
                    lastPreset: e,
                });
            },
            [t],
        );
    return (
        l.useEffect(() => {
            eb.A.hasTryItOutChanges() || n((0, nZ.B$)());
        }, [n]),
        l.useCallback(() => {
            let e = eb.A.getTryItOutChanges().tryItOutLastPreset,
                t = (0, nZ.B$)(e),
                i = (0, nZ.Wt)(t);
            (np.default.track(P.HAw.TRY_IT_OUT_PRESET_SHUFFLED, { preset: t }),
                n(t),
                nq.O.announce(eB.intl.formatToPlainString(eB.t.M2Hj9s, { presetName: i.getName() })));
        }, [n])
    );
}
var n1 = n(487233),
    n6 = n(999618),
    n4 = n(317097),
    n3 = n(602853),
    n2 = n(265872),
    n8 = n(79800),
    n7 = n(654107),
    n5 = n(930349);
function n9(e) {
    let { user: t, disabled: n = !1 } = e,
        r = l.useRef(null),
        s = (0, n3.r)(h.A.unsafe_rawColors.PRIMARY_530).hex(),
        o = (0, n7.rh)(t.getAvatarURL(null, 80), s, !1),
        { pendingAccentColor: d, savedAccentColor: u } = (0, a.cf)([eb.A, ee.A], () => ({
            pendingAccentColor: eb.A.getPendingChanges().pendingAccentColor,
            savedAccentColor: ee.A.getUserProfile(t.id)?.accentColor,
        })),
        c = d ?? u ?? (0, n4.LX)(o[0] ?? s),
        g = l.useCallback((e) => (0, ty.p)({ accentColor: e }), []);
    return (0, i.jsx)(n2.Y, {
        targetElementRef: r,
        renderPopout: (e) => (0, i.jsx)(n8.H7, { ...e, value: c, onChange: g, suggestedColors: o, showEyeDropper: !0 }),
        children: (e) =>
            (0, i.jsx)(n5.A, {
                ...e,
                variant: "bar",
                buttonRef: r,
                disabled: n,
                fieldA11yLabel: eB.intl.string(eB.t["/X3fkf"]),
                editButtonA11yLabel: eB.intl.string(eB.t.kRMJ1v),
                currentValueA11yLabel: (0, n4.Hl)(c),
                showOverlayOnHover: !0,
                renderPreview: () =>
                    (0, i.jsx)("div", { style: { width: "100%", height: "100%", backgroundColor: (0, n4.Hl)(c) } }),
            }),
    });
}
var ie = n(841183),
    it = n(450373),
    ii = n(317139);
function il(e) {
    let { backgroundColor: t } = e;
    return (0, i.jsx)("div", { className: ii.o, style: { backgroundColor: t } });
}
function ir(e) {
    let { src: t, imageDescription: n } = e;
    return (0, i.jsx)("img", { src: t, alt: n ?? "", className: ii._ });
}
function is(e) {
    let { displayProfile: t, bannerChange: n, shouldAnimate: l, imageDescription: r } = e,
        s = (0, n3.r)(h.A.unsafe_rawColors.PRIMARY_800).hex(),
        a = t?.primaryColor ?? (0, n4.LX)(s),
        { hex: o } = (0, it.A)(a),
        d = t?.getPreviewBanner(n, l, 296) ?? void 0;
    return null != d ? (0, i.jsx)(ir, { src: d, imageDescription: r }) : (0, i.jsx)(il, { backgroundColor: o });
}
function ia(e) {
    let {
        displayProfile: t,
        bannerChange: n,
        fieldA11yLabel: l = eB.intl.string(eB.t.yiRnNO),
        imageDescription: r,
        ...s
    } = e;
    return (0, i.jsx)(n5.A, {
        ...s,
        fieldA11yLabel: l,
        editButtonA11yLabel: eB.intl.string(eB.t["W86r+Q"]),
        showOverlayOnHover: !0,
        renderPreview: (e) =>
            (0, i.jsx)(is, { displayProfile: t, bannerChange: n, shouldAnimate: e, imageDescription: r }),
    });
}
var io = n(569059);
function id(e) {
    let { userId: t, guildId: n, disabled: r, errorMessageId: s } = e,
        a = l.useRef(null),
        {
            displayProfile: o,
            pendingBanner: d,
            bannerChange: u,
            currentValueA11yLabel: c,
            a11yHint: g,
            currentProfileBanner: m,
            hasMainProfileFallback: f,
            imageDescription: p,
        } = (function (e, t) {
            let n = (0, et.Ay)(e, t),
                {
                    pendingBanner: i,
                    mainProfileBanner: l,
                    currentProfileBanner: r,
                } = (0, en.cf)(
                    [eb.A, C.default, ee.A],
                    () => ({
                        pendingBanner: eb.A.getPendingChanges(t ?? void 0).pendingBanner,
                        mainProfileBanner: C.default.getCurrentUser()?.banner,
                        currentProfileBanner:
                            null != t ? ee.A.getGuildMemberProfile(e, t)?.banner : ee.A.getUserProfile(e)?.banner,
                    }),
                    [t, e],
                ),
                s = null != t,
                a = s && (n?.isUsingGuildMemberBanner() ?? !1),
                o = null === i,
                d = s && null != l,
                u = (null === i || (void 0 === i && null == r)) && d;
            return {
                displayProfile: n,
                pendingBanner: i,
                bannerChange: o && s && !a ? void 0 : i,
                currentValueA11yLabel: (0, ie.ID)(i, r),
                a11yHint: u ? (0, ie.aD)(eB.intl.string(eB.t.keN7ib)) : void 0,
                currentProfileBanner: r,
                hasMainProfileFallback: d,
                imageDescription:
                    null != i
                        ? i.description
                        : null === i
                          ? d
                              ? eB.intl.string(eB.t.keN7ib)
                              : null
                          : null != r || d
                            ? eB.intl.string(eB.t.keN7ib)
                            : null,
            };
        })(t, n),
        h = (0, ev.Ac)(d, m)
            ? {
                  onClick: () => (0, nY.rM)(null, m, (e) => (0, ty.p)({ guildId: n ?? void 0, banner: e })),
                  type: f ? "reset" : "remove",
                  accessibleLabel: eB.intl.string(f ? eB.t.jHlJNS : eB.t.tT9n7D),
              }
            : void 0,
        x = (0, io.P)({ guildId: n, returnRef: a });
    return (0, i.jsx)(ia, {
        buttonRef: a,
        displayProfile: o,
        bannerChange: u,
        currentValueA11yLabel: c,
        a11yHint: g,
        imageDescription: p,
        variant: "square",
        affordance: h,
        onClick: x,
        "aria-haspopup": "dialog",
        disabled: r,
        errorMessageId: s,
    });
}
var iu = n(259065),
    ic = n(922301),
    ig = n(16371),
    im = n(523312);
let ip = "heading-xl/semibold";
function ih(e) {
    let { displayName: t, displayNameStyles: n, shouldAnimate: l = !1 } = e;
    return (0, i.jsx)("div", {
        "aria-hidden": !0,
        className: s()(im.MC, { [im.Xn]: null != n }),
        children:
            null != n
                ? (0, i.jsx)(eZ.E, {
                      variant: ip,
                      children: (0, i.jsx)(ig.A, {
                          userName: t,
                          displayNameStyles: n,
                          effectDisplayType: l ? ic.G.ANIMATED : ic.G.STATIC,
                          shouldWrap: !1,
                          inProfile: !0,
                          loop: !0,
                      }),
                  })
                : (0, i.jsx)(eZ.E, { variant: ip, className: im.kr, children: t }),
    });
}
function ix(e) {
    let {
        displayName: t,
        displayNameStyles: n,
        fieldA11yLabel: l = eB.intl.string(eB.t.vKBV4A),
        shouldAlwaysAnimate: r = !1,
        ...s
    } = e;
    return (0, i.jsx)(n5.A, {
        ...s,
        fieldA11yLabel: l,
        editButtonA11yLabel: eB.intl.string(eB.t.lsjENp),
        renderPreview: (e) => (0, i.jsx)(ih, { displayNameStyles: n, displayName: t, shouldAnimate: r || e }),
    });
}
function iA(e) {
    let { user: t, guildId: n, disabled: r, errorMessageId: s, onOpen: o } = e,
        { analyticsLocations: d } = (0, b.Ay)(),
        u = null != n,
        c = (0, a.bG)([z.Ay], () => (null != n ? (z.Ay.getMember(n, t.id)?.nick ?? null) : null)),
        g = (0, a.bG)([C.default], () => C.default.getCurrentUser()?.globalName ?? null),
        m = (0, a.bG)([eb.A], () => eb.A.getPendingChanges(null).pendingGlobalName),
        f = (0, a.bG)([eb.A], () => eb.A.getPendingChanges(n ?? null).pendingNickname),
        {
            userDisplayNameStyles: p,
            guildDisplayNameStyles: h,
            pendingDisplayNameStyles: x,
        } = (0, ev.B0)(t, n ?? void 0),
        A = u ? h : p,
        I = void 0 !== x,
        v = null === x || (!I && null == A),
        j = u && null != p,
        y = v && j,
        E = (0, ev.lw)({ pendingValue: x, userValue: p, guildValue: h, guildId: n ?? void 0 }),
        S = (0, ev.lw)({ pendingValue: u ? f : m, guildValue: c, userValue: g, guildId: n ?? void 0 }) ?? t.username,
        N = I ? null != x : null != A,
        k =
            null != E && N
                ? {
                      onClick: () => (0, ty.p)({ guildId: n ?? void 0, displayNameStyles: null }),
                      type: j ? "reset" : "remove",
                      accessibleLabel: eB.intl.string(j ? eB.t.en3ogK : eB.t["Wqmi/h"]),
                  }
                : void 0,
        P = l.useCallback(() => {
            (o?.(), (0, iu.L)({ analyticsLocations: d, guildId: n ?? void 0, stackingBehavior: "stack" }));
        }, [d, n, o]);
    return (0, i.jsx)(ix, {
        affordance: v && !j ? "add" : k,
        variant: "bar",
        onClick: P,
        currentValueA11yLabel: (0, ie.I9)(y ? null : E),
        a11yHint: y ? (0, ie.aD)((0, ie.I9)(p)) : void 0,
        "aria-haspopup": "dialog",
        errorMessageId: s,
        displayName: S,
        displayNameStyles: E,
        disabled: r,
    });
}
var iI = n(450232),
    iv = n(89851);
function ij(e) {
    let { heading: t, description: n, children: l, disabled: r = !1, showNitroIcon: a = !1, badge: o } = e;
    return (0, i.jsxs)("div", {
        className: iv.Os,
        children: [
            (0, i.jsxs)("div", {
                className: s()(iv.Pf, { [iv.r9]: r }),
                children: [
                    (0, i.jsx)(nD.D, {
                        className: iv.DV,
                        variant: "body-sm/medium",
                        color: "currentColor",
                        children: t,
                    }),
                    a && (0, i.jsx)(iI.A, { className: iv.IX, size: "xs", color: "inherit", disabled: r }),
                    null != o && (0, i.jsx)("span", { className: iv.ot, children: o }),
                    null != n && (0, i.jsx)(eZ.E, { variant: "body-xs/normal", color: "text-subtle", children: n }),
                ],
            }),
            l,
        ],
    });
}
function ib(e) {
    let { id: t, message: n } = e;
    return null == n
        ? null
        : (0, i.jsxs)("div", {
              className: iv.gJ,
              role: "alert",
              children: [
                  (0, i.jsx)(g.CircleErrorIcon, { size: "xs", color: h.A.colors.TEXT_FEEDBACK_CRITICAL }),
                  (0, i.jsx)(eZ.E, { variant: "body-xs/normal", color: "text-feedback-critical", id: t, children: n }),
              ],
          });
}
var iy = n(897661),
    iC = n(332560),
    iE = n(659373),
    iS = n(506988),
    iN = n(211824);
function ik(e) {
    let { user: t, disabled: r, onOpen: s } = e;
    (0, iC.UF)(iS.uF.DISPLAY_NAME_STYLES_SETTINGS, iC.rl.NON_NITRO_CARD, !0);
    let a = (0, iy.b)(t),
        { isApplied: o, removeCampaignDisplayNameStyle: d } = (0, iE.K)(t),
        u = o ? iN.AA : null,
        c = l.useCallback(() => {
            (s?.(),
                (0, t6.mM)(
                    async () => {
                        let { default: e } = await Promise.all([
                            n.e(249169),
                            n.e(578667),
                            n.e(71866),
                            n.e(302910),
                            n.e(891473),
                            n.e(411938),
                            n.e(198496),
                            n.e(964458),
                            n.e(221933),
                            n.e(759760),
                            n.e(174394),
                            n.e(267526),
                            n.e(669174),
                            n.e(967062),
                            n.e(408734),
                            n.e(306968),
                            n.e(635014),
                            n.e(653383),
                            n.e(331918),
                            n.e(888075),
                            n.e(9796),
                            n.e(952068),
                            n.e(768289),
                            n.e(772565),
                            n.e(593932),
                            n.e(613538),
                            n.e(228263),
                            n.e(924526),
                            n.e(533781),
                            n.e(328276),
                            n.e(461815),
                            n.e(524434),
                            n.e(653294),
                            n.e(672402),
                            n.e(226229),
                            n.e(118994),
                            n.e(516497),
                            n.e(24774),
                            n.e(326794),
                            n.e(670870),
                            n.e(684231),
                            n.e(570690),
                            n.e(886631),
                            n.e(435860),
                            n.e(426782),
                            n.e(406322),
                            n.e(942571),
                            n.e(464759),
                            n.e(763343),
                            n.e(775417),
                            n.e(194704),
                            n.e(493888),
                            n.e(604865),
                            n.e(270520),
                            n.e(384054),
                            n.e(731841),
                            n.e(544242),
                            n.e(616090),
                            n.e(796662),
                            n.e(25343),
                            n.e(816348),
                            n.e(109383),
                            n.e(216804),
                            n.e(531996),
                            n.e(301815),
                            n.e(969159),
                            n.e(10985),
                            n.e(171206),
                            n.e(828178),
                            n.e(45036),
                            n.e(480889),
                            n.e(507763),
                            n.e(434683),
                            n.e(65078),
                            n.e(505928),
                            n.e(752657),
                            n.e(747973),
                            n.e(314001),
                            n.e(885251),
                            n.e(857871),
                            n.e(529366),
                            n.e(752924),
                            n.e(849162),
                            n.e(660201),
                            n.e(770925),
                            n.e(179301),
                            n.e(918347),
                            n.e(102247),
                            n.e(689521),
                            n.e(237403),
                            n.e(942305),
                            n.e(147637),
                            n.e(84993),
                            n.e(493418),
                            n.e(567843),
                            n.e(151911),
                            n.e(619079),
                            n.e(553627),
                            n.e(887141),
                            n.e(736919),
                            n.e(459257),
                            n.e(631323),
                            n.e(464452),
                            n.e(686398),
                            n.e(714144),
                            n.e(458855),
                            n.e(305161),
                            n.e(746470),
                            n.e(923556),
                            n.e(17256),
                            n.e(849071),
                            n.e(60268),
                            n.e(598761),
                            n.e(343180),
                            n.e(887093),
                            n.e(393336),
                            n.e(126437),
                            n.e(481647),
                            n.e(749248),
                            n.e(929792),
                            n.e(704434),
                            n.e(900361),
                            n.e(811310),
                            n.e(21921),
                            n.e(942724),
                            n.e(161275),
                            n.e(761253),
                            n.e(763096),
                            n.e(858164),
                            n.e(362274),
                            n.e(857467),
                            n.e(331549),
                            n.e(977547),
                            n.e(570849),
                            n.e(45072),
                            n.e(139970),
                            n.e(676418),
                            n.e(173764),
                            n.e(430689),
                            n.e(940258),
                            n.e(41250),
                            n.e(132737),
                            n.e(890440),
                            n.e(308555),
                            n.e(885434),
                            n.e(586127),
                            n.e(508371),
                            n.e(854622),
                            n.e(166495),
                            n.e(192521),
                            n.e(470068),
                            n.e(344502),
                            n.e(836863),
                            n.e(179049),
                            n.e(37977),
                            n.e(606949),
                            n.e(146070),
                            n.e(867767),
                            n.e(783276),
                            n.e(203589),
                            n.e(590365),
                            n.e(647177),
                            n.e(989088),
                            n.e(136149),
                            n.e(688047),
                            n.e(817989),
                            n.e(668802),
                            n.e(177102),
                            n.e(147626),
                            n.e(613867),
                            n.e(741678),
                            n.e(689393),
                            n.e(727779),
                            n.e(412743),
                            n.e(631358),
                            n.e(717602),
                            n.e(382619),
                            n.e(459414),
                            n.e(891585),
                            n.e(415266),
                            n.e(382465),
                            n.e(294857),
                            n.e(15481),
                            n.e(432209),
                            n.e(632756),
                            n.e(491793),
                            n.e(335395),
                            n.e(651614),
                            n.e(882777),
                            n.e(214285),
                            n.e(945413),
                            n.e(402026),
                            n.e(163235),
                            n.e(244450),
                            n.e(564850),
                            n.e(941040),
                            n.e(124791),
                            n.e(648344),
                            n.e(170104),
                            n.e(553984),
                            n.e(902564),
                            n.e(987478),
                            n.e(265914),
                            n.e(704727),
                            n.e(374916),
                            n.e(248330),
                            n.e(803332),
                            n.e(373004),
                            n.e(13974),
                            n.e(938149),
                            n.e(408362),
                            n.e(852617),
                            n.e(737021),
                            n.e(775951),
                            n.e(305474),
                            n.e(874342),
                            n.e(533015),
                            n.e(976516),
                            n.e(400501),
                            n.e(985794),
                            n.e(695358),
                            n.e(767837),
                            n.e(473384),
                            n.e(936614),
                            n.e(996868),
                            n.e(908834),
                            n.e(368062),
                            n.e(667092),
                            n.e(859991),
                            n.e(709371),
                            n.e(599719),
                            n.e(858337),
                            n.e(97210),
                            n.e(329004),
                            n.e(678050),
                            n.e(260218),
                            n.e(86169),
                            n.e(493014),
                            n.e(935948),
                            n.e(698547),
                            n.e(427527),
                            n.e(649520),
                            n.e(562168),
                            n.e(338601),
                            n.e(215920),
                            n.e(24922),
                            n.e(401518),
                            n.e(24889),
                            n.e(355949),
                            n.e(932606),
                            n.e(593020),
                            n.e(213924),
                            n.e(334119),
                            n.e(176560),
                            n.e(522261),
                            n.e(39038),
                            n.e(901922),
                            n.e(702813),
                            n.e(144989),
                            n.e(9205),
                            n.e(720590),
                            n.e(68532),
                            n.e(428367),
                            n.e(179745),
                            n.e(529570),
                            n.e(93286),
                            n.e(836150),
                            n.e(472789),
                            n.e(431714),
                            n.e(888782),
                            n.e(803191),
                            n.e(283799),
                            n.e(940248),
                            n.e(365074),
                            n.e(294607),
                            n.e(137937),
                            n.e(100126),
                            n.e(91145),
                            n.e(287358),
                            n.e(217876),
                            n.e(111346),
                            n.e(271217),
                            n.e(396325),
                            n.e(277016),
                            n.e(288688),
                            n.e(339325),
                            n.e(482511),
                            n.e(209561),
                            n.e(86293),
                            n.e(407327),
                            n.e(489949),
                            n.e(824517),
                            n.e(70008),
                            n.e(74855),
                            n.e(512162),
                            n.e(884601),
                            n.e(866008),
                            n.e(163918),
                            n.e(150200),
                            n.e(285350),
                            n.e(775627),
                            n.e(829961),
                            n.e(769369),
                            n.e(961531),
                            n.e(561622),
                            n.e(517583),
                            n.e(655602),
                            n.e(175644),
                            n.e(180149),
                            n.e(717460),
                            n.e(461437),
                            n.e(143302),
                            n.e(44761),
                            n.e(398254),
                            n.e(439585),
                            n.e(561454),
                            n.e(886492),
                            n.e(172158),
                            n.e(574252),
                            n.e(298748),
                            n.e(893513),
                        ]).then(n.bind(n, 596016));
                        return (t) => (0, i.jsx)(e, { ...t });
                    },
                    { stackingBehavior: "stack" },
                ));
        }, [s]);
    return (0, i.jsx)(ix, {
        affordance: o ? { onClick: d, type: "remove", accessibleLabel: eB.intl.string(eB.t["Wqmi/h"]) } : void 0,
        variant: "bar",
        onClick: c,
        currentValueA11yLabel: (0, ie.I9)(u),
        "aria-haspopup": "dialog",
        displayName: a,
        displayNameStyles: u,
        disabled: r,
    });
}
var iP = n(887988),
    iT = n(366010),
    iO = n(674658),
    iR = n(617061),
    i_ = n(203632),
    iL = n(536572);
let iw = new Set(),
    iD = 0;
var iM = n(993408),
    iG = n(841702),
    iU = n(515718),
    iF = n(94039);
function iW(e) {
    "" !== e.thumbnailPreviewSrc && (0, iU.NN)(e.thumbnailPreviewSrc).catch(() => {});
}
var iB = n(599752),
    iH = n(249360);
let iV =
        "https://cdn.discordapp.com/assets/content/6ccc97f30d0e11f23e116bb2534831ca573533a9dd726f5859ae527e82cdf37a.png",
    iz =
        "https://cdn.discordapp.com/assets/content/82b9aaf680c9ca85c8e9cdb51056df7d33d865e18e645393934b76c03b944611.png";
function iY(e) {
    let { effect: t, shouldAnimate: n, isEmpty: r, hasMainProfileFallback: a, disabled: o } = e,
        d = (0, nX.Ay)(),
        u = (0, iT.M)(d) ? iV : iz,
        c = (function (e) {
            let { enabled: t, isInteracting: n } = e,
                { categories: i, purchases: r } = (0, iG.Ay)({ stalePurchasesOK: !0, skipFetch: !t }),
                s = l.useMemo(() => (0, iM.wo)(r, i), [r, i]),
                a = (0, iF.A)({ enabled: t, isInteracting: n, items: s, preload: iW });
            return null != a ? { skuId: a.skuId } : null;
        })({ enabled: r && !a && !o, isInteracting: n }),
        g = null != c,
        m = g ? c : t;
    return (
        l.useEffect(() => {
            n && ((iD += 1), iw.forEach((e) => e()));
        }, [n]),
        (0, i.jsxs)("div", {
            className: iB.ti,
            children: [
                (0, i.jsx)("img", { src: u, alt: "", className: iB.QQ }),
                m?.skuId != null &&
                    (0, i.jsx)("div", {
                        className: s()(iB.yY, { [iH.O]: g }),
                        "aria-hidden": g,
                        children: (0, i.jsx)(O.A, {
                            skuId: m.skuId,
                            autoPlay: !1,
                            resetOnHover: !0,
                            restartMethod: i_.HL.FromStart,
                            isHovering: n,
                            useOpacityOnHover: !1,
                            useThumbnail: !0,
                            delayIntro: !g,
                        }),
                    }),
            ],
        })
    );
}
function iK(e) {
    let { user: t, guildId: n, disabled: r, variant: s = "full-height-bar" } = e,
        o = l.useRef(null),
        { analyticsLocations: d } = (0, b.Ay)(),
        u = null != n,
        c = (0, a.bG)([Y.A], () => (null != n ? Y.A.getGuild(n) : null)),
        g = (0, ev.N2)({ user: t }),
        m = (0, ev.N2)({ user: t, guildId: n ?? void 0 }),
        { pendingProfileEffect: f } = (0, ev.nZ)(n ?? void 0),
        p = void 0 !== f,
        h = null === f || (!p && null == m),
        x = u && null != g,
        A = h && x,
        I = (0, ev.lw)({ pendingValue: f, userValue: g, guildValue: m, guildId: n ?? void 0 }),
        { product: v } = (0, iO.q)(I?.skuId),
        j = p ? null != f : null != m,
        y =
            null != I && j
                ? {
                      onClick: () => (0, ty.p)({ guildId: n ?? void 0, profileEffect: null }),
                      type: x ? "reset" : "remove",
                      accessibleLabel: eB.intl.string(x ? eB.t["SQy/Po"] : eB.t.uMuafO),
                  }
                : void 0,
        C = l.useCallback(() => {
            (0, iR.W)({ analyticsLocations: d, guild: c ?? void 0, stackingBehavior: "stack", returnRef: o });
        }, [d, c]);
    return (0, i.jsx)(n5.A, {
        buttonRef: o,
        affordance: h && !x ? "add" : y,
        variant: s,
        onClick: C,
        fieldA11yLabel: eB.intl.string(eB.t.wR5wOo),
        editButtonA11yLabel: eB.intl.string(eB.t["/6nv6N"]),
        currentValueA11yLabel: (0, ie.op)({
            profileEffectPreview: I,
            productName: (0, iL.VG)(v),
            hasPendingSelection: null != f,
            isPreviewingMainProfileFallback: A,
        }),
        a11yHint: A ? (0, ie.aD)((0, iL.VG)(v) ?? eB.intl.string(eB.t["+Du7ua"])) : void 0,
        "aria-haspopup": "dialog",
        disabled: r,
        renderPreview: (e) =>
            (0, i.jsx)(iY, { effect: I, shouldAnimate: e, isEmpty: h, hasMainProfileFallback: x, disabled: r }),
    });
}
var iq = n(163697),
    iX = n(515727),
    iZ = n(746002);
function i$(e) {
    e.layers
        .filter((e) => !0 !== e.responsive)
        .forEach((t) => {
            let n = (0, iZ.getCollectiblesItemAssetUrl)({
                skuId: e.skuId,
                assetFormat: iZ.CollectiblesItemAssetFormat.STATIC,
                assetId: t.id,
            });
            null != n && (0, iU.NN)(n).catch(() => {});
        });
}
var iJ = n(715196);
function iQ(e) {
    let { responsive: t } = e;
    return !0 !== t;
}
function i0(e) {
    let { profileFramePreview: t, isEmpty: n, hasMainProfileFallback: r, isInteracting: a, disabled: o } = e,
        d = (0, nX.Ay)(),
        u = (0, iT.M)(d) ? iV : iz,
        c = (0, _.A)(t?.skuId),
        g = (function (e) {
            let { enabled: t, isInteracting: n } = e,
                { categories: i, purchases: r } = (0, iG.Ay)({ stalePurchasesOK: !0, skipFetch: !t }),
                s = l.useMemo(() => (0, iM.MG)(r, i), [r, i]);
            return (0, iF.A)({ enabled: t, isInteracting: n, items: s, preload: i$ });
        })({ enabled: n && !r && !o, isInteracting: a }),
        m = null != g,
        f = m ? g : c,
        { profileFrameStyle: p, profileFrameClassName: h } =
            null != f ? (0, iq.i)(f) : { profileFrameStyle: void 0, profileFrameClassName: void 0 };
    return (0, i.jsxs)(i.Fragment, {
        children: [
            null != f &&
                (0, i.jsx)("div", {
                    className: s()(iJ.hm, h, { [iH.O]: m }),
                    style: p,
                    "aria-hidden": m,
                    children: (0, i.jsx)(w.A, { frame: f, filterLayer: iQ, isPreview: !0 }),
                }),
            (0, i.jsx)("div", {
                className: s()(iJ.ti, { [iJ.yT]: null == f }),
                children: (0, i.jsx)("img", { src: u, alt: "", className: iJ.QQ, draggable: !1 }),
            }),
        ],
    });
}
function i1(e) {
    let { user: t, guildId: n, disabled: r } = e,
        s = l.useRef(null),
        { analyticsLocations: o } = (0, b.Ay)(),
        d = null != n,
        u = (0, a.bG)([Y.A], () => (null != n ? Y.A.getGuild(n) : null)),
        c = (0, ev.Xf)({ user: t }),
        g = (0, ev.Xf)({ user: t, guildId: n ?? void 0 }),
        { pendingProfileFrame: m } = (0, ev.Tu)(n ?? void 0),
        f = void 0 !== m,
        p = null === m || (!f && null == g),
        h = d && null != c,
        x = p && h,
        A = (0, ev.lw)({ pendingValue: m, userValue: c, guildValue: g, guildId: n ?? void 0 }),
        { product: I } = (0, iO.q)(A?.skuId),
        v = f ? null != m : null != g,
        j =
            null != A && v
                ? {
                      onClick: () => (0, ty.p)({ guildId: n ?? void 0, profileFrame: null }),
                      type: h ? "reset" : "remove",
                      accessibleLabel: eB.intl.string(h ? eB.t.j6hZyM : eB.t.nQBruk),
                  }
                : void 0,
        y = l.useCallback(() => {
            (0, iX.w)({ analyticsLocations: o, guild: u ?? void 0, stackingBehavior: "stack", returnRef: s });
        }, [o, u]);
    return (0, i.jsx)(n5.A, {
        buttonRef: s,
        affordance: p && !h ? "add" : j,
        variant: "square",
        onClick: y,
        fieldA11yLabel: eB.intl.string(eB.t.GWrZOd),
        editButtonA11yLabel: eB.intl.string(eB.t["oTSa/q"]),
        currentValueA11yLabel: (function (e) {
            let {
                profileFramePreview: t,
                productName: n,
                hasPendingSelection: i,
                isPreviewingMainProfileFallback: l = !1,
            } = e;
            return null == t || l
                ? eB.intl.string(eB.t["3Xph0/"])
                : null != n && "" !== n
                  ? n
                  : eB.intl.string(i ? eB.t.yFeGB5 : eB.t["2kAxKM"]);
        })({
            profileFramePreview: A,
            productName: (0, iL.VG)(I),
            hasPendingSelection: null != m,
            isPreviewingMainProfileFallback: x,
        }),
        a11yHint: x ? (0, ie.aD)((0, iL.VG)(I) ?? eB.intl.string(eB.t["2kAxKM"])) : void 0,
        "aria-haspopup": "dialog",
        disabled: r,
        renderPreview: (e) =>
            (0, i.jsx)(i0, {
                profileFramePreview: A,
                isEmpty: p,
                hasMainProfileFallback: h,
                isInteracting: e,
                disabled: r,
            }),
    });
}
var i6 = n(684732),
    i4 = n(498596),
    i3 = n(871524);
function i2(e) {
    let { primaryColor: t, secondaryColor: n, children: l } = e,
        r = `linear-gradient(to bottom, ${(0, n4.Hl)(t)}, ${(0, n4.Hl)(n)})`;
    return (0, i.jsx)("div", { className: i3.D7, style: { background: r }, children: l });
}
function i8(e) {
    let { color: t } = e,
        n = (0, n4.Hl)(t),
        l = (0, n4.bJ)(t, 0xffffff) < i4.Tr.NonText;
    return (0, i.jsx)("div", {
        className: i3.OS,
        children: (0, i.jsx)("div", { className: s()(i3.Hy, { [i3.rY]: l }), style: { backgroundColor: n } }),
    });
}
function i7(e) {
    let { color: t, disabled: n, onClick: r, buttonRef: s, ...a } = e,
        o = l.useRef(null);
    return (0, i.jsx)(ts.D, {
        ...a,
        innerRef: s ?? o,
        className: i3.Dh,
        onClick: n ? void 0 : r,
        "aria-disabled": n,
        tabIndex: n ? -1 : 0,
        children: (0, i.jsx)(i8, { color: t }),
    });
}
function i5(e) {
    let {
        color: t,
        ariaLabel: n,
        ariaDescribedBy: l,
        suggestedColors: r,
        disabled: s,
        isOpen: a,
        onRequestOpen: o,
        onRequestClose: d,
        onSelect: u,
        buttonRef: c,
    } = e;
    return (0, i.jsx)(n2.Y, {
        targetElementRef: c,
        shouldShow: a,
        onRequestOpen: o,
        onRequestClose: d,
        renderPopout: (e) => (0, i.jsx)(n8.H7, { ...e, value: t, onChange: u, suggestedColors: r, showEyeDropper: !0 }),
        children: (e) => {
            let { onClick: r, ...a } = e;
            return (0, i.jsx)(i7, {
                color: t,
                onClick: r,
                disabled: s,
                buttonRef: c,
                "aria-label": n,
                "aria-describedby": l,
                ...a,
            });
        },
    });
}
function i9(e) {
    let {
            fieldA11yLabel: t,
            primaryColor: n,
            secondaryColor: r,
            onSelectPrimaryColor: s,
            onSelectSecondaryColor: a,
            suggestedColors: o,
            disabled: d = !1,
            deleteButton: u,
            variant: c = "square",
            initialOpenPopout: g,
        } = e,
        [f, p] = l.useState(null),
        h = l.useRef(null),
        x = l.useRef(null),
        A = (0, n4.Hl)(n),
        I = (0, n4.Hl)(r),
        v = l.useId(),
        j = l.useId();
    l.useEffect(() => {
        if (null == g) return;
        let e = requestAnimationFrame(() => {
            let e = "theme-primary" === g ? h : x;
            (e.current?.focus(), p(g));
        });
        return () => cancelAnimationFrame(e);
    }, [g]);
    let b =
        null != u
            ? {
                  ...u,
                  onClick: () => {
                      (u.onClick(), h.current?.focus());
                  },
              }
            : void 0;
    return (0, i.jsxs)(n5.Y, {
        fieldA11yLabel: t,
        variant: c,
        disabled: d,
        deleteButton: b,
        children: [
            (0, i.jsx)(m.A, { id: v, children: eB.intl.formatToPlainString(eB.t.v4X2kc, { colorHex: A }) }),
            (0, i.jsx)(m.A, { id: j, children: eB.intl.formatToPlainString(eB.t.I0tmru, { colorHex: I }) }),
            (0, i.jsxs)(i2, {
                primaryColor: n,
                secondaryColor: r,
                children: [
                    (0, i.jsx)(i5, {
                        color: n,
                        ariaLabel: eB.intl.string(eB.t["1PvTpO"]),
                        ariaDescribedBy: v,
                        suggestedColors: o,
                        onSelect: s,
                        disabled: d,
                        isOpen: "theme-primary" === f,
                        onRequestOpen: () => p("theme-primary"),
                        onRequestClose: () => p(null),
                        buttonRef: h,
                    }),
                    (0, i.jsx)(i5, {
                        color: r,
                        ariaLabel: eB.intl.string(eB.t.stG76C),
                        ariaDescribedBy: j,
                        suggestedColors: o,
                        onSelect: a,
                        disabled: d,
                        isOpen: "theme-secondary" === f,
                        onRequestOpen: () => p("theme-secondary"),
                        onRequestClose: () => p(null),
                        buttonRef: x,
                    }),
                ],
            }),
        ],
    });
}
function le(e) {
    let { user: t, guildId: n, disabled: r = !1 } = e,
        s = (0, et.Ay)(t.id, n),
        {
            currentProfileThemeColors: o,
            pendingThemeColors: d,
            pendingAvatar: u,
        } = (0, a.cf)([eb.A, ee.A], () => {
            let e = eb.A.getPendingChanges(n ?? void 0),
                i = ee.A.getUserProfile(t.id)?.themeColors ?? null;
            return {
                currentProfileThemeColors: null != n ? (ee.A.getGuildMemberProfile(t.id, n)?.themeColors ?? null) : i,
                pendingThemeColors: e.pendingThemeColors,
                pendingAvatar: e.pendingAvatar,
            };
        }),
        c = void 0 !== d ? d : o,
        g = (0, ej.V7)({ userId: t.id, image: u }),
        { primaryColor: m, secondaryColor: f } = (0, er.A)({
            user: t,
            displayProfile: s,
            pendingThemeColors: d,
            pendingAvatarSrc: g ?? void 0,
            isPreview: !0,
        }),
        p = (0, n3.r)(h.A.unsafe_rawColors.PRIMARY_530).hex(),
        x = null != g ? g : t.getAvatarURL(n ?? void 0, 80),
        A = (0, n7.rh)(x, p, !1),
        I = l.useCallback(
            (e) => {
                (0, ty.p)({ guildId: n ?? void 0, themeColors: e });
            },
            [n],
        ),
        v =
            null != n && (0, i6.l)(d, o)
                ? {
                      onClick: () => (0, ty.p)({ guildId: n, themeColors: [null, null] }),
                      type: "reset",
                      accessibleLabel: eB.intl.string(eB.t["L+GmoR"]),
                  }
                : void 0;
    return null == m || null == f
        ? null
        : (0, i.jsx)(i9, {
              fieldA11yLabel: eB.intl.string(eB.t.DMeO2X),
              primaryColor: m,
              secondaryColor: f,
              onSelectPrimaryColor: (e) => {
                  (c?.[0] == null || e !== c[0]) && I([e, f]);
              },
              onSelectSecondaryColor: (e) => {
                  (c?.[1] == null || e !== c[1]) && I([m, e]);
              },
              suggestedColors: A,
              disabled: r,
              deleteButton: v,
          });
}
var lt = n(629985);
function ln(e) {
    let { children: t, hasGradientBackground: n = !1 } = e;
    return (0, i.jsx)(f.F, { children: (0, i.jsx)("div", { className: s()(lt.k, { [lt.V]: n }), children: t }) });
}
var li = n(516521),
    ll = n(424290);
function lr(e) {
    let { children: t } = e;
    return (0, i.jsx)(li.zC, { className: ll.X, children: (0, i.jsx)("div", { className: ll.Q, children: t }) });
}
var ls = n(77528),
    la = n(811611),
    lo = n(976860),
    ld = n(38145);
function lu() {
    return l.useCallback(() => {
        ((0, lo.pX)(P.BVt.NITRO_HOME), (0, ld.M)());
    }, []);
}
var lc = n(423814),
    lg = n(511484),
    lm = n(682901);
function lf(e) {
    let t = (0, a.bG)([C.default], () => $.Ay.isPremium(C.default.getCurrentUser())),
        n = (0, lc.O)();
    return t
        ? eB.intl.string(eB.t.AfRWI8)
        : (0, lg.U9)(n, lm.pe.TIER_2) && n?.discount.amount != null
          ? eB.intl.formatToPlainString(eB.t.bkQ4bH, { percent: n?.discount.amount })
          : e;
}
var lp = n(155053);
function lh() {
    let e = (0, ls.V)();
    return e?.subscriptionTrial?.skuId === lm.pe.TIER_2 ? e : null;
}
function lx() {
    let e = lf(eB.intl.string(eB.t.pj0XBN));
    return (0, i.jsx)(nz.A, { subscriptionTier: lm.pe.TIER_2, buttonTextOverride: e, size: "sm", fullWidth: !0 });
}
function lA(e) {
    let { trialOffer: t, onSubscribeClick: n, onSubscribeSuccess: l, onSubscribeClose: r } = e,
        s = lu(),
        a = (0, $.FY)({
            intervalType: t.subscriptionTrial?.interval,
            intervalCount: t.subscriptionTrial?.intervalCount,
        }),
        o = (0, la.ux)(t.expiresAt?.toISOString());
    return (0, i.jsxs)("div", {
        className: lp.nH,
        children: [
            (0, i.jsxs)("div", {
                className: lp.qf,
                children: [
                    (0, i.jsx)(m.A, { children: (0, i.jsx)(f.H, { children: eB.intl.string(eB.t.IBYG5U) }) }),
                    (0, i.jsx)("div", {
                        "aria-hidden": "true",
                        children: (0, i.jsx)(nM.E, { type: "free_trial", variant: "expressive" }),
                    }),
                ],
            }),
            (0, i.jsx)(eZ.E, {
                variant: "body-sm/medium",
                color: "text-default",
                children: eB.intl.format(eB.t["fF+cgd"], { onClick: s }),
            }),
            (0, i.jsx)(nz.A, {
                subscriptionTier: lm.pe.TIER_2,
                buttonTextOverride: a,
                onClick: n,
                onSubscribeModalClose: (e) => {
                    (e && l?.(), r?.());
                },
                size: "sm",
                fullWidth: !0,
            }),
            null != o &&
                (0, i.jsx)(eZ.E, { variant: "body-xs/normal", color: "text-muted", className: lp.u8, children: o }),
        ],
    });
}
function lI() {
    let e = lh();
    return null == e ? (0, i.jsx)(lx, {}) : (0, i.jsx)(lA, { trialOffer: e });
}
var lv = n(55619),
    lj = n(848717);
function lb() {
    return (0, i.jsxs)("div", {
        className: lj.k,
        children: [
            (0, i.jsx)(eZ.E, {
                variant: "body-sm/medium",
                color: "text-strong",
                children: eB.intl.string(eB.t.JFY17v),
            }),
            (0, i.jsx)(nG.$, {
                fullWidth: !0,
                variant: "secondary",
                size: "md",
                text: eB.intl.string(eB.t.R9GHya),
                onClick: function () {
                    return lv.A.setEnabled(!1);
                },
            }),
        ],
    });
}
var ly = n(342866),
    lC = n(968475);
function lE(e) {
    let { user: t, ...n } = e,
        { pendingAvatar: l, tryItOutAvatar: r } = (0, a.cf)([eb.A], () => ({
            pendingAvatar: eb.A.getPendingChanges().pendingAvatar,
            tryItOutAvatar: eb.A.getTryItOutChanges().tryItOutAvatar,
        })),
        s = void 0 !== r ? r : l;
    return (0, i.jsx)(ly.A, {
        ...n,
        fieldA11yLabel: eB.intl.string(eB.t["nP3V/U"]),
        variant: "full-height-bar",
        userId: t.id,
        avatarChange: s,
        currentValueA11yLabel: (0, ie.Fk)(s, t.avatar),
        imageDescription: (0, ly.$)(s, t.avatar, !1),
        imageInteractingClassName: null == r ? lC.$T : void 0,
    });
}
function lS(e) {
    let { userId: t, ...n } = e,
        l = (0, et.Ay)(t),
        {
            pendingBanner: r,
            tryItOutBanner: s,
            currentProfileBanner: o,
        } = (0, a.cf)(
            [eb.A, ee.A],
            () => ({
                pendingBanner: eb.A.getPendingChanges().pendingBanner,
                tryItOutBanner: eb.A.getTryItOutChanges().tryItOutBanner,
                currentProfileBanner: ee.A.getUserProfile(t)?.banner,
            }),
            [t],
        ),
        d = void 0 !== s ? s : r,
        u = null != d ? d.description : void 0,
        c =
            null != u
                ? (function (e) {
                      if (e.length <= 25) return e;
                      let t = e.lastIndexOf(" ", 25),
                          n = t > 0 ? e.slice(0, t) : e.slice(0, 25);
                      return eB.intl.formatToPlainString(eB.t.OIhEjF, { truncatedText: n });
                  })(u)
                : (0, ie.ID)(d, o);
    return (0, i.jsx)(ia, {
        ...n,
        fieldA11yLabel: eB.intl.string(eB.t["1SrATP"]),
        currentValueA11yLabel: c,
        imageDescription: u,
        variant: "full-height-bar",
        displayProfile: l,
        bannerChange: d,
    });
}
function lN(e) {
    let { user: t, ...n } = e,
        {
            pendingDisplayNameStyles: l,
            tryItOutDisplayNameStyles: r,
            pendingGlobalName: s,
        } = (0, a.cf)([eb.A], () => ({
            pendingDisplayNameStyles: eb.A.getPendingChanges().pendingDisplayNameStyles,
            tryItOutDisplayNameStyles: eb.A.getTryItOutChanges().tryItOutDisplayNameStyles,
            pendingGlobalName: eb.A.getPendingChanges(null).pendingGlobalName,
        })),
        o = (0, a.cf)([C.default], () => ({ globalName: C.default.getCurrentUser()?.globalName ?? null })).globalName,
        d = void 0 !== r ? r : l,
        u = (0, ev.lw)({ pendingValue: s, userValue: o }) ?? t.username;
    return (0, i.jsx)(ix, {
        ...n,
        fieldA11yLabel: eB.intl.string(eB.t["3XtTTE"]),
        variant: "bar",
        displayNameStyles: d,
        displayName: u,
        currentValueA11yLabel: (0, ie.I9)(d),
        shouldAlwaysAnimate: null == r,
    });
}
function lk(e) {
    let t = (0, et.Ay)(e.id),
        {
            tryItOutThemeColors: n,
            tryItOutAvatar: i,
            pendingAvatar: l,
        } = (0, a.cf)([eb.A], () => ({
            tryItOutThemeColors: eb.A.getTryItOutChanges().tryItOutThemeColors,
            tryItOutAvatar: eb.A.getTryItOutChanges().tryItOutAvatar,
            pendingAvatar: eb.A.getPendingChanges().pendingAvatar,
        })),
        r = (0, ej.V7)({ userId: e.id, image: void 0 !== i ? i : l }),
        { primaryColor: s, secondaryColor: o } = (0, er.A)({
            user: e,
            displayProfile: t,
            pendingThemeColors: n,
            pendingAvatarSrc: r ?? void 0,
            isPreview: !0,
        });
    return { primaryColor: s, secondaryColor: o, pendingAvatarSrc: r, tryItOutThemeColors: n };
}
function lP(e) {
    let { user: t, initialOpenPopout: n } = e,
        { primaryColor: r, secondaryColor: s, pendingAvatarSrc: a, tryItOutThemeColors: o } = lk(t),
        d = (0, n3.r)(h.A.unsafe_rawColors.PRIMARY_530).hex(),
        u = null != a ? a : t.getAvatarURL(void 0, 80),
        c = (0, n7.rh)(u, d, !1),
        g = l.useCallback((e) => {
            (0, nQ.a)(e);
        }, []);
    return null == r || null == s
        ? null
        : (0, i.jsx)(i9, {
              fieldA11yLabel: eB.intl.string(eB.t["/WsW/1"]),
              variant: "full-height-bar",
              primaryColor: r,
              secondaryColor: s,
              onSelectPrimaryColor: (e) => {
                  (o?.[0] == null || e !== o[0]) && g([e, s]);
              },
              onSelectSecondaryColor: (e) => {
                  (o?.[1] == null || e !== o[1]) && g([r, e]);
              },
              suggestedColors: c,
              initialOpenPopout: n,
          });
}
function lT(e) {
    let { user: t, onClickPrimary: n, onClickSecondary: r } = e,
        { primaryColor: s, secondaryColor: a } = lk(t),
        o = l.useId(),
        d = l.useId();
    if (null == s || null == a) return null;
    let u = (0, n4.Hl)(s),
        c = (0, n4.Hl)(a);
    return (0, i.jsxs)(n5.Y, {
        fieldA11yLabel: eB.intl.string(eB.t["/WsW/1"]),
        variant: "full-height-bar",
        children: [
            (0, i.jsx)(m.A, { id: o, children: eB.intl.formatToPlainString(eB.t.v4X2kc, { colorHex: u }) }),
            (0, i.jsx)(m.A, { id: d, children: eB.intl.formatToPlainString(eB.t.I0tmru, { colorHex: c }) }),
            (0, i.jsxs)(i2, {
                primaryColor: s,
                secondaryColor: a,
                children: [
                    (0, i.jsx)(i7, {
                        color: s,
                        onClick: n,
                        "aria-label": eB.intl.string(eB.t["1PvTpO"]),
                        "aria-describedby": o,
                    }),
                    (0, i.jsx)(i7, {
                        color: a,
                        onClick: r,
                        "aria-label": eB.intl.string(eB.t.stG76C),
                        "aria-describedby": d,
                    }),
                ],
            }),
        ],
    });
}
var lO = n(847081);
function lR(e) {
    let { user: t, mode: n } = e,
        r = l.useRef(null),
        s = l.useRef(null),
        a = l.useRef(null),
        o = l.useRef(!1),
        { initialTarget: d, navigate: u } = nL(),
        c = (function (e) {
            let { analyticsLocations: t } = (0, b.Ay)();
            return l.useCallback(() => {
                (0, iu.L)({ analyticsLocations: t, isPremiumTryItOut: !0, stackingBehavior: "stack", returnRef: e });
            }, [t, e]);
        })(r),
        g = (0, io._)({ isPremiumTryItOut: !0, returnRef: s }),
        m = (0, io.P)({ isPremiumTryItOut: !0, returnRef: a }),
        f = "edit" === n;
    return (
        l.useEffect(() => {
            if (f && !o.current) {
                switch (d) {
                    case "display-name-styles":
                        c();
                        break;
                    case "banner":
                        m();
                        break;
                    case "avatar":
                        g();
                        break;
                    default:
                        return;
                }
                o.current = !0;
            }
        }, [d, f, c, g, m]),
        (0, i.jsxs)("div", {
            className: lO.T,
            children: [
                (0, i.jsx)(ij, {
                    heading: eB.intl.string(eB.t.NEzEws),
                    children: (0, i.jsx)(lN, {
                        user: t,
                        buttonRef: r,
                        onClick: f ? c : () => u({ id: "premiumTryItOut", initialTarget: "display-name-styles" }),
                        "aria-haspopup": "dialog",
                    }),
                }),
                (0, i.jsx)(ij, {
                    heading: eB.intl.string(eB.t.DMeO2X),
                    children: f
                        ? (0, i.jsx)(lP, {
                              user: t,
                              initialOpenPopout: "theme-primary" === d || "theme-secondary" === d ? d : void 0,
                          })
                        : (0, i.jsx)(lT, {
                              user: t,
                              onClickPrimary: () => u({ id: "premiumTryItOut", initialTarget: "theme-primary" }),
                              onClickSecondary: () => u({ id: "premiumTryItOut", initialTarget: "theme-secondary" }),
                          }),
                }),
                (0, i.jsx)(ij, {
                    heading: eB.intl.string(eB.t.Vgdusv),
                    children: (0, i.jsx)(lS, {
                        userId: t.id,
                        buttonRef: a,
                        onClick: f ? m : () => u({ id: "premiumTryItOut", initialTarget: "banner" }),
                        "aria-haspopup": "dialog",
                    }),
                }),
                (0, i.jsx)(ij, {
                    heading: eB.intl.string(eB.t.Dt3ZUr),
                    children: (0, i.jsx)(lE, {
                        user: t,
                        buttonRef: s,
                        onClick: f ? g : () => u({ id: "premiumTryItOut", initialTarget: "avatar" }),
                        "aria-haspopup": "dialog",
                    }),
                }),
            ],
        })
    );
}
var l_ = n(847374),
    lL = n(111159),
    lw = n(143133),
    lD = n(682163),
    lM = n(711014),
    lG = n(941030),
    lU = n(561392),
    lF = n(286615),
    lW = n(15626),
    lB = n(715022),
    lH = n(44482),
    lV = n(470791);
function lz(e) {
    let {
            options: t,
            value: n,
            onSelectionChange: r,
            label: a,
            className: o,
            listboxClassName: d,
            disabled: u = !1,
            loading: c = !1,
            maxOptionsVisible: g = 5,
            renderListItem: f,
            children: p,
        } = e,
        {
            isOpen: h,
            setIsOpen: x,
            refs: A,
            floatingStyles: I,
            getReferenceProps: v,
            getFloatingProps: j,
            transitionStyles: b,
        } = (function () {
            let { reducedMotion: e } = l.useContext(eR.C),
                {
                    isOpen: t,
                    setIsOpen: n,
                    refs: i,
                    floatingStyles: r,
                    getReferenceProps: s,
                    getFloatingProps: a,
                    context: o,
                } = (0, lU.u)({ placement: "bottom-start", matchReferenceWidth: !1, transform: e.enabled }),
                { styles: d } = (0, lF.DL)(o, {
                    common: { transformOrigin: "top left" },
                    initial: { opacity: 0.5, transform: "scaleY(0.96)" },
                    duration: 100,
                });
            return {
                isOpen: t,
                setIsOpen: n,
                refs: i,
                floatingStyles: r,
                getReferenceProps: s,
                getFloatingProps: a,
                transitionStyles: e.enabled ? {} : d,
            };
        })(),
        { setFloating: y } = A,
        C = l.useContext(lW._),
        E = l.useId(),
        S = l.useId(),
        N = l.useId(),
        k = l.useRef(null),
        P = l.useRef(null),
        [T, O] = l.useState(null),
        R = null != T ? (0, lB.ZN)(N, T) : void 0,
        _ = l.useRef(!1),
        L = l.useRef(!1),
        w = l.useMemo(() => t.filter((e) => (0, lB.fI)(e.value, [n])), [n, t]),
        D = l.useCallback(() => {
            u || x(!h);
        }, [u, x, h]),
        M = l.useCallback(
            (e) => {
                h && 0 === e.button && e.preventDefault();
            },
            [h],
        ),
        G = l.useCallback(() => {
            (x(!1), k.current?.focus());
        }, [x]),
        U = l.useCallback(
            (e) => {
                if (!P.current?.contains(e.relatedTarget)) {
                    if (L.current) {
                        L.current = !1;
                        return;
                    }
                    if (h && null != T) {
                        let e = t[T];
                        null != e && !0 !== e.disabled && r(e.value);
                    }
                    h && x(!1);
                }
            },
            [h, T, t, r, x],
        ),
        F = l.useCallback(
            (e) => {
                if (u) return;
                let t = e[0];
                null != t && (r(t.value), G());
            },
            [u, r, G],
        ),
        { activeIndex: W, handleKeyDown: B } = (0, lG.l)(!0, t),
        H = l.useRef(null);
    l.useEffect(() => {
        let e = W !== H.current;
        ((H.current = W), null != W && e && (O(W), h || ((_.current = !0), x(!0))));
    }, [W, h, x]);
    let V = l.useCallback(
            (e) => {
                if (u) return;
                let n = t.length;
                switch (e.key) {
                    case "ArrowDown":
                    case "PageDown": {
                        let t = "PageDown" === e.key ? 10 : 1;
                        if (0 === n) return;
                        if ((e.preventDefault(), !h || e.altKey)) {
                            h || x(!0);
                            return;
                        }
                        O((e) => (null === e ? 0 : Math.min(e + t, n - 1)));
                        break;
                    }
                    case "ArrowUp":
                    case "PageUp": {
                        let i = "PageUp" === e.key ? 10 : 1;
                        if (0 === n) return;
                        if ((e.preventDefault(), e.altKey && h)) {
                            if (null != T) {
                                let e = t[T];
                                if (null != e && !0 !== e.disabled) {
                                    F([e]);
                                    break;
                                }
                            }
                            G();
                            break;
                        }
                        if (!h) return void x(!0);
                        O((e) => (null === e ? 0 : Math.max(e - i, 0)));
                        break;
                    }
                    case "Enter":
                    case " ":
                        if ((e.preventDefault(), e.stopPropagation(), !h)) return void x(!0);
                        if (null == T || T > n - 1) return;
                        {
                            let e = t[T];
                            if (null == e || !0 === e.disabled) return;
                            F([e]);
                        }
                        break;
                    case "Home":
                        if ((e.preventDefault(), 0 === n)) return;
                        (O(0), h || ((_.current = !0), x(!0)));
                        break;
                    case "End":
                        if ((e.preventDefault(), 0 === n)) return;
                        (O(n - 1), h || ((_.current = !0), x(!0)));
                        break;
                    case "Tab":
                        if (h && null != T) {
                            let e = t[T];
                            null != e && !0 !== e.disabled && r(e.value);
                        }
                        ((L.current = !0), x(!1));
                        break;
                    case "Escape":
                        h && (e.preventDefault(), e.stopPropagation(), G());
                        break;
                    default:
                        B(e);
                }
            },
            [u, h, t, T, F, G, r, x, B],
        ),
        z = Math.max(
            t.findIndex((e) => e.id === w[w.length - 1]?.id),
            0,
        ),
        Y = l.useRef(!1);
    l.useEffect(() => {
        c || !h || Y.current
            ? h || ((Y.current = !1), O(null), (_.current = !1))
            : ((Y.current = !0), _.current || O(t.length > 0 ? z : null), (_.current = !1), k.current?.focus());
    }, [c, h, z, t.length]);
    let K = {
        id: S,
        role: "combobox",
        "aria-haspopup": "listbox",
        "aria-controls": h ? N : void 0,
        "aria-expanded": h,
        "aria-activedescendant": R,
        "aria-disabled": !!u || void 0,
        "aria-labelledby": null != a ? `${E} ${S}` : void 0,
        "aria-errormessage": C?.errorMessageId,
        "aria-invalid": C?.errorMessageId != null || void 0,
        "aria-describedby": C?.describedById,
        onClick: D,
        onMouseDown: M,
        onKeyDown: V,
        onBlur: U,
    };
    return (0, i.jsxs)("div", {
        ref: (e) => {
            ((P.current = e), A.setReference(e));
        },
        className: o,
        ...v(),
        children: [
            null != a && (0, i.jsx)(m.A, { tag: "label", id: E, htmlFor: S, children: a }),
            p({ buttonRef: k, selectButtonProps: K }),
            !u &&
                h &&
                (0, i.jsx)("div", {
                    ref: y,
                    className: s()(lV.S_, d),
                    ...j(),
                    style: { ...I, ...b },
                    children: (0, i.jsx)(lG.q, {
                        id: N,
                        tabIndex: -1,
                        items: t,
                        selectionMode: "single",
                        selectedItems: w,
                        onSelectionChange: F,
                        shouldFocusWrap: !1,
                        activeDescendantIndex: T,
                        renderListItem: (e) => (null != f ? f(e) : (0, i.jsx)(lH.c, { ...e })),
                        maxVisibleItems: g,
                        loading: c,
                    }),
                }),
        ],
    });
}
var lY = n(630448),
    lK = n(216384);
let lq = "MAIN_PROFILE";
function lX(e) {
    let { guild: t } = e;
    return (0, i.jsx)(lD.Ay, { className: lK.$f, guild: t, size: lD.Ay.Sizes.MINI, active: !0, "aria-hidden": !0 });
}
function lZ(e) {
    let { leading: t, label: n, description: l } = e;
    return (0, i.jsxs)("div", {
        className: lK.XE,
        children: [
            null != t && (0, i.jsx)("div", { className: lK.fZ, children: t }),
            (0, i.jsxs)("div", {
                className: lK.qL,
                children: [
                    (0, i.jsx)(eZ.E, { variant: "body-md/normal", color: "currentColor", lineClamp: 1, children: n }),
                    null != l &&
                        "" !== l &&
                        (0, i.jsx)(eZ.E, {
                            variant: "body-xs/normal",
                            color: "text-subtle",
                            lineClamp: 1,
                            children: l,
                        }),
                ],
            }),
        ],
    });
}
function l$(e) {
    let { leading: t, label: n, disabled: l, buttonRef: r, selectButtonProps: a } = e;
    return (0, i.jsxs)(ts.D, {
        innerRef: r,
        className: s()(lK.L5, { [lK.r9]: l }),
        tabIndex: !0 === l ? -1 : 0,
        ...a,
        children: [
            t,
            (0, i.jsx)(eZ.E, {
                variant: "body-md/medium",
                color: !0 === l ? "text-muted" : "text-strong",
                lineClamp: 1,
                className: lK.v9,
                children: n,
            }),
            (0, i.jsx)(l_.ChevronSmallDownIcon, {
                className: lK.u4,
                size: "sm",
                color: !0 === l ? h.A.colors.ICON_MUTED : h.A.colors.ICON_DEFAULT,
            }),
        ],
    });
}
function lJ(e) {
    let { selectedGuildId: t, originGuildId: n, onChange: r, loading: s, disabled: o } = e,
        d = (0, a.bG)([lM.Ay], () => lM.Ay.getFlattenedGuildIds()),
        u = (0, a.bG)([Y.A], () => Y.A.getGuilds()),
        c = (0, a.bG)([tg.A], () => {
            let e = tg.A.getGuildId();
            return null == e || eb._.has(e) ? null : e;
        }),
        g = (0, a.cf)([z.Ay, lM.Ay], () => {
            let e = {};
            for (let t of lM.Ay.getFlattenedGuildIds()) {
                let n = z.Ay.getSelfMember(t)?.nick;
                null != n && (e[t] = n);
            }
            return e;
        }),
        m = l.useMemo(() => {
            let e = {
                    id: lq,
                    label: eB.intl.string((0, lw.dU)(eB.t["2p07FR"], lY.default["5cAdZ3"])),
                    value: lq,
                    leading: (0, i.jsx)(lL.ClydeIcon, { size: "refresh_sm", color: h.A.colors.ICON_DEFAULT }),
                },
                t = n ?? c,
                l = d
                    .map((e) => {
                        if (e === t) return null;
                        let n = u[e];
                        return null == n
                            ? null
                            : {
                                  id: n.id,
                                  label: n.name,
                                  value: n.id,
                                  leading: (0, i.jsx)(lX, { guild: n }),
                                  description: g[n.id] ?? void 0,
                              };
                    })
                    .filter(ec.Vq),
                r = null != t ? u[t] : null;
            return null == r
                ? [e, ...l]
                : [
                      e,
                      {
                          id: r.id,
                          label: r.name,
                          value: r.id,
                          leading: (0, i.jsx)(lX, { guild: r }),
                          description: g[r.id] ?? void 0,
                      },
                      ...l,
                  ];
        }, [d, u, n, c, g]),
        f = t ?? lq,
        p = m.find((e) => e.value === f) ?? m[0],
        x = l.useCallback(
            (e) => {
                let n = e === lq ? null : e;
                n !== t && r(n);
            },
            [r, t],
        );
    return (0, i.jsx)(lz, {
        className: lK.kL,
        label: eB.intl.string(eB.t.rki38K),
        listboxClassName: lK.yt,
        options: m,
        value: f,
        onSelectionChange: x,
        loading: s,
        disabled: o,
        renderListItem: (e) => (0, i.jsx)(lZ, { leading: e.leading, label: e.label, description: e.description }),
        children: (e) =>
            (0, i.jsx)(l$, { leading: p.value === lq ? null : p.leading, label: p.label, disabled: o, ...e }),
    });
}
var lQ = n(150532),
    l0 = n(288490);
let l1 = "profile-editing-nameplate-error",
    l6 = "profile-editing-avatar-error",
    l4 = "profile-editing-avatar-decoration-error",
    l3 = "profile-editing-banner-error",
    l2 = "profile-editing-display-name-style-error";
function l8(e) {
    let { className: t } = e;
    return (0, i.jsx)("div", {
        className: s()(l0.D0, t),
        children: (0, i.jsx)("div", { className: l0.ZN, children: (0, i.jsx)(tU.LockIcon, { size: "xs" }) }),
    });
}
function l7() {
    let [e, t] = (0, nW.V)("per-server-profile-editing-notice-dismissed", !1);
    return e
        ? null
        : (0, i.jsxs)("div", {
              className: l0.X6,
              children: [
                  (0, i.jsx)(eZ.E, {
                      variant: "body-sm/normal",
                      color: "text-default",
                      children: eB.intl.string(eB.t["gBIG/N"]),
                  }),
                  (0, i.jsx)(ts.D, {
                      "aria-label": eB.intl.string(eB.t.rSe9ra),
                      className: l0.TD,
                      onClick: () => t(!0),
                      children: (0, i.jsx)(nw.XSmallIcon, { size: "refresh_sm", color: "currentColor" }),
                  }),
              ],
          });
}
function l5() {
    let e = lu(),
        t = lf(eB.intl.string(eB.t["7IWwak"]));
    return (0, i.jsxs)("div", {
        className: l0.eW,
        children: [
            (0, i.jsxs)("div", {
                className: l0.tm,
                children: [
                    (0, i.jsx)(nD.D, {
                        variant: "body-md/medium",
                        color: "text-default",
                        children: eB.intl.string(eB.t.bO0TOe),
                    }),
                    (0, i.jsx)(eZ.E, {
                        variant: "body-xs/medium",
                        color: "text-default",
                        children: eB.intl.format(eB.t["3PujdE"], { onClick: e }),
                    }),
                ],
            }),
            (0, i.jsx)(nz.A, { subscriptionTier: lm.pe.TIER_2, buttonTextOverride: t, size: "sm", fullWidth: !0 }),
            (0, i.jsx)(l8, { className: l0.nd }),
        ],
    });
}
function l9() {
    return (0, i.jsx)(eZ.E, {
        variant: "body-xs/normal",
        color: "text-subtle",
        className: l0.BJ,
        "aria-hidden": !0,
        children: eB.intl.format(eB.t.kYv9DM, {
            nitroIconHook: () =>
                (0, i.jsx)(tx.NitroWheelIcon, { size: "xxs", color: "currentColor", className: l0.qp }),
        }),
    });
}
function re(e) {
    let { user: t, guildId: n, disabled: l, errorMessage: r } = e;
    return (0, i.jsxs)(ij, {
        heading: eB.intl.string(eB.t.x5CoXR),
        disabled: l,
        children: [
            (0, i.jsx)(iP.A, { user: t, guildId: n, disabled: l, errorMessageId: null != r ? l1 : void 0 }),
            (0, i.jsx)(ib, { id: l1, message: r }),
        ],
    });
}
function rt(e) {
    let { user: t, guildId: n, disabled: l, avatarErrorMessage: r, avatarDecorationErrorMessage: s } = e;
    return (0, i.jsxs)(ij, {
        heading: eB.intl.string(eB.t["50Nwpc"]),
        disabled: l,
        children: [
            (0, i.jsx)(n1.A, { user: t, guildId: n, disabled: l, errorMessageId: null != r ? l6 : void 0 }),
            (0, i.jsx)(n6.A, { user: t, guildId: n, disabled: l, errorMessageId: null != s ? l4 : void 0 }),
            (0, i.jsx)(ib, { id: l6, message: (0, nY.d3)(r) }),
            (0, i.jsx)(ib, { id: l4, message: s }),
        ],
    });
}
function rn(e) {
    let { user: t, guildId: n, disabled: l, errorMessage: r } = e,
        [s, a] = (0, eF.kn)(l ? [] : [eT.M.DISPLAY_NAME_STYLES_FLYWHEEL_NEW_BADGE_PROFILE_PAGE]),
        o = s === eT.M.DISPLAY_NAME_STYLES_FLYWHEEL_NEW_BADGE_PROFILE_PAGE,
        { pendingDisplayNameStyles: d } = (0, ev.B0)(t, n ?? void 0),
        u = (0, nB.A)({
            userId: t.id,
            guildId: n ?? void 0,
            pendingDisplayNameStyles: d,
            ignoreDisabledStylesSetting: !0,
        }),
        { showCampaignPromo: c, showCampaignNewBadge: g } = (0, nV.hh)({
            location: "UserProfileModalV2EditingPanel",
            displayNameStyles: u,
            disabled: l,
        });
    return (0, i.jsxs)(ij, {
        heading: eB.intl.string(eB.t.NEzEws),
        description: c ? eB.intl.string(lQ.default.WyZOg3) : void 0,
        disabled: l,
        showNitroIcon: !0,
        badge:
            o || g
                ? (0, i.jsx)("div", {
                      className: l0.IO,
                      "aria-hidden": !0,
                      children: (0, i.jsx)(nM.E, { type: "new", variant: "primary" }),
                  })
                : void 0,
        children: [
            (0, i.jsx)(iA, {
                user: t,
                guildId: n,
                disabled: l,
                errorMessageId: null != r ? l2 : void 0,
                onOpen: o ? () => a(eW.i.TAKE_ACTION) : void 0,
            }),
            (0, i.jsx)(ib, { id: l2, message: r }),
        ],
    });
}
function ri(e) {
    let { user: t, disabled: n } = e,
        { showCampaignFontBadge: l, dismissCampaignFontBadge: r } = (0, nV.wP)("UserProfileModalV2EditingPanel");
    return (0, i.jsx)(ij, {
        heading: eB.intl.string(eB.t.NEzEws),
        description: eB.intl.string(lQ.default.WyZOg3),
        disabled: n,
        badge: l
            ? (0, i.jsx)("div", {
                  className: l0.IO,
                  "aria-hidden": !0,
                  children: (0, i.jsx)(nM.E, { type: "new", variant: "primary" }),
              })
            : void 0,
        children: (0, i.jsx)(ik, { user: t, disabled: n, onOpen: l ? r : void 0 }),
    });
}
function rl(e) {
    let { user: t, guildId: n, disabled: l, canUsePremiumProfileFeatures: r, bannerErrorMessage: s } = e;
    return (0, i.jsxs)(ij, {
        heading: eB.intl.string(eB.t.Zenogr),
        disabled: l,
        showNitroIcon: !0,
        children: [
            (0, i.jsx)(le, { user: t, guildId: n, disabled: l || !r }),
            (0, i.jsx)(id, { userId: t.id, guildId: n, disabled: l || !r, errorMessageId: null != s ? l3 : void 0 }),
            (0, i.jsx)(ib, { id: l3, message: (0, nY.d3)(s) }),
        ],
    });
}
function rr(e) {
    let { user: t, disabled: n } = e;
    return (0, i.jsx)(ij, {
        heading: eB.intl.string(eB.t["/X3fkf"]),
        disabled: n,
        children: (0, i.jsx)(n9, { user: t, disabled: n }),
    });
}
function rs(e) {
    let { user: t, guildId: n, disabled: l } = e;
    return (0, i.jsxs)(ij, {
        heading: eB.intl.string(eB.t["Vfbar/"]),
        disabled: l,
        children: [
            (0, i.jsx)(iK, { user: t, guildId: n, disabled: l, variant: "square" }),
            (0, i.jsx)(i1, { user: t, guildId: n, disabled: l }),
        ],
    });
}
let ra = "premium-try-it-out-description";
function ro(e) {
    let { user: t } = e,
        n = lu(),
        { navigate: l } = nL();
    return (
        n0(),
        (0, i.jsxs)("div", {
            role: "group",
            "aria-labelledby": ra,
            className: l0.DX,
            children: [
                (0, i.jsx)(l8, { className: l0.x$ }),
                (0, i.jsxs)("div", {
                    className: l0.sb,
                    children: [
                        (0, i.jsx)(eZ.E, {
                            id: ra,
                            variant: "body-md/normal",
                            color: "text-default",
                            children: eB.intl.format(eB.t.TmfgI2, { onClick: n }),
                        }),
                        (0, i.jsx)(nG.$, {
                            variant: "primary",
                            size: "sm",
                            icon: nU.EyeIcon,
                            text: eB.intl.string(eB.t.PxUx8e),
                            onClick: () => l({ id: "premiumTryItOut" }),
                            fullWidth: !0,
                        }),
                    ],
                }),
                (0, i.jsx)(lR, { user: t, mode: "entrypoint" }),
            ],
        })
    );
}
function rd(e) {
    let {
            user: t,
            panelId: n,
            selectedGuildId: l,
            originGuildId: r,
            isLoading: s,
            isEditingDisabled: o,
            collapseButtonRef: d,
            onClosePanel: u,
            onSelectGuildId: c,
        } = e,
        g = (0, a.bG)([q.A], () => q.A.hidePersonalInformation),
        m = (0, nk.A)(c),
        f = null != l,
        p = $.Ay.canUsePremiumProfileCustomization(t),
        h = f && !p,
        x = !p && !f,
        A = (0, nH.Lz)(iN.vB.DISPLAY_NAME_STYLE, "UserProfileModalV2EditingPanel"),
        I = x && A === iN.S9.SELECTABLE,
        v = f && !p && !g,
        j = s || o,
        b = (0, a.bG)([eb.A], () => eb.A.getErrors(l)),
        y = b.nameplate?.[0] ?? b.nameplate_sku_id?.[0],
        C = b.avatar?.[0],
        E = b.avatar_decoration_sku_id?.[0],
        S = b.banner?.[0],
        N = b.display_name_font_id?.[0] ?? b.display_name_effect_id?.[0] ?? b.display_name_colors?.[0];
    return (0, i.jsxs)(ln, {
        hasGradientBackground: v,
        children: [
            (0, i.jsxs)("div", {
                className: l0.wx,
                children: [
                    (0, i.jsx)(nd.m, {
                        text: eB.intl.string(eB.t["l/A351"]),
                        ariaHidden: !0,
                        children: (0, i.jsx)(nN.K, {
                            buttonRef: d,
                            "aria-label": eB.intl.string(eB.t["l/A351"]),
                            icon: nF.DoubleChevronSmallRightIcon,
                            onClick: u,
                            "aria-controls": n,
                            "aria-expanded": !0,
                            variant: "icon-only",
                            size: "sm",
                        }),
                    }),
                    (0, i.jsx)(lJ, {
                        selectedGuildId: l ?? null,
                        originGuildId: r,
                        onChange: m,
                        loading: s,
                        disabled: g,
                    }),
                ],
            }),
            g
                ? (0, i.jsx)(lb, {})
                : (0, i.jsx)(lr, {
                      children: (0, i.jsxs)(i.Fragment, {
                          children: [
                              f && (p ? (0, i.jsx)(l7, {}) : (0, i.jsx)(l5, {})),
                              p && (0, i.jsx)(l9, {}),
                              (0, i.jsx)(re, { user: t, guildId: l, disabled: j || h, errorMessage: y }),
                              (0, i.jsx)(rt, {
                                  user: t,
                                  guildId: l,
                                  disabled: j || h,
                                  avatarErrorMessage: C,
                                  avatarDecorationErrorMessage: E,
                              }),
                              p || f
                                  ? (0, i.jsxs)(i.Fragment, {
                                        children: [
                                            (0, i.jsx)(rn, { user: t, guildId: l, disabled: j || h, errorMessage: N }),
                                            (0, i.jsx)(rl, {
                                                user: t,
                                                guildId: l,
                                                disabled: j || h,
                                                canUsePremiumProfileFeatures: p,
                                                bannerErrorMessage: S,
                                            }),
                                        ],
                                    })
                                  : (0, i.jsx)(rr, { user: t, disabled: j || h }),
                              (0, i.jsx)(rs, { user: t, guildId: l, disabled: j || h }),
                              I && (0, i.jsx)(ri, { user: t, disabled: j }),
                              x &&
                                  (0, i.jsxs)(i.Fragment, {
                                      children: [(0, i.jsx)(ro, { user: t }), (0, i.jsx)(lI, {})],
                                  }),
                          ],
                      }),
                  }),
        ],
    });
}
var ru = n(156150),
    rc = n(110654);
function rg(e) {
    return null;
}
function rm(e) {
    let { activeSlide: t, direction: n, onTransitionComplete: r, children: a } = e,
        o = new Map(a.map((e) => [e.props.id, e]));
    if (!o.has(t)) throw Error("EditingPanelSlides requires its active slide to be available");
    let [d, c] = l.useState(t),
        [g, m] = l.useState(!1),
        f = "forwards" === n ? 1 : -1,
        p = (0, u.p)(
            t,
            {
                offset: 0,
                initial: { offset: 0 },
                from: { offset: 1 },
                enter: { offset: 0 },
                leave: { offset: -1 },
                config: { duration: 150 },
                onStart: () => m(!0),
                onRest: (e, n) => {
                    let { item: i } = n;
                    e.finished && i === t && (m(!1), i !== d && (c(t), r()));
                },
            },
            "respect-motion-settings",
        ),
        h = g || t !== d;
    return (0, i.jsx)("div", {
        className: s()(rc.kL, h && rc.ez),
        children: (0, i.jsx)("div", {
            className: rc.u4,
            children: p((e, t, n) => {
                let { key: l } = n,
                    r = o.get(t);
                return null == r
                    ? null
                    : (0, i.jsx)(
                          ru.animated.div,
                          {
                              className: rc.M6,
                              style: h
                                  ? { transform: e.offset.to((e) => `translate3d(${e * f * 100}%, 0, 0)`) }
                                  : void 0,
                              inert: h || t !== d,
                              "aria-hidden": h || t !== d,
                              children: r.props.children,
                          },
                          l,
                      );
            }),
        }),
    });
}
var rf = n(926321),
    rp = n(477155),
    rh = n(561243),
    rx = n(206697),
    rA = n(280406);
let rI = "shuffle-options-a11y-description";
function rv(e) {
    let { className: t, onShuffle: n } = e;
    return (0, i.jsxs)("div", {
        className: t,
        children: [
            (0, i.jsx)(nG.$, {
                icon: rf.DiceIcon,
                text: eB.intl.string(eB.t.VzqqFC),
                onClick: n,
                variant: "secondary",
                size: "sm",
                "aria-describedby": rI,
                fullWidth: !0,
            }),
            (0, i.jsx)(m.A, { id: rI, children: eB.intl.string(eB.t.bBRdiB) }),
        ],
    });
}
function rj(e) {
    let { user: t, onBack: n, backButtonRef: l } = e,
        r = n0(),
        s = lh();
    return (0, i.jsxs)(ln, {
        children: [
            (0, i.jsxs)("div", {
                className: rA.wx,
                children: [
                    (0, i.jsx)("div", {
                        className: rA.FS,
                        children: (0, i.jsx)(nd.m, {
                            text: eB.intl.string(eB.t["13/7kX"]),
                            ariaHidden: !0,
                            children: (0, i.jsx)(nN.K, {
                                buttonRef: l,
                                "aria-label": eB.intl.string(eB.t["4IYwrw"]),
                                icon: rp.ArrowSmallLeftIcon,
                                onClick: n,
                                variant: "icon-only",
                                size: "sm",
                            }),
                        }),
                    }),
                    (0, i.jsx)(nD.D, {
                        variant: "body-md/medium",
                        color: "text-default",
                        className: rA.R_,
                        children: eB.intl.string(eB.t.PxUx8e),
                    }),
                    (0, i.jsx)(eZ.E, {
                        variant: "body-sm/normal",
                        color: "text-default",
                        className: rA.Ij,
                        children: eB.intl.string(eB.t.X0ir7L),
                    }),
                    (0, i.jsx)(rv, { className: rA.ZZ, onShuffle: r }),
                ],
            }),
            (0, i.jsx)(lr, {
                children: (0, i.jsxs)(i.Fragment, {
                    children: [
                        (0, i.jsx)(lR, { user: t, mode: "edit" }),
                        null != s &&
                            (0, i.jsx)(lA, {
                                trialOffer: s,
                                onSubscribeClick: rx.t,
                                onSubscribeSuccess: rx.T,
                                onSubscribeClose: rh.J,
                            }),
                    ],
                }),
            }),
        ],
    });
}
var rb = n(199016);
let ry = "user-profile-editing-panel",
    rC = "profile-modal-editing-panel-heading";
function rE(e) {
    let { onClick: t, className: n, innerRef: l } = e;
    return (0, i.jsx)(nd.m, {
        text: eB.intl.string(eB.t.Qn47Ud),
        delay: 150,
        ariaHidden: !0,
        children: (0, i.jsx)(ts.D, {
            innerRef: l,
            "aria-label": eB.intl.string(eB.t.Qn47Ud),
            "aria-expanded": !1,
            "aria-controls": ry,
            className: s()(rb.eg, n),
            onClick: t,
            focusProps: { offset: { right: 6 } },
            children: (0, i.jsx)(nS.PaintbrushThinIcon, { size: "sm", color: "currentColor" }),
        }),
    });
}
function rS(e) {
    let { onClick: t, className: n, buttonRef: l } = e;
    return (0, i.jsx)("div", {
        className: n,
        children: (0, i.jsx)(nd.m, {
            text: eB.intl.string(eB.t.Qn47Ud),
            ariaHidden: !0,
            children: (0, i.jsx)(nN.K, {
                buttonRef: l,
                "aria-label": eB.intl.string(eB.t.Qn47Ud),
                "aria-expanded": !1,
                "aria-controls": ry,
                icon: nS.PaintbrushThinIcon,
                onClick: t,
                variant: "secondary",
                size: "sm",
            }),
        }),
    });
}
function rN(e) {
    let {
            selectedGuildId: t,
            originGuildId: n,
            onSelectGuildId: r,
            isLoading: o = !1,
            isEditingDisabled: d = !1,
            onClose: u,
            className: c,
            collapseButtonRef: g,
        } = e,
        p = (0, a.bG)([C.default], () => C.default.getCurrentUser()),
        { selectedPanel: h, readyPanel: x, handlePanelTransitionComplete: A, goBack: I } = nL(),
        v = l.useRef(null);
    return (l.useEffect(() => {
        if (null == x || "premiumTryItOut" !== x.id || null != x.initialTarget) return;
        let e = requestAnimationFrame(() => v.current?.focus());
        return () => cancelAnimationFrame(e);
    }, [x]),
    null == p)
        ? null
        : (0, i.jsx)("aside", {
              id: ry,
              "aria-labelledby": rC,
              className: s()(rb.nd, c),
              "aria-busy": o,
              children: (0, i.jsxs)("div", {
                  className: rb.l$,
                  children: [
                      (0, i.jsx)(m.A, {
                          children: (0, i.jsx)(f.H, { id: rC, children: eB.intl.string(eB.t["L+ch00"]) }),
                      }),
                      (0, i.jsxs)(rm, {
                          activeSlide: h.id,
                          direction: "premiumTryItOut" === h.id ? "forwards" : "backwards",
                          onTransitionComplete: A,
                          children: [
                              (0, i.jsx)(rg, {
                                  id: "default",
                                  children: (0, i.jsx)(rd, {
                                      panelId: ry,
                                      user: p,
                                      selectedGuildId: t,
                                      originGuildId: n,
                                      isLoading: o,
                                      isEditingDisabled: d,
                                      collapseButtonRef: g,
                                      onClosePanel: u,
                                      onSelectGuildId: r,
                                  }),
                              }),
                              (0, i.jsx)(rg, {
                                  id: "premiumTryItOut",
                                  children: (0, i.jsx)(rj, { user: p, onBack: I, backButtonRef: v }),
                              }),
                          ],
                      }),
                  ],
              }),
          });
}
var rk = n(425763),
    rP = n(447453),
    rT = n(783420),
    rO = n(874402);
function rR() {
    let e = n_(),
        { goBack: t } = nL(),
        n = lf(eB.intl.string(eB.t.pj0XBN));
    return (0, i.jsx)(rT.A, {
        subscriptionTier: lm.pe.TIER_2,
        onClick: rx.t,
        onSubscribeModalClose: (e) => {
            (e && (0, rx.T)(), (0, rh.J)());
        },
        children: (l) => {
            let { onClick: r } = l;
            return (0, i.jsx)(rO.$, {
                isVisible: e,
                labelId: "premium-try-it-out-footer-bar-label",
                noticeText: eB.intl.string(eB.t.X0ir7L),
                a11yAnnounceOnShow: eB.intl.string(eB.t.X0ir7L),
                a11yAnnounceOnHide: eB.intl.string(eB.t.ZcyFYa),
                secondaryAction: { text: eB.intl.string(eB.t.V3S9WW), onClick: t },
                primaryAction: { text: n, onClick: r, icon: tx.NitroWheelIcon, variant: "expressive" },
            });
        },
    });
}
var r_ = n(517846),
    rL = n(803306),
    rw = n(631670),
    rD = n(682618),
    rM = n(856383),
    rG = n(234e3),
    rU = n(159001),
    rF = n(933725),
    rW = n(967535),
    rB = n(669700),
    rH = n(203982),
    rV = n(435911),
    rz = n(424595),
    rY = n(289173),
    rK = n(958805),
    rq = n(61881),
    rX = n(735321),
    rZ = n(624826),
    r$ = n(419490),
    rJ = n(415132),
    rQ = n(132319),
    r0 = n(696016),
    r1 = n(384377);
function r6(e) {
    let { guildId: t } = e,
        { trackUserProfileEditSaved: n } = (0, J.NJ)(),
        [r, s] = l.useState(!1),
        [o, d] = l.useState(!1),
        {
            widgetsToSave: u,
            changedWidgets: c,
            removedWidgets: g,
            hasUnsavedWidgets: m,
            canSaveWidgets: f,
        } = (function () {
            let e = (0, a.yK)([rq.A], () => rq.A.getSaveablePendingWidgets() ?? []),
                t = (0, a.yK)([rq.A], () => rq.A.getChangedWidgets()),
                n = (0, a.yK)([rq.A], () => rq.A.getRemovedWidgets()),
                { hasUnsavedWidgets: i, canSaveWidgets: l } = (0, a.cf)([rq.A], () => ({
                    hasUnsavedWidgets: rq.A.hasUnsavedChanges(),
                    canSaveWidgets: rq.A.canSaveChanges(),
                }));
            return { widgetsToSave: e, changedWidgets: t, removedWidgets: n, hasUnsavedWidgets: i, canSaveWidgets: l };
        })(),
        {
            hasUnsavedProfileChanges: p,
            canSubmitProfileChanges: h,
            hasBadgeChangesToSave: x,
        } = (0, a.cf)([eb.A], () => ({
            hasUnsavedProfileChanges: eb.A.hasUnsavedChanges(),
            canSubmitProfileChanges: eb.A.canSubmit(),
            hasBadgeChangesToSave: (0, rG.gz)(eb.A.getPendingChanges()),
        })),
        A = m || p || x,
        I = m && !f,
        v = l.useCallback(() => {
            (rK.A.clearPendingWidgets(), (0, nQ.XQ)());
        }, []),
        j = l.useCallback(async () => {
            if (!eb.A.canSubmit()) return;
            d(!0);
            let e = !0;
            if (x) {
                let t = eb.A.getPendingChanges(),
                    n = await (async function (e) {
                        let { displayOrder: t, hiddenBadges: n } = e,
                            i = {
                                ...(null != t ? { display_order: t } : {}),
                                ...(null != n ? { hidden_badges: n } : {}),
                            };
                        if (0 === Object.keys(i).length) return !0;
                        try {
                            return (
                                await E.Bo.patch({ url: P.Rsh.USER_BADGE_SETTINGS, body: i, rejectWithError: !0 }), !0
                            );
                        } catch (e) {
                            return (rM.A.captureException(e), !1);
                        }
                    })({ displayOrder: t.pendingBadgeDisplayOrder, hiddenBadges: t.pendingBadgeHiddenBadges });
                if (n) {
                    let e = C.default.getCurrentUser()?.id;
                    (null != e && (await (0, rL.eO)(e).catch(() => {})), await (0, rD.RS)(), (0, rG.Jp)());
                }
                e = n;
            }
            if (p)
                try {
                    if (null == t) {
                        let t = eb.A.getPendingChanges(),
                            n = (0, rV.Sk)(t),
                            i = (0, rV.yX)(t),
                            l =
                                (0, rW.Jy)(n.displayNameStyles) &&
                                !(0, rW.Jy)(C.default.getCurrentUser()?.displayNameStyles);
                        if (Object.keys(n).length > 0) {
                            let i = await (0, rw._L)(n);
                            ((e = e && (i?.ok ?? !1)),
                                i?.ok &&
                                    (void 0 !== t.pendingAvatar &&
                                        (0, rZ.t)({
                                            avatarHash: i.body.avatar,
                                            avatarId: n.avatarId,
                                            avatarAssetOrigin: t.pendingAvatar?.assetOrigin,
                                        }),
                                    l &&
                                        (0, iC.Cy)({
                                            perks: [iN.vB.DISPLAY_NAME_STYLE],
                                            content: iS.uF.DISPLAY_NAME_STYLES_SETTINGS,
                                            contentSurface: iC.rl.USER_PROFILE,
                                        }),
                                    (0, rw.pZ)()));
                        }
                        if (Object.keys(i).length > 0) {
                            let { bannerOriginalMd5: t, ...n } = i,
                                l = await (0, nQ.gi)(n, void 0, t);
                            ((e = e && (l?.ok ?? !1)), l?.ok && (0, nQ.RE)());
                        }
                    } else {
                        let n = eb.A.getPendingChanges(t),
                            i = (0, rV.C5)(n),
                            l = (0, rV.yX)(n, t),
                            r = C.default.getCurrentUser()?.id,
                            s =
                                (0, rW.Jy)(i.displayNameStyles) &&
                                null != r &&
                                !(0, rW.Jy)(z.Ay.getMember(t, r)?.displayNameStyles);
                        if (Object.keys(i).length > 0) {
                            let l = await (0, rU.GL)(t, i);
                            ((e = e && (l?.ok ?? !1)),
                                l?.ok &&
                                    (void 0 !== n.pendingAvatar &&
                                        (0, rZ.t)({
                                            isGuildProfile: !0,
                                            avatarHash: l.body.avatar,
                                            avatarId: i.avatarId,
                                            avatarAssetOrigin: n.pendingAvatar?.assetOrigin,
                                        }),
                                    s &&
                                        (0, iC.Cy)({
                                            perks: [iN.vB.DISPLAY_NAME_STYLE],
                                            content: iS.uF.DISPLAY_NAME_STYLES_SETTINGS,
                                            contentSurface: iC.rl.GUILD_PROFILE,
                                        }),
                                    (0, rw.pZ)()));
                        }
                        if (Object.keys(l).length > 0) {
                            let { bannerOriginalMd5: n, ...i } = l,
                                r = await (0, nQ.gi)(i, t, n);
                            ((e = e && (r?.ok ?? !1)), r?.ok && (0, nQ.RE)());
                        }
                    }
                    let n = (0, rV.yg)(eb.A.getPendingChanges());
                    if (Object.keys(n).length > 0) {
                        let { primaryGuildId: t } = n;
                        if (void 0 !== t) {
                            let n = await (0, rF.m)(t, null !== t);
                            ((e = e && (n?.ok ?? !1)), n?.ok && (0, rw.fw)());
                        }
                    }
                } catch {
                    e = !1;
                }
            if (m)
                try {
                    let e = (0, rX.BF)();
                    for (let t of (await rK.A.savePendingWidgets(u), c)) {
                        let i = { widgetEdited: t.type, isWidgetRemoved: !1 };
                        if ((0, rY.fu)(t))
                            ((i.gameIds = t.games.map((e) => e.gameId)),
                                (i.tags = t.games.flatMap((e) => e.tags ?? []).map((e) => e.toString())),
                                (i.numCharactersCommentary = t.games.reduce(
                                    (e, t) => e + (t.comment?.length ?? 0),
                                    0,
                                )));
                        else if (t instanceof rz.kM)
                            for (let { localClipId: n, name: l } of ((i.gameIds = t.clips.map((e) => e.gameId)),
                            (function (e, t) {
                                let n = e.find((e) => e instanceof rz.kM),
                                    i = new Map(n?.clips.map((e) => [e.id, e.title])),
                                    l = [];
                                for (let e of t.getUploadedClips()) {
                                    if (null == e.localClipId || ("saved" === e.status && i.get(e.id) === e.title))
                                        continue;
                                    let t = r$.Ay.getClipById(e.localClipId);
                                    null != t &&
                                        ((null == e.title
                                            ? null == t.name || "" === t.name
                                            : (0, rQ.l)(t) === e.title) ||
                                            l.push({ localClipId: e.localClipId, name: e.title }));
                                }
                                return l;
                            })(e, t)))
                                !(async function (e, t) {
                                    try {
                                        await (0, rJ.Yy)(e, { name: t });
                                    } catch (e) {
                                        r0.GU.warn(`Failed to sync profile clip title to the library: ${e}`);
                                    }
                                })(n, l);
                        n(i);
                    }
                    for (let e of g) n({ widgetEdited: e.type, isWidgetRemoved: !0 });
                } catch {
                    e = !1;
                }
            (e ? ((0, rw.x8)(), (0, rB.hs)(r_.w.PROFILE_SAVED)) : (0, r1.XA)(tn.jM.PROFILE_SAVE_GENERIC_FAILURE),
                d(!1));
        }, [p, x, m, u, c, g, n, t]);
    return (
        l.useEffect(() => {
            let e = null;
            function t() {
                (null != e && clearTimeout(e),
                    s(!0),
                    (e = setTimeout(() => {
                        s(!1);
                    }, 2500)));
            }
            return (
                rH._.subscribe(P.jej.EMPHASIZE_NOTICE, t),
                () => {
                    (rH._.unsubscribe(P.jej.EMPHASIZE_NOTICE, t), null != e && clearTimeout(e));
                }
            );
        }, []),
        (0, i.jsx)(rO.$, {
            preventsPopoutDismiss: !0,
            isVisible: A,
            labelId: "user-profile-save-reset-toolbar-label",
            noticeText: eB.intl.string(eB.t["/lQiX/"]),
            isEmphasized: r,
            a11yAnnounceOnShow: eB.intl.string(eB.t["0Y/qkL"]),
            secondaryAction: { text: eB.intl.string(eB.t.yBZMsQ), onClick: v, disabled: !A || o },
            primaryAction: { text: eB.intl.string(eB.t["R3BPH+"]), onClick: j, loading: o, disabled: !(!I && h) || !A },
        })
    );
}
var r4 = n(485745),
    r3 = n(893757);
function r2() {
    let e = (0, rk.VU)(),
        t = (0, r4.A)(),
        n = n_();
    return e ? "dnd" : n ? "premium-try-it-out" : t ? "save" : null;
}
function r8(e) {
    let { userId: t, guildId: n, className: r } = e,
        o = (0, a.bG)([ep.default], () => ep.default.getId() === t),
        d = r2(),
        [u, c] = l.useState(d);
    return (null != d && u !== d && c(d), o)
        ? (0, i.jsx)("div", {
              className: s()(r3.k, r),
              children:
                  "dnd" === u
                      ? (0, i.jsx)(rP.S, { className: r3.W })
                      : "premium-try-it-out" === u
                        ? (0, i.jsx)(rR, {})
                        : "save" === u
                          ? (0, i.jsx)(r6, { guildId: n })
                          : null,
          })
        : null;
}
var r7 = n(435558),
    r5 = n(62617);
function r9(e) {
    let { alt: t, ariaLabel: n, ariaHidden: r, role: s, width: a, height: o, className: d, style: u } = e,
        c = l.useMemo(
            () => (0, r5.H)({ width: a, height: o, intrinsicWidth: 288, intrinsicHeight: 162, style: u }),
            [a, o, u],
        );
    return (0, i.jsx)("img", {
        style: c,
        src: "https://cdn.discordapp.com/assets/content/7bf2418851510895d3d8fa567e4973945fe1d266164347fbef9fc8d0098cd252.svg",
        className: (0, r5.Z)(d),
        alt: t,
        "aria-label": n,
        "aria-hidden": r,
        role: s ?? "img",
    });
}
function se(e) {
    let { alt: t, ariaLabel: n, ariaHidden: r, role: s, width: a, height: o, className: d, style: u } = e,
        c = l.useMemo(
            () => (0, r5.H)({ width: a, height: o, intrinsicWidth: 288, intrinsicHeight: 192, style: u }),
            [a, o, u],
        );
    return (0, i.jsx)("img", {
        style: c,
        src: "https://cdn.discordapp.com/assets/content/5b083923d43714765afd5f4303bee3c0289b35cab964751bb0c3dac38fa940f8.svg",
        className: (0, r5.Z)(d),
        alt: t,
        "aria-label": n,
        "aria-hidden": r,
        role: s ?? "img",
    });
}
function st(e) {
    let { alt: t, ariaLabel: n, ariaHidden: r, role: s, width: a, height: o, className: d, style: u } = e,
        c = l.useMemo(
            () => (0, r5.H)({ width: a, height: o, intrinsicWidth: 288, intrinsicHeight: 162, style: u }),
            [a, o, u],
        );
    return (0, i.jsx)("img", {
        style: c,
        src: "https://cdn.discordapp.com/assets/content/3398aacb3a4ca0c289936c55d1365947043212923ee4bd09aad18311f14ea93c.svg",
        className: (0, r5.Z)(d),
        alt: t,
        "aria-label": n,
        "aria-hidden": r,
        role: s ?? "img",
    });
}
function sn(e) {
    let { alt: t, ariaLabel: n, ariaHidden: r, role: s, width: a, height: o, className: d, style: u } = e,
        c = l.useMemo(
            () => (0, r5.H)({ width: a, height: o, intrinsicWidth: 288, intrinsicHeight: 162, style: u }),
            [a, o, u],
        );
    return (0, i.jsx)("img", {
        style: c,
        src: "https://cdn.discordapp.com/assets/content/302e864f51ac83a1bb26d77d44b2de9c48a0f3705f7766d121a2a64380e79519.svg",
        className: (0, r5.Z)(d),
        alt: t,
        "aria-label": n,
        "aria-hidden": r,
        role: s ?? "img",
    });
}
((r9.asset = { kind: "illustration", width: 288, height: 162 }),
    (se.asset = { kind: "illustration", width: 288, height: 192 }),
    (st.asset = { kind: "illustration", width: 288, height: 162 }),
    (sn.asset = { kind: "illustration", width: 288, height: 162 }));
let si = [r9, se],
    sl = [st, sn];
function sr(e) {
    let { user: t, className: n } = e,
        [r] = l.useState(() => {
            let e = t.isSystemUser() ? si : sl;
            return (0, r7.sample)(e) ?? e[0];
        });
    return (0, i.jsx)("div", { className: n, children: (0, i.jsx)(r, { alt: "", ariaHidden: !0 }) });
}
var ss = n(34011),
    sa = n(612630),
    so = n(61426);
function sd(e) {
    let { userId: t, className: n, autoFocus: r = !1, onUpdate: o } = e,
        d = (0, a.bG)([q.A], () => q.A.hidePersonalInformation),
        { loading: u, note: c } = (0, sa.A)(t),
        [g, m] = l.useState(),
        [f, p] = l.useState(),
        h = g ?? c,
        x = l.useCallback(
            async (e) => {
                if ((c ?? "") !== e) {
                    (p(void 0), m(e), o?.());
                    try {
                        let n, i;
                        await ((n = t),
                        (i = e),
                        E.Bo.put({ url: P.Rsh.NOTE(n), body: { note: i }, oldFormErrors: !0, rejectWithError: !0 }));
                    } catch {
                        p(eB.intl.string(eB.t.F8FvUy));
                    }
                }
            },
            [t, c, o],
        ),
        A = u && null == h,
        I = l.useRef(null),
        v = l.useRef(!1);
    if (
        (l.useEffect(() => {
            !r || d || u || v.current || ((v.current = !0), I.current?.focus({ preventScroll: !0 }));
        }, [r, d, u]),
        d)
    )
        return null;
    let j =
        null != h && h.length > 0
            ? (0, i.jsx)(eZ.E, { variant: "body-sm/normal", color: "text-default", className: so.t, children: h })
            : null;
    return (0, i.jsx)("div", {
        className: s()(tN.kL, n),
        children: (0, i.jsx)(ss.w, {
            inputRef: I,
            value: h ?? "",
            onCommit: x,
            autoComplete: "off",
            defaultDirty: !0,
            hideLabel: !0,
            multiline: !0,
            paddingBlock: "md",
            scrollIntoViewOnFocus: !0,
            preview: j,
            label: eB.intl.string(eB.t.PbMNh2),
            placeholder: A ? eB.intl.string(eB.t["WLKx/9"]) : eB.intl.string(eB.t.VBhOe2),
            maxLength: 256,
            disabled: A,
            error: f,
        }),
    });
}
var su = n(793222);
function sc(e) {
    let { userId: t } = e,
        n = (0, eN.g)(),
        { trackUserProfileAction: l } = (0, J.NJ)();
    return (0, i.jsx)(tj, {
        heading: eB.intl.string(eB.t["mQKv+v"]),
        scrollTargetId: tn.bk.NOTE,
        children: (0, i.jsx)(sd, {
            userId: t,
            className: su.N,
            autoFocus: n === tn.bk.NOTE,
            onUpdate: () => l({ action: "SET_NOTE" }),
        }),
    });
}
var sg = n(123292),
    sm = n(667242);
function sf(e) {
    let { icon: t, message: n, actionLabel: r, onAction: s, actionDisabled: a, type: o, autoFocus: d } = e,
        u = l.useRef(null);
    return (
        l.useEffect(() => {
            d && u.current?.focus();
        }, [d]),
        (0, i.jsx)("div", {
            className: sm.kL,
            children: (0, i.jsxs)("div", {
                className: sm.Qs,
                "data-type": o,
                children: [
                    (0, i.jsx)("div", { className: sm.Kk, children: t }),
                    (0, i.jsx)(eZ.E, { color: "text-strong", variant: "body-sm/semibold", children: n }),
                    null != r &&
                        null != s &&
                        (0, i.jsx)("div", {
                            className: sm.hP,
                            children: (0, i.jsx)(sg.Q, {
                                buttonRef: u,
                                variant: "primary",
                                textVariant: "body-sm/semibold",
                                text: r,
                                onClick: s,
                                disabled: a,
                            }),
                        }),
                ],
            }),
        })
    );
}
var sp = n(346055),
    sh = n(289873),
    sx = n(615019);
function sA(e) {
    let { showScrim: t, showLoadingSpinner: n, className: r, children: a } = e;
    l.useEffect(() => {
        n && nq.O.announce(eB.intl.string(eB.t["QR+vBP"]));
    }, [n]);
    let o = l.useRef(null);
    return (
        (0, sp.f)(o, t),
        (0, i.jsxs)(i.Fragment, {
            children: [
                (0, i.jsx)("div", {
                    className: s()(sx.f, t && sx.z),
                    children: n && (0, i.jsx)(sh.y, { type: sh.t.SPINNING_CIRCLE_SIMPLE, animated: !0 }),
                }),
                (0, i.jsx)("div", { ref: o, "aria-hidden": t || void 0, className: r, children: a }),
            ],
        })
    );
}
var sI = n(568602);
function sv(e) {
    let { children: t } = e,
        [n, r] = l.useState(!1),
        [s, o] = l.useState(1.4),
        d = l.useRef(null),
        u = l.useRef(1.4),
        c = (0, a.bG)([rq.A, eb.A], () => rq.A.hasUnsavedChanges() || eb.A.hasUnsavedChanges());
    l.useEffect(() => {
        c || (u.current = 1.4);
    }, [c]);
    let g = l.useCallback(() => {
        (null != d.current && (clearTimeout(d.current), (d.current = null)), r(!1));
    }, []);
    return (
        l.useEffect(() => {
            function e() {
                (o(u.current),
                    (u.current = Math.min(u.current + 2, 15)),
                    r(!0),
                    null != d.current && clearTimeout(d.current),
                    (d.current = setTimeout(() => {
                        (r(!1), (d.current = null));
                    }, 300)));
            }
            return (
                rH._.subscribe(P.jej.SHAKE_PROFILE_MODAL, e),
                () => {
                    rH._.unsubscribe(P.jej.SHAKE_PROFILE_MODAL, e);
                }
            );
        }, [g]),
        l.useEffect(
            () => () => {
                null != d.current && (clearTimeout(d.current), (d.current = null));
            },
            [],
        ),
        (0, i.jsx)(sI.b, { isShaking: n, intensity: s, children: t })
    );
}
n(46121);
var sj = n(761508),
    sb = n(329921),
    sy = n(695904),
    sC = n(280272),
    sE = n(573238),
    sS = n(107563),
    sN = n(517164),
    sk = n(290863),
    sP = n(894768),
    sT = n(146655),
    sO = n(489379);
function sR(e) {
    let { user: t, currentUser: n, displayProfile: i, guildId: l } = e,
        { live: r, recent: s, stream: o } = (0, sT.A)(t.id),
        { voiceChannel: d, voiceActivity: u } = (0, sO.A)({ userId: t.id, guildId: l }),
        c = (0, a.bG)([sN.A], () => sN.A.isFetchingUserOutbox(t.id)),
        g = t.id === n.id,
        m = (0, a.bG)([sP.A, sk.A], () => {
            let e = g ? sP.A.getStatus() : sk.A.getStatus(t.id);
            return e === P.clD.OFFLINE || e === P.clD.INVISIBLE;
        }),
        f = r.length > 0 || null != o,
        p = i?.private !== !0 && null == o && null == u && null != d,
        h = s.length > 0;
    return {
        live: r,
        recent: s,
        stream: o,
        voiceActivityChannel: p ? d : null,
        isFetching: c,
        isCurrentUser: g,
        hasCurrentActivity: !m && (f || p),
        hasRecentActivity: h,
    };
}
var s_ = n(939496),
    sL = n(114212),
    sw = n(960549),
    sD = n(637865),
    sM = n(842241),
    sG = n(287746),
    sU = n(780964),
    sF = n(766075),
    sW = n(92795);
let sB = [
        () => eB.intl.string(eB.t.madJdE),
        () => eB.intl.string(eB.t.NYmfoP),
        () => eB.intl.string(eB.t.R2PaCg),
        () => eB.intl.string(eB.t.laSR8h),
        () => eB.intl.string(eB.t.DnsJE8),
    ],
    sH = [
        () => eB.intl.string(eB.t.nFSbeE),
        () => eB.intl.string(eB.t.gTcxOz),
        () => eB.intl.string(eB.t["8T0wYj"]),
        () => eB.intl.string(eB.t.BIHl1g),
        () => eB.intl.string(eB.t["jhBm0+"]),
    ],
    sV = [
        () => eB.intl.string(eB.t.AyMGXA),
        () => eB.intl.string(eB.t.aAFW7V),
        (e) => eB.intl.formatToPlainString(eB.t.h2g0cM, { name: e }),
        () => eB.intl.string(eB.t.rrYh58),
        () => eB.intl.string(eB.t["HX3K+F"]),
        () => eB.intl.string(eB.t["/yW3aY"]),
        () => eB.intl.string(eB.t["PmL/v0"]),
        () => eB.intl.string(eB.t.IALa3h),
        () => eB.intl.string(eB.t.HRcTFL),
        () => eB.intl.string(eB.t.NuCqPt),
        () => eB.intl.string(eB.t["M1tw+4"]),
        () => eB.intl.string(eB.t.UBm1y2),
        () => eB.intl.string(eB.t.Cu95PQ),
        () => eB.intl.string(eB.t["R/wFuh"]),
        () => eB.intl.string(eB.t.HQPAVT),
        () => eB.intl.string(eB.t.YolGh4),
    ],
    sz = [
        P.fg2.STEAM,
        P.fg2.PLAYSTATION,
        P.fg2.XBOX,
        P.fg2.TWITCH,
        P.fg2.BATTLENET,
        P.fg2.LEAGUE_OF_LEGENDS,
        P.fg2.EPIC_GAMES,
        P.fg2.RIOT_GAMES,
        P.fg2.ROBLOX,
        P.fg2.SPOTIFY,
        P.fg2.YOUTUBE,
        P.fg2.CRUNCHYROLL,
        P.fg2.BUNGIE,
    ];
function sY(e) {
    let { heading: t, bodyText: n, children: l } = e;
    return (0, i.jsxs)("div", {
        className: sW.Ie,
        children: [
            (0, i.jsxs)("div", {
                className: sW.FS,
                children: [
                    (0, i.jsx)(nD.D, { variant: "heading-sm/medium", color: "text-strong", children: t }),
                    null != n && (0, i.jsx)(eZ.E, { variant: "body-sm/normal", color: "text-default", children: n }),
                ],
            }),
            l,
        ],
    });
}
function sK() {
    return (0, i.jsx)(sY, { heading: eB.intl.string(eB.t.YSNlV2) });
}
function sq() {
    let e = eB.intl.string(eB.t.RnD2yZ),
        [t] = l.useState(() => ((0, r7.sample)(sB) ?? sB[0])());
    return (0, i.jsx)(sY, { heading: e, bodyText: t });
}
function sX() {
    let e = eB.intl.string(eB.t.bFgqYJ),
        [t] = l.useState(() => ((0, r7.sample)(sH) ?? sH[0])());
    return (0, i.jsx)(sY, { heading: e, bodyText: t });
}
function sZ(e) {
    let { user: t, guildId: n, channelId: r, onClose: s } = e,
        a = X.Ay.getName(n, r, t),
        o = eB.intl.formatToPlainString(eB.t.sjSitP, { name: a }),
        [d] = l.useState(() => ((0, r7.sample)(sV) ?? sV[0])(a)),
        u = l.useCallback(() => {
            (t3.default.openPrivateChannel({ recipientIds: t.id }), s?.());
        }, [t.id, s]);
    return (0, i.jsx)(sY, {
        heading: o,
        bodyText: d,
        children: (0, i.jsx)("div", {
            className: sW.v0,
            children: (0, i.jsx)(t2.FD, { icon: t4.ChatIcon, text: eB.intl.string(eB.t["g33r/P"]), onClick: u }),
        }),
    });
}
function s$() {
    let e = (0, nX.Ay)();
    return (0, i.jsx)("div", {
        className: sW.HU,
        children: sz.map((t, n) => {
            let l = eo.A.get(t);
            if (null == l) return null;
            let r = (0, iT.M)(e) ? l.icon.darkPNG : l.icon.lightPNG;
            return (0, i.jsx)("img", { src: r, alt: l.name, className: sW.gj }, n);
        }),
    });
}
function sJ(e) {
    let { onClose: t } = e,
        n = l.useCallback(() => {
            (t?.(), (0, sF.openUserSettings)(sU.WebUserSettings.CONNECTIONS_CATEGORY));
        }, [t]),
        r = l.useCallback(() => {
            (t?.(), (0, sF.openUserSettings)(sU.WebUserSettings.CONNECTED_GAMES_CATEGORY));
        }, [t]);
    return (0, i.jsxs)(sY, {
        heading: eB.intl.string(eB.t.VB6LWY),
        bodyText: eB.intl.string(eB.t.KpjsU9),
        children: [
            (0, i.jsx)(s$, {}),
            (0, i.jsxs)("div", {
                className: sW.v0,
                children: [
                    (0, i.jsx)(t2.FD, { text: eB.intl.string(eB.t["/Hl24U"]), onClick: n }),
                    (0, i.jsx)(t2.FD, { text: eB.intl.string(eB.t.GTCx0p), onClick: r }),
                ],
            }),
        ],
    });
}
var sQ = n(131058);
function s0(e) {
    let { children: t, className: n, scrollerRef: l, ...r } = e;
    return (0, i.jsx)(c.Ip, { ref: l, className: s()(sQ.gN, n), fade: !0, ...r, children: t });
}
var s1 = n(587763);
function s6(e) {
    let { user: t, currentUser: n, displayProfile: l, guildId: r, channelId: s, onClose: a } = e,
        {
            live: o,
            recent: d,
            stream: u,
            voiceActivityChannel: c,
            isFetching: g,
            isCurrentUser: m,
            hasCurrentActivity: f,
            hasRecentActivity: p,
        } = sR({ user: t, currentUser: n, displayProfile: l, guildId: r });
    return f || p || !g
        ? f || p || g
            ? (0, i.jsxs)(s0, {
                  className: s1.XG,
                  fade: !0,
                  children: [
                      f
                          ? (0, i.jsx)(tj, {
                                heading: eB.intl.string(eB.t.J6STd9),
                                children: (0, i.jsxs)("ul", {
                                    className: s1.kR,
                                    children: [
                                        null != u &&
                                            (0, i.jsx)("li", {
                                                children: (0, i.jsx)(sM.A, {
                                                    user: t,
                                                    currentUser: n,
                                                    stream: u,
                                                    onClose: a,
                                                }),
                                            }),
                                        o.map((e, l) =>
                                            (0, i.jsx)(
                                                "li",
                                                {
                                                    children: (0, i.jsx)(sw.A, {
                                                        user: t,
                                                        currentUser: n,
                                                        activity: e,
                                                        onClose: a,
                                                    }),
                                                },
                                                `live-${l}`,
                                            ),
                                        ),
                                        null != c &&
                                            (0, i.jsx)("li", {
                                                children: (0, i.jsx)(sG.A, {
                                                    user: t,
                                                    currentUser: n,
                                                    voiceChannel: c,
                                                    onClose: a,
                                                }),
                                            }),
                                    ],
                                }),
                            })
                          : null,
                      p
                          ? (0, i.jsx)(tj, {
                                heading: eB.intl.string(eB.t.jzgEoL),
                                introText: m
                                    ? eB.intl.format(eB.t["4bk9Ak"], {
                                          learnMoreHook: (e, t) =>
                                              (0, i.jsx)(
                                                  nu.Anchor,
                                                  {
                                                      href: eV.A.getArticleURL(P.MVz.ACTIVITY_STATUS_SETTINGS),
                                                      children: e,
                                                  },
                                                  t,
                                              ),
                                      })
                                    : void 0,
                                scrollTargetId: tn.bk.RECENT_ACTIVITY,
                                children: (0, i.jsx)("ul", {
                                    className: s1.kR,
                                    children: d.map((e) =>
                                        (0, i.jsx)(
                                            "li",
                                            { children: (0, i.jsx)(sD.A, { user: t, entry: e, onClose: a }) },
                                            e.id,
                                        ),
                                    ),
                                }),
                            })
                          : null,
                  ],
              })
            : m
              ? (0, i.jsx)(sJ, { onClose: a })
              : (0, i.jsx)(sZ, { user: t, guildId: l?.guildId ?? r, channelId: s, onClose: a })
        : (0, i.jsx)("div", {
              className: s1.kR,
              children: Array.from({ length: 8 }).map((e, t) =>
                  (0, i.jsxs)(
                      "div",
                      {
                          className: s1.kr,
                          children: [
                              (0, i.jsx)(sL.F, { width: 60, opacity: 0.08 }),
                              (0, i.jsx)(sL.F, { width: 135, opacity: 0.08 }),
                          ],
                      },
                      t,
                  ),
              ),
          });
}
var s4 = n(890856),
    s3 = n(212613),
    s2 = n(392054),
    s8 = n(990474),
    s7 = n(734057),
    s5 = n(309010),
    s9 = n(244295);
n(827669);
var ae = n(156559);
function at(e) {
    let { command: t, onClick: n } = e,
        r = l.useId(),
        s = `/${t.displayName}`;
    return (0, i.jsx)(s4.s, {
        className: ae.OV,
        "aria-label": s,
        "aria-describedby": r,
        onClick: () => n(t),
        children: (0, i.jsxs)(e2.A.Overlay, {
            className: ae.Nr,
            children: [
                (0, i.jsx)(eZ.E, { variant: "body-md/semibold", color: "text-strong", children: s }),
                (0, i.jsx)(eZ.E, {
                    id: r,
                    variant: "body-sm/normal",
                    color: "text-subtle",
                    children: t.displayDescription,
                }),
            ],
        }),
    });
}
function an(e) {
    let { channel: t, applicationId: n, commandIds: l, guildId: r, onClose: s } = e,
        { trackUserProfileAction: a } = (0, J.NJ)(),
        { commands: o } = (0, s9.A)(t, n, l);
    function d(e) {
        ((0, s8.Ml)(t.id, e.untranslatedName, e.id, s2.Oh.POPULAR_COMMANDS, e.applicationId),
            s(),
            a({ action: "PRESS_APP_COMMAND" }),
            np.default.track(P.HAw.POPULAR_APPLICATION_COMMAND_CLICKED, {
                application_id: n,
                command_id: e.id,
                guild_id: r,
                ...(0, nm.Ou)(t.id),
            }));
    }
    return null == o
        ? (0, i.jsx)(s0, {
              className: ae.XG,
              children: l.map((e) =>
                  (0, i.jsxs)(
                      e2.A.Overlay,
                      {
                          className: ae.Nr,
                          children: [
                              (0, i.jsx)(sL.F, { width: 120, opacity: 0.08 }),
                              (0, i.jsx)(sL.F, { width: 240, opacity: 0.08 }),
                          ],
                      },
                      e,
                  ),
              ),
          })
        : 0 === o.length
          ? (0, i.jsx)(sK, {})
          : (0, i.jsxs)(s0, {
                className: ae.XG,
                children: [
                    o.map((e) => (0, i.jsx)(at, { command: e, onClick: d }, e.id)),
                    (0, i.jsx)("div", {
                        className: ae.JO,
                        children: (0, i.jsx)(t2.FD, {
                            action: "PRESS_VIEW_APP_COMMANDS",
                            text: eB.intl.string(eB.t.VEfKyb),
                            onClick: function () {
                                ((0, s3.hg)(n), s());
                            },
                        }),
                    }),
                ],
            });
}
function ai(e) {
    let { user: t, guildId: n, onClose: l } = e,
        r = (0, a.bG)([ee.A], () => ee.A.getUserProfile(t.id)?.application),
        s = (0, a.bG)([s7.A, s5.Ay], () => s7.A.getChannel(s5.Ay.getChannelId()));
    return r?.popularApplicationCommandIds == null || null == s
        ? (0, i.jsx)(sK, {})
        : (0, i.jsx)(an, {
              channel: s,
              applicationId: r.id,
              commandIds: r.popularApplicationCommandIds,
              guildId: n,
              onClose: l,
          });
}
var al = n(687966),
    ar = n(177953),
    as = n(152249),
    aa = n(662075);
function ao(e) {
    let { icon: t, title: n, description: l } = e;
    return (0, i.jsxs)("div", {
        className: aa.nM,
        children: [
            (0, i.jsx)("div", {
                className: aa.aL,
                children: (0, i.jsx)(t, { size: "custom", width: 20, height: 20, color: "currentColor" }),
            }),
            (0, i.jsxs)("div", {
                className: aa.qg,
                children: [
                    (0, i.jsx)(nD.D, { variant: "body-xs/semibold", children: n }),
                    (0, i.jsx)(eZ.E, { variant: "body-sm/normal", children: l }),
                ],
            }),
        ],
    });
}
function ad(e) {
    let { user: t } = e,
        n = (0, a.bG)([ee.A], () => ee.A.getUserProfile(t.id)?.application),
        { hasMessageContent: l, hasGuildPresences: r, hasGuildMembers: s } = (0, as.Z)(n);
    return (0, i.jsxs)(s0, {
        className: aa.XG,
        children: [
            l &&
                (0, i.jsx)(ao, {
                    icon: t4.ChatIcon,
                    title: eB.intl.string(eB.t["7Tmhfu"]),
                    description: eB.intl.string(eB.t.eu5x7z),
                }),
            r &&
                (0, i.jsx)(ao, {
                    icon: al.GameControllerIcon,
                    title: eB.intl.string(eB.t.awYSsM),
                    description: eB.intl.string(eB.t.TpsXoC),
                }),
            s &&
                (0, i.jsx)(ao, {
                    icon: ar.GroupIcon,
                    title: eB.intl.string(eB.t.WuKeSJ),
                    description: eB.intl.string(eB.t.wOBmtV),
                }),
            (0, i.jsx)(eZ.E, {
                variant: "body-xs/normal",
                children: eB.intl.format(eB.t.b6nqk0, {
                    helpCenterUrl: "https://support.discord.com/hc/articles/7933951485975",
                }),
            }),
        ],
    });
}
var au = n(163126),
    ac = n(913453),
    ag = n(97808),
    am = n(442433),
    af = n(297413),
    ap = n(714114),
    ah = n(755388),
    ax = n(178418),
    aA = n(87664),
    aI = n(449582),
    av = n(88686),
    aj = n(118555),
    ab = n(427262),
    ay = n(253400),
    aC = n(854627),
    aE = n(135650);
let aS = d._3.SIZE_40,
    aN = ay.Ay.getEnableHardwareAcceleration();
function ak(e) {
    let { user: t, status: r, guildId: o, channelId: d, onSelect: u } = e,
        { themeType: c } = (0, s_.E)(),
        g = l.useMemo(() => t.isNonUserBot() || (0, ax.c)(t, d), [t, d]),
        { activities: m, isMobileOnline: f } = (0, a.cf)([sk.A], () => ({
            activities: sk.A.getActivities(t.id),
            isMobileOnline: sk.A.isMobileOnline(t.id),
        })),
        p = (0, aA.A)(t.id),
        { voiceChannel: h } = (0, ap.Ay)({ userId: t.id, guildId: o }),
        [x, A] = l.useState(!1),
        {
            avatarSrc: I,
            avatarDecorationSrc: v,
            eventHandlers: j,
        } = (0, aC.A)({ userId: t.id, guildId: o, size: aS, animateOnHover: !x }),
        b = aN ? ag.Js : ag.eu,
        y = l.useRef(null),
        C = l.useId(),
        E = (0, aI.r)({ user: t, guildId: o }),
        S = (0, ab.tx)(t),
        N = g ? null : (0, ab.MU)(r, { isMobile: f }),
        k =
            null != N
                ? eB.intl.formatToPlainString(eB.t["9Gofqp"], { name: S, presence: N })
                : eB.intl.formatToPlainString(eB.t.fGlxFS, { name: S }),
        T = l.useCallback(() => A(!0), []),
        O = l.useCallback(() => A(!1), []);
    return (0, i.jsxs)(ts.D, {
        onMouseEnter: T,
        onMouseLeave: O,
        focusProps: c === ey.d.MODAL_V2 ? { offset: { top: 4, right: 4, left: 4 } } : { offset: { right: 8 } },
        className: s()(aE.nM, { [aE.EY]: null != E }),
        "aria-label": k,
        "aria-describedby": C,
        onClick: u,
        onContextMenu: function (e) {
            (0, am.L3)(e, async () => {
                let { default: e } = await Promise.all([
                    n.e(463317),
                    n.e(893190),
                    n.e(189673),
                    n.e(797558),
                    n.e(576432),
                    n.e(451162),
                    n.e(576665),
                    n.e(624198),
                    n.e(60086),
                    n.e(856753),
                    n.e(242204),
                    n.e(532418),
                ]).then(n.bind(n, 668569));
                return (n) => (0, i.jsx)(e, { ...n, user: t });
            });
        },
        children: [
            (0, i.jsx)(aj.A, { nameplate: x ? E : null, hovered: x, content: y, placement: av.u.MUTUAL_FRIENDS_LIST }),
            (0, i.jsxs)("div", {
                ref: y,
                className: aE.Qs,
                children: [
                    (0, i.jsx)(b, {
                        ...j,
                        src: I,
                        avatarDecoration: v,
                        "aria-hidden": !0,
                        size: aS,
                        status: g ? P.clD.UNKNOWN : r,
                        isMobile: f,
                        className: aE.my,
                    }),
                    (0, i.jsxs)("div", {
                        className: aE.zH,
                        children: [
                            (0, i.jsx)(af.A, {
                                user: t,
                                className: aE.Tc,
                                usernameClass: aE.QC,
                                discriminatorClass: aE.D2,
                                showGuildTag: !0,
                            }),
                            (0, i.jsx)("div", {
                                id: C,
                                children: (0, i.jsx)(ah.A, {
                                    user: t,
                                    activities: m,
                                    applicationStream: p,
                                    voiceChannel: h,
                                }),
                            }),
                        ],
                    }),
                ],
            }),
        ],
    });
}
var aP = n(393213);
function aT(e) {
    let { user: t, guildId: n, channelId: r, onClose: s } = e,
        { analyticsLocations: a } = (0, b.Ay)(),
        { context: o, trackUserProfileAction: d } = (0, J.NJ)(),
        { mutualFriends: u, mutualFriendsCount: c } = (0, ac.Ay)(t),
        g = (0, au.A)();
    return (
        l.useEffect(() => {
            !(function (e, t) {
                if (ee.A.isFetchingFriends(e)) return;
                let n = ee.A.getMutualFriendsCount(e);
                if (0 === n) return;
                let i = ee.A.getMutualFriends(e);
                (null == n || null == i || i.length !== n) && (0, rL.q0)(e, t);
            })(t.id, g);
        }, [t.id, g]),
        (0, i.jsx)(s0, {
            className: aP.XG,
            children:
                null == u
                    ? Array.from({ length: c ?? 10 }).map((e, t) =>
                          (0, i.jsxs)(
                              "div",
                              {
                                  className: aP.D$,
                                  children: [
                                      (0, i.jsx)(sL.F, { width: 40, opacity: 0.08 }),
                                      (0, i.jsx)(sL.F, { width: 135, opacity: 0.08 }),
                                  ],
                              },
                              t,
                          ),
                      )
                    : 0 === u.length
                      ? (0, i.jsx)(sq, {})
                      : u.map((e) => {
                            let { key: t, user: l, status: u } = e;
                            return (0, i.jsx)(
                                ak,
                                {
                                    user: l,
                                    status: u,
                                    guildId: n,
                                    channelId: r,
                                    onSelect: () => {
                                        (s?.(),
                                            d({ action: "PRESS_MUTUAL_FRIEND" }),
                                            (0, t$.openUserProfileModal)({
                                                ...o,
                                                userId: l.id,
                                                sourceAnalyticsLocations: a,
                                            }));
                                    },
                                },
                                t,
                            );
                        }),
        })
    );
}
var aO = n(398590),
    aR = n(345942),
    a_ = n(3026),
    aL = n(664343),
    aw = n(247261);
let aD = (0, d.FT)(d._3.SIZE_16);
function aM(e) {
    let { user: t, guild: r, nick: s, onSelect: a } = e,
        { theme: o, themeType: u } = (0, s_.E)(),
        c = t.hasAvatarForGuild(r.id),
        g = l.useId(),
        m = eB.intl.formatToPlainString(eB.t.Ce2iXp, { guildName: r.name });
    return (0, i.jsxs)(ts.D, {
        focusProps: u === ey.d.MODAL_V2 ? { offset: { top: 4, right: 4, left: 4 } } : { offset: { right: 8 } },
        className: aw.nM,
        "aria-label": m,
        "aria-describedby": c || null != s ? g : void 0,
        onClick: a,
        onContextMenu: function (e) {
            (0, am.L3)(e, async () => {
                let { default: e } = await Promise.all([
                    n.e(35316),
                    n.e(551353),
                    n.e(876364),
                    n.e(759760),
                    n.e(102717),
                    n.e(602096),
                    n.e(24312),
                    n.e(361922),
                    n.e(355059),
                    n.e(179028),
                    n.e(118556),
                    n.e(874899),
                    n.e(493888),
                    n.e(150615),
                    n.e(295570),
                    n.e(301850),
                    n.e(936875),
                    n.e(862179),
                    n.e(722784),
                    n.e(326794),
                    n.e(906470),
                    n.e(564787),
                    n.e(775417),
                    n.e(923981),
                    n.e(578667),
                    n.e(71866),
                    n.e(302910),
                    n.e(891473),
                    n.e(411938),
                    n.e(198496),
                    n.e(964458),
                    n.e(221933),
                    n.e(174394),
                    n.e(267526),
                    n.e(669174),
                    n.e(967062),
                    n.e(408734),
                    n.e(306968),
                    n.e(635014),
                    n.e(653383),
                    n.e(331918),
                    n.e(888075),
                    n.e(9796),
                    n.e(952068),
                    n.e(768289),
                    n.e(772565),
                    n.e(593932),
                    n.e(613538),
                    n.e(228263),
                    n.e(924526),
                    n.e(533781),
                    n.e(328276),
                    n.e(461815),
                    n.e(524434),
                    n.e(653294),
                    n.e(672402),
                    n.e(226229),
                    n.e(118994),
                    n.e(516497),
                    n.e(24774),
                    n.e(670870),
                    n.e(684231),
                    n.e(570690),
                    n.e(886631),
                    n.e(435860),
                    n.e(426782),
                    n.e(406322),
                    n.e(942571),
                    n.e(464759),
                    n.e(763343),
                    n.e(194704),
                    n.e(604865),
                    n.e(270520),
                    n.e(384054),
                    n.e(731841),
                    n.e(544242),
                    n.e(616090),
                    n.e(796662),
                    n.e(25343),
                    n.e(816348),
                    n.e(109383),
                    n.e(216804),
                    n.e(531996),
                    n.e(301815),
                    n.e(969159),
                    n.e(10985),
                    n.e(171206),
                    n.e(828178),
                    n.e(45036),
                    n.e(480889),
                    n.e(507763),
                    n.e(434683),
                    n.e(65078),
                    n.e(505928),
                    n.e(752657),
                    n.e(747973),
                    n.e(314001),
                    n.e(885251),
                    n.e(857871),
                    n.e(529366),
                    n.e(752924),
                    n.e(849162),
                    n.e(660201),
                    n.e(770925),
                    n.e(179301),
                    n.e(918347),
                    n.e(102247),
                    n.e(689521),
                    n.e(237403),
                    n.e(942305),
                    n.e(147637),
                    n.e(84993),
                    n.e(493418),
                    n.e(567843),
                    n.e(151911),
                    n.e(619079),
                    n.e(553627),
                    n.e(887141),
                    n.e(736919),
                    n.e(459257),
                    n.e(631323),
                    n.e(464452),
                    n.e(686398),
                    n.e(714144),
                    n.e(458855),
                    n.e(305161),
                    n.e(746470),
                    n.e(923556),
                    n.e(17256),
                    n.e(849071),
                    n.e(385504),
                    n.e(331696),
                    n.e(876400),
                    n.e(608733),
                    n.e(806391),
                    n.e(880472),
                    n.e(66462),
                    n.e(214566),
                    n.e(84961),
                    n.e(424216),
                    n.e(842429),
                    n.e(304350),
                    n.e(22865),
                    n.e(185661),
                    n.e(57358),
                    n.e(301307),
                    n.e(542071),
                    n.e(172413),
                    n.e(145006),
                    n.e(954811),
                    n.e(156912),
                    n.e(249169),
                    n.e(754596),
                    n.e(191601),
                    n.e(232e3),
                    n.e(21486),
                    n.e(269473),
                    n.e(622936),
                    n.e(45268),
                    n.e(291532),
                    n.e(3069),
                    n.e(164716),
                    n.e(170282),
                    n.e(18420),
                    n.e(655327),
                    n.e(335532),
                    n.e(138545),
                    n.e(919170),
                    n.e(536490),
                    n.e(771137),
                    n.e(403655),
                    n.e(892912),
                    n.e(952817),
                    n.e(877730),
                    n.e(611899),
                    n.e(527552),
                    n.e(903758),
                    n.e(614866),
                    n.e(96922),
                    n.e(213704),
                    n.e(487873),
                    n.e(765626),
                    n.e(683302),
                    n.e(660608),
                    n.e(744554),
                    n.e(118203),
                    n.e(331212),
                    n.e(638259),
                    n.e(635958),
                    n.e(207998),
                    n.e(683621),
                    n.e(711162),
                    n.e(684119),
                    n.e(275179),
                    n.e(242517),
                    n.e(19385),
                    n.e(692811),
                    n.e(343180),
                    n.e(887093),
                    n.e(62052),
                    n.e(230305),
                    n.e(393336),
                    n.e(126437),
                    n.e(481647),
                    n.e(749248),
                    n.e(929792),
                    n.e(704434),
                    n.e(900361),
                    n.e(811310),
                    n.e(391763),
                    n.e(21921),
                    n.e(844780),
                    n.e(942724),
                    n.e(161275),
                    n.e(761253),
                    n.e(763096),
                    n.e(858164),
                    n.e(362274),
                    n.e(857467),
                    n.e(331549),
                    n.e(977547),
                    n.e(570849),
                    n.e(45072),
                    n.e(139970),
                    n.e(676418),
                    n.e(173764),
                    n.e(430689),
                    n.e(940258),
                    n.e(41250),
                    n.e(132737),
                    n.e(890440),
                    n.e(308555),
                    n.e(885434),
                    n.e(586127),
                    n.e(508371),
                    n.e(854622),
                    n.e(166495),
                    n.e(192521),
                    n.e(470068),
                    n.e(344502),
                    n.e(836863),
                    n.e(179049),
                    n.e(571210),
                    n.e(37977),
                    n.e(606949),
                    n.e(146070),
                    n.e(867767),
                    n.e(783276),
                    n.e(203589),
                    n.e(590365),
                    n.e(647177),
                    n.e(989088),
                    n.e(136149),
                    n.e(688047),
                    n.e(817989),
                    n.e(668802),
                    n.e(177102),
                    n.e(147626),
                    n.e(88342),
                    n.e(613867),
                    n.e(741678),
                    n.e(689393),
                    n.e(727779),
                    n.e(412743),
                    n.e(631358),
                    n.e(717602),
                    n.e(382619),
                    n.e(459414),
                    n.e(891585),
                    n.e(415266),
                    n.e(382465),
                    n.e(294857),
                    n.e(15481),
                    n.e(432209),
                    n.e(632756),
                    n.e(311802),
                    n.e(491793),
                    n.e(335395),
                    n.e(651614),
                    n.e(882777),
                    n.e(214285),
                    n.e(945413),
                    n.e(402026),
                    n.e(163235),
                    n.e(244450),
                    n.e(564850),
                    n.e(941040),
                    n.e(124791),
                    n.e(648344),
                    n.e(170104),
                    n.e(553984),
                    n.e(902564),
                    n.e(987478),
                    n.e(265914),
                    n.e(704727),
                    n.e(374916),
                    n.e(248330),
                    n.e(803332),
                    n.e(373004),
                    n.e(13974),
                    n.e(938149),
                    n.e(408362),
                    n.e(480436),
                    n.e(852617),
                    n.e(737021),
                    n.e(775951),
                    n.e(305474),
                    n.e(874342),
                    n.e(533015),
                    n.e(976516),
                    n.e(400501),
                    n.e(985794),
                    n.e(695358),
                    n.e(767837),
                    n.e(473384),
                    n.e(936614),
                    n.e(996868),
                    n.e(908834),
                    n.e(368062),
                    n.e(667092),
                    n.e(859991),
                    n.e(676156),
                    n.e(709371),
                    n.e(599719),
                    n.e(916758),
                    n.e(258398),
                    n.e(390213),
                    n.e(490010),
                    n.e(531741),
                    n.e(858337),
                    n.e(356664),
                    n.e(465157),
                    n.e(660249),
                    n.e(652212),
                    n.e(612287),
                    n.e(720064),
                    n.e(733416),
                    n.e(97210),
                    n.e(939171),
                    n.e(329004),
                    n.e(305557),
                    n.e(321640),
                    n.e(678050),
                    n.e(938579),
                    n.e(658216),
                    n.e(36227),
                    n.e(144141),
                    n.e(226863),
                    n.e(460773),
                    n.e(93907),
                    n.e(260218),
                    n.e(319390),
                    n.e(848625),
                    n.e(92295),
                    n.e(208018),
                    n.e(589916),
                    n.e(868162),
                    n.e(60086),
                    n.e(458273),
                    n.e(163069),
                    n.e(86169),
                    n.e(883952),
                    n.e(493014),
                    n.e(935948),
                    n.e(229666),
                    n.e(414591),
                    n.e(652111),
                    n.e(856753),
                    n.e(968763),
                    n.e(309004),
                    n.e(159957),
                    n.e(698547),
                    n.e(427527),
                    n.e(649520),
                    n.e(562168),
                    n.e(411353),
                    n.e(338601),
                    n.e(258709),
                    n.e(215920),
                    n.e(24922),
                    n.e(401518),
                    n.e(24889),
                    n.e(355949),
                    n.e(932606),
                    n.e(593020),
                    n.e(201243),
                    n.e(430997),
                    n.e(213924),
                    n.e(334119),
                    n.e(728136),
                    n.e(495861),
                    n.e(276297),
                    n.e(365011),
                    n.e(176560),
                    n.e(269786),
                    n.e(522261),
                    n.e(113945),
                    n.e(39038),
                    n.e(950535),
                    n.e(901922),
                    n.e(507775),
                    n.e(702813),
                    n.e(978046),
                    n.e(760989),
                    n.e(144989),
                    n.e(678195),
                    n.e(275289),
                    n.e(9205),
                    n.e(720590),
                    n.e(68532),
                    n.e(428367),
                    n.e(807476),
                    n.e(179745),
                    n.e(680029),
                    n.e(529570),
                    n.e(93286),
                    n.e(583518),
                    n.e(836150),
                    n.e(472789),
                    n.e(967874),
                    n.e(431714),
                    n.e(888782),
                    n.e(803191),
                    n.e(283799),
                    n.e(610943),
                    n.e(940248),
                    n.e(365074),
                    n.e(294607),
                    n.e(137937),
                    n.e(100126),
                    n.e(91145),
                    n.e(287358),
                    n.e(217876),
                    n.e(111346),
                    n.e(343116),
                    n.e(127659),
                    n.e(637038),
                    n.e(271217),
                    n.e(635864),
                    n.e(396325),
                    n.e(277016),
                    n.e(288688),
                    n.e(339325),
                    n.e(636002),
                    n.e(482511),
                    n.e(897073),
                    n.e(447864),
                    n.e(774021),
                    n.e(209561),
                    n.e(428235),
                    n.e(86293),
                    n.e(407327),
                    n.e(966016),
                    n.e(489949),
                    n.e(824517),
                    n.e(70008),
                    n.e(74855),
                    n.e(899202),
                    n.e(512162),
                    n.e(884601),
                    n.e(866008),
                    n.e(794704),
                    n.e(163918),
                    n.e(396854),
                    n.e(150200),
                    n.e(898358),
                    n.e(285350),
                    n.e(775627),
                    n.e(369501),
                    n.e(829961),
                    n.e(303710),
                    n.e(710727),
                    n.e(769369),
                    n.e(961531),
                    n.e(643104),
                    n.e(710014),
                    n.e(736621),
                    n.e(561622),
                    n.e(517583),
                    n.e(66580),
                    n.e(655602),
                    n.e(466147),
                    n.e(462984),
                    n.e(175644),
                    n.e(50342),
                    n.e(847158),
                    n.e(180149),
                    n.e(10622),
                    n.e(717460),
                    n.e(461437),
                    n.e(143302),
                    n.e(256373),
                    n.e(44761),
                    n.e(398254),
                    n.e(439585),
                    n.e(968080),
                    n.e(146149),
                    n.e(409391),
                    n.e(645830),
                    n.e(946051),
                    n.e(810262),
                    n.e(479971),
                    n.e(995602),
                    n.e(561454),
                    n.e(346313),
                    n.e(836681),
                    n.e(553203),
                    n.e(836483),
                    n.e(632607),
                    n.e(218489),
                    n.e(473217),
                    n.e(790516),
                    n.e(343233),
                    n.e(96200),
                    n.e(569468),
                    n.e(157513),
                    n.e(305550),
                    n.e(756684),
                    n.e(125964),
                    n.e(911802),
                    n.e(419690),
                    n.e(583827),
                    n.e(85053),
                    n.e(322274),
                    n.e(708364),
                    n.e(660833),
                    n.e(159617),
                    n.e(452823),
                    n.e(408268),
                    n.e(205896),
                    n.e(102657),
                    n.e(269178),
                    n.e(331203),
                    n.e(466913),
                    n.e(983947),
                    n.e(697116),
                    n.e(944602),
                    n.e(71719),
                    n.e(893767),
                    n.e(355747),
                    n.e(213848),
                    n.e(9833),
                    n.e(588307),
                    n.e(462500),
                    n.e(753376),
                    n.e(676376),
                    n.e(787478),
                    n.e(781998),
                    n.e(639855),
                    n.e(647011),
                    n.e(842935),
                    n.e(73091),
                    n.e(37786),
                    n.e(695067),
                    n.e(214530),
                    n.e(886692),
                    n.e(128781),
                    n.e(744205),
                    n.e(675933),
                    n.e(865191),
                    n.e(640753),
                    n.e(916373),
                    n.e(81398),
                    n.e(500399),
                    n.e(93685),
                    n.e(118504),
                    n.e(8458),
                    n.e(11810),
                    n.e(404332),
                    n.e(890152),
                    n.e(174337),
                    n.e(347871),
                    n.e(287973),
                    n.e(806979),
                    n.e(754456),
                    n.e(314863),
                    n.e(366154),
                    n.e(623386),
                    n.e(375428),
                    n.e(384951),
                    n.e(557267),
                    n.e(560165),
                    n.e(940661),
                    n.e(712390),
                    n.e(884063),
                    n.e(876401),
                    n.e(113446),
                    n.e(228966),
                    n.e(881349),
                    n.e(306410),
                    n.e(606053),
                    n.e(229030),
                    n.e(700201),
                    n.e(574534),
                    n.e(161309),
                    n.e(694529),
                    n.e(303807),
                    n.e(995210),
                    n.e(804805),
                    n.e(165908),
                    n.e(263724),
                    n.e(786128),
                    n.e(945651),
                    n.e(752695),
                    n.e(317699),
                    n.e(204309),
                    n.e(8422),
                    n.e(772238),
                    n.e(671250),
                    n.e(845322),
                    n.e(299025),
                    n.e(114748),
                    n.e(426386),
                    n.e(916434),
                    n.e(652191),
                    n.e(979447),
                    n.e(201896),
                    n.e(149409),
                    n.e(842987),
                    n.e(864467),
                    n.e(415046),
                    n.e(935277),
                ]).then(n.bind(n, 587369));
                return (t) => (0, i.jsx)(e, { ...t, guild: r });
            });
        },
        children: [
            (0, i.jsx)(lD.Ay, {
                "aria-hidden": !0,
                tabIndex: -1,
                guild: r,
                showBadge: !0,
                className: null != r.icon ? aw.Kk : aw.lN,
                badgeStrokeColor: (0, nK.M)(o) ? h.A.unsafe_rawColors.PRIMARY_600.css : h.A.unsafe_rawColors.WHITE.css,
                badgeTooltipColor: aL.oM.PRIMARY,
                badgeTooltipDelay: 300,
                size: lD.Ay.Sizes.MEDIUM,
                active: !0,
            }),
            (0, i.jsxs)("div", {
                className: aw.zH,
                children: [
                    (0, i.jsx)("div", { className: aw.UU, children: r.name }),
                    c &&
                        (0, i.jsxs)("div", {
                            id: g,
                            className: aw.C9,
                            children: [
                                (0, i.jsx)(ag.eu, {
                                    src: t.getAvatarURL(r.id, aD),
                                    size: d._3.SIZE_16,
                                    className: aw.my,
                                    "aria-hidden": !0,
                                }),
                                (0, i.jsx)(eZ.E, {
                                    variant: "body-xs/medium",
                                    children: (0, i.jsx)(a_.A, {
                                        delay: 300,
                                        children: s ?? X.Ay.getName(r.id, void 0, t),
                                    }),
                                }),
                            ],
                        }),
                    !c &&
                        null != s &&
                        (0, i.jsx)(eZ.E, {
                            id: g,
                            variant: "body-xs/medium",
                            children: (0, i.jsx)(a_.A, { delay: 300, children: s }),
                        }),
                ],
            }),
        ],
    });
}
function aG(e) {
    let { user: t, onClose: n } = e,
        { trackUserProfileAction: l } = (0, J.NJ)(),
        { mutualGuilds: r, isFetching: s } = (0, ac.Ay)(t);
    return (0, i.jsx)(s0, {
        className: aP.XG,
        fade: !0,
        children:
            null == r && s
                ? Array.from({ length: 10 }).map((e, t) =>
                      (0, i.jsxs)(
                          "div",
                          {
                              className: aP.Y7,
                              children: [
                                  (0, i.jsx)(sL.F, { width: 40, opacity: 0.08 }),
                                  (0, i.jsx)(sL.F, { width: 135, opacity: 0.08 }),
                              ],
                          },
                          t,
                      ),
                  )
                : (null != r || s) && r?.length !== 0
                  ? r?.map((e) => {
                        let { guild: r, nick: s } = e;
                        return (0, i.jsx)(
                            aM,
                            {
                                user: t,
                                guild: r,
                                nick: s,
                                onSelect: () => {
                                    (l({ action: "PRESS_MUTUAL_GUILD" }), (0, aR.u)(r.id), n(), (0, aO.jH)());
                                },
                            },
                            r.id,
                        );
                    })
                  : (0, i.jsx)(sX, {}),
    });
}
var aU = n(885574),
    aF = n(669815),
    aW = n(972213),
    aB = n(858899),
    aH = n(331322),
    aV = n(587895),
    az = n(268925),
    aY = n(51906),
    aK = n(873298),
    aq = n(506774),
    aX = n(382483),
    aZ = n(385113),
    a$ = n(531913),
    aJ = n(633075),
    aQ = n(131411),
    a0 = n(667049),
    a1 = n(594061),
    a6 = n(617617),
    a4 = n(503275),
    a3 = n(499466),
    a2 = n(894443),
    a8 = n(383134),
    a7 = n(316601),
    a5 = n(318176),
    a9 = n(555755),
    oe = n(387580),
    ot = n(334414);
let on = "conjureServerWidgetUpsellDismissals",
    oi = [];
function ol(e) {
    a1.wc.updateAsync(
        "applications",
        (t) => {
            let n = t.appSettings[e];
            if (n?.serverWidgetUpsellDismissed) return !1;
            t.appSettings[e] = aK._o.create({ ...n, serverWidgetUpsellDismissed: !0 });
        },
        a1.Sb.INFREQUENT_USER_ACTION,
    );
}
function or(e) {
    return null == e ? oi : (aq.w.get(on)?.[e] ?? oi);
}
function os(e, t) {
    let n = (0, a$.A)(e, t);
    return l.useMemo(() => ({ ...n, isLoading: !1, hasIdentity: !0 }), [n]);
}
var oa = n(463930),
    oo = n(967144),
    od = n(767494);
function ou(e) {
    let { creator: t, guildId: n } = e,
        l = (0, a.bG)([z.Ay], () => z.Ay.getMember(n, t.id), [n, t.id]),
        r = (0, oo.gn)(n, t.id, l?.colorStrings ?? null),
        s = l?.nick ?? (0, ab.mG)(t);
    function o() {
        (0, ld.H)(() => (0, t$.openUserProfileModal)({ userId: t.id, guildId: n }));
    }
    return (0, i.jsx)(eZ.E, {
        variant: "body-sm/normal",
        color: "text-subtle",
        lineClamp: 1,
        children: eB.intl.format(ot.default["9Gdk53"], {
            name: s,
            creatorHook: (e, t) =>
                (0, i.jsx)(
                    nu.Anchor,
                    {
                        className: od.link,
                        onClick: o,
                        children: (0, i.jsx)(oa.g, {
                            name: s,
                            colorString: l?.colorString ?? null,
                            colorStrings: r,
                            variant: "body-sm/medium",
                            displayInline: !0,
                        }),
                    },
                    t,
                ),
        }),
    });
}
function oc(e) {
    let { variant: t, children: n, onAdd: l, adding: r, disabled: a } = e;
    return (0, i.jsxs)("div", {
        className: s()(od.footer, od[t]),
        children: [
            (0, i.jsx)("div", { className: od.attribution, children: n }),
            (0, i.jsx)(nG.$, {
                variant: "primary",
                size: "sm",
                icon: ng.PlusSmallIcon,
                text: eB.intl.string(ot.default.j6ztO0),
                loading: r,
                disabled: a,
                onClick: l,
            }),
        ],
    });
}
function og(e) {
    let { guild: t, creator: n } = e;
    function l() {
        (0, ld.H)(() => (0, aR.u)(t.id));
    }
    return (0, i.jsxs)(aH.B, {
        direction: "horizontal",
        align: "center",
        gap: 12,
        children: [
            null != n &&
                (0, i.jsx)(ag.eu, {
                    className: od.avatar,
                    src: n.getAvatarURL(t.id, 64),
                    size: d._3.SIZE_32,
                    "aria-hidden": !0,
                }),
            (0, i.jsxs)("div", {
                className: od.lines,
                children: [
                    null != n && (0, i.jsx)(ou, { creator: n, guildId: t.id }),
                    (0, i.jsx)(eZ.E, {
                        variant: "body-xs/normal",
                        color: "text-subtle",
                        lineClamp: 1,
                        children: eB.intl.format(ot.default.CbSGXO, {
                            guildName: t.name,
                            serverHook: (e, t) =>
                                (0, i.jsx)(nu.Anchor, { className: od.link, onClick: l, children: e }, t),
                        }),
                    }),
                ],
            }),
        ],
    });
}
var om = n(150981),
    of = n(677324);
function op(e) {
    let {
            widget: t,
            currentUser: n,
            rendererProps: l,
            applicationName: r,
            header: s,
            onDismiss: a,
            dismissDisabled: o,
            children: d,
        } = e,
        u = eB.intl.formatToPlainString(ot.default.HQDNpU, { applicationName: r });
    return (0, i.jsx)(az.A, {
        user: n,
        widget: t,
        rendererProps: l,
        allowEditing: !1,
        disableCTA: !0,
        previewHeader: {
            title: s,
            action: (0, i.jsx)(
                nd.m,
                {
                    text: u,
                    ariaHidden: !0,
                    asContainer: !0,
                    children: (0, i.jsx)(ts.D, {
                        className: of.X8,
                        "aria-label": u,
                        "aria-disabled": o,
                        onClick: o ? void 0 : a,
                        children: (0, i.jsx)(aW.XLargeIcon, { size: "xs", color: "currentColor", "aria-hidden": !0 }),
                    }),
                },
                "dismiss",
            ),
        },
        trailingContent: d,
    });
}
function oh(e) {
    let { widget: t, guildId: n, currentUser: l } = e,
        r = (function (e, t, n) {
            let { applicationId: i } = t,
                l = (0, a.bG)([Y.A], () => Y.A.getGuild(n)),
                r = (0, ed.h)(i),
                s = (0, a.bG)([a7.A], () => a7.A.getProject(i)?.owner_user_id, [i]),
                o = (0, a3.m0)({ guildId: n, location: "ConjureServerWidgetUpsell" }) ? s : void 0,
                d = (0, a4.vm)(o),
                u = os(e, i);
            return null == l || null == r
                ? null
                : { guild: l, application: r, creator: null != o ? d : null, rendererProps: u };
        })(l.id, t, n);
    if (null == r) return null;
    let { guild: s, application: o, creator: d, rendererProps: u } = r,
        c = () => ol(t.applicationId);
    return (0, i.jsx)(op, {
        widget: t,
        currentUser: l,
        rendererProps: u,
        applicationName: o.name,
        header: (0, i.jsx)(og, { guild: s, creator: d }),
        onDismiss: c,
        children: (0, i.jsx)(oc, {
            variant: "server",
            onAdd: () => (0, om.A)(t.applicationId, c),
            children: (0, i.jsx)(eZ.E, {
                variant: "body-xs/normal",
                color: "text-subtle",
                lineClamp: 1,
                children: eB.intl.string(ot.default["7RQEoP"]),
            }),
        }),
    });
}
function ox(e) {
    let { widget: t, currentUser: n } = e,
        l = (function (e, t, n) {
            let { applicationId: i } = t,
                l = (0, ed.h)(i),
                r = os(e, i);
            function s() {
                (0, a8.D)(i, !1);
            }
            let a = (0, a9.x)(async () => {
                (await (0, a5.Gr)(i, n)) && s();
            });
            return null == l
                ? null
                : {
                      ...a,
                      applicationName: l.name,
                      rendererProps: r,
                      description: eB.intl.formatToPlainString(ot.default.Kj3y54, { applicationName: l.name }),
                      dismiss: s,
                      dismissDisabled: a.adding,
                  };
        })(n.id, t, aB.P0);
    return null == l
        ? null
        : (0, i.jsx)(aH.B, {
              children: (0, i.jsx)(op, {
                  widget: t,
                  currentUser: n,
                  rendererProps: l.rendererProps,
                  applicationName: l.applicationName,
                  header: (0, i.jsxs)("div", {
                      className: of.hA,
                      children: [
                          (0, i.jsx)(nD.D, {
                              variant: "heading-xs/medium",
                              color: "text-default",
                              lineClamp: 1,
                              children: eB.intl.string(ot.default["7VC+3O"]),
                          }),
                          (0, i.jsx)(eZ.E, {
                              variant: "body-xs/normal",
                              color: "text-subtle",
                              lineClamp: 2,
                              children: l.description,
                          }),
                      ],
                  }),
                  onDismiss: l.dismiss,
                  dismissDisabled: l.dismissDisabled,
                  children: (0, i.jsx)(oc, {
                      variant: "copy",
                      onAdd: l.add,
                      adding: l.adding,
                      disabled: l.disabled,
                      children: (0, i.jsx)(eZ.E, {
                          variant: "body-xs/normal",
                          color: "text-subtle",
                          lineClamp: 1,
                          children: eB.intl.string(ot.default["7RQEoP"]),
                      }),
                  }),
              }),
          });
}
function oA() {
    let e,
        t,
        n,
        r,
        s,
        o,
        d = (0, a.bG)([C.default], () => C.default.getCurrentUser()),
        u =
            ((e = (0, a.bG)([a2.A], () => a2.A.getOfferedCopyWidgetApplicationIds())),
            (t = l.useRef(new Set())),
            l.useEffect(() => {
                for (let n of e) {
                    if (t.current.has(n)) continue;
                    let e = aZ.A.getFetchState(n);
                    (e === aZ.e.NOT_FETCHED || e === aZ.e.FAILURE) && (t.current.add(n), (0, aY.yO)((0, aX.un)(n)));
                }
            }, [e]),
            (n = (0, aQ.A)()),
            (r = (0, a.bG)([C.default], () => C.default.getCurrentUser()?.id)),
            (s = (0, a0.A)(r)),
            (o = (0, a.bG)([aZ.A], () => aZ.A.getAllConfigsByApplication())),
            l.useMemo(() => {
                if (n || 0 === e.length) return [];
                let t = new Set(s.filter((e) => e instanceof aJ.R).map((e) => e.applicationId));
                return e.filter((e) => !t.has(e) && (0, oe.N)(o[e])).map((e) => new aJ.R({ applicationId: e }));
            }, [e, n, s, o]));
    return null == d ? null : u.map((e) => (0, i.jsx)(ox, { widget: e, currentUser: d }, e.applicationId));
}
function oI(e) {
    let { currentUser: t } = e,
        n = (function () {
            let e = (0, oe.A)(),
                t = (0, aQ.A)(),
                n = (0, a.bG)([a6.A], () => a6.A.settings.applications?.appSettings),
                i = (0, a.bG)([C.default], () => C.default.getCurrentUser()?.id),
                r = (0, a.bG)([a7.A], () => ("success" === a7.A.getFetchState() ? a7.A.getProjects() : null)),
                [s, o] = l.useState(() => or(i));
            return (
                l.useEffect(() => {
                    null == i ||
                        null == r ||
                        0 === s.length ||
                        (async () => {
                            (await (async function (e, t) {
                                let n,
                                    i = or(e);
                                if (0 === i.length) return;
                                let l = t.filter((e) => null != e.guild_id && i.includes(e.guild_id));
                                (l.length > 0 &&
                                    (await a1.wc.updateAsync(
                                        "applications",
                                        (e) => {
                                            let t = l.filter(
                                                (t) => !e.appSettings[t.application_id]?.serverWidgetUpsellDismissed,
                                            );
                                            if (0 === t.length) return !1;
                                            for (let n of t) {
                                                let t = e.appSettings[n.application_id];
                                                e.appSettings[n.application_id] = aK._o.create({
                                                    ...t,
                                                    serverWidgetUpsellDismissed: !0,
                                                });
                                            }
                                        },
                                        a1.Sb.INFREQUENT_USER_ACTION,
                                    )),
                                    0 ===
                                    Object.keys(
                                        (n = Object.fromEntries(
                                            Object.entries(aq.w.get(on) ?? {}).filter((t) => {
                                                let [n] = t;
                                                return n !== e;
                                            }),
                                        )),
                                    ).length
                                        ? aq.w.remove(on)
                                        : aq.w.set(on, n));
                            })(i, r),
                                o(or(i)));
                        })();
                }, [i, r, s]),
                l.useMemo(
                    () =>
                        t
                            ? []
                            : e
                                  .filter((e) => {
                                      let { guildId: t } = e;
                                      return !s.includes(t);
                                  })
                                  .flatMap((e) => {
                                      let { guildId: t, widgets: i } = e;
                                      return i
                                          .filter((e) => !n?.[e.applicationId]?.serverWidgetUpsellDismissed)
                                          .map((e) => ({ guildId: t, widget: e }));
                                  }),
                    [e, n, t, s],
                )
            );
        })();
    return 0 === n.length
        ? null
        : (0, i.jsxs)("section", {
              className: of.qC,
              children: [
                  (0, i.jsxs)(aH.B, {
                      direction: "horizontal",
                      align: "center",
                      justify: "space-between",
                      wrap: !0,
                      children: [
                          (0, i.jsx)(nD.D, {
                              variant: "body-md/medium",
                              color: "text-default",
                              children: eB.intl.string(ot.default.oHPXDU),
                          }),
                          (0, i.jsx)(nG.$, {
                              variant: "secondary",
                              size: "sm",
                              text: eB.intl.string(ot.default["6qX6RH"]),
                              onClick: function () {
                                  for (let { widget: e } of n)
                                      null != aV.A.getApplication(e.applicationId) && ol(e.applicationId);
                              },
                          }),
                      ],
                  }),
                  (0, i.jsx)(aH.B, {
                      className: of.kR,
                      gap: 12,
                      children: n.map((e) => {
                          let { guildId: n, widget: l } = e;
                          return (0, i.jsx)(oh, { widget: l, guildId: n, currentUser: t }, l.applicationId);
                      }),
                  }),
              ],
          });
}
function ov() {
    let e = (0, a.bG)([C.default], () => C.default.getCurrentUser());
    return null != e ? (0, i.jsx)(oI, { currentUser: e }, e.id) : null;
}
var oj = n(840387),
    ob = n(201718),
    oy = n(615405),
    oC = n(813832),
    oE = n(600761),
    oS = n(342442),
    oN = n(658946),
    ok = n(419731);
let oP = [];
function oT(e) {
    let t = eh(e),
        n = n_();
    return t && !n;
}
var oO = n(527748);
n(270544);
var oR = n(825484),
    o_ = n(175070),
    oL = n(410453);
function ow() {
    let { trackUserProfileEditAction: e } = (0, J.NJ)(),
        t = (0, aQ.A)(),
        r = l.useCallback(() => {
            (e({ action: "PRESS_ADD_WIDGET" }),
                (0, t6.mM)(
                    async () => {
                        let { default: t } = await Promise.all([n.e(546547), n.e(487697), n.e(360545)]).then(
                            n.bind(n, 414904),
                        );
                        return (n) => (0, i.jsx)(t, { ...n, trackUserProfileEditAction: e });
                    },
                    { stackingBehavior: "stack" },
                ));
        }, [e]);
    return (0, i.jsxs)("div", {
        className: oL.wx,
        children: [
            (0, i.jsx)(nD.D, {
                className: oL.DD,
                variant: "body-md/medium",
                color: "text-default",
                children: eB.intl.string(eB.t.OYlggR),
            }),
            (0, i.jsxs)(oR.e, {
                size: "sm",
                wrap: !1,
                children: [
                    (0, i.jsx)(nG.$, {
                        icon: ng.PlusSmallIcon,
                        text: eB.intl.string(eB.t["lBG2s/"]),
                        variant: "secondary",
                        disabled: t,
                        onClick: r,
                    }),
                    (0, i.jsx)(o_.A, { guildId: null, location: "UserProfileWidgetEditingHeader", closeSurface: ld.H }),
                ],
            }),
            t &&
                (0, i.jsx)(eZ.E, {
                    className: oL.p0,
                    variant: "body-xs/normal",
                    color: "text-subtle",
                    tag: "p",
                    role: "status",
                    children: eB.intl.formatToPlainString(eB.t.PnKwcR, { maxWidgets: 10 }),
                }),
        ],
    });
}
var oD = n(192),
    oM = n(704824),
    oG = n(334074),
    oU = n(171891),
    oF = n(478016);
function oW(e) {
    let { user: t, application: n, onDismiss: r } = e,
        { trackUserProfileEditAction: s } = (0, J.NJ)(),
        a = l.useMemo(() => new aJ.R({ applicationId: n.id }), [n.id]),
        o = l.useCallback(
            () =>
                (0, rX.Y5)(a)
                    ? (s({ action: "WIDGET_ADDED", ...a.getProfileEditAnalyticsOptions() }),
                      (0, r1.XA)(tn.jM.WIDGET_ADDED),
                      !0)
                    : ((0, rX.eH)() &&
                          (0, aB.P0)({
                              text: eB.intl.formatToPlainString(eB.t.PnKwcR, { maxWidgets: 10 }),
                              variant: "critical",
                          }),
                      !1),
            [a, s],
        );
    return (0, i.jsx)(az.A, {
        user: t,
        widget: a,
        allowEditing: !1,
        subtle: !0,
        cta: (0, i.jsx)(az.A.Cta, {
            showSuggestedForYou: !0,
            heading: eB.intl.format(eB.t.OIzLCy, { applicationName: n.name }),
            content: eB.intl.format(eB.t.BQySru, { applicationName: n.name }),
            buttons: (0, i.jsxs)(i.Fragment, {
                children: [
                    (0, i.jsx)(nd.m, {
                        text: eB.intl.string(eB.t.WAI6xu),
                        ariaHidden: !0,
                        children: (0, i.jsx)(oU.S, {
                            variant: "secondary",
                            size: "sm",
                            icon: nw.XSmallIcon,
                            "aria-label": eB.intl.string(eB.t.WAI6xu),
                            onClick: () => {
                                r(eW.i.USER_DISMISS);
                            },
                        }),
                    }),
                    (0, i.jsx)(nd.m, {
                        text: eB.intl.string(eB.t["lBG2s/"]),
                        ariaHidden: !0,
                        children: (0, i.jsx)(oU.S, {
                            variant: "primary",
                            size: "sm",
                            icon: oF.CheckmarkSmallIcon,
                            "aria-label": eB.intl.formatToPlainString(eB.t.KfGahB, { applicationName: n.name }),
                            onClick: () => {
                                o() && r(eW.i.TAKE_ACTION);
                            },
                        }),
                    }),
                ],
            }),
        }),
    });
}
function oB() {
    let {
        isLoading: e,
        currentUser: t,
        eligibleApplications: n,
        markAsDismissed: r,
    } = (function () {
        let e = (0, a.yK)([aZ.A], () => aZ.A.getFeaturedApplicationIds());
        l.useEffect(() => {
            (0, aX.Wq)();
        }, []);
        let t = (0, a.bG)([C.default], () => C.default.getCurrentUser()),
            n = (0, ed.A)(e),
            { tokens: i, fetched: r } = (0, oM.j)(e),
            s = (0, a0.A)(t?.id),
            o = null == t || null == e || null == i || !r,
            d = l.useMemo(
                () =>
                    o
                        ? []
                        : n.filter(
                              (e) =>
                                  !(null == e || s.some((t) => t instanceof aJ.R && t.applicationId === e.id)) &&
                                  null != i.find((t) => t.application.id === e.id),
                          ),
                [o, n, i, s],
            ),
            { eligibleToShow: u, markAsDismissed: c } = (0, oG.hj)({
                applications: d,
                dismissibleContent: eT.M.APP_WIDGET_V2_PROFILE_UPSELL_SUGGESTED,
                cooldownConfig: oG.SH,
            }),
            g = l.useMemo(() => d.filter((e) => u.includes(e.id)), [d, u]);
        return o
            ? { isLoading: o, currentUser: t }
            : { isLoading: o, currentUser: t, eligibleApplications: g, markAsDismissed: c };
    })();
    if (e || null == t) return null;
    let s = n[0];
    return null == s ? null : (0, i.jsx)(oW, { user: t, application: s, onDismiss: (e) => r([s.id], e) }, s.id);
}
var oH = n(675816),
    oV = n(575593),
    oz = n(44120),
    oY = n(778705),
    oK = n(87719),
    oq = n(317560),
    oX = n(306984),
    oZ = n(661492);
let o$ = { sentGifts: {} };
function oJ(e, t) {
    return `${e}:${t}`;
}
class oQ extends a.Ay.PersistedStore {
    static displayName = "SentGiftsStore";
    static persistKey = "SentGiftsStore";
    initialize(e) {
        null != e && ((o$ = e), this.cleanupExpiredGifts());
    }
    getState() {
        return o$;
    }
    hasSentGift(e, t) {
        let n = oJ(e, t),
            i = o$.sentGifts[n];
        return !(null == i || new Date(i.expiresAt) < new Date());
    }
    getSentGift(e, t) {
        let n = oJ(e, t),
            i = o$.sentGifts[n];
        return null == i || new Date(i.expiresAt) < new Date() ? null : i;
    }
    cleanupExpiredGifts() {
        let e = new Date();
        for (let [t, n] of Object.entries(o$.sentGifts)) new Date(n.expiresAt) < e && delete o$.sentGifts[t];
    }
}
let o0 = new oQ(S.h, {
    WISHLIST_GIFT_SENT: function (e) {
        let t = oJ(e.skuId, e.recipientId),
            n = new Date(),
            i = new Date(n.getTime() + 1728e5);
        o$.sentGifts[t] = {
            skuId: e.skuId,
            recipientId: e.recipientId,
            sentAt: n.toISOString(),
            expiresAt: i.toISOString(),
        };
    },
});
var o1 = n(88940),
    o6 = n(146423),
    o4 = n(590180),
    o3 = n(301198),
    o2 = n(349031),
    o8 = n(124557),
    o7 = n(471505),
    o5 = n(376932);
function o9(e) {
    return { top: e.iconInset, insetInlineEnd: e.iconInset };
}
function de(e) {
    let { spec: t, sku: n, location: l, onError: r, ...s } = e,
        o = (0, a.bG)([ep.default], () => ep.default.getId()),
        {
            isWishlisted: d,
            isBusy: u,
            isFirstTimeWishlister: c,
            handleToggle: g,
        } = (0, o7.G)({ userId: o, sku: n, location: l, onError: r }),
        m = ds();
    return (0, i.jsx)("div", {
        className: o5.U,
        style: o9(t),
        children: (0, i.jsx)(o3._, {
            skuId: n.id,
            productName: n.name,
            size: t.wishlistButtonSize,
            isWishlisted: d,
            isBusy: u,
            isFirstTimeWishlister: c,
            onClick: g,
            tooltipConfig: m,
            ...s,
        }),
    });
}
function dt(e) {
    let { spec: t, sku: n, location: l, onError: r, ...s } = e,
        o = (0, a.bG)([ep.default], () => ep.default.getId()),
        {
            isWishlisted: d,
            isBusy: u,
            isFirstTimeWishlister: c,
            handleToggle: g,
        } = (0, o8.c)({ userId: o, skuId: n.id, location: l, onError: r }),
        m = ds();
    return (0, i.jsx)("div", {
        className: o5.U,
        style: o9(t),
        children: (0, i.jsx)(o3._, {
            skuId: n.id,
            productName: n.name,
            size: t.wishlistButtonSize,
            isWishlisted: d,
            isBusy: u,
            isFirstTimeWishlister: c,
            onClick: g,
            tooltipConfig: m,
            ...s,
        }),
    });
}
function dn(e) {
    let { spec: t, sku: n, location: l, onError: r, ...s } = e,
        o = (0, a.bG)([ep.default], () => ep.default.getId()),
        {
            isWishlisted: d,
            isBusy: u,
            isFirstTimeWishlister: c,
            handleToggle: g,
        } = (0, o8.c)({ userId: o, skuId: n.id, location: l, onError: r }),
        m = ds();
    return (0, i.jsx)("div", {
        className: o5.U,
        style: o9(t),
        children: (0, i.jsx)(o3._, {
            skuId: n.id,
            productName: n.name,
            size: t.wishlistButtonSize,
            isWishlisted: d,
            isBusy: u,
            isFirstTimeWishlister: c,
            onClick: g,
            tooltipConfig: m,
            ...s,
        }),
    });
}
function di(e) {
    let { spec: t, product: n, location: l, onError: r, ...s } = e,
        o = (0, a.bG)([ep.default], () => ep.default.getId()),
        {
            isWishlisted: d,
            isBusy: u,
            isFirstTimeWishlister: c,
            handleToggle: g,
            specificProductOrVariant: m,
            isPurchased: f,
        } = (0, o2.z)({ userId: o, product: n, location: l, onError: r }),
        p = (0, oZ.q)(m),
        h = f && !d,
        x = !p || h,
        A = ds(p && h ? eB.intl.string(eB.t.nKA6v8) : void 0);
    return (0, i.jsx)("div", {
        className: o5.U,
        style: o9(t),
        children: (0, i.jsx)(o3._, {
            skuId: m.skuId,
            productName: m.name,
            size: t.wishlistButtonSize,
            disabled: x,
            isWishlisted: d,
            isBusy: u,
            isFirstTimeWishlister: c,
            onClick: g,
            tooltipConfig: A,
            ...s,
        }),
    });
}
function dl(e) {
    let { sku: t, isCardHovered: n, ...l } = e,
        r = (0, a.bG)([o4.A], () => o4.A.getProduct(t.id));
    switch (t.productLine) {
        case P.EZt.SOCIAL_LAYER_GAME_ITEM:
            return (0, i.jsx)(de, { sku: t, isVisuallyHidden: !n, ...l });
        case P.EZt.COLLECTIBLES:
            if (null == r) return (0, i.jsx)(dt, { sku: t, isVisuallyHidden: !n, ...l });
            return (0, i.jsx)(di, { product: r, isVisuallyHidden: !n, ...l });
        case P.EZt.PREMIUM:
            return (0, i.jsx)(dn, { sku: t, isVisuallyHidden: !n, ...l });
        default:
            return null;
    }
}
function dr(e) {
    let { location: t, ...n } = e;
    return (0, i.jsx)(dl, { location: t, ...n });
}
function ds(e) {
    return l.useMemo(
        () => ({
            firstTimeBody: eB.intl.string(eB.t["5B3F2W"]),
            add: eB.intl.string(eB.t.Hcgz2S),
            remove: eB.intl.string(eB.t["19b82d"]),
            disabled: e,
        }),
        [e],
    );
}
var da = n(460442),
    dd = n(662349),
    du = n(802290),
    dc = n(479026),
    dg = n(636374),
    dm = n(699976),
    df = n(181554),
    dp = n(880465);
let dh = dm.Z.SIZE_133;
function dx(e) {
    var t;
    let n,
        {
            item: r,
            wishlistOwner: a,
            guildId: o,
            currentUser: d,
            style: u,
            isDragging: c,
            dragHandle: g,
            skuPreviewStyle: m,
            skuPreviewHoverStyle: f,
            skuAssetHoverClassName: p,
            isHoveringOrFocusing: h,
            setIsHoveringOrFocusing: x,
            onDetailsClick: A,
            onPurchaseClick: I,
            wishlistId: v,
            isItemOwned: j,
            cardBackdrop: b,
            isNew: y,
            onClick: C,
            showShopUnpublishLabel: E,
        } = e,
        S = l.useRef(null),
        N = l.useId(),
        k = (0, o1.A)(E ? r.shopUnpublishedAt : void 0),
        P = l.useRef(x);
    (l.useEffect(() => {
        P.current = x;
    }, [x]),
        l.useEffect(() => {
            let e = S.current;
            if (null != e)
                return (
                    e.addEventListener("focusin", t),
                    () => {
                        e.removeEventListener("focusin", t);
                    }
                );
            function t() {
                P.current(!1);
            }
        }, []));
    let { trackUserProfileWishlistAction: T } = (0, J.NJ)(),
        O = l.useCallback(() => {
            (C?.(),
                null != v &&
                    (T({
                        wishlistId: v,
                        action: tn.Mq.WISHLIST_ITEM_CLICKED,
                        skuId: r.sku.id,
                        productLines: new Set([r.sku.productLine]),
                    }),
                    A()));
        }, [A, r.sku, v, T, C]),
        R = l.useCallback(() => {
            (C?.(),
                null != v &&
                    (T({
                        wishlistId: v,
                        action: tn.Mq.WISHLIST_ITEM_CLICKED,
                        skuId: r.sku.id,
                        productLines: new Set([r.sku.productLine]),
                    }),
                    I()));
        }, [I, r.sku, v, T, C]),
        _ = l.useCallback(() => {
            ((0, r1.XA)(tn.jM.SOMETHING_WENT_WRONG), nq.O.announce(eB.intl.string(eB.t.F8FvUy)));
        }, []),
        L = null != g ? (0, i.jsx)("div", { ref: S, className: df.BU, children: g }) : null,
        {
            onBodyClick: w,
            onOverlayClick: D,
            showOverlayButton: M,
            routesToGift: G,
            label: U,
            icon: F,
        } = (0, dg.P)({ wishlistOwner: a, isOwned: j, onDetailsClick: O, onPurchaseClick: R }),
        W = h && M;
    return (0, i.jsxs)("div", {
        className: df.kL,
        children: [
            (0, i.jsxs)(o6.A, {
                sku: r.sku,
                user: a,
                guildId: o,
                spec: dh,
                cardStyle: s()(df.Nr, u),
                skuPreviewStyle: s()(df.ev, { [df.go]: j && !h }, m, W ? f : void 0),
                skuAssetClassName: W ? p : void 0,
                disableHoverOrFocus: c,
                onHoverOrFocusChange: x,
                onClick: w,
                "aria-label":
                    ((t = r.sku),
                    (n = G ? (0, oZ.T)(t) : eB.intl.formatToPlainString(eB.t.ZBB4Ty, { productName: (0, oZ.T)(t) })),
                    !0 === y ? eB.intl.formatToPlainString(eB.t.s9RZ1r, { label: n }) : n),
                "aria-describedby": null != k ? N : void 0,
                topLeftContent: null != k ? (0, i.jsx)(du.A, { id: N, countdown: k, variant: "profile" }) : void 0,
                children: [
                    !0 === y && (0, i.jsx)(sb.N, { className: df.Pf }),
                    b,
                    M && (0, i.jsx)(dd.A, { spec: dh, onClick: D, isHoveringOrFocusing: h, label: U, icon: F }),
                    j && (0, i.jsx)(da.gS, { isHoveringOrFocusing: h }),
                    a.id === d.id &&
                        null != v &&
                        (0, i.jsx)(dr, {
                            sku: r.sku,
                            isCardHovered: h,
                            spec: dh,
                            onError: _,
                            location: "UserProfileWishlistItemCardBase",
                        }),
                ],
            }),
            L,
        ],
    });
}
function dA(e) {
    let { item: t, isItemOwned: n, wishlistOwner: r, currentUser: s, analyticsLocations: a, ...o } = e,
        d = l.useCallback(() => {
            (0, oq.R)({
                skuId: t.sku.id,
                applicationId: t.sku.applicationId,
                isStorefront: !1,
                giftRecipient: r,
                giftingOrigin: lm.vQ.USER_PROFILE_WISHLIST,
                analyticsLocations: a,
            });
        }, [t.sku.id, t.sku.applicationId, r, a]),
        u = l.useCallback(() => {
            let e = r.id === s.id;
            (0, oX.a)(
                t.sku,
                { isGift: !e, giftRecipient: r, giftingOrigin: lm.vQ.USER_PROFILE_WISHLIST },
                { analyticsLocations: [...a, j.A.SLAYER_STOREFRONT_WISHLIST_ITEM_CARD_GIFT_BUTTON] },
            );
        }, [t.sku, r, s.id, a]);
    return (0, i.jsx)(dx, {
        item: t,
        wishlistOwner: r,
        isItemOwned: n,
        onDetailsClick: d,
        onPurchaseClick: u,
        analyticsLocations: a,
        currentUser: s,
        ...o,
    });
}
function dI(e) {
    let {
            item: t,
            wishlistOwner: n,
            isItemOwned: r,
            analyticsLocations: a,
            currentUser: o,
            isHoveringOrFocusing: d,
            ...u
        } = e,
        c = (0, dc.e)({
            sku: t.sku,
            giftRecipient: n,
            giftingOrigin: lm.vQ.USER_PROFILE_WISHLIST,
            analyticsLocations: a,
        }),
        g = l.useMemo(
            () => () => {
                let e = n.id === o.id;
                (0, oz.A)({
                    skuId: t.sku.id,
                    isGift: !e,
                    giftingOrigin: lm.vQ.USER_PROFILE_WISHLIST,
                    analyticsLocations: a ?? [],
                    giftRecipient: n,
                });
            },
            [t.sku, n, o.id, a],
        ),
        m = t.sku.tenantMetadata?.collectibles?.type,
        f = m === oV.R.AVATAR_DECORATION || m === oV.R.PROFILE_FRAME;
    return (0, i.jsx)(dx, {
        item: t,
        wishlistOwner: n,
        isItemOwned: r,
        currentUser: o,
        onDetailsClick: c,
        onPurchaseClick: g,
        isHoveringOrFocusing: d,
        skuPreviewHoverStyle: s()({ [df.mn]: f }),
        analyticsLocations: a,
        ...u,
    });
}
function dv(e) {
    let {
            item: t,
            isItemOwned: n,
            wishlistOwner: r,
            currentUser: s,
            analyticsLocations: a,
            isHoveringOrFocusing: o,
            ...d
        } = e,
        u = l.useCallback(() => {
            if (n) return void (0, oK.x)(ld.M);
            let e = r.id === s.id,
                i = t.skuId;
            (0, oY.A)({
                isGift: !e,
                giftRecipient: r,
                giftingOrigin: lm.vQ.USER_PROFILE_WISHLIST,
                subscriptionTier: i,
                analyticsLocations: a,
            });
        }, [n, t.skuId, r, s.id, a]);
    return (0, i.jsx)(dx, {
        item: t,
        wishlistOwner: r,
        isItemOwned: n,
        currentUser: s,
        onDetailsClick: u,
        onPurchaseClick: u,
        isHoveringOrFocusing: o,
        skuPreviewStyle: dp.MO,
        skuAssetHoverClassName: dp.iR,
        analyticsLocations: a,
        ...d,
    });
}
function dj(e) {
    let { item: t, wishlistOwner: n, wishlistId: r, analyticsLocations: s, ...o } = e,
        { analyticsLocations: d } = (0, b.Ay)(
            ...(s ?? []),
            t.sku?.productLine === P.EZt.SOCIAL_LAYER_GAME_ITEM ? j.A.SLAYER_STOREFRONT_WISHLIST_ITEM_CARD : [],
        ),
        u = (0, a.bG)([C.default], () => C.default.getCurrentUser()),
        [c, g] = l.useState(!1),
        m = (0, a.bG)([o0], () => o0.hasSentGift(t.skuId, n.id), [n, t.skuId]),
        f = l.useMemo(
            () => t.skuProductLine !== P.EZt.PREMIUM && (!0 === t.isOwned || m),
            [t.isOwned, t.skuProductLine, m],
        );
    if (null == t.sku || null == u) return null;
    switch (t.sku.productLine) {
        case P.EZt.SOCIAL_LAYER_GAME_ITEM:
            return (0, i.jsx)(dA, {
                item: t,
                analyticsLocations: d,
                isHoveringOrFocusing: c,
                setIsHoveringOrFocusing: g,
                currentUser: u,
                isItemOwned: f,
                wishlistOwner: n,
                wishlistId: r,
                ...o,
            });
        case P.EZt.COLLECTIBLES:
            return (0, i.jsx)(dI, {
                item: t,
                analyticsLocations: d,
                isHoveringOrFocusing: c,
                setIsHoveringOrFocusing: g,
                currentUser: u,
                isItemOwned: f,
                wishlistOwner: n,
                wishlistId: r,
                ...o,
            });
        case P.EZt.PREMIUM:
            return (0, i.jsx)(dv, {
                item: t,
                analyticsLocations: d,
                isHoveringOrFocusing: c,
                setIsHoveringOrFocusing: g,
                currentUser: u,
                isItemOwned: f,
                wishlistOwner: n,
                wishlistId: r,
                ...o,
            });
        default:
            return null;
    }
}
var db = n(788593),
    dy = n(958479),
    dC = n(741934),
    dE = n(623291),
    dS = n(998556);
function dN(e) {
    let { scrollerRef: t } = e,
        {
            isDragging: n,
            item: r,
            sourceClientOffset: s,
        } = (0, oH.V)((e) => ({
            isDragging: e.isDragging(),
            item: e.getItem(),
            sourceClientOffset: e.getSourceClientOffset(),
        })),
        o = (0, a.bG)([C.default], () => C.default.getCurrentUser()),
        d = (0, rk.VU)(),
        u = l.useMemo(
            () =>
                null == o || null == r
                    ? null
                    : (function (e, t) {
                          let { id: n, itemType: l, itemPreviewProps: r } = e;
                          if ("WIDGET" === l && r?.widget != null) {
                              let { widget: e, getWidth: n } = r,
                                  l = n?.() ?? 432;
                              return (0, i.jsx)("div", {
                                  className: dS.dt,
                                  style: { width: l },
                                  children: (0, i.jsx)(dE.u, {
                                      widget: e,
                                      user: t,
                                      allowEditing: !1,
                                      disableInteraction: !0,
                                  }),
                              });
                          }
                          if ("GAME_COVER" === l && r?.gameName != null) {
                              let { imageSrc: e, iconSrc: l, gameName: s, getWidth: a } = r,
                                  o = a?.() ?? 90;
                              return (0, i.jsx)("div", {
                                  style: { width: o },
                                  children: (0, i.jsx)(db.A, {
                                      className: dS.XJ,
                                      imageSrc: e,
                                      iconSrc: l,
                                      gameName: s,
                                      gameId: n,
                                      userId: t?.id,
                                      disableInteraction: !0,
                                  }),
                              });
                          }
                          if ("GAME_DETAILS_CARD" === l && r?.game != null && r?.widgetType != null) {
                              let { game: e, widgetType: n, getWidth: l } = r,
                                  s = l?.() ?? 400;
                              return (0, i.jsx)("div", {
                                  className: dS.xB,
                                  style: { width: s },
                                  children: (0, i.jsx)(dy.A, {
                                      user: t,
                                      widgetType: n,
                                      game: e,
                                      allowEditing: !1,
                                      disableInteraction: !0,
                                  }),
                              });
                          }
                          if ("WIDGET_CLIP" === l && r?.item != null) {
                              let { item: e, getWidth: t } = r,
                                  n = t?.() ?? 96;
                              return (0, i.jsx)("div", {
                                  className: dS.Zo,
                                  style: { width: n },
                                  children: (0, i.jsx)(dC.A, { item: e, ringSize: "sm" }),
                              });
                          }
                          if ("WISHLIST_ITEM" === l && r?.item != null) {
                              let { item: e } = r;
                              return (0, i.jsx)("div", {
                                  className: dS.Xm,
                                  children: (0, i.jsx)(dj, {
                                      item: e,
                                      wishlistOwner: t,
                                      wishlistId: null,
                                      isDragging: !0,
                                  }),
                              });
                          }
                          return null;
                      })(r, o),
            [r, o],
        ),
        c = l.useRef(null),
        g = l.useCallback(() => {
            if (null == t.current) return;
            let e = t.current.getBoundingClientRect();
            c.current = { x: e.left, y: e.top };
        }, [t]);
    if (
        (l.useEffect(() => {
            if (!n) {
                c.current = null;
                return;
            }
            null == c.current && g();
        }, [n, g]),
        !0 !== n || null == s || null == u)
    )
        return null;
    null == c.current && g();
    let { x: m, y: f } = c.current ?? { x: 0, y: 0 },
        p = s.x - m - 60 * !!d,
        h = s.y - f;
    return (0, i.jsx)("div", { className: dS.kL, style: { transform: `translate3d(${p}px, ${h}px, 0)` }, children: u });
}
var dk = n(638495),
    dP = n(854786),
    dT = n(717421),
    dO = n(367920),
    dR = n(366209);
let d_ = -(0, tA.xI)(h.A.space.PX_24);
function dL(e) {
    let { animate: t, modalKey: n, children: r } = e,
        s = (0, dk.k)(),
        a = (0, t6.Ry)(n, s),
        o = (0, t6.LA)(n, s),
        d = (0, dO.y)(s),
        u = (0, dP.CG)(),
        c = l.useContext(eR.C).reducedMotion.enabled,
        g = u?.transition === x.ip.ENTERING,
        m = null == u || (o && (g || u.transition === x.ip.ENTERED)),
        f = g || u?.isTopModalVisually === !1,
        { opacity: p, offset: h } = (0, dT.z)(
            {
                from: { opacity: 0, offset: d_ },
                to: { opacity: 1, offset: 0 },
                pause: t && a && (!m || d),
                delay: t && f ? 100 : 0,
                config: { duration: c ? 100 : 133 },
            },
            t ? "animate-always" : "animate-never",
        );
    return (0, i.jsx)(ru.animated.div, {
        className: dR.HL,
        style: { opacity: p, transform: c ? "none" : h.to((e) => (0 === e ? "none" : `translateY(${e}px)`)) },
        children: r,
    });
}
var dw = n(151869),
    dD = n(540185);
function dM(e) {
    let t,
        { addableWidgets: n, applicationAffinityData: i, hasClips: l } = e,
        r = [],
        s = new Set();
    function a(e) {
        s.has(e.getUniqueKey()) || (r.push(e), s.add(e.getUniqueKey()));
    }
    function o(e) {
        let t = n.find((t) => t.type === e);
        null != t && a(t);
    }
    function d(e) {
        let t = n.find((t) => (0, aJ.E)(t, e));
        null != t && a(t);
    }
    return (
        ((t = Date.now()),
        i
            .filter((e) => {
                let { isConnected: n, lastPlayedAt: i } = e;
                return n || (null != i && t - i < 7776e6);
            })
            .sort((e, t) => {
                if (e.isConnected !== t.isConnected) return e.isConnected ? -1 : 1;
                let n = t.totalPlayDuration - e.totalPlayDuration;
                return 0 !== n ? n : (t.lastPlayedAt ?? 0) - (e.lastPlayedAt ?? 0);
            })
            .slice(0, 2)
            .map((e) => {
                let { applicationId: t } = e;
                return t;
            })).forEach(d),
        l && o(dD.x.CLIPS_GALLERY),
        o(dD.x.FAVORITE_GAMES),
        o(dD.x.PLAYED_GAMES),
        d("1346069614634864772"),
        o(dD.x.CURRENT_GAMES),
        o(dD.x.WANT_TO_PLAY_GAMES),
        d("1323482066758930452"),
        r.slice(0, 6)
    );
}
var dG = n(885988),
    dU = n(661439),
    dF = n(90165);
function dW(e) {
    let t = (0, a.bG)([aZ.A], () => aZ.A.getFeaturedApplicationIds()),
        n = l.useMemo(() => {
            let n = new Set(t);
            return e
                .filter((e) => e instanceof aJ.R)
                .map((e) => e.applicationId)
                .filter((e) => n.has(e));
        }, [t, e]),
        i = (0, ed.A)(n),
        r = l.useMemo(() => n.map((e, t) => i[t]?.parentId ?? e), [n, i]),
        { tokens: s } = (0, oM.j)(r),
        o = n.length > 0;
    l.useEffect(() => {
        o && (0, dU.X)();
    }, [o]);
    let d = l.useMemo(() => i.map((e) => e?.getCanonicalGameId() ?? null), [i]),
        u = (0, a.yK)([dF.A], () => d.map((e) => (null != e ? dF.A.getGameDuration(e) : 0))),
        c = (0, a.yK)([dF.A], () => d.map((e) => (null != e ? dF.A.getLastPlayedDateTime(e) : null)));
    return l.useMemo(() => {
        let e = new Set(s.map((e) => e.application.id)),
            t = [];
        for (let i = 0; i < n.length; i++)
            t.push({
                applicationId: n[i],
                isConnected: e.has(r[i]),
                totalPlayDuration: u[i] ?? 0,
                lastPlayedAt: c[i] ?? null,
            });
        return t;
    }, [n, r, c, s, u]);
}
var dB = n(224360),
    dH = n(942742),
    dV = n(843393);
function dz(e) {
    return e.getUniqueKey();
}
function dY(e) {
    let { children: t } = e,
        n = (0, dG.A)(),
        r = dW(n),
        s = (0, a.bG)([r$.Ay], () => r$.Ay.hasClips()),
        o = (0, aQ.A)(),
        d = l.useMemo(() => dM({ addableWidgets: n, applicationAffinityData: r, hasClips: s }), [n, r, s]),
        u = !o && d.length >= 2;
    return (0, i.jsxs)(i.Fragment, { children: [u && (0, i.jsx)(dK, { suggestions: d }), t] });
}
function dK(e) {
    let { suggestions: t } = e,
        { trackUserProfileEditAction: n } = (0, J.NJ)(),
        { focusAddedWidget: r } = (0, oD.r)(),
        [a, o] = (0, eF.kn)([eT.M.USER_PROFILE_WIDGET_SUGGESTIONS], { bypassAutoDismiss: !0 }),
        d = l.useCallback(
            (e, t) =>
                (0, i.jsx)(dH.A, {
                    widget: e,
                    size: "small",
                    compact: !0,
                    listItemProps: t,
                    onAddWidget: () => r(e.getUniqueKey()),
                    trackUserProfileEditAction: n,
                }),
            [r, n],
        );
    return a !== eT.M.USER_PROFILE_WIDGET_SUGGESTIONS
        ? null
        : (0, i.jsx)(dB.A, {
              className: s()(dV.uW, dV.G1),
              compactHeader: !0,
              onDismiss: () => o(eW.i.USER_DISMISS),
              children: (0, i.jsx)(dw.A, {
                  items: t,
                  getItemKey: dz,
                  renderItem: d,
                  gap: 8,
                  edgeFade: 80,
                  scrollStep: "item",
                  iconButtonSize: "sm",
                  className: dV.Dk,
                  scrollerClassName: dV.jv,
                  itemClassName: dV.Vs,
                  actionsClassName: dV.o1,
                  maintainFocusOnReorder: !0,
                  "aria-label": eB.intl.string(eB.t["+EIBSA"]),
              }),
          });
}
var dq = n(269507);
function dX(e) {
    let { widgets: t, trackUserProfileEditAction: n } = e;
    return (0, i.jsx)("ul", {
        className: dq.ZW,
        "aria-label": eB.intl.string(eB.t["+EIBSA"]),
        children: t.map((e) =>
            (0, i.jsx)(
                "li",
                { children: (0, i.jsx)(dH.A, { widget: e, size: "small", trackUserProfileEditAction: n }) },
                e.getUniqueKey(),
            ),
        ),
    });
}
function dZ(e) {
    let { trackUserProfileEditAction: t } = e,
        r = (0, dG.A)(),
        s = dW(r),
        o = dM({ addableWidgets: r, applicationAffinityData: s, hasClips: (0, a.bG)([r$.Ay], () => r$.Ay.hasClips()) }),
        d = l.useCallback(() => {
            (t({ action: "PRESS_ADD_WIDGET" }),
                (0, t6.mM)(
                    async () => {
                        let { default: e } = await Promise.all([n.e(546547), n.e(487697), n.e(360545)]).then(
                            n.bind(n, 414904),
                        );
                        return (n) => (0, i.jsx)(e, { ...n, trackUserProfileEditAction: t });
                    },
                    { stackingBehavior: "stack" },
                ));
        }, [t]);
    return (0, i.jsxs)(i.Fragment, {
        children: [
            (0, i.jsx)(dX, { widgets: o, trackUserProfileEditAction: t }),
            (0, i.jsx)(nG.$, { text: eB.intl.string(eB.t["/NKLK5"]), size: "sm", variant: "secondary", onClick: d }),
        ],
    });
}
function d$(e) {
    let { userId: t } = e,
        { trackUserProfileAction: n, trackUserProfileEditAction: r } = (0, J.NJ)(),
        s = l.useRef(!1),
        o = (0, a.bG)([ee.A], () => ee.A.getUserProfile(t)?.fetchError != null, [t]);
    return (
        l.useEffect(() => {
            s.current || o || (n({ action: "VIEW_WIDGETS_EMPTY_STATE" }), (s.current = !0));
        }, [o, n]),
        (0, i.jsxs)(i.Fragment, {
            children: [
                (0, i.jsxs)("div", {
                    className: dq.Ie,
                    children: [
                        (0, i.jsxs)("div", {
                            className: dq.FS,
                            children: [
                                (0, i.jsx)(nD.D, {
                                    variant: "heading-sm/medium",
                                    color: "text-strong",
                                    children: eB.intl.string(eB.t["oqalC+"]),
                                }),
                                (0, i.jsx)(eZ.E, {
                                    variant: "body-sm/normal",
                                    color: "text-default",
                                    children: o ? eB.intl.string(eB.t["+W59o5"]) : eB.intl.string(eB.t.O9SQ1c),
                                }),
                            ],
                        }),
                        !o &&
                            (0, i.jsxs)(i.Fragment, {
                                children: [(0, i.jsx)(oA, {}), (0, i.jsx)(dZ, { trackUserProfileEditAction: r })],
                            }),
                    ],
                }),
                !o && (0, i.jsx)(ov, {}),
            ],
        })
    );
}
function dJ() {
    return (0, i.jsxs)("div", {
        className: dR.mJ,
        children: [
            (0, i.jsx)(aU.CircleInformationIcon, { size: "xs" }),
            (0, i.jsx)(eZ.E, {
                variant: "body-xs/normal",
                color: "text-muted",
                children: eB.intl.string(eB.t["7blcz6"]),
            }),
        ],
    });
}
function dQ(e) {
    let { user: t, guildId: n, channelId: r, modalKey: s } = e,
        o = (0, a0.A)(t.id),
        d = (0, a.bG)([ep.default, rq.A], () => ep.default.getId() === t.id && null !== rq.A.getPendingWidgets(), [
            t.id,
        ]),
        [u, c] = (0, a.yK)(
            [ee.A],
            () => [
                ee.A.isFetchingProfile(t.id) || ee.A.isFetchingProfile(t.id, n),
                ee.A.getUserProfile(t.id)?.fetchEndedAt,
            ],
            [t.id, n],
        ),
        { addedKeys: g, entranceKeys: m } = (function (e) {
            let [t, n] = l.useState(() => ({ ...e, addedKeys: new Set(), entranceKeys: new Set() }));
            if (
                t.userId === e.userId &&
                t.widgets === e.widgets &&
                t.isFetchingProfile === e.isFetchingProfile &&
                t.fetchEndedAt === e.fetchEndedAt &&
                t.isShowingPendingWidgets === e.isShowingPendingWidgets
            )
                return t;
            let i = t.userId === e.userId,
                r = !t.isFetchingProfile && !e.isFetchingProfile && t.fetchEndedAt === e.fetchEndedAt,
                s = t.isShowingPendingWidgets && !e.isShowingPendingWidgets,
                a = i && r && !s,
                o = new Set(t.widgets.map((e) => e.getUniqueKey())),
                d = e.widgets.map((e) => e.getUniqueKey()),
                u = new Set(a ? d.filter((e) => t.addedKeys.has(e) || !o.has(e)) : []),
                c = new Set(d.filter((e) => u.has(e) || (i && t.entranceKeys.has(e))));
            return (n({ ...e, addedKeys: u, entranceKeys: c }), { addedKeys: u, entranceKeys: c });
        })({ userId: t.id, widgets: o, isFetchingProfile: u, fetchEndedAt: c, isShowingPendingWidgets: d }),
        f = (function (e) {
            let { ownerId: t, isFetchingProfile: n } = e,
                i = (0, sC.jq)(),
                r = (0, a.bG)(
                    [ee.A],
                    () => {
                        let e = ee.A.getProfileReadState(t);
                        return null == e ? void 0 : (e[oS.o.WIDGETS] ?? null);
                    },
                    [t],
                ),
                [s, o] = l.useState(void 0);
            null == i || void 0 !== s || (i.enabled && (void 0 === r || n)) || o(i.enabled ? r : null);
            let d = (0, a.bG)(
                    [ee.A],
                    () => (0, ok.EL)(ee.A.getWidgets(t), ee.A.getWidgetUpdatedAt(t), ee.A.getProfileReadState(t)),
                    [t],
                ),
                u = void 0 !== s;
            l.useEffect(() => {
                u && d && !n && (0, oN.G_)(t);
            }, [u, d, n, t]);
            let c = i?.enabled === !0;
            return (0, a.yK)(
                [ee.A],
                () =>
                    c
                        ? (0, ok.QR)(ee.A.getWidgets(t), s)
                              .map((e) => {
                                  let { id: t } = e;
                                  return t;
                              })
                              .filter(ec.Vq)
                        : oP,
                [t, s, c],
            );
        })({ ownerId: t.id, isFetchingProfile: u }),
        p = oT(t.id),
        h = (function () {
            let [e, t] = (0, a.yK)([oy.A], () => [oy.A.ipCountryCode, oy.A.ipCountryCodeRequest]),
                n = (0, oj.Z)();
            return (
                l.useEffect(() => {
                    null == e && null == t && n && (0, aF.xe)();
                }, [e, t, n]),
                "GB" === e && n
            );
        })(),
        x = 0 === o.length && p,
        A = l.useMemo(() => o.filter(rY.fu), [o]),
        I = l.useMemo(() => o.filter((e) => e instanceof aJ.R), [o]);
    function v() {
        let e = o.map((e, l) => {
            let a = e.getUniqueKey(),
                o = (0, i.jsx)(dE.u, { widget: e, user: t, guildId: n, channelId: r, allowEditing: p, index: l }, a);
            return m.has(a) ? (0, i.jsx)(dL, { modalKey: s, animate: g.has(a), children: o }, a) : o;
        });
        return p
            ? (0, i.jsxs)(i.Fragment, {
                  children: [
                      (0, i.jsx)(ow, {}),
                      h && (0, i.jsx)(dJ, {}),
                      (0, i.jsx)(oB, {}),
                      (0, i.jsx)(oA, {}),
                      (0, i.jsx)(dY, { children: e }),
                      (0, i.jsx)(ov, {}),
                  ],
              })
            : e;
    }
    return ((0, oC.Y)(p, A),
    !(function (e, t) {
        let n = l.useMemo(() => t.map((e) => e.applicationId), [t]);
        (0, ed.A)(n);
        let { data: i, refetch: r } = (0, ob.P)(e),
            s = l.useRef(null !== i);
        l.useEffect(() => {
            s.current && ((s.current = !1), r());
        }, [r]);
    })(t.id, I),
    x)
        ? (0, i.jsx)(d$, { userId: t.id })
        : p
          ? (0, i.jsx)(oD.D, { children: v() })
          : (0, i.jsx)(oO.D, { value: f, children: v() });
}
function d0(e) {
    var t;
    let n,
        r,
        { user: o, ...d } = e,
        u = l.useRef(null);
    (0, oE.i)({ containerRef: u });
    let c = ((t = o.id), (n = (0, a.bG)([ep.default], () => ep.default.getId() === t)), (r = r2()), n && null != r);
    return (0, i.jsxs)(s0, {
        "data-scroller": !0,
        scrollerRef: u,
        className: s()(dR.XG, { [dR.az]: c }),
        fade: !0,
        children: [(0, i.jsx)(dN, { scrollerRef: u }), (0, i.jsx)(dQ, { user: o, ...d })],
    });
}
var d1 = n(115560),
    d6 = n(777480),
    d4 = n(952270),
    d3 = n(444927),
    d2 = n(895360),
    d8 = n(521440),
    d7 = n(721932),
    d5 = n(832163),
    d9 = n(501838),
    ue = n(44724),
    ut = n(808247),
    un = n(673843),
    ui = n(855052),
    ul = n(535089),
    ur = n(698253),
    us = n(174947),
    ua = n(840411),
    uo = n(387325),
    ud = n(416415),
    uu = n(451395),
    uc = n(823016),
    ug = n(100741);
function um(e) {
    let { item: t, index: n, wishlistId: l, onReorder: r, children: s } = e,
        { manageFocusOnReorder: a } = (0, uc.r)();
    return (0, i.jsx)(uu.mG, {
        index: n,
        itemId: String(t.skuId),
        listType: String(l),
        itemType: "WISHLIST_ITEM",
        itemPreviewProps: { item: t },
        "aria-label": eB.intl.formatToPlainString(eB.t["7SnyMA"], { positionNumber: n + 1 }),
        onReorder: r,
        onEnd: () => a(String(t.skuId)),
        className: ug.C,
        dropBeforeClassName: ug.A,
        dropAfterClassName: ug.Ze,
        draggingClassName: ug.Id,
        children: (0, i.jsx)("div", { className: ug.An, children: s }),
    });
}
let uf = l.memo(function (e) {
    let {
            item: t,
            index: n,
            profileOwner: r,
            guildId: s,
            showEditingControls: a,
            wishlistId: o,
            isDragging: d,
            onReorder: u,
            isNew: c,
            onClick: g,
            showShopUnpublishLabel: m,
        } = e,
        { registerDragHandleRef: f } = (0, uc.r)(),
        p = l.useCallback(() => {
            g(t.skuId);
        }, [g, t.skuId]),
        h = l.useMemo(
            () =>
                a
                    ? (0, i.jsx)(uu.jV, {
                          buttonRef: f(String(t.skuId)),
                          className: ug.BU,
                          onFocus: (e) => e.stopPropagation(),
                      })
                    : void 0,
            [a, f, t.skuId],
        ),
        x = l.useMemo(
            () =>
                (0, i.jsx)(dj, {
                    item: t,
                    wishlistOwner: r,
                    guildId: s,
                    wishlistId: o,
                    isDragging: d,
                    dragHandle: h,
                    isNew: c,
                    onClick: p,
                    showShopUnpublishLabel: m,
                }),
            [t, r, s, d, h, o, c, p, m],
        );
    return a
        ? (0, i.jsx)("li", {
              children: (0, i.jsx)(um, { item: t, index: n, wishlistId: o, onReorder: u, children: x }),
          })
        : (0, i.jsx)("li", { children: x });
});
function up(e) {
    let { items: t, profileOwner: n, guildId: r, showEditingControls: s, ackedAt: o } = e,
        d = C.default.getCurrentUser(),
        { labelsEnabled: u, reorderEnabled: c } = (0, uo.Zf)("UserProfileModalV2WishlistGrid"),
        g = l.useMemo(() => t.filter(us.xZ).map((e) => e.shopUnpublishedAt), [t]),
        m = (0, o1.N)(g),
        { defaultWishlistId: f } = (0, a.cf)([ee.A], () => ({ defaultWishlistId: ee.A.getFirstWishlistId(n.id) })),
        p = (0, ud.Ay)(t, c && null != d && d.id !== n.id),
        { isDragging: h } = (0, oH.V)((e) => ({ isDragging: e.isDragging() })),
        [x, A] = l.useState([]),
        I = l.useCallback((e) => {
            A((t) => (t.includes(e) ? t : [...t, e]));
        }, []),
        v = l.useCallback(
            (e, t) => {
                if (e === t || null == f || 0 === p.length || e < 0 || e >= p.length || t < 0 || t >= p.length) return;
                let n = sS.A.getWishlist(f);
                if (null == n) return;
                let i = p[e],
                    { newWishlistData: l, previousSkuId: r, nextSkuId: s } = (0, ua.Ap)(n, p, e, t);
                ut.A.reorderWishlistItem(f, i.skuId, { previousSkuId: r, nextSkuId: s, newWishlistData: l });
            },
            [f, p],
        );
    if (null == d || null == f) return null;
    let j = (0, i.jsxs)(i.Fragment, {
        children: [
            m && (0, i.jsx)(uo.m4, { location: "UserProfileModalV2WishlistGrid" }),
            (0, i.jsx)("ul", {
                className: ug.Vg,
                children: p.map((e, t) =>
                    (0, i.jsx)(
                        uf,
                        {
                            item: e,
                            index: t,
                            profileOwner: n,
                            guildId: r,
                            showEditingControls: s,
                            wishlistId: f,
                            isDragging: h,
                            onReorder: v,
                            isNew: (0, ok.f3)(e.addedAt, o) && !x.includes(e.skuId),
                            onClick: I,
                            showShopUnpublishLabel: u,
                        },
                        e.skuId,
                    ),
                ),
            }),
        ],
    });
    return s ? (0, i.jsx)(uc.B, { emptyListFallbackRef: null, children: j }) : j;
}
function uh(e) {
    let t = C.default.getCurrentUser()?.id,
        n = null != t && t !== e.profileOwner.id;
    return (0, i.jsx)(ur.P, { isGifting: n, children: (0, i.jsx)(up, { ...e }) });
}
var ux = n(815021),
    uA = n(299679),
    uI = n(820847);
n(667532);
var uv = n(802494),
    uj = n(172218),
    ub = n(2157),
    uy = n(95817),
    uC = n(74135),
    uE = n(964164);
let uS = dm.Z.SIZE_90;
function uN(e) {
    let {
            sku: t,
            wishlistOwner: n,
            guildId: r,
            style: a,
            skuPreviewStyle: o,
            setIsHoveringOrFocusing: d,
            onClick: u,
            "aria-label": c,
            wishlistId: g,
            children: m,
        } = e,
        { trackUserProfileWishlistAction: f } = (0, J.NJ)(),
        p = (0, uA.Ar)(),
        h = (0, d3.A)(() => (0, d1.A)()),
        { handleVisibilityChange: x } = (0, uy.G)(h),
        A = (0, uj.K)(x, 0.5, p?.surface != null),
        I = l.useCallback(() => {
            (f({
                wishlistId: g,
                action: tn.Mq.WISHLIST_ITEM_CLICKED,
                skuId: t.id,
                productLines: new Set([t.productLine]),
            }),
                p?.surface != null &&
                    np.default.track(P.HAw.WISHLIST_ITEM_CLICKED, {
                        sku_id: t.id,
                        wishlist_id: g,
                        wishlist_owner_id: p.wishlistOwnerId,
                        surface: p.surface,
                        position_in_section: p.positionInSection,
                        item_source: p.itemSource,
                        click_type: "add_to_wishlist",
                        product_line: t.productLine,
                        card_id: h,
                        impression_session_id: p.impressionSessionId,
                        location_stack: p.analyticsLocations,
                    }),
                u());
        }, [u, t.id, t.productLine, f, g, p, h]);
    return (0, i.jsx)("div", {
        ref: A,
        children: (0, i.jsx)(o6.A, {
            sku: t,
            user: n,
            guildId: r,
            spec: uS,
            cardStyle: s()(uE.Nr, a),
            skuPreviewStyle: s()(uE.ev, o),
            onHoverOrFocusChange: d,
            onClick: I,
            "aria-label": c,
            children: m,
        }),
    });
}
function uk(e) {
    let {
            sku: t,
            analyticsLocations: n,
            isHoveringOrFocusing: r,
            handleOpenUserProfileModal: a,
            skuPreviewStyle: o,
            wishlistOwner: d,
            onAddSuccess: u,
            promotion: c,
            ...g
        } = e,
        [m, f] = l.useState(!1),
        p = l.useCallback(async () => {
            if (!m) {
                f(!0);
                try {
                    (await ut.A.addSkuToWishlist(t.id, n), u?.(), a?.({ tabSection: tn.RP.WISHLIST }));
                } catch (e) {
                    ((0, aB.P0)({ text: eB.intl.string(eB.t.F8FvUy), variant: "critical" }),
                        nq.O.announce(eB.intl.string(eB.t.F8FvUy)));
                } finally {
                    f(!1);
                }
            }
        }, [t, n, m, a, u]),
        h = l.useMemo(() => s()({ [uE.zW]: r || m }, o), [r, m, o]);
    return (0, i.jsxs)(uN, {
        "aria-label": eB.intl.formatToPlainString(eB.t.xRjJBe, { productName: (0, oZ.T)(t) }),
        sku: t,
        wishlistOwner: d,
        skuPreviewStyle: h,
        onClick: p,
        isHoveringOrFocusing: r,
        ...g,
        children: [(0, i.jsx)(da.oU, { isHoveringOrFocusing: r, loading: m }), !r && !m && c],
    });
}
function uP(e) {
    let { sku: t, analyticsLocations: n, ...l } = e,
        { analyticsLocations: r } = (0, b.Ay)(...(n ?? []), j.A.SLAYER_STOREFRONT_WISHLIST_ITEM_CARD),
        s = (0, ub.D)({ surface: "sku_purchase_badge", applicationId: t.applicationId, skuId: t.id });
    return (0, i.jsx)(uk, {
        sku: t,
        analyticsLocations: r,
        promotion: null != s ? (0, i.jsx)(uC.s, { spec: uS, icon: s.Icon, tooltipText: s.tooltip }) : null,
        ...l,
    });
}
function uT(e) {
    let { sku: t, ...n } = e,
        r = l.useMemo(() => {
            switch (t?.tenantMetadata?.collectibles?.type) {
                case oV.R.PROFILE_EFFECT:
                case oV.R.NAMEPLATE:
                case oV.R.BUNDLE:
                case oV.R.PROFILE_FRAME:
                    return;
                case oV.R.AVATAR_DECORATION:
                    return uE.ML;
                default:
                    return s()(uE.ML, uE.ZY);
            }
        }, [t?.tenantMetadata?.collectibles?.type]);
    return (0, i.jsx)(uk, { sku: t, skuPreviewStyle: r, ...n });
}
function uO(e) {
    let { sku: t, ...n } = e;
    return (0, i.jsx)(uk, { sku: t, skuPreviewStyle: dp.MO, ...n });
}
function uR(e) {
    let { sku: t, ...n } = e,
        [r, s] = l.useState(!1);
    switch (t.productLine) {
        case P.EZt.SOCIAL_LAYER_GAME_ITEM:
            return (0, i.jsx)(uP, { sku: t, isHoveringOrFocusing: r, setIsHoveringOrFocusing: s, ...n });
        case P.EZt.COLLECTIBLES:
            return (0, i.jsx)(uT, { sku: t, isHoveringOrFocusing: r, setIsHoveringOrFocusing: s, ...n });
        case P.EZt.PREMIUM:
            return (0, i.jsx)(uO, { sku: t, isHoveringOrFocusing: r, setIsHoveringOrFocusing: s, ...n });
        default:
            return null;
    }
}
var u_ = n(609965);
function uL(e) {
    let { wishlist: t, guildId: n, handleOpenUserProfileModal: l, analyticsLocations: r, className: o, items: d } = e,
        u = (0, a.bG)([C.default], () => C.default.getUser(t?.userId));
    return (0, i.jsx)("ul", {
        className: s()(u_.Vg, o),
        children: d.map((e, s) => {
            let { sku: a, itemSource: o } = e;
            return (0, i.jsx)(
                uA.dB,
                {
                    newValue: { positionInSection: s, skuId: a.id, itemSource: o, productLine: a.productLine },
                    children: (0, i.jsx)(uR, {
                        sku: a,
                        wishlistId: t?.id,
                        wishlistOwner: u,
                        guildId: n,
                        handleOpenUserProfileModal: l,
                        analyticsLocations: r,
                    }),
                },
                a.id,
            );
        }),
    });
}
var uw = n(927813);
let uD = 90 * uw.A.Millis.DAY,
    uM = 90 * uw.A.Millis.DAY;
var uG = n(469364);
function uU(e) {
    let {
            user: t,
            guildId: n,
            wishlist: r,
            hasFetchedWishlist: s = !1,
            analyticsLocations: o,
            impressionSessionId: d,
            className: u,
        } = e,
        {
            isVisible: c,
            isDismissible: g,
            markAsDismissed: m,
        } = (function (e) {
            let { userId: t, wishlist: n, hasFetchedWishlist: i } = e,
                r = (n?.items.length ?? 0) >= 3,
                [s, o] = l.useState(!1);
            !i || r || s || o(!0);
            let d = (0, a.bG)(
                    [ee.A],
                    () => (null != n ? new Date(ee.A.getWishlistSettings(t, n.id)?.updated_at ?? 0).valueOf() : 0),
                    [n, t],
                ),
                [u, c] = (0, eF.Wl)(
                    eT.M.USER_PROFILE_WISHLIST_RECOMMENDATIONS,
                    { showAfterTimestamp: d + uM, cooldownDurationMs: uD },
                    void 0,
                    !0,
                ),
                g = u === eT.M.USER_PROFILE_WISHLIST_RECOMMENDATIONS;
            return {
                isVisible: i && (g || s || !r),
                isDismissible: r,
                markAsDismissed: l.useCallback(() => {
                    (o(!1), c(eW.i.USER_DISMISS));
                }, [c]),
            };
        })({ userId: t.id, wishlist: r, hasFetchedWishlist: s });
    return c
        ? (0, i.jsx)(uF, {
              user: t,
              guildId: n,
              wishlist: r,
              analyticsLocations: o,
              impressionSessionId: d,
              className: u,
              isDismissible: g,
              markAsDismissed: m,
          })
        : null;
}
function uF(e) {
    let {
            user: t,
            guildId: n,
            wishlist: r,
            analyticsLocations: a,
            impressionSessionId: o,
            className: d,
            isDismissible: u,
            markAsDismissed: c,
        } = e,
        { items: g } = (function (e) {
            let {
                    userId: t,
                    wishlist: n,
                    numWishlistItemsToRecommend: i,
                    maxWishlistItemsToShow: r = i,
                    source: s,
                } = e,
                { recommendations: a, status: o } = (0, uv.Ul)({ userId: t, numItems: i, source: s }),
                d = l.useMemo(() => new Set(n?.items.map((e) => e.skuId) ?? []), [n]),
                u = "success" === o && !d.has(lm.pe.TIER_2);
            return {
                items: l.useMemo(() => {
                    let e = a.filter((e) => !d.has(e.id)).map((e) => ({ sku: e, itemSource: "recommendation" }));
                    return (u && e.unshift({ sku: (0, ua.rI)(), itemSource: "takeover" }), e.slice(0, r));
                }, [a, d, u, r]),
                status: o,
            };
        })({
            userId: t.id,
            wishlist: r,
            numWishlistItemsToRecommend: 15,
            maxWishlistItemsToShow: 8,
            source: uI.B.USER_PROFILE,
        });
    return 0 === g.length
        ? null
        : (0, i.jsxs)("div", {
              className: s()(uG.kL, d),
              children: [
                  (0, i.jsxs)("div", {
                      className: uG.wx,
                      children: [
                          (0, i.jsx)(eZ.E, {
                              variant: "body-xs/normal",
                              color: "text-subtle",
                              children: eB.intl.string(eB.t["+GB8Kt"]),
                          }),
                          u &&
                              (0, i.jsx)("div", {
                                  className: uG.b,
                                  children: (0, i.jsx)(ux.J, { size: "xs", onClick: c }),
                              }),
                      ],
                  }),
                  (0, i.jsx)(uA.dB, {
                      newValue: {
                          impressionSessionId: o,
                          surface: "user_profile_wishlist_suggestions_grid",
                          wishlistOwnerId: t.id,
                          wishlistId: r?.id,
                          analyticsLocations: a,
                      },
                      children: (0, i.jsx)(uL, {
                          items: g,
                          guildId: n,
                          wishlist: r,
                          className: s()(uG.Vg, uG.e6),
                          analyticsLocations: a,
                      }),
                  }),
              ],
          });
}
var uW = n(165862),
    uB = n(431194);
function uH(e) {
    let {
            title: t,
            variant: n = "secondary",
            handleOpenCollectiblesShop: r,
            handleOpenGameShop: s,
            handleAddNitroToWishlist: a,
            socialLayerStorefrontApplicationIds: o,
        } = e,
        d = l.useRef(null),
        [u, c] = l.useState(!1),
        g = (function (e) {
            let { applications: t, handleOpenGameShop: n } = e;
            return l.useMemo(
                () =>
                    t.filter(ec.Vq).map((e) => {
                        let t = nh.Ay.getApplicationIconURL({ id: e.id, icon: e.icon, size: 20 });
                        return {
                            id: `browse-social-layer-storefront-${e.id}`,
                            label: eB.intl.formatToPlainString(eB.t["HDT/rg"], { applicationName: e.name }),
                            iconLeft:
                                null != t ? () => (0, i.jsx)("img", { className: uB.I, src: t, alt: "" }) : ne.ShopIcon,
                            leadingAccessory:
                                null != t ? { type: "image", src: t } : { type: "icon", icon: ne.ShopIcon },
                            action: () => n?.(e.id),
                        };
                    }),
                [t, n],
            );
        })({ applications: (0, ed.A)(o), handleOpenGameShop: s }),
        m = l.useMemo(
            () =>
                (0, i.jsxs)(tZ.rX, {
                    children: [
                        null != r &&
                            (0, i.jsx)(tZ.Dr, {
                                id: "browse-collectibles-shop",
                                label: eB.intl.string(eB.t["5upuqx"]),
                                iconLeft: ne.ShopIcon,
                                leadingAccessory: { type: "icon", icon: ne.ShopIcon },
                                action: r,
                            }),
                        null != a &&
                            (0, i.jsx)(tZ.Dr, {
                                id: "add-nitro-to-wishlist",
                                label: eB.intl.string(eB.t.lG6a5x),
                                iconLeft: tx.NitroWheelIcon,
                                leadingAccessory: { type: "icon", icon: tx.NitroWheelIcon },
                                action: a,
                            }),
                        null != s &&
                            g.map((e) => {
                                let { id: t, label: n, iconLeft: l, leadingAccessory: r, action: s } = e;
                                return (0, i.jsx)(
                                    tZ.Dr,
                                    { id: t, label: n, iconLeft: l, leadingAccessory: r, action: s },
                                    t,
                                );
                            }),
                    ],
                }),
            [r, s, a, g],
        );
    return (0, i.jsx)(n2.Y, {
        targetElementRef: d,
        position: "bottom",
        onRequestOpen: () => c(!0),
        onRequestClose: () => c(!1),
        renderPopout: (e) => {
            let { closePopout: t } = e;
            return (0, i.jsx)(uW.W, {
                "data-menu-migrated": !0,
                navId: "wishlist-overflow-menu",
                onSelect: void 0,
                onClose: t,
                "aria-label": eB.intl.string(eB.t.GdNkvG),
                children: m,
            });
        },
        children: (e) =>
            (0, i.jsx)(nG.$, {
                buttonRef: d,
                variant: n,
                size: "sm",
                icon: u ? nw.XSmallIcon : l_.ChevronSmallDownIcon,
                iconPosition: "end",
                text: t,
                ...e,
            }),
    });
}
var uV = n(365199);
let uz = eV.A.getArticleURL(P.MVz.CUSTOM_PROFILES_WISHLIST);
function uY(e) {
    let { isOwner: t, isWishlistPublic: n, onToggleVisibility: r } = e,
        s = l.useRef(null),
        { analyticsLocations: a } = (0, b.Ay)(j.A.USER_PROFILE_WISHLIST),
        o = l.useMemo(
            () =>
                t
                    ? (0, i.jsxs)(tZ.rX, {
                          children: [
                              (0, i.jsx)(tZ.fP, {
                                  id: "wishlist-privacy-setting",
                                  label: eB.intl.string(eB.t.b2nFyA),
                                  subtext: eB.intl.string(eB.t.dw58pE),
                                  checked: n,
                                  action: r,
                              }),
                              (0, i.jsx)(tZ.bX, {}),
                              (0, i.jsx)(tZ.Dr, {
                                  id: "wishlist-privacy-setting2",
                                  label: eB.intl.string(eB.t.hvVgAZ),
                                  icon: nc.LinkExternalSmallIcon,
                                  trailingIndicator: { type: "icon", icon: nc.LinkExternalSmallIcon },
                                  action: () => window.open(uz),
                              }),
                          ],
                      })
                    : null,
            [t, n, r],
        );
    return null == o
        ? null
        : (0, i.jsx)(b.f5, {
              value: a,
              children: (0, i.jsx)(n2.Y, {
                  targetElementRef: s,
                  renderPopout: (e) => {
                      let { closePopout: t } = e;
                      return (0, i.jsx)(uW.W, {
                          "data-menu-migrated": !0,
                          navId: "wishlist-overflow-menu",
                          onSelect: void 0,
                          onClose: t,
                          "aria-label": eB.intl.string(eB.t.GdNkvG),
                          children: o,
                      });
                  },
                  children: (e) =>
                      (0, i.jsx)(t2.q3, {
                          buttonRef: s,
                          icon: uV.MoreHorizontalIcon,
                          tooltipText: eB.intl.string(eB.t["UKOtz+"]),
                          action: "PRESS_OPTIONS",
                          ...e,
                      }),
              }),
          });
}
var uK = n(526725);
function uq(e) {
    let { socialLayerStorefrontApplicationIds: t, handleOpenShop: n, handleOpenGameShop: l } = e;
    return t.length > 0
        ? (0, i.jsx)(uH, {
              title: eB.intl.string(eB.t["i/yzHs"]),
              handleOpenCollectiblesShop: n,
              handleOpenGameShop: l,
              socialLayerStorefrontApplicationIds: t,
          })
        : (0, i.jsx)(nG.$, {
              variant: "secondary",
              size: "sm",
              icon: ne.ShopIcon,
              text: eB.intl.string(eB.t["i/yzHs"]),
              onClick: n,
          });
}
function uX(e) {
    let {
        showEditingControls: t,
        socialLayerStorefrontApplicationIds: n,
        isWishlistPublic: l,
        handleOpenShop: r,
        handleOpenGameShop: s,
        handleAddNitroToWishlist: a,
        handleToggleWishlistVisibility: o,
    } = e;
    return (0, i.jsxs)("div", {
        className: uK.$s,
        children: [
            t &&
                (n.length > 0 || null != a
                    ? (0, i.jsx)(uH, {
                          title: eB.intl.string(eB.t.SDUwM0),
                          handleOpenCollectiblesShop: r,
                          handleOpenGameShop: n.length > 0 ? s : void 0,
                          handleAddNitroToWishlist: a,
                          socialLayerStorefrontApplicationIds: n,
                      })
                    : (0, i.jsx)(nG.$, {
                          variant: "secondary",
                          size: "sm",
                          icon: ng.PlusSmallIcon,
                          text: eB.intl.string(eB.t.SDUwM0),
                          onClick: r,
                      })),
            (0, i.jsx)(uY, { isOwner: !0, isWishlistPublic: l, onToggleVisibility: o }),
        ],
    });
}
function uZ(e) {
    let { application: t, handleOpenGameShop: n, handleOpenGameShopMouseDown: r } = e,
        s = l.useCallback(() => {
            n(t.id);
        }, [t, n]),
        a = l.useCallback(() => {
            r(t.id);
        }, [t, r]);
    return (0, i.jsx)(nG.$, {
        variant: "primary",
        size: "sm",
        icon: ne.ShopIcon,
        text: eB.intl.formatToPlainString(eB.t["HDT/rg"], { applicationName: t.name }),
        onClick: s,
        onMouseDown: a,
    });
}
function u$(e) {
    let {
            showEditingControls: t,
            socialLayerStorefrontApplicationIds: n,
            handleOpenShop: r,
            handleOpenGameShop: s,
            handleOpenGameShopMouseDown: a,
        } = e,
        o = (0, ef.Us)() === P.BRT.OVERLAY,
        d = (0, ed.A)(n),
        u = l.useMemo(() => {
            if (o || 0 === n.length) return null;
            let e = d.reduce((e, t) => (null == t || (e[t.id] = t), e), {});
            if (1 === n.length) {
                let t = e[n[0]];
                return null == t
                    ? null
                    : (0, i.jsx)(uZ, { application: t, handleOpenGameShop: s, handleOpenGameShopMouseDown: a });
            }
            return (0, i.jsx)(uH, {
                title: eB.intl.string(eB.t.FkjcWY),
                variant: "primary",
                handleOpenGameShop: s,
                socialLayerStorefrontApplicationIds: n,
            });
        }, [o, n, s, d, a]);
    return (0, i.jsxs)("div", {
        className: uK.y7,
        children: [
            (0, i.jsxs)("div", {
                className: uK.q6,
                children: [
                    (0, i.jsx)(nD.D, {
                        variant: "heading-sm/medium",
                        color: "text-strong",
                        children: eB.intl.string(eB.t.HGnLLT),
                    }),
                    (0, i.jsx)(eZ.E, {
                        variant: "body-sm/normal",
                        color: "text-default",
                        children: eB.intl.string(eB.t["/X1ny6"]),
                    }),
                ],
            }),
            (t || null != u) &&
                (0, i.jsxs)(oR.e, {
                    size: "sm",
                    children: [
                        t &&
                            (0, i.jsx)(nG.$, {
                                variant: "primary",
                                size: "sm",
                                icon: ne.ShopIcon,
                                text: eB.intl.string(eB.t.ZbS4QB),
                                onClick: r,
                            }),
                        u,
                    ],
                }),
        ],
    });
}
function uJ(e) {
    let {
            isOwner: t,
            showEditingControls: n,
            profileOwner: r,
            wishlist: s,
            socialLayerStorefrontApplicationIds: o,
            handleOpenShop: d,
            handleOpenGameShop: u,
            handleAddNitroToWishlist: c,
        } = e,
        g = s.id,
        m = (0, a.bG)([ee.A], () => ee.A.getWishlistSettings(r.id, g)),
        { trackUserProfileWishlistAction: f } = (0, J.NJ)(),
        p = !1 === r.nsfwAllowed,
        [h, x] = l.useState(!0);
    l.useEffect(() => {
        m?.visibility != null && x(m.visibility === d6.a.PUBLIC);
    }, [m?.visibility]);
    let A = l.useCallback(
            (e) => {
                let { wishlistId: t, action: n, productLines: i } = e;
                null != t && f({ wishlistId: t, action: n, productLines: i });
            },
            [f],
        ),
        I = (0, ul.A)({ wishlistId: g, onAction: A, productLines: null != s ? (0, ui.y9)(s) : null }),
        v = l.useCallback(() => {
            if (null == g) return;
            let e = h ? d6.a.PRIVATE : d6.a.PUBLIC;
            (x(!h),
                ut.A.updateWishlistVisibility(g, e),
                f({
                    wishlistId: g,
                    action: h ? tn.Mq.WISHLIST_TOGGLE_PRIVATE : tn.Mq.WISHLIST_TOGGLE_PUBLIC,
                    productLines: null != s ? (0, ui.y9)(s) : void 0,
                }));
        }, [g, h, f, s]);
    return (0, i.jsxs)(i.Fragment, {
        children: [
            !h &&
                (0, i.jsxs)("div", {
                    className: uK.lm,
                    children: [
                        (0, i.jsx)(d4.EyeSlashIcon, { size: "custom", width: 16, height: 16 }),
                        (0, i.jsx)(eZ.E, {
                            variant: "body-xs/normal",
                            color: "text-subtle",
                            children: eB.intl.string(eB.t.RX7D9h),
                        }),
                    ],
                }),
            h &&
                p &&
                (0, i.jsxs)("div", {
                    className: uK.lm,
                    children: [
                        (0, i.jsx)(aU.CircleInformationIcon, { size: "custom", width: 16, height: 16 }),
                        (0, i.jsx)(eZ.E, {
                            variant: "body-xs/normal",
                            color: "text-subtle",
                            children: eB.intl.string(eB.t.d78ChW),
                        }),
                    ],
                }),
            (0, i.jsxs)("div", {
                ref: I,
                className: uK.U1,
                children: [
                    (0, i.jsx)(eZ.E, {
                        variant: "body-xs/semibold",
                        color: "text-subtle",
                        children: eB.intl.format(eB.t.r6Y1Lg, { count: s.items.length }),
                    }),
                    t
                        ? (0, i.jsx)(uX, {
                              showEditingControls: n,
                              socialLayerStorefrontApplicationIds: o,
                              isWishlistPublic: h,
                              handleOpenShop: d,
                              handleOpenGameShop: u,
                              handleAddNitroToWishlist: c,
                              handleToggleWishlistVisibility: v,
                          })
                        : (0, i.jsx)(uq, {
                              socialLayerStorefrontApplicationIds: o,
                              handleOpenShop: d,
                              handleOpenGameShop: u,
                          }),
                ],
            }),
        ],
    });
}
function uQ(e) {
    let { profileOwner: t, guildId: n } = e,
        r = l.useRef(null);
    (0, oE.i)({ containerRef: r, itemType: "WISHLIST_ITEM" });
    let { wishlistId: o, currentUser: d } = (0, a.cf)([ee.A, C.default], () => ({
            wishlistId: ee.A.getFirstWishlistId(t.id),
            currentUser: C.default.getCurrentUser(),
        })),
        { analyticsLocations: u } = (0, b.Ay)(),
        c = (function (e) {
            let { ownerId: t, wishlistId: n, isVisible: i = !0 } = e,
                r = (0, sy.bq)(),
                s = (0, a.bG)(
                    [ee.A],
                    () => (null != t ? ee.A.getProfileReadStateSectionAckedAt(t, oS.o.WISHLIST) : null),
                    [t],
                ),
                [o, d] = l.useState(void 0);
            (i || void 0 === o || d(void 0), i && null != t && null != r && void 0 === o && d(r.enabled ? s : null));
            let u = (0, a.bG)([sS.A, ee.A], () => null != t && (0, oN.Yf)(t, n), [t, n]),
                c = void 0 !== o;
            return (
                l.useEffect(() => {
                    i && c && u && null != t && (0, oN.UR)(t);
                }, [i, c, u, t]),
                o
            );
        })({ ownerId: t.id, wishlistId: o }),
        g = oT(t.id),
        { wishlist: m, wasFetched: f, error: p } = (0, V.fw)({ wishlistId: o, userId: t.id }),
        [h, x] = l.useState(!1);
    (f && !h && x(!0), (0, un.A)(m));
    let A = (function (e) {
            let { wishlist: t, profileOwner: n, currentUser: i } = e,
                r = n.id === i?.id,
                s = l.useMemo(() => (t?.userId != null ? [t.userId] : []), [t]),
                o = (0, a.bG)([d5.A], () => d5.A.getDetectableIdsToApplicationIds()),
                d = l.useMemo(() => {
                    let e = [];
                    for (let n of t?.items ?? [])
                        (0, d7.$)(n) && null != o[n.sku.applicationId] && e.push(n.sku.applicationId);
                    return e;
                }, [t, o]),
                u = (0, d9.w)({ userIds: s }),
                c = (0, d9.mn)({ userIds: s }),
                g = (0, d9.tR)(s),
                m = (0, d9.rY)(),
                f = (0, d9.qx)(),
                p = (0, d9.px)();
            return l.useMemo(
                () => (0, r7.uniq)([...d, ...u, ...c, ...g, ...(r ? [...m, ...f, ...p] : [])].filter(ec.Vq)),
                [d, u, c, g, m, f, p, r],
            );
        })({ wishlist: m, profileOwner: t, currentUser: d }),
        I = (0, d3.A)(() => (0, d1.A)()),
        v = l.useCallback(() => {
            (0, nt.Cz)({ analyticsLocations: u, analyticsSource: j.A.USER_PROFILE_WISHLIST });
        }, [u]),
        y = l.useCallback((e) => {
            (0, ue.G)({ applicationId: e });
        }, []),
        E = l.useCallback((e) => {
            ((0, ld.M)(), (0, ue.default)({ applicationId: e }));
        }, []),
        { handleToggle: S } = (0, o8.c)({
            userId: d?.id,
            skuId: lm.pe.TIER_2,
            nuxGraphic: d8.g,
            onNuxShow: d2.D,
            location: j.A.USER_PROFILE_WISHLIST,
        });
    if (null == d || null != p) return null;
    let N = null == m || 0 === m.items.length;
    return (0, i.jsxs)(s0, {
        scrollerRef: r,
        className: s()({ [uK.XG]: !N }),
        fade: !0,
        children: [
            N
                ? (0, i.jsx)(u$, {
                      showEditingControls: g,
                      socialLayerStorefrontApplicationIds: A,
                      handleOpenShop: v,
                      handleOpenGameShop: E,
                      handleOpenGameShopMouseDown: y,
                  })
                : (0, i.jsxs)(i.Fragment, {
                      children: [
                          (0, i.jsx)(dN, { scrollerRef: r }),
                          (0, i.jsx)(uJ, {
                              isOwner: d?.id === t.id,
                              showEditingControls: g,
                              profileOwner: t,
                              wishlist: m,
                              socialLayerStorefrontApplicationIds: A,
                              handleOpenShop: v,
                              handleOpenGameShop: E,
                              handleAddNitroToWishlist: (0, ui.C3)(m, lm.pe.TIER_2) ? void 0 : S,
                          }),
                          (0, i.jsx)(uh, {
                              items: m.items,
                              profileOwner: t,
                              guildId: n,
                              showEditingControls: g,
                              ackedAt: c,
                          }),
                      ],
                  }),
            g &&
                (0, i.jsx)(uU, {
                    user: t,
                    guildId: n,
                    wishlist: m,
                    hasFetchedWishlist: h,
                    analyticsLocations: u,
                    impressionSessionId: I,
                    className: N ? uK._E : uK.HZ,
                }),
        ],
    });
}
function u0(e) {
    let {
        user: t,
        currentUser: n,
        section: l,
        displayProfile: r,
        guildId: s,
        channelId: a,
        modalKey: o,
        onClose: d,
    } = e;
    return l === tn.RP.ACTIVITY
        ? (0, i.jsx)(s6, { user: t, currentUser: n, displayProfile: r, guildId: s, channelId: a, onClose: d })
        : l === tn.RP.MUTUAL_FRIENDS
          ? (0, i.jsx)(aT, { user: t, guildId: s, channelId: a, onClose: d })
          : l === tn.RP.MUTUAL_GUILDS
            ? (0, i.jsx)(aG, { user: t, onClose: d })
            : l === tn.RP.WIDGETS
              ? (0, i.jsx)(d0, { user: t, guildId: s, channelId: a, modalKey: o })
              : l === tn.RP.WISHLIST
                ? (0, i.jsx)(uQ, { profileOwner: t, guildId: s })
                : l === tn.RP.BOT_COMMANDS
                  ? (0, i.jsx)(ai, { user: t, guildId: s, onClose: d })
                  : l === tn.RP.BOT_DATA_ACCESS
                    ? (0, i.jsx)(ad, { user: t })
                    : null;
}
function u1(e) {
    let {
            user: t,
            currentUser: n,
            displayProfile: r,
            guildId: s,
            channelId: o,
            modalKey: d,
            items: u,
            initialSection: g,
            onClose: p,
        } = e,
        { trackUserProfileAction: h } = (0, J.NJ)(),
        { shouldLogExposure: x, shouldLogWidgetExposure: A } = (0, sE.A)(t),
        { primaryColor: I } = (0, s_.E)(),
        v = null != I ? "neutral" : "primary",
        [j, b] = l.useState(() => (u.find((e) => e.section === g) ?? u[0]).section),
        y = (function (e) {
            let { user: t, currentUser: n, displayProfile: i, guildId: l, items: r } = e,
                {
                    isFetching: s,
                    isCurrentUser: o,
                    hasCurrentActivity: d,
                    hasRecentActivity: u,
                } = sR({ user: t, currentUser: n, displayProfile: i, guildId: l }),
                c = (0, a.bG)(
                    [ee.A, sS.A],
                    () => {
                        if (null == ee.A.getUserProfile(t.id) || ee.A.isFetchingProfile(t.id, l)) return !0;
                        let e = ee.A.getFirstWishlistId(t.id);
                        if (null == e) return !1;
                        let n = sS.A.getStatus(e);
                        if ("not_loaded" === n || "fetching" === n) return !0;
                        let i = ee.A.getWishlistSettings(t.id, e)?.updated_at;
                        return "success" === n && null != i && sS.A.getUpdatedAt(e) !== i;
                    },
                    [t.id, l],
                );
            return (
                !o &&
                (c || s
                    ? null
                    : !r.some((e) => e.section === tn.RP.WIDGETS) &&
                      r.some((e) => e.section === tn.RP.WISHLIST) &&
                      !d &&
                      !u)
            );
        })({ user: t, currentUser: n, displayProfile: r, guildId: s, items: u }),
        [C, E] = l.useState(!1);
    !C && null != y && (E(!0), null == g && y && b(tn.RP.WISHLIST));
    let S = u.find((e) => e.section === j) ?? u[0];
    S.section !== j && b(S.section);
    let N = u.filter((e) => !0 === e.showNewContentDot && e.section !== S.section).map((e) => e.section),
        k = N.length > 0,
        P = l.useRef(!1);
    return (
        l.useEffect(() => {
            k && !P.current && ((P.current = !0), h({ action: "VIEW_NEW_CONTENT_TAB_BADGE" }));
        }, [k, h]),
        (0, i.jsxs)("div", {
            className: sQ.kL,
            children: [
                x && (0, i.jsx)(sy.kM, { location: "UserProfileModalV2Tabs" }),
                A && (0, i.jsx)(sC.EY, { location: "UserProfileModalV2Tabs" }),
                (0, i.jsx)(c.Ip, {
                    orientation: "horizontal",
                    className: sQ.gU,
                    fade: !0,
                    scrollbarGutter: !1,
                    children: (0, i.jsx)(sj.V, {
                        type: "top",
                        look: "custom",
                        selectedItem: S.section,
                        onItemSelect: function (e) {
                            rq.A.hasUnsavedChanges() && S.section === tn.RP.WIDGETS
                                ? (0, nQ.VQ)()
                                : (h({ action: "PRESS_SECTION", section: e }), b(e), E(!0));
                        },
                        children: u.map((e) => {
                            let t = N.includes(e.section);
                            return (0, i.jsxs)(
                                sj.V.Item,
                                {
                                    className: sQ.YU,
                                    id: e.section,
                                    "aria-label": t
                                        ? eB.intl.formatToPlainString(eB.t.c4JwHL, { tabName: e.text })
                                        : e.text,
                                    children: [e.text, t && (0, i.jsx)(sb.N, { variant: v, className: sQ.Pf })],
                                },
                                e.section,
                            );
                        }),
                    }),
                }),
                (0, i.jsx)(sj.V.Panel, {
                    id: S.section,
                    "aria-label": S.text,
                    className: sQ.NM,
                    children: (0, i.jsx)(f.F, {
                        component: (0, i.jsx)(m.A, { children: (0, i.jsx)(f.H, { children: S.text }) }),
                        children: (0, i.jsx)(u0, {
                            user: t,
                            currentUser: n,
                            displayProfile: r,
                            guildId: s,
                            channelId: o,
                            modalKey: d,
                            section: S.section,
                            onClose: p,
                        }),
                    }),
                }),
            ],
        })
    );
}
var u6 = n(933832);
let u4 = {
        [tn.jM.WIDGET_ADDED]: {
            message: eB.intl.string(eB.t.fFP1Uy),
            icon: (0, i.jsx)(u6.CheckmarkLargeIcon, { size: "sm", color: h.A.colors.STATUS_POSITIVE.css }),
        },
        [tn.jM.WIDGET_REMOVED]: {
            message: eB.intl.string(eB.t.zzsK7h),
            icon: (0, i.jsx)(u6.CheckmarkLargeIcon, { size: "sm", color: h.A.colors.STATUS_POSITIVE.css }),
        },
        [tn.jM.PROFILE_SAVE_GENERIC_FAILURE]: {
            message: eB.intl.string(eB.t["84MExs"]),
            icon: (0, i.jsx)(aW.XLargeIcon, { size: "sm", color: h.A.colors.ICON_FEEDBACK_CRITICAL }),
            type: "failure",
        },
        [tn.jM.SOMETHING_WENT_WRONG]: {
            message: eB.intl.string(eB.t.F8FvUy),
            icon: (0, i.jsx)(aW.XLargeIcon, { size: "sm", color: h.A.colors.ICON_FEEDBACK_CRITICAL }),
            type: "failure",
        },
    },
    u3 = (e) => {
        let { className: t } = e,
            n = (0, r1.fu)(),
            r = (0, a.bG)([tS.Ay], () => tS.Ay.useReducedMotion),
            [s, o] = l.useState(!1),
            [d, c] = l.useState(null);
        l.useEffect(() => {
            null !== n ? (o(!0), c(u4[n]), nq.O.announce(u4[n].message)) : o(!1);
        }, [n]);
        let g = (0, u.p)(
            s,
            {
                from: { transform: r ? "translateY(0)" : "translateY(-12px)", opacity: 0 },
                enter: { transform: "translateY(0)", opacity: 1 },
                leave: { transform: r ? "translateY(0)" : "translateY(-12px)", opacity: 0 },
                config: { mass: 1, tension: 200, friction: 18, clamp: !0 },
            },
            "animate-always",
        );
        return (
            l.useEffect(() => () => (0, r1.XA)(null), []),
            l.useEffect(() => {
                if (s) {
                    let e = setTimeout(() => {
                        (0, r1.XA)(null);
                    }, 2e3);
                    return () => clearTimeout(e);
                }
            }, [s]),
            (0, i.jsx)(i.Fragment, {
                children: g(
                    (e, n) =>
                        n &&
                        null !== d &&
                        (0, i.jsx)(ru.animated.div, { className: t, style: e, children: (0, i.jsx)(sf, { ...d }) }),
                ),
            })
        );
    };
var u2 = n(465829),
    u8 = n(826673),
    u7 = n(73392),
    u5 = n(997394);
function u9(e) {
    return null == e || "" === e ? void 0 : e;
}
function ce(e) {
    let t,
        n,
        r,
        o,
        d,
        u,
        c,
        g,
        m,
        f,
        { user: p, displayProfile: x } = e,
        { analyticsLocations: A } = (0, b.Ay)(),
        I = x?.guildId != null,
        v = x?.guildId ?? void 0,
        j = $.Ay.canUsePremiumProfileCustomization(p),
        { canChangeDisplayName: y, permissionsLoaded: E } = (0, a.cf)([e5.A, Y.A], () => {
            if (!I || null == v) return { canChangeDisplayName: !0, permissionsLoaded: !0 };
            let e = Y.A.getGuild(v);
            return null == e
                ? { canChangeDisplayName: !1, permissionsLoaded: !1 }
                : {
                      canChangeDisplayName: e5.A.can(P.xBc.CHANGE_NICKNAME, e) || e5.A.can(P.xBc.MANAGE_NICKNAMES, e),
                      permissionsLoaded: !0,
                  };
        }),
        S = I && !y && E,
        {
            value: N,
            previewValue: k,
            fallbackDisplayName: T,
            onCommit: O,
        } = ((n = null != (t = x?.guildId ?? null)),
        (r = (0, a.bG)([C.default], () => C.default.getCurrentUser()?.globalName ?? null)),
        (o = (0, a.bG)([z.Ay], () => (null != t ? (z.Ay.getMember(t, p.id)?.nick ?? null) : null))),
        (d = (0, a.bG)([eb.A], () => eb.A.getPendingChanges(null).pendingGlobalName)),
        (u = (0, a.bG)([eb.A], () => eb.A.getPendingChanges(t).pendingNickname)),
        (m = (g = void 0 !== (c = n ? u : d) ? c : n ? o : r) ?? ""),
        (f = n ? (u9(r) ?? p.username) : p.username),
        {
            value: m,
            previewValue: u9(g) ?? f,
            fallbackDisplayName: f,
            onCommit: l.useCallback(
                (e) => {
                    n ? (0, ty.p)({ nickname: e.trim(), guildId: t ?? void 0 }) : (0, ty.p)({ globalName: e.trim() });
                },
                [n, t],
            ),
        }),
        R = (0, a.bG)([eb.A], () => eb.A.getErrors(v ?? null)),
        _ = (0, tb.EC)(v ?? null),
        L = I ? R.nick?.[0] : R.global_name?.[0],
        w = _?.nick?.[0],
        D = (0, a.bG)([eb.A], () => eb.A.getPendingChanges(v).pendingDisplayNameStyles),
        M = (0, nB.A)({ userId: p.id, guildId: v, pendingDisplayNameStyles: D }),
        G = (0, u7.a)({ displayNameStyles: M, compensateForSafari: !1 }),
        U = eB.intl.string(I ? eB.t.mq6Cg9 : eB.t.XuZU7A),
        F = I ? eB.intl.string(eB.t.YcDKr8) : p.username,
        W = l.useRef(null),
        B = l.useCallback(
            (e) => {
                (e.stopPropagation(),
                    (0, u8.Dr)(eT.M.DISPLAY_NAME_STYLES_FLYWHEEL_NEW_BADGE_PROFILE_PAGE, {
                        dismissAction: eW.i.INDIRECT_ACTION,
                    }),
                    (0, iu.L)({ analyticsLocations: A, guildId: v, stackingBehavior: "stack", returnRef: W }));
            },
            [A, v],
        ),
        H = {
            icon: nS.PaintbrushThinIcon,
            tooltip: eB.intl.string(eB.t.lqKKI2),
            "aria-label": eB.intl.string(eB.t["Wkg/CF"]),
            "aria-haspopup": "dialog",
            onClick: B,
            buttonRef: W,
        },
        V = S
            ? (0, i.jsx)("span", {
                  className: u5.Cs,
                  children: (0, i.jsx)(tU.LockIcon, { size: "refresh_sm", color: h.A.colors.ICON_SUBTLE }),
              })
            : null;
    return (0, i.jsx)("div", {
        className: tN.kL,
        children: (0, i.jsx)(eZ.E, {
            variant: u2.gU.lg,
            color: "none",
            className: G,
            children: (0, i.jsx)(ss.w, {
                value: N,
                onCommit: O,
                autoComplete: "off",
                spellCheck: !1,
                defaultDirty: !0,
                hideLabel: !0,
                fullWidth: !1,
                paddingBlock: "none",
                size: "md",
                scrollIntoViewOnFocus: !0,
                preview: (e, t) => {
                    let { focused: n } = t;
                    return (0, i.jsx)(u2.c$, {
                        user: p,
                        guildId: v,
                        displayName: n ? (u9(e) ?? T) : k,
                        size: "lg",
                        pendingDisplayNameStyles: D,
                        className: s()(u5.dt, { [u5.jW]: n && "" === e }),
                        displayNameTrailing: V,
                    });
                },
                placeholder: F,
                label: U,
                maxLength: 32,
                textVariant: "inherit",
                trailing: y && j ? H : void 0,
                error: L,
                helperText: S ? eB.intl.string(eB.t.gzjxQi) : w,
                disabled: !y,
            }),
        }),
    });
}
var ct = n(405691);
function cn(e) {
    let t,
        n,
        r,
        o,
        d,
        { displayProfile: u } = e,
        {
            value: c,
            previewValue: g,
            onCommit: m,
        } = ((t = u?.guildId ?? null),
        (n = u?.guildId != null),
        (r = (0, a.bG)([eb.A], () => eb.A.getPendingChanges(t).pendingPronouns)),
        (o = n ? u?._guildMemberProfile?.pronouns : u?.pronouns),
        (d = u?.getPreviewPronouns(r) ?? void 0),
        {
            value: r ?? o ?? "",
            previewValue: d,
            onCommit: l.useCallback(
                (e) => {
                    (0, ty.p)({ pronouns: e, guildId: u?.guildId ?? void 0 });
                },
                [u?.guildId],
            ),
        }),
        f = u?.guildId != null,
        p = null != g && g.length > 0,
        h = eB.intl.string(f ? eB.t.AXiE0i : eB.t["76Aqhl"]);
    return (0, i.jsx)("div", {
        className: s()(tN.kL, tN.oE, ct.k),
        children: (0, i.jsx)(ss.w, {
            value: c,
            onCommit: m,
            autoComplete: "off",
            defaultDirty: !0,
            hideLabel: !0,
            fullWidth: !1,
            paddingBlock: "md",
            paddingInline: "sm",
            size: "sm",
            scrollIntoViewOnFocus: !0,
            preview: p ? (0, i.jsx)(u2.n2, { pronouns: g }) : null,
            label: eB.intl.string(eB.t["rniRE+"]),
            placeholder: h,
            maxLength: 40,
            spellCheck: !1,
        }),
    });
}
var ci = n(873200),
    cl = n(305866),
    cr = n(145497),
    cs = n(572034),
    ca = n(685073),
    co = n(2967),
    cd = n(318785),
    cu = n(534400),
    cc = n(152313),
    cg = n(830543),
    cm = n(415916),
    cf = n(743981),
    cp = n(295930),
    ch = n(594615);
let cx = "no-server-tag";
function cA(e) {
    let { buttonRef: t, guildId: n, guildTag: l, guildBadge: r, ...a } = e,
        o = null == l || null == n;
    return (0, i.jsx)(ts.D, {
        innerRef: t,
        className: s()(cp.qJ, { [cp.wK]: o }),
        "aria-label": o ? eB.intl.string(eB.t.Pdd1nd) : eB.intl.formatToPlainString(eB.t.R1AXap, { tag: l }),
        "aria-haspopup": "dialog",
        ...a,
        children: (0, i.jsxs)(eZ.E, {
            variant: "body-xs/normal",
            color: o ? "input-placeholder-text-default" : "text-default",
            className: cp.W3,
            tag: "span",
            children: [
                o
                    ? eB.intl.string(eB.t.Pdd1nd)
                    : (0, i.jsxs)(i.Fragment, {
                          children: [
                              (0, i.jsx)(
                                  cu.Z9,
                                  {
                                      src: (0, ca.gC)(n, r, cf.Sl.SIZE_14),
                                      size: cf.Sl.SIZE_14,
                                      className: cp.Ap,
                                      "aria-hidden": !0,
                                  },
                                  (0, ca.gC)(n, r, cf.Sl.SIZE_14) ?? n,
                              ),
                              l,
                          ],
                      }),
                (0, i.jsx)(l_.ChevronSmallDownIcon, { size: "xs", color: "currentColor", className: cp.u4 }),
            ],
        }),
    });
}
let cI = "UserProfileModalV2GuildTagSelect";
function cv() {
    let e = l.useRef(null),
        t = l.useId(),
        n = (0, cd.b)(),
        { creatableGuilds: r, isUpsellVisible: o } = (0, co.Z)(cI),
        d = l.useMemo(() => new Map(n.map((e) => [e.id, e])), [n]),
        u = (0, a.cf)([C.default], () => {
            let e = C.default.getCurrentUser();
            return (0, ca.Zo)(e?.primaryGuild);
        }),
        c = u.guildId ?? null,
        g = (0, a.bG)([eb.A], () => eb.A.getPendingChanges(null).pendingPrimaryGuildId),
        m = void 0 !== g ? g : c,
        f = null != m ? (d.get(m) ?? null) : null,
        p = null == f && m === c,
        h = f?.profile?.tag ?? (p ? (u.tag ?? null) : null),
        x = f?.profile?.badge ?? (p ? u.badge : void 0),
        A = l.useCallback(
            (e) =>
                e.id === cx
                    ? (0, i.jsx)("div", {
                          className: ch.uN,
                          children: (0, i.jsx)(eZ.E, {
                              variant: "body-md/normal",
                              color: "input-placeholder-text-default",
                              className: cp.ve,
                              children: e.label,
                          }),
                      })
                    : (0, i.jsx)(lH.c, { ...e }),
            [],
        ),
        I = l.useMemo(
            () => [
                { id: cx, label: eB.intl.string(eB.t.VxdWWH), value: cx },
                ...n.flatMap((e) => {
                    let t = e.profile?.tag;
                    if (null == t) return [];
                    let n = e.profile?.badge ?? void 0;
                    return [
                        {
                            id: e.id,
                            label: e.name,
                            value: e.id,
                            leading: (0, i.jsx)(cr.j, {
                                guildId: e.id,
                                guildName: e.name,
                                guildIcon: e.icon,
                                iconSize: 20,
                                animate: !1,
                            }),
                            trailing: (0, i.jsx)(cu.o9, { guildId: e.id, guildTag: t, guildBadge: n }),
                        },
                    ];
                }),
            ],
            [n],
        ),
        v = 0 === n.length && null == c;
    if (v && !o) return null;
    function b(e) {
        ((0, cs.K)(cI, (0, cm.d)(!0)),
            e(),
            (0, cm.A)(!0, () => {
                ((0, ld.M)(), (0, cg.default)(), (0, cc.A)(r, j.A.USER_PROFILE_GUILD_TAG_CREATE_UPSELL));
            }));
    }
    let y = (0, i.jsx)(ci.a3, {
        label: eB.intl.string(eB.t["5h0QOP"]),
        hideLabel: !0,
        placeholder: eB.intl.string(eB.t["5h0QOP"]),
        autoFocus: !0,
    });
    return (0, i.jsx)(n2.Y, {
        targetElementRef: e,
        position: "bottom",
        renderPopout: (e) => {
            let { closePopout: n } = e;
            return (0, i.jsx)(cl.l, {
                className: s()(cp.yt, { [cp.R4]: o && !v, [cp.Lo]: v }),
                "aria-label": eB.intl.string(eB.t.Fo0g9x),
                "aria-describedby": v ? t : void 0,
                children: v
                    ? (0, i.jsxs)("div", {
                          className: cp.p$,
                          children: [
                              (0, i.jsx)(eZ.E, {
                                  id: t,
                                  variant: "body-sm/normal",
                                  color: "text-muted",
                                  children: eB.intl.string(eB.t["NV+MBV"]),
                              }),
                              (0, i.jsx)(nG.$, {
                                  text: eB.intl.string(eB.t["65zBhE"]),
                                  variant: "secondary",
                                  onClick: () => b(n),
                              }),
                          ],
                      })
                    : (0, i.jsxs)(ci.iS, {
                          selectionMode: "single",
                          options: I,
                          onSelectionChange: (e) => {
                              ((0, ty.p)({ primaryGuildId: e === cx ? null : e }), n());
                          },
                          children: [
                              o
                                  ? (0, i.jsxs)("div", {
                                        className: cp.wx,
                                        children: [
                                            y,
                                            (0, i.jsx)(nG.$, {
                                                text: eB.intl.string(eB.t.CumH4u),
                                                variant: "secondary",
                                                onClick: () => b(n),
                                            }),
                                        ],
                                    })
                                  : y,
                              (0, i.jsx)(ci.X2, { renderListItem: A }),
                          ],
                      }),
            });
        },
        children: (t) => (0, i.jsx)(cA, { buttonRef: e, guildId: m, guildTag: h, guildBadge: x, ...t }),
    });
}
var cj = n(956495);
function cb(e) {
    let { displayProfile: t, nickname: n, displayNameStylesOverride: l, ...r } = e;
    return (0, i.jsx)(u2.Ay, {
        ...r,
        guildId: t?.guildId ?? void 0,
        displayName: n,
        displayNameSize: "lg",
        pronouns: t?.pronouns,
        pendingDisplayNameStyles: l,
    });
}
function cy(e) {
    let t = (0, a.bG)([eb.A], () => eb.A.getTryItOutChanges().tryItOutDisplayNameStyles);
    return (0, i.jsx)(cb, { ...e, displayNameStylesOverride: t });
}
function cC(e) {
    let { user: t, displayProfile: n, trailing: l } = e,
        r = t.isProvisional
            ? null
            : (0, i.jsx)(af.A, {
                  user: t,
                  forceUsername: !0,
                  className: cj.a1,
                  usernameClass: cj.eb,
                  discriminatorClass: cj.sw,
                  hideBotTag: !0,
              });
    return (0, i.jsxs)("div", {
        children: [
            (0, i.jsx)(ce, { displayProfile: n, user: t }),
            (0, i.jsxs)("div", {
                className: s()(cj.AK, cj.j6),
                children: [r, (0, i.jsx)(u2.Ce, {}), (0, i.jsx)(cn, { displayProfile: n }), (0, i.jsx)(cv, {}), l],
            }),
        ],
    });
}
function cE(e) {
    let { editingMode: t, ...n } = e;
    switch (t) {
        case "read-only":
            return (0, i.jsx)(cb, { ...n });
        case "try-it-out":
            return (0, i.jsx)(cy, { ...n });
        case "edit":
            return (0, i.jsx)(cC, { ...n });
        default:
            return (0, ec.xb)(t);
    }
}
var cS = n(22231),
    cN = n(601255),
    ck = n(562819),
    cP = n(339984),
    cT = n(329801),
    cO = n(884362);
let cR = ay.Ay.getEnableHardwareAcceleration() ? ag.Js : ag.eu;
function c_(e) {
    Promise.resolve().then(() => requestAnimationFrame(e));
}
function cL(e) {
    let { onMenuClose: t, items: n, ...l } = e;
    return (0, i.jsx)(uW.W, {
        ...l,
        "data-menu-migrated": !0,
        navId: "avatar-edit-context",
        onClose: t,
        onSelect: t,
        "aria-label": eB.intl.string(eB.t.YAgq3W),
        children: (0, i.jsx)(tZ.rX, { children: n }),
    });
}
function cw(e) {
    let { user: t, guildId: n } = e,
        { avatarProps: r, eventHandlers: o } = (0, eY.V)(e),
        [d, u] = l.useState(!1),
        c = l.useRef(null),
        g = l.useRef(null),
        m = l.useCallback(() => u(!1), []),
        f = (function (e) {
            let { user: t, guildId: n, onClose: r, returnRef: s } = e,
                { newestAnalyticsLocation: o, analyticsLocations: d } = (0, b.Ay)(),
                u = null != n,
                c = (0, a.bG)([z.Ay], () => (null != n ? z.Ay.getMember(n, t.id) : null)),
                g = (0, a.bG)([eb.A], () => eb.A.getPendingChanges(n ?? void 0).pendingAvatar),
                m = u ? c?.avatar : t.avatar,
                f = (0, ev.z5)(g, m),
                p = u && null != t.avatar,
                h = $.Ay.canUsePremiumProfileCustomization(t),
                x = h || null == n,
                A = h || null == n,
                I = (0, a.bG)([Y.A], () => (null != n ? Y.A.getGuild(n) : null)),
                v = (0, ev.a4)({ user: t }),
                j = (0, ev.a4)({ user: t, guildId: n ?? void 0 }),
                { pendingAvatarDecoration: y } = (0, ev.CP)(n ?? void 0),
                C = void 0 !== y,
                E = null != (0, cN.A)(C ? y : j) && (C ? null != y : null != j),
                S = u && null != v,
                N = l.useCallback(() => {
                    (r(),
                        c_(() =>
                            (0, nY.XD)({
                                uploadType: cP.HL.AVATAR,
                                analyticsSource: o,
                                guildId: n ?? void 0,
                                stackingBehavior: "stack",
                                returnRef: s,
                            }),
                        ));
                }, [r, o, n, s]),
                k = l.useCallback(() => {
                    (r(),
                        c_(() =>
                            (0, ck.L)({
                                analyticsLocations: d,
                                guild: I ?? void 0,
                                stackingBehavior: "stack",
                                returnRef: s,
                            }),
                        ));
                }, [r, d, I, s]),
                P = l.useCallback(() => {
                    (r(),
                        (0, nY.rM)(null, m, (e) => (0, ty.p)({ guildId: n ?? void 0, avatar: e })),
                        (0, ev.WU)(p ? "reset" : "remove"));
                }, [r, n, m, p]),
                T = l.useCallback(() => {
                    (r(), (0, ty.p)({ guildId: n ?? void 0, avatarDecoration: null }));
                }, [r, n]);
            return l.useMemo(() => {
                let e = [];
                return (
                    x &&
                        e.push(
                            (0, i.jsx)(
                                tZ.Dr,
                                { id: "change-avatar", label: eB.intl.string(eB.t["4OynCD"]), action: N },
                                "change-avatar",
                            ),
                        ),
                    A &&
                        e.push(
                            (0, i.jsx)(
                                tZ.Dr,
                                { id: "change-decoration", label: eB.intl.string(eB.t.HykynS), action: k },
                                "change-decoration",
                            ),
                        ),
                    x &&
                        f &&
                        e.push(
                            p
                                ? (0, i.jsx)(
                                      tZ.Dr,
                                      {
                                          id: "reset-avatar",
                                          color: "danger",
                                          label: eB.intl.string(eB.t.TDjKDm),
                                          action: P,
                                      },
                                      "reset-avatar",
                                  )
                                : (0, i.jsx)(
                                      tZ.Dr,
                                      {
                                          id: "remove-avatar",
                                          color: "danger",
                                          label: eB.intl.string(eB.t.twB3fz),
                                          action: P,
                                      },
                                      "remove-avatar",
                                  ),
                        ),
                    A &&
                        E &&
                        e.push(
                            S
                                ? (0, i.jsx)(
                                      tZ.Dr,
                                      {
                                          id: "reset-decoration",
                                          color: "danger",
                                          label: eB.intl.string(eB.t["2u5yu0"]),
                                          action: T,
                                      },
                                      "reset-decoration",
                                  )
                                : (0, i.jsx)(
                                      tZ.Dr,
                                      {
                                          id: "remove-decoration",
                                          color: "danger",
                                          label: eB.intl.string(eB.t["9rx5GO"]),
                                          action: T,
                                      },
                                      "remove-decoration",
                                  ),
                        ),
                    e
                );
            }, [p, x, A, S, f, E, N, k, P, T]);
        })({ user: t, guildId: n, onClose: m, returnRef: g });
    return 0 === f.length
        ? (0, i.jsx)(eY.A, { ...e })
        : (0, i.jsxs)("div", {
              ...o,
              className: s()(cT.my, cT.vk, cO.kL, { [cO.MO]: d }),
              onMouseDown: (e) => {
                  c.current?.contains(e.target) || u(!0);
              },
              children: [
                  (0, i.jsx)(cR, { ...r, imageClassName: s()(cT.Lw, cO.HU) }),
                  (0, i.jsx)(n2.Y, {
                      targetElementRef: c,
                      shouldShow: d,
                      animation: n2.Y.Animation.NONE,
                      position: "right",
                      align: "top",
                      onRequestClose: m,
                      renderPopout: (e) => (0, i.jsx)(cL, { ...e, items: f, onMenuClose: m }),
                      children: (e) =>
                          (0, i.jsx)("div", {
                              ref: c,
                              className: cO.r9,
                              children: (0, i.jsx)(nN.K, {
                                  ...e,
                                  buttonRef: g,
                                  variant: "overlay-secondary",
                                  size: "sm",
                                  icon: cS.PencilIcon,
                                  "aria-label": eB.intl.string(eB.t.YAgq3W),
                                  onClick: (e) => {
                                      (e.stopPropagation(), u((e) => !e));
                                  },
                              }),
                          }),
                  }),
              ],
          });
}
var cD = n(514905);
function cM(e) {
    let { onMenuClose: t, items: n, ...l } = e;
    return (0, i.jsx)(uW.W, {
        ...l,
        "data-menu-migrated": !0,
        navId: "banner-edit-context",
        onClose: t,
        onSelect: t,
        "aria-label": eB.intl.string(eB.t.FzU73A),
        children: (0, i.jsx)(tZ.rX, { children: n }),
    });
}
function cG(e) {
    let { user: t, guildId: n } = e,
        [r, o] = l.useState(!1),
        d = l.useRef(null),
        u = l.useRef(null),
        c = l.useCallback(() => o(!1), []),
        g = (function (e) {
            let { user: t, guildId: n, onClose: r, returnRef: s } = e,
                { newestAnalyticsLocation: o, analyticsLocations: d } = (0, b.Ay)(),
                u = (0, ev.N2)({ user: t, guildId: n ?? void 0 }),
                c = (0, ev.Xf)({ user: t, guildId: n ?? void 0 }),
                g = (0, ev.Xf)({ user: t, guildId: void 0 }),
                m = $.Ay.canUsePremiumProfileCustomization(t),
                f = null == n,
                p = f || m,
                h = f || m,
                x = null != n,
                {
                    pendingBanner: A,
                    pendingProfileEffect: I,
                    pendingProfileFrame: v,
                } = (0, a.bG)([eb.A], () => eb.A.getPendingChanges(n ?? void 0)),
                j = (0, a.bG)([ee.A], () =>
                    null != n ? ee.A.getGuildMemberProfile(t.id, n)?.banner : ee.A.getUserProfile(t.id)?.banner,
                ),
                y = (0, a.bG)([C.default], () => C.default.getCurrentUser()?.banner != null),
                E = (0, a.bG)([ee.A], () => ee.A.getUserProfile(t.id)?.profileEffect != null),
                S = (0, a.bG)([ee.A], () => ee.A.getUserProfile(t.id)?.profileFrame != null),
                N = (0, ev.Ac)(A, j),
                k = x && y,
                P = x && E,
                T = x && S,
                O = void 0 === I ? null != u : null != I,
                R = void 0 === v ? null != c : null != v,
                L = (0, ev.lw)({
                    pendingValue: v,
                    userValue: g,
                    guildValue: null != n ? c : void 0,
                    guildId: n ?? void 0,
                }),
                w = (0, _.A)(L?.skuId),
                D = l.useCallback(() => {
                    (r(),
                        (0, nY.XD)({
                            uploadType: cP.HL.BANNER,
                            analyticsSource: o,
                            guildId: n ?? void 0,
                            stackingBehavior: "stack",
                            returnRef: s,
                        }));
                }, [r, o, n, s]),
                M = l.useCallback(() => {
                    (r(),
                        (0, iR.W)({
                            analyticsLocations: d,
                            guild: null != n ? (Y.A.getGuild(n) ?? void 0) : void 0,
                            initialSelectedEffect: u,
                            stackingBehavior: "stack",
                            returnRef: s,
                        }));
                }, [r, d, n, u, s]),
                G = l.useCallback(() => {
                    (r(), (0, nY.rM)(null, j, (e) => (0, ty.p)({ guildId: n ?? void 0, banner: e })));
                }, [r, n, j]),
                U = l.useCallback(() => {
                    (r(), (0, ty.p)({ guildId: n ?? void 0, profileEffect: null }));
                }, [r, n]),
                F = l.useCallback(() => {
                    (r(),
                        (0, iX.w)({
                            analyticsLocations: d,
                            guild: null != n ? (Y.A.getGuild(n) ?? void 0) : void 0,
                            initialSelectedProfileFrame: w,
                            stackingBehavior: "stack",
                            returnRef: s,
                        }));
                }, [r, d, n, w, s]),
                W = l.useCallback(() => {
                    (r(), (0, ty.p)({ guildId: n ?? void 0, profileFrame: null }));
                }, [r, n]);
            return l.useMemo(() => {
                let e = [];
                return (
                    m &&
                        e.push(
                            (0, i.jsx)(
                                tZ.Dr,
                                { id: "change-banner", label: eB.intl.string(eB.t.N0bC3P), action: D },
                                "change-banner",
                            ),
                        ),
                    p &&
                        e.push(
                            (0, i.jsx)(
                                tZ.Dr,
                                { id: "change-effect", label: eB.intl.string(eB.t["/6nv6N"]), action: M },
                                "change-effect",
                            ),
                        ),
                    h &&
                        e.push(
                            (0, i.jsx)(
                                tZ.Dr,
                                { id: "change-frame", label: eB.intl.string(eB.t["oTSa/q"]), action: F },
                                "change-frame",
                            ),
                        ),
                    m &&
                        N &&
                        e.push(
                            k
                                ? (0, i.jsx)(
                                      tZ.Dr,
                                      {
                                          id: "reset-banner",
                                          color: "danger",
                                          label: eB.intl.string(eB.t.jHlJNS),
                                          action: G,
                                      },
                                      "reset-banner",
                                  )
                                : (0, i.jsx)(
                                      tZ.Dr,
                                      {
                                          id: "remove-banner",
                                          color: "danger",
                                          label: eB.intl.string(eB.t.tT9n7D),
                                          action: G,
                                      },
                                      "remove-banner",
                                  ),
                        ),
                    p &&
                        O &&
                        e.push(
                            P
                                ? (0, i.jsx)(
                                      tZ.Dr,
                                      {
                                          id: "reset-effect",
                                          color: "danger",
                                          label: eB.intl.string(eB.t.Lb7lu9),
                                          action: U,
                                      },
                                      "reset-effect",
                                  )
                                : (0, i.jsx)(
                                      tZ.Dr,
                                      {
                                          id: "remove-effect",
                                          color: "danger",
                                          label: eB.intl.string(eB.t.zUOlT6),
                                          action: U,
                                      },
                                      "remove-effect",
                                  ),
                        ),
                    h &&
                        R &&
                        e.push(
                            T
                                ? (0, i.jsx)(
                                      tZ.Dr,
                                      {
                                          id: "reset-frame",
                                          color: "danger",
                                          label: eB.intl.string(eB.t.A0pzWn),
                                          action: W,
                                      },
                                      "reset-frame",
                                  )
                                : (0, i.jsx)(
                                      tZ.Dr,
                                      {
                                          id: "remove-frame",
                                          color: "danger",
                                          label: eB.intl.string(eB.t["8DfADq"]),
                                          action: W,
                                      },
                                      "remove-frame",
                                  ),
                        ),
                    e
                );
            }, [k, m, p, h, P, T, N, O, R, D, M, F, G, U, W]);
        })({ user: t, guildId: n, onClose: c, returnRef: u });
    return 0 === g.length
        ? (0, i.jsx)(eq.A, { ...e })
        : (0, i.jsxs)("div", {
              className: s()(cD.kL, { [cD.MO]: r }),
              onMouseDown: (e) => {
                  d.current?.contains(e.target) || o(!0);
              },
              children: [
                  (0, i.jsx)(eq.A, { ...e, className: cD.Pr }),
                  (0, i.jsx)(n2.Y, {
                      targetElementRef: d,
                      shouldShow: r,
                      animation: n2.Y.Animation.NONE,
                      position: "right",
                      align: "top",
                      onRequestClose: c,
                      renderPopout: (e) => (0, i.jsx)(cM, { ...e, items: g, onMenuClose: c }),
                      children: (e) =>
                          (0, i.jsx)("div", {
                              ref: d,
                              className: cD.r9,
                              children: (0, i.jsx)(nN.K, {
                                  ...e,
                                  buttonRef: u,
                                  variant: "overlay-secondary",
                                  size: "sm",
                                  icon: cS.PencilIcon,
                                  "aria-label": eB.intl.string(eB.t.FzU73A),
                                  onClick: (e) => {
                                      (e.stopPropagation(), o((e) => !e));
                                  },
                              }),
                          }),
                  }),
              ],
          });
}
var cU = n(419341),
    cF = n(776879),
    cW = n(167074),
    cB = n(343129),
    cH = n(837531),
    cV = n(186272),
    cz = n(447538);
let cY = (e) => e * (2 - e),
    cK = { "compact-sm": { avatarOffsetX: 16 }, "compact-xs": { avatarSize: d._3.SIZE_96, avatarOffsetX: 16 } };
function cq(e) {
    let { type: t, anchor: n } = e;
    return "staple" !== t || "bottom" !== n;
}
function cX(e) {
    let { displayProfile: t, pendingBanner: n } = e;
    if ((0, es.Nx)()) return null;
    let l = t?.getPreviewBanner(n, !1, 1024);
    return null == l
        ? null
        : (0, i.jsx)("div", { className: cz.backgroundImage, style: { backgroundImage: `url(${l})` } });
}
function cZ(e) {
    let { displayProfile: t, profileEffectOverride: n, isHovering: r } = e,
        s = void 0 !== n ? n : t?.profileEffect,
        a = l.useSyncExternalStore(
            (e) => (iw.add(e), () => iw.delete(e)),
            () => iD,
        );
    return null == s ? null : (0, i.jsx)(O.A, { skuId: s.skuId, isHovering: r, restartKey: a });
}
function c$(e) {
    var t, n;
    let r,
        o,
        d,
        {
            user: u,
            currentUser: m,
            guildId: f,
            originGuildId: p,
            channelId: h,
            displayProfile: x,
            nickname: A,
            hasEntered: v,
            customStatusPrompt: j,
            onClose: b,
            onCreateTag: C,
            avatarDecorationOverride: E,
            avatarOverride: S,
            bannerOverride: N,
            accentColorOverride: k,
            profileEffectOverride: T,
            profileFrame: O,
            fadeInProfileFrame: R,
            editingMode: _,
            isLoading: L = !1,
        } = e,
        D = u.id === m.id,
        M = "edit" === _,
        B = l.useRef(null),
        V = l.useRef(null),
        X = l.useRef(null);
    l.useEffect(() => {
        if (D) return () => y.A.setState({ isOpen: !1 });
    }, [D]);
    let { isHoveringOrFocusing: $ } = (0, G.A)(B),
        [J, Q] = l.useState(),
        et = l.useCallback((e) => {
            let t = e.contentRect.width;
            t <= 350 ? Q("compact-xs") : t <= 380 ? Q("compact-sm") : Q(void 0);
        }, []);
    (0, I.g)(B, et, [], { fireOnMount: !0 });
    let er = null != J ? cK[J] : void 0,
        es = l.useMemo(() => j ?? (0, U.A)(), [j]),
        { relationshipType: ef, originApplicationId: ep } = (0, a.cf)([K.A], () => ({
            relationshipType: K.A.getRelationshipType(u.id),
            originApplicationId: K.A.getOriginApplicationId(u.id),
        })),
        eh = (0, a.bG)([Y.A, z.Ay], () => {
            if (!u.bot) return !1;
            let e = x?.guildId;
            return null == e || null == Y.A.getGuild(e) || null == z.Ay.getMember(e, u.id);
        }),
        ex =
            ((t = u.id),
            (r = (0, en.bG)([el.default], () => el.default.locale)),
            (o = (0, en.bG)([K.A], () => (K.A.getRelationshipType(t) === P.eA$.FRIEND ? K.A.getSince(t) : null), [t])),
            (0, ei.An)(o, r)),
        eA = (0, a.bG)([q.A], () => q.A.hidePersonalInformation),
        eI = (0, W.q)({ userId: u.id }),
        ev = (0, F.fi)(u.id),
        { appIdentities: ej, connections: eb } = (function (e) {
            let t,
                n,
                { filteredAppIdentities: i } = (0, eu.A)(e),
                r =
                    ((t = (0, eg.dq)({ forUserProfile: !0 })),
                    (n = (0, a.bG)([ee.A], () => ee.A.getUserProfile(e))),
                    (0, l.useMemo)(
                        () =>
                            n?.connectedAccounts == null
                                ? em
                                : n.connectedAccounts.filter((e) => {
                                      let { type: n } = e,
                                          i = eo.A.get(n);
                                      return null != i && eo.A.isSupported(n) && t(i);
                                  }),
                        [n?.connectedAccounts, t],
                    )),
                s = l.useMemo(() => new Set(i?.map((e) => e.application_id) ?? []), [i]),
                o = (0, ed.A)([...s]).filter(ec.Vq);
            return {
                appIdentities: l.useMemo(
                    () =>
                        i
                            .map((e) => ({ identity: e, application: o.find((t) => t.id === e.application_id) }))
                            .filter((e) => {
                                let { application: t } = e;
                                return null != t;
                            }),
                    [i, o],
                ),
                connections: l.useMemo(
                    () =>
                        r.filter((e) => {
                            let t = eo.A.get(e.type);
                            return t?.migrationData == null || !s.has(t.migrationData.replacedBy);
                        }),
                    [r, s],
                ),
            };
        })(u.id),
        eE =
            ((n = u.id),
            (d = (0, a.bG)([ee.A], () => ee.A.getUserProfile(n))),
            (0, l.useMemo)(
                () => (d?.applicationRoleConnections == null ? ea : d.applicationRoleConnections),
                [d?.applicationRoleConnections],
            )),
        eS = eb.length > 0 || ej.length > 0,
        eN = eE.length > 0,
        ek = M ? cG : eq.A,
        eP = x?.guildId ?? f,
        eT = {
            user: u,
            displayProfile: x,
            guildId: f,
            channelId: h,
            avatarSize: er?.avatarSize ?? eC.T[ey.d.MODAL_V2].avatarSize,
            avatarDecorationOverride: E,
            avatarOverride: S,
        },
        eO = l.useCallback(() => {
            (0, tl.A)({ user: u, guildId: eP, alt: A });
        }, [A, eP, u]);
    return (0, i.jsxs)("main", {
        className: s()(cz.profile, null != J && cz[J]),
        ref: B,
        "aria-busy": L,
        children: [
            (0, i.jsxs)("div", {
                className: cz.profileHeader,
                children: [
                    (0, i.jsx)("div", {
                        className: cz.profileHeaderBannerContainer,
                        children: (0, i.jsx)(ek, {
                            user: u,
                            displayProfile: x,
                            guildId: f,
                            themeType: ey.d.MODAL_V2,
                            specOverrides: er,
                            pendingBanner: N,
                            pendingAccentColor: k,
                        }),
                    }),
                    M
                        ? (0, i.jsx)(cw, { ...eT })
                        : (0, i.jsx)(eY.A, {
                              ...eT,
                              onOpenAvatar: "read-only" === _ ? eO : void 0,
                              imageAnimatingClassName: "try-it-out" === _ && null == S ? lC.$T : void 0,
                          }),
                    (0, i.jsx)(e8.A, {
                        user: u,
                        guildId: f,
                        channelId: h,
                        themeType: ey.d.MODAL_V2,
                        hasEntered: v,
                        prompt: D ? es : null,
                    }),
                ],
            }),
            (0, i.jsxs)(c.Ip, {
                fade: !0,
                className: cz.profileBody,
                children: [
                    (0, i.jsxs)("div", {
                        children: [
                            (0, i.jsx)(cE, {
                                user: u,
                                displayProfile: x,
                                nickname: A,
                                trailing: (0, i.jsx)(eK.A, {
                                    displayProfile: x,
                                    themeType: ey.d.MODAL_V2,
                                    onClose: b,
                                    showPendingBadgeEdits: D,
                                    popoutAnchorRef: v ? V : void 0,
                                    containerRef: X,
                                }),
                                onClose: b,
                                onCreateTag: C,
                                editingMode: _,
                            }),
                            (0, i.jsx)("div", { ref: V }),
                            D &&
                                v &&
                                (0, i.jsxs)(i.Fragment, {
                                    children: [
                                        (0, i.jsx)(ez, { targetElementRef: X }),
                                        (0, i.jsx)(eH, { targetElementRef: X }),
                                    ],
                                }),
                        ],
                    }),
                    ef === P.eA$.PENDING_INCOMING &&
                        (0, i.jsx)(e2.A.Overlay, {
                            className: cz.profileOverlay,
                            children: (0, i.jsx)(eQ.A, {
                                user: u,
                                applicationId: ep,
                                guildId: x?.guildId ?? void 0,
                                channelId: h,
                                className: cz.profileBanner,
                            }),
                        }),
                    ev.map((e) => {
                        let { applicationId: t } = e;
                        return (0, i.jsx)(
                            e2.A.Overlay,
                            {
                                className: cz.profileOverlay,
                                children: (0, i.jsx)(eQ.A, {
                                    user: u,
                                    guildId: x?.guildId ?? void 0,
                                    channelId: h,
                                    isGameRelationship: !0,
                                    applicationId: t,
                                    className: cz.profileBanner,
                                }),
                            },
                            t,
                        );
                    }),
                    u.isProvisional &&
                        (0, i.jsx)(e2.A.Overlay, {
                            className: cz.profileOverlay,
                            children: (0, i.jsx)(tj, {
                                heading: eB.intl.string(eB.t.Iyka0U),
                                headingVariant: "body-md/semibold",
                                headingIcon: { icon: g.CircleErrorIcon, size: "xs" },
                                className: cz.profileBanner,
                                children: (0, i.jsx)(H.T, { userId: u.id, variant: "body-sm/normal" }),
                            }),
                        }),
                    (0, i.jsx)(e3.A, { user: u, className: cz.profileBanner }),
                    x?.private &&
                        (0, i.jsx)(e2.A.Overlay, {
                            className: cz.profileOverlay,
                            children: (0, i.jsx)(e4.A, { username: A }),
                        }),
                    (0, i.jsx)("div", {
                        className: cz.profileButtons,
                        children: (0, i.jsx)(na, {
                            user: u,
                            currentUser: m,
                            guildId: f,
                            originGuildId: p,
                            channelId: h,
                            displayProfile: x,
                            relationshipType: ef,
                            onClose: b,
                        }),
                    }),
                    D && "try-it-out" !== _ && (0, i.jsx)(eX.A, { isPremiumUser: (0, Z.ki)(m) }),
                    !eA && (0, i.jsx)(tM, { currentUser: m, displayProfile: x, canEditInPlace: M }),
                    u.bot && !u.isNonUserBot() && (0, i.jsx)(tV, { userId: u.id }),
                    eI.length > 0 &&
                        (0, i.jsx)(tj, {
                            heading: eB.intl.string(eB.t["Uv/eTx"]),
                            children: (0, i.jsx)(eJ.A, { applicationIds: eI }),
                        }),
                    (0, i.jsx)(tj, {
                        heading: eB.intl.string(eh ? eB.t["A//N4k"] : eB.t.a6XYD9),
                        children: (0, i.jsx)(e1.A, { userId: u.id, guildId: x?.guildId, tooltipDelay: 300 }),
                    }),
                    null != ex &&
                        (0, i.jsx)(tj, {
                            heading: eB.intl.string(eB.t.wlTO8v),
                            children: (0, i.jsx)(e$, { friendsSinceDate: ex }),
                        }),
                    x?.guildId != null &&
                        (0, i.jsx)(ti, {
                            userId: u.id,
                            guildId: x.guildId,
                            className: cz.profileRolesSection,
                            headingVariant: "body-xs/medium",
                            headingColor: "text-subtle",
                        }),
                    !eA &&
                        (M || eS) &&
                        (0, i.jsx)(tj, {
                            heading: eB.intl.string(eB.t["3fe7U5"]),
                            scrollTargetId: tn.bk.CONNECTIONS,
                            children: (0, i.jsx)(nE, {
                                applicationIdentities: ej,
                                connections: eb,
                                userId: u.id,
                                allowEditing: M,
                                className: cz.profileAppConnections,
                            }),
                        }),
                    !eA &&
                        eN &&
                        (0, i.jsx)(tj, {
                            heading: eB.intl.string(eB.t.PHjkRE),
                            scrollTargetId: tn.bk.APPS,
                            children: (0, i.jsx)(th, {
                                applicationRoleConnections: eE,
                                onClose: b,
                                className: cz.profileAppConnections,
                            }),
                        }),
                    !u.isNonUserBot() && (0, i.jsx)(sc, { userId: u.id }),
                ],
            }),
            (0, i.jsx)(cZ, { displayProfile: x, profileEffectOverride: T, isHovering: $ }),
            null != O && (0, i.jsx)(w.A, { frame: O, filterLayer: cq, fadeIn: R }),
        ],
    });
}
function cJ(e) {
    let { user: t, displayProfile: n, pendingThemeColors: l, forceShowPremium: r, children: s } = e,
        {
            theme: a,
            primaryColor: o,
            secondaryColor: d,
        } = (0, er.A)({ user: t, displayProfile: n, pendingThemeColors: l, isPreview: r }),
        { profileThemeStyle: u, profileThemeClassName: c } = (0, eA.A)({
            theme: a,
            themeType: null,
            primaryColor: o,
            secondaryColor: d,
        });
    return (0, i.jsx)("div", { className: c, style: u, children: s });
}
function cQ(e) {
    let t,
        n,
        {
            user: r,
            currentUser: d,
            guildId: c,
            originGuildId: g,
            channelId: I,
            messageId: y,
            roleId: O,
            sessionId: w,
            initialTabSection: G,
            initialScrollTarget: U,
            transitionState: F,
            customStatusPrompt: W,
            openedAt: H,
            onClose: K,
            sourceAnalyticsLocations: Z = [],
            themeContainerClassName: en,
        } = e,
        ei = r.id === d.id,
        el = l.useCallback(() => (0, cm.A)(ei, K), [ei, K]),
        er = l.useCallback(
            (e, t) => {
                (t((0, cm.d)(ei)),
                    (0, cm.A)(ei, () => {
                        (K(), e());
                    }));
            },
            [ei, K],
        ),
        {
            guildId: es,
            pendingGuildId: ea,
            isFetching: eo,
            handleSelectUserProfile: ed,
            handleRetry: eu,
            hasError: ec,
        } = (function (e) {
            let { userId: t, initialGuildId: n } = e,
                [i, r] = l.useState(n),
                [s, o] = l.useState(n),
                [d, u] = l.useState("idle"),
                [c, g] = l.useState(0),
                m = (0, a.bG)([ee.A], () => ee.A.getUserProfile(t)?.fetchError?.status ?? null, [t]),
                f = l.useCallback(() => {
                    (u("retrying"), g((e) => e + 1));
                }, []),
                p = l.useCallback((e) => {
                    (u("loading"), r(e ?? void 0));
                }, []);
            return (
                l.useEffect(() => {
                    let e = !1;
                    return (
                        (0, eI.A)(t, void 0, {
                            type: "modal",
                            guildId: i,
                            withMutualFriendsCount: !0,
                            withMutualFriends: !1,
                            withMutualGuilds: !0,
                        }).then(
                            () => {
                                e || (o(i), u("idle"));
                            },
                            () => {
                                e || (o(i), u("idle"));
                            },
                        ),
                        () => {
                            e = !0;
                        }
                    );
                }, [i, t, c]),
                {
                    guildId: s,
                    pendingGuildId: i,
                    isFetching: "idle" !== d,
                    hasError: "retrying" === d || (null != m && "loading" !== d),
                    handleSelectUserProfile: p,
                    handleRetry: 404 !== m && 429 !== m ? f : void 0,
                }
            );
        })({ userId: r.id, initialGuildId: c }),
        eg = (0, eP.n)(r.id, c),
        em = l.useMemo(() => (null != es ? { [es]: [r.id] } : {}), [es, r.id]);
    (0, v.Eq)(em, "UserProfileModalV2");
    let ef = n_(),
        ep = (0, a.bG)([q.A], () => q.A.hidePersonalInformation),
        eA = eh(r.id),
        eC = (0, ex.W)(r.id),
        eT = ec && !eC,
        eO = eA && !ep && !ec && !ef,
        eR = ef ? "try-it-out" : eO ? "edit" : "read-only",
        {
            pendingThemeColors: e_,
            avatarDecorationOverride: eL,
            avatarOverride: ew,
            bannerOverride: eD,
            accentColorOverride: eM,
            profileEffectOverride: eG,
            profileFrameOverride: eU,
        } = (function (e) {
            let { userId: t, guildId: n, editingMode: i } = e;
            return (0, a.cf)(
                [eb.A, C.default, z.Ay, ee.A],
                () => {
                    if ("read-only" === i) return eS;
                    let e = C.default.getUser(t);
                    if (null == e) return eS;
                    let l = eb.A.getTryItOutChanges(),
                        r =
                            "try-it-out" === i
                                ? {
                                      pendingThemeColors: l.tryItOutThemeColors,
                                      pendingAvatar: l.tryItOutAvatar,
                                      pendingBanner: l.tryItOutBanner,
                                      pendingAvatarDecoration: void 0,
                                      pendingProfileEffect: void 0,
                                      pendingAccentColor: void 0,
                                      pendingProfileFrame: void 0,
                                  }
                                : eb.A.getPendingChanges(n),
                        s = null != n ? z.Ay.getMember(n, t) : null,
                        a = ee.A.getUserProfile(t),
                        o = null != n ? ee.A.getGuildMemberProfile(t, n) : null;
                    return {
                        pendingThemeColors: r.pendingThemeColors,
                        avatarDecorationOverride: (0, ev.us)({
                            userValue: e.avatarDecoration,
                            guildValue: s?.avatarDecoration,
                            pendingValue: r.pendingAvatarDecoration,
                            guildId: n,
                        }),
                        avatarOverride: (0, ej.V7)({ userId: t, image: r.pendingAvatar, size: eE }),
                        bannerOverride: r.pendingBanner,
                        accentColorOverride: r.pendingAccentColor,
                        profileEffectOverride: (0, ev.us)({
                            userValue: a?.profileEffect,
                            guildValue: o?.profileEffect,
                            pendingValue: r.pendingProfileEffect,
                            guildId: n,
                        }),
                        profileFrameOverride: (0, ev.us)({
                            userValue: a?.profileFrame,
                            guildValue: o?.profileFrame,
                            pendingValue: r.pendingProfileFrame,
                            guildId: n,
                        }),
                    };
                },
                [t, n, i],
            );
        })({ userId: r.id, guildId: es, editingMode: eR }),
        {
            isExpanded: eF,
            isAnimating: eW,
            transition: eH,
            handleExpand: eV,
            handleCollapse: ez,
            refs: { expandIconButtonRef: eY, expandTabButtonRef: eK, collapseButtonRef: eq },
        } = (function () {
            let [e, t] = l.useState(() => window.innerWidth > 928),
                [n, i] = l.useState(!1),
                r = (0, u.p)(e, {
                    keys: (e) => (e ? "panel" : "empty"),
                    from: { progress: 0 },
                    enter: { progress: 1 },
                    leave: { progress: 0 },
                    config: { duration: 300, easing: cY },
                    onRest: () => i(!1),
                }),
                s = (0, A.A)("(min-width: 929px) and (min-height: 550px)"),
                a = l.useRef(null),
                o = l.useRef(null),
                d = l.useRef(null),
                c = l.useRef(null),
                g = l.useCallback(() => {
                    ((c.current = "collapse"), i(!0), t(!0));
                }, []),
                m = l.useCallback(() => {
                    ((c.current = "expand"), i(!0), t(!1));
                }, []);
            return (
                l.useEffect(() => {
                    if (!n) {
                        if ("collapse" === c.current && e) ((c.current = null), d.current?.focus());
                        else if ("expand" === c.current && !e) {
                            c.current = null;
                            let e = s ? o.current : a.current;
                            e?.focus();
                        }
                    }
                }, [e, n, s]),
                {
                    isExpanded: e,
                    isAnimating: n,
                    transition: r,
                    handleExpand: g,
                    handleCollapse: m,
                    refs: { expandIconButtonRef: a, expandTabButtonRef: o, collapseButtonRef: d },
                }
            );
        })(),
        eX = eA && !eF,
        eZ = eA && (!eF || eW),
        { defaultWishlistId: e$ } = (0, a.cf)([ee.A], () => ({ defaultWishlistId: ee.A.getFirstWishlistId(r.id) }));
    ((0, V.fw)({ wishlistId: e$, userId: r.id }),
        (t = (0, a.bG)([C.default], () => C.default.getCurrentUser()?.id)),
        (n = (0, a.bG)([T.A], () => T.A.shouldFetch())),
        (0, l.useEffect)(() => {
            null != t &&
                n &&
                (async function () {
                    S.h.dispatch({ type: "COLLECTIBLES_RECOMMENDATIONS_FETCH_START" });
                    try {
                        let e = await E.Bo.get({
                            url: "/storefront/recommended-items",
                            query: { application_ids: [P.FYj], limit: 100 },
                            rejectWithError: !0,
                        });
                        S.h.dispatch({
                            type: "COLLECTIBLES_RECOMMENDATIONS_FETCH_SUCCESS",
                            recommendation: {
                                skuIds: e.body.recommended_items.map((e) => {
                                    let { sku_id: t } = e;
                                    return t;
                                }),
                            },
                        });
                    } catch (t) {
                        let e = new N.LG(t);
                        ((0, k.o)(e), S.h.dispatch({ type: "COLLECTIBLES_RECOMMENDATIONS_FETCH_FAILURE" }));
                    }
                })();
        }, [t, n]));
    let eJ = (0, ek.fC)(),
        eQ = eT && (!eA || !eo),
        e1 = eA && ec,
        e4 = ea !== es || e1 || null != eJ.interactionType,
        e3 = (function (e) {
            let { user: t, currentUser: n } = e,
                { mutualFriendsCount: i, mutualGuilds: l } = (0, ac.Ay)(t),
                r = l?.length,
                s = (0, cF.A)(t),
                o = (0, a0.A)(t.id),
                d = (0, cU.A)(t),
                { hasNewWishlistItems: u, hasNewWidgets: c } = (0, sE.A)(t),
                g = [],
                m = t.id === n?.id,
                f = oT(t.id),
                p = (0, a.bG)([ee.A, s5.Ay, s7.A, z.Ay, C.default, e5.A], () => {
                    if (!t.bot) return !1;
                    let e = ee.A.getUserProfile(t.id)?.application?.popularApplicationCommandIds;
                    if (null == e || 0 === e.length) return !1;
                    let n = s7.A.getChannel(s5.Ay.getChannelId());
                    return null != n && (0, cW.D)(n, z.Ay, C.default, e5.A);
                }),
                h = (0, a.bG)([sk.A], () => t.bot && (0, cB.U)(sk.A.getActivities(t.id)).length > 0);
            if (t.isNonUserBot()) return [];
            if (t.bot)
                return (
                    p && g.push({ text: eB.intl.string(eB.t["0hKkS+"]), section: tn.RP.BOT_COMMANDS }),
                    h && g.push({ text: eB.intl.string(eB.t.chq59f), section: tn.RP.ACTIVITY }),
                    g.push({ text: (0, cV.A)(r), section: tn.RP.MUTUAL_GUILDS }),
                    g.push({ text: eB.intl.string(eB.t.WstFb0), section: tn.RP.BOT_DATA_ACCESS }),
                    g
                );
            let x = o.length > 0;
            return (
                (f || x) && g.push({ text: eB.intl.string(eB.t.laViwx), section: tn.RP.WIDGETS, showNewContentDot: c }),
                g.push({ text: eB.intl.string(eB.t.chq59f), section: tn.RP.ACTIVITY }),
                (m || (!m && d)) &&
                    g.push({ text: eB.intl.string(eB.t["7lZ31J"]), section: tn.RP.WISHLIST, showNewContentDot: u }),
                t.id !== n?.id &&
                    s &&
                    (g.push({ text: (0, cH.A)(i), section: tn.RP.MUTUAL_FRIENDS }),
                    g.push({ text: (0, cV.A)(r), section: tn.RP.MUTUAL_GUILDS })),
                g
            );
        })({ user: r, currentUser: d }),
        { analyticsLocations: e8 } = (0, b.Ay)([...Z, j.A.USER_PROFILE_MODAL_V2]),
        e7 = (0, J.pb)({
            layout: "MODAL_V2",
            userId: r.id,
            sourceSessionId: w,
            guildId: es,
            channelId: I,
            messageId: y,
            roleId: O,
        }),
        e9 = l.useCallback(() => {
            ((0, Q.Wn)({ analyticsLocations: e8, ...e7, action: tn.pt.SHOW_STYLES_PANEL }), eV());
        }, [e8, e7, eV]),
        te = l.useCallback(() => {
            ((0, Q.Wn)({ analyticsLocations: e8, ...e7, action: tn.pt.HIDE_STYLES_PANEL }), ez());
        }, [e8, e7, ez]),
        tt = (0, et.Ay)(r.id, es);
    (0, B.A)(e8, tt, tn.R7.MODAL_V2);
    let ti = void 0 !== eU ? eU?.skuId : tt?.profileFrame?.skuId,
        tl = (0, _.A)(ti),
        tr = (0, R.A)(ti),
        { profileFrameStyle: ts, profileFrameClassName: ta } = (0, D.A)(tl);
    (0, L.A)({ skuId: tt?.profileFrame?.skuId, openedAt: H, context: e7, analyticsLocations: e8 });
    let to = (0, a.bG)([C.default], () => $.Ay.canUsePremiumProfileCustomization(C.default.getCurrentUser())),
        td = ef || (ei && null != tt && to),
        tu = X.Ay.useName(tt?.guildId, I, r),
        tc = (0, M.GV)(),
        tg = (0, a.bG)([Y.A], () => (null != es ? Y.A.getGuild(es) : null)),
        tm = ei
            ? null != tg
                ? eB.intl.formatToPlainString(eB.t.M7OhOF, { guildName: tg.name })
                : eB.intl.string(eB.t.egQPgM)
            : eB.intl.format(eB.t.KRe1Fk, { name: tu });
    return (0, i.jsx)(b.f5, {
        value: e8,
        children: (0, i.jsx)(J.of, {
            value: e7,
            openedAt: H,
            fetchStartedAt: tt?.fetchStartedAt,
            fetchEndedAt: tt?.fetchEndedAt,
            isLoaded: tt?.isLoaded,
            children: (0, i.jsx)(ek.Hl, {
                value: eJ,
                children: (0, i.jsx)(eN.N, {
                    value: U,
                    children: (0, i.jsxs)(o.EO, {
                        "data-migration-pending": !0,
                        hideShadow: !0,
                        className: s()(lC.zr, { [lC.QF]: tt?.private === !0 }),
                        transitionState: F,
                        "aria-labelledby": tc,
                        parentComponent: "UserProfileModalV2",
                        children: [
                            (0, i.jsx)(sv, {
                                children: (0, i.jsxs)("div", {
                                    className: s()(cz.layoutContainer, ta, {
                                        [cz.editingPanelEnabled]: eA,
                                        [cz.editingPanelExpanded]: eA && eF,
                                        [cz.isAnimating]: eW,
                                    }),
                                    style: ts,
                                    children: [
                                        (0, i.jsxs)(cJ, {
                                            user: r,
                                            displayProfile: tt,
                                            pendingThemeColors: e_,
                                            forceShowPremium: td,
                                            children: [
                                                (0, i.jsxs)("div", {
                                                    className: lC.Oo,
                                                    children: [
                                                        (0, i.jsx)(no.A, { onClose: el }),
                                                        (0, i.jsx)(m.A, {
                                                            children: (0, i.jsx)(f.H, { id: tc, children: tm }),
                                                        }),
                                                        eZ &&
                                                            (0, i.jsx)(rS, {
                                                                buttonRef: eY,
                                                                onClick: e9,
                                                                className: cz.editingPanelExpandButtonCompact,
                                                            }),
                                                    ],
                                                }),
                                                eX &&
                                                    (0, i.jsx)("div", {
                                                        className: cz.editingPanelExpandButtonDefaultContainer,
                                                        children: (0, i.jsx)(rE, {
                                                            innerRef: eK,
                                                            onClick: e9,
                                                            className: cz.editingPanelExpandButtonDefault,
                                                        }),
                                                    }),
                                            ],
                                        }),
                                        (0, i.jsxs)(f.F, {
                                            children: [
                                                eA &&
                                                    eH((e, t) =>
                                                        t
                                                            ? (0, i.jsx)(rN, {
                                                                  className: s()(cz.editingPanel, {
                                                                      [cz.isExpanded]: eF,
                                                                  }),
                                                                  selectedGuildId: ea,
                                                                  originGuildId: g,
                                                                  onSelectGuildId: ed,
                                                                  onClose: te,
                                                                  collapseButtonRef: eq,
                                                                  isLoading: eo,
                                                                  isEditingDisabled: ec,
                                                              })
                                                            : null,
                                                    ),
                                                (0, i.jsxs)(e2.A, {
                                                    className: s()(en, lC.A7, cz.profileContentOuter),
                                                    innerClassName: cz.profileContentInner,
                                                    user: r,
                                                    displayProfile: tt,
                                                    themeType: ey.d.MODAL_V2,
                                                    pendingThemeColors: e_,
                                                    isPrivate: tt?.private === !0,
                                                    forceShowPremium: td,
                                                    children: [
                                                        (0, i.jsx)(cX, { displayProfile: tt, pendingBanner: eD }),
                                                        tt?.private === !0 && (0, i.jsx)(e6.A, {}),
                                                        !eT && (0, i.jsx)(u3, { className: cz.noticeContainer }),
                                                        eQ &&
                                                            (0, i.jsx)("div", {
                                                                className: cz.noticeContainer,
                                                                role: "alert",
                                                                children: (0, i.jsx)(sf, {
                                                                    icon: (0, i.jsx)(p.WarningIcon, {
                                                                        size: "sm",
                                                                        color: h.A.colors.ICON_FEEDBACK_WARNING,
                                                                    }),
                                                                    message: eB.intl.string(eB.t.L9wE7H),
                                                                    actionLabel:
                                                                        null != eu
                                                                            ? eB.intl.string(eB.t["5911Lb"])
                                                                            : void 0,
                                                                    onAction: eu,
                                                                    actionDisabled: !eA && eo,
                                                                    autoFocus: !0,
                                                                }),
                                                            }),
                                                        (0, i.jsx)("div", {
                                                            className: cz.profileCardToastContainer,
                                                            children: (0, i.jsx)(e0.A, {}),
                                                        }),
                                                        (0, i.jsxs)(sA, {
                                                            showScrim: e4,
                                                            showLoadingSpinner: eo,
                                                            className: cz.profileContentColumns,
                                                            children: [
                                                                (0, i.jsx)(c$, {
                                                                    user: r,
                                                                    currentUser: d,
                                                                    guildId: es,
                                                                    channelId: I,
                                                                    displayProfile: tt,
                                                                    nickname: tu,
                                                                    originGuildId: g,
                                                                    hasEntered: F === x.ip.ENTERED,
                                                                    customStatusPrompt: W,
                                                                    onClose: el,
                                                                    onCreateTag: er,
                                                                    avatarDecorationOverride: eL,
                                                                    avatarOverride: ew,
                                                                    bannerOverride: eD,
                                                                    accentColorOverride: eM,
                                                                    profileEffectOverride: eG,
                                                                    profileFrame: tl,
                                                                    fadeInProfileFrame: tr,
                                                                    editingMode: eR,
                                                                    isLoading: eo,
                                                                }),
                                                                r.isNonUserBot() &&
                                                                    (0, i.jsx)(sr, {
                                                                        user: r,
                                                                        className: cz.nonUserBotIllustration,
                                                                    }),
                                                                e3.length > 0 &&
                                                                    (0, i.jsx)(u1, {
                                                                        user: r,
                                                                        currentUser: d,
                                                                        displayProfile: tt,
                                                                        guildId: es,
                                                                        channelId: I,
                                                                        modalKey: eg,
                                                                        items: e3,
                                                                        initialSection: G,
                                                                        onClose: el,
                                                                    }),
                                                            ],
                                                        }),
                                                    ],
                                                }),
                                            ],
                                        }),
                                    ],
                                }),
                            }),
                            (0, i.jsx)(r8, { userId: r.id, guildId: es, className: cz.pendingChangesToolbar }),
                        ],
                    }),
                }),
            }),
        }),
    });
}
function c0(e) {
    return (0, i.jsx)(nR, { children: (0, i.jsx)(cQ, { ...e }) });
}
