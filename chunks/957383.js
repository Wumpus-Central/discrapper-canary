n.d(t, { A: () => cb });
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
    h = n(738188),
    p = n(646514),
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
    M = n(875741),
    D = n(915089),
    G = n(713517),
    U = n(645507),
    F = n(922590),
    B = n(821269),
    W = n(397562),
    H = n(433380),
    V = n(634110),
    z = n(696451),
    Y = n(71393),
    K = n(994500),
    q = n(351906),
    X = n(562153),
    Z = n(474090),
    J = n(463057),
    $ = n(183555),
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
    eh = n(46653);
function ep(e) {
    let t = (0, a.bG)([eh.default], () => eh.default.getId() === e),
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
    eM = n(70283),
    eD = n(982240);
function eG() {
    return (0, a.bG)([C.default, eD.Ay], () => {
        let e = C.default.getCurrentUser()?.id;
        return null != e && (eD.Ay.getBadgeById(eM.$.PREMIUM_TENURE, e)?.auto_unhidden ?? !1);
    });
}
var eU = n(262),
    eF = n(263775),
    eB = n(49999),
    eW = n(792996);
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
                [eD.Ay],
                () => (null != t && eD.Ay.hasCatalogFor(t) ? eD.Ay.getBadges(t).some((e) => e.owned) : null),
                [t],
            )),
            (r = (0, et.Ay)(t)),
            (s = (0, eU.A)(r)),
            n ?? s.length > 0),
        c = (0, a.bG)([C.default], () => C.default.getCurrentUser()?.id),
        g = (0, eL.V)({ currentUserId: c }),
        m = eG(),
        { reducedMotion: f } = l.useContext(eR.C),
        h = (0, y.A)((e) => e.isOpen),
        p = u && !g.isPending && !m,
        [x, A] = (0, eF.kn)(p && !h ? [eT.M.BADGE_CUSTOMIZATION_WEB_COACHMARK] : []),
        I = x === eT.M.BADGE_CUSTOMIZATION_WEB_COACHMARK;
    return (l.useLayoutEffect(() => {
        if (I)
            return () => {
                y.A.getState().isOpen && A(eB.i.TAKE_ACTION);
            };
    }, [I, A]),
    I)
        ? (0, i.jsx)(eO.A, {
              targetElementRef: o,
              position: "right",
              gradientColor: "blue",
              graphic: { type: "rive", rive: e_.U, props: { dataBinding: { on: !0, reducedMotion: f.enabled } } },
              title: eW.intl.string(eW.t["9JoKQb"]),
              body: eW.intl.string(d ? eW.t.p82vky : eW.t.IDh31t),
              onRequestClose: () => A(eB.i.USER_DISMISS),
              actions: [
                  {
                      text: eW.intl.string(eW.t["4P5I8V"]),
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
              title: eW.intl.string(eW.t.ZRLAIy),
              body: eW.intl.string(eW.t.sEGQaJ),
              onRequestClose: () => r(eB.i.USER_DISMISS),
              actions: [
                  {
                      text: eW.intl.string(eW.t.hvVgAZ),
                      onClick: function () {
                          (r(eB.i.TAKE_ACTION),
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
function eJ(e) {
    let { friendsSinceDate: t } = e;
    return (0, i.jsx)(eZ.E, { variant: "body-sm/normal", children: t });
}
var e$ = n(361311),
    eQ = n(477534),
    e0 = n(439053),
    e1 = n(743987),
    e6 = n(312381),
    e4 = n(501193),
    e2 = n(383448),
    e3 = n(946356),
    e7 = n(804329),
    e8 = n(317525),
    e5 = n(576705),
    e9 = n(7864),
    te = n(166005),
    tt = n(900179),
    tn = n(518477);
function ti(e) {
    let { userId: t, guildId: n, ...l } = e,
        { trackUserProfileAction: r } = (0, $.NJ)(),
        s = (0, a.bG)([Y.A], () => Y.A.getGuild(n)),
        o = (0, a.bG)([z.Ay], () => z.Ay.getMember(n, t)),
        d = o?.roles,
        u = (0, a.yK)([e8.A], () => e8.A.getManyRoles(n, d ?? []).sort(e9.AT), [d, n]),
        [c] = (0, a.yK)([e5.A], () => [e5.A.can(P.xBc.MANAGE_ROLES, s), e5.A.getGuildVersion(n)]);
    if (null == s) return null;
    let g = c && null != o;
    return 0 !== u.length || g
        ? (0, i.jsx)(tt.A, {
              heading: eW.intl.string(eW.t["LPJmL/"]),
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
function th(e) {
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
                                children: eW.intl.format(eW.t.zIT9YA, { applicationHook: () => t.application.name }),
                            }),
                        ],
                    }),
                    null != s && s.length > 0 ? (0, i.jsx)("div", { className: tf.yu, children: s }) : null,
                ],
            }),
        ],
    });
}
function tp(e) {
    let { applicationRoleConnections: t, className: n, onClose: l } = e,
        { trackUserProfileAction: r } = (0, $.NJ)(),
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
                          children: (0, i.jsx)(th, {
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
        s = r ? g.CircleErrorIcon : h.WarningIcon;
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
            onBlur: h,
            onKeyDown: p,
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
        onBlur: h,
        onKeyDown: p,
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
            preview: h,
            placeholder: p,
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
            (null != I && t.length > I ? eW.intl.formatToPlainString(eW.t.ICT5S6, { maxLength: I }) : void 0) ?? j);
    return (0, i.jsx)(tP, {
        isEditing: n,
        preview: h,
        placeholder: p,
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
            placeholder: p,
            emojiPickerIntention: v,
        }),
    });
}
let t_ = [
    { value: "HAIKU", label: () => eW.intl.string(eW.t["azW8+y"]) },
    { value: "GAME_CHARACTER", label: () => eW.intl.string(eW.t.CXkR1L) },
    { value: "TELL_US", label: () => eW.intl.string(eW.t.eutr4P) },
    { value: "FUN_FACT", label: () => eW.intl.string(eW.t.wA2XhW) },
    { value: "THREE_EMOJI", label: () => eW.intl.string(eW.t["ZPB6+J"]) },
    { value: "LIFE_ONE_SENTENCE", label: () => eW.intl.string(eW.t.qqCBRd) },
    { value: "VILLAIN_ORIGIN", label: () => eW.intl.string(eW.t.lnZQ9J) },
    { value: "BRIEF_INTRO", label: () => eW.intl.string(eW.t.w0Xxhk) },
    { value: "VIBE_CHAOTIC_OR_CALM", label: () => eW.intl.string(eW.t.ul8ANJ) },
    { value: "VIBE_FIVE_WORDS", label: () => eW.intl.string(eW.t.u7WCGI) },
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
        f = J.Ay.canUsePremiumProfileCustomization(c),
        h = (0, tC.U)({ location: "user_profile_modal_edit" }),
        {
            value: p,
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
                        h = l.useRef(!1),
                        p = l.useRef(!0),
                        x = l.useRef(!1),
                        A = l.useCallback(() => {
                            ((p.current = !1), d(t), s("editing"));
                        }, [t]),
                        I = l.useRef(o);
                    l.useLayoutEffect(() => {
                        I.current = o;
                    });
                    let v = l.useCallback(() => {
                            p.current || ((p.current = !0), n(I.current), s("done"));
                        }, [n]),
                        j = l.useCallback(() => {
                            p.current || ((p.current = !0), s("done"));
                        }, []);
                    (l.useEffect(() => {
                        "done" === r && (h.current && g.current?.focus({ preventScroll: !0 }), (h.current = !1));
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
                                    (e.preventDefault(), e.stopPropagation(), (h.current = !0), j());
                            },
                            [u, j],
                        ),
                        y = l.useCallback(() => {
                            ((h.current = !0), v(), f.current?.blur());
                        }, [v]),
                        C = l.useCallback(() => {
                            ((h.current = !0), j(), f.current?.blur());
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
        })({ value: p, onCommit: A }),
        v = !(0, tA.uJ)(x),
        j = (0, a.bG)([eb.A], () => eb.A.getErrors(m)),
        b = (0, tb.EC)(m),
        y = j.bio?.[0],
        E = b?.bio?.[0],
        S = l.useMemo(() => {
            let e;
            return ((e = Math.floor(Math.random() * t_.length)), t_[e]);
        }, []),
        N = g ? eW.intl.string(eW.t.yPJ9xr) : S.label();
    return !g || f
        ? (0, i.jsx)(tR, {
              ...I,
              className: u,
              preview: v ? (0, i.jsx)(tI.A, { userBio: x, setLineClamp: !1 }) : null,
              placeholder: N,
              editButtonAriaLabel: eW.intl.string(eW.t.lO3n7a),
              label: eW.intl.string(eW.t["YWo+Zd"]),
              emojiPickerIntention: tL.EmojiIntention.PROFILE,
              maxLength: h,
              error: y,
              warning: E,
          })
        : v
          ? (0, i.jsx)(tI.A, { userBio: x, setLineClamp: !1, textColor: "text-muted" })
          : null;
}
var tM = n(430626);
function tD(e) {
    let { currentUser: t, displayProfile: n, canEditInPlace: l } = e,
        { context: r } = (0, $.NJ)(),
        s = n?.bio,
        a = !(0, tA.uJ)(s),
        o = n?.guildId != null,
        d = o && J.Ay.canUsePremiumProfileCustomization(t),
        u = d ? eW.intl.string(eW.t.jVai8N) : eW.intl.string(eW.t.ZzAR2Y),
        c = (0, J.TW)(t) ? eW.intl.string(eW.t["5AFxuK"]) : eW.intl.string(eW.t.N6ixy8),
        g = l && d ? { icon: tx.NitroWheelIcon, tooltip: c } : void 0;
    return (l || a) && (!l || !o || a || d)
        ? (0, i.jsx)(tj, {
              heading: u,
              hideHeading: !l,
              headingIcon: g,
              children: l
                  ? (0, i.jsx)(tw, { displayProfile: n, className: tM.u })
                  : (0, i.jsx)(tI.A, { userBio: s, guildId: r?.guildId, setLineClamp: !1 }),
          })
        : null;
}
var tG = n(514042),
    tU = n(194261),
    tF = n(9578),
    tB = n(125369);
function tW(e) {
    let { termsOfServiceUrl: t, privacyPolicyUrl: n, sectionComponent: l = tt.A } = e;
    return null == t && null == n
        ? null
        : (0, i.jsx)(l, {
              heading: eW.intl.string(eW.t.l6DP2n),
              children: (0, i.jsxs)("div", {
                  className: tB.p_,
                  children: [
                      null != t && (0, i.jsx)(tH, { icon: tG.FileIcon, url: t, children: eW.intl.string(eW.t.s7STcY) }),
                      null != n && (0, i.jsx)(tH, { icon: tU.LockIcon, url: n, children: eW.intl.string(eW.t.kH3JR5) }),
                  ],
              }),
          });
}
function tH(e) {
    let { icon: t, url: n, children: l } = e;
    return (0, i.jsxs)(tF.A, {
        href: n,
        className: tB.SF,
        useDefaultUnderlineStyles: !1,
        trusted: !1,
        children: [
            (0, i.jsx)(t, { className: tB.wP, color: "currentColor", width: 20, height: 20, size: "custom" }),
            (0, i.jsx)(eZ.E, { variant: "body-sm/medium", color: "text-default", selectable: !0, children: l }),
        ],
    });
}
function tV(e) {
    let { userId: t } = e,
        n = (0, a.bG)([ee.A], () => ee.A.getUserProfile(t)?.application);
    return (0, i.jsx)(tW, {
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
    tJ = n(100663),
    t$ = n(570314),
    tQ = n(200035),
    t0 = n(571077),
    t1 = n(603131),
    t6 = n(192308),
    t4 = n(534890),
    t2 = n(308528),
    t3 = n(993401);
function t7(e) {
    let { userId: t, onClose: n } = e,
        i = l.useCallback(() => {
            (t2.A.openPrivateChannel({ recipientIds: t }), n?.(), (0, t6.s7)());
        }, [t, n]);
    return { action: tn.pt.SEND_MESSAGE, icon: t4.ChatIcon, onClick: i, text: eW.intl.string(eW.t.zROXEV) };
}
function t8(e) {
    let { userId: t, onClose: n, variant: l = "primary", ...r } = e,
        s = t7({ userId: t, onClose: n });
    return (0, i.jsx)(t3.FD, { variant: l, ...s, ...r });
}
function t5(e) {
    let { userId: t, onClose: n, variant: l = "primary", ...r } = e,
        { text: s, ...a } = t7({ userId: t, onClose: n });
    return (0, i.jsx)(t3.q3, { tooltipText: s, "aria-label": s, variant: l, ...a, ...r });
}
var t9 = n(706482),
    ne = n(34188),
    nt = n(969935);
function nn(e) {
    let { analyticsLocations: t, newestAnalyticsLocation: n } = (0, b.Ay)(),
        r = l.useCallback(() => {
            (0, nt.Cz)({ analyticsLocations: t, analyticsSource: n });
        }, [t, n]);
    return (0, i.jsx)(t3.q3, {
        action: "VISIT_SHOP",
        icon: ne.ShopIcon,
        tooltipText: eW.intl.string(eW.t.b2d0N0),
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
            (0, i.jsx)(t$.A, { user: t, variant: a ? "secondary" : "primary" }),
            (0, i.jsx)(t0.A, { user: t, guildId: n }),
            o
                ? (0, i.jsx)(t8, { userId: t.id, onClose: tz.A.popAll, variant: "secondary", autoFocus: !0 })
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
                { context: d, trackUserProfileAction: u } = (0, $.NJ)(),
                c = (0, et.Ay)(t.id, n);
            return ep(t.id) || c?.guildId == null
                ? null
                : r?.guildId != null
                  ? (0, i.jsx)(tZ.Dr, {
                        id: "view-main-profile",
                        label: eW.intl.string(eW.t.GISTta),
                        subtext: eW.intl.formatToPlainString(eW.t["mn/nW2"], {
                            displayName: X.Ay.getName(void 0, void 0, t),
                        }),
                        action: () => {
                            (s?.(),
                                (0, tJ.openUserProfileModal)({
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
                          label: eW.intl.string(eW.t.DisZzB),
                          subtext: eW.intl.formatToPlainString(eW.t["mn/nW2"], { displayName: X.Ay.getName(n, l, t) }),
                          action: () => {
                              (s?.(),
                                  (0, tJ.openUserProfileModal)({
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
        h = g.length > 0 || m || f;
    return t.isNonUserBot()
        ? (0, i.jsx)(t1.l, { user: t, viewProfileItem: c })
        : t.bot
          ? (0, i.jsx)(nr, { user: t, guildId: l, viewProfileItem: c })
          : o === P.eA$.BLOCKED
            ? null
            : t.id === n.id
              ? (0, i.jsxs)(i.Fragment, {
                    children: [
                        (0, i.jsx)(t8, { userId: t.id, variant: "primary", disabled: !0 }),
                        (0, i.jsx)(nn, {}),
                        (0, i.jsx)(t9.Zt, { user: t, guildId: l, viewProfileItem: c }),
                    ],
                })
              : o === P.eA$.PENDING_INCOMING
                ? (0, i.jsxs)(i.Fragment, {
                      children: [
                          (0, i.jsx)(t8, { userId: t.id, onClose: tz.A.popAll, autoFocus: !0 }),
                          (0, i.jsx)(tK.kc, { user: t, guildId: l }),
                          (0, i.jsx)(t9.Zt, { user: t, guildId: l }),
                      ],
                  })
                : o === P.eA$.FRIEND || o === P.eA$.PENDING_OUTGOING
                  ? (0, i.jsxs)(i.Fragment, {
                        children: [
                            (0, i.jsx)(t8, { userId: t.id, onClose: tz.A.popAll, autoFocus: !0 }),
                            (0, i.jsx)(ni.Ef, { user: t, relationshipType: o, analyticsLocation: u }),
                            (0, i.jsx)(tK.kc, { user: t, guildId: l }),
                            (0, i.jsx)(t9.Zt, { user: t, guildId: l, viewProfileItem: c }),
                        ],
                    })
                  : o === P.eA$.NONE && h
                    ? (0, i.jsxs)(i.Fragment, {
                          children: [
                              (0, i.jsx)(t8, { userId: t.id, onClose: tz.A.popAll, autoFocus: !0 }),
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
    nh = n(129230),
    np = n(486020),
    nx = n(889558),
    nA = n(783419);
let nI = "User Profile Modal V2";
function nv(e) {
    let t = eo.A.get(e);
    ((0, nf.A)({ platformType: t.type, location: nI }),
        nh.default.track(P.HAw.ACCOUNT_LINK_STEP, {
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
                              ? `${a.name}, ${t.name}, ${eW.intl.string(eW.t.q5jLJB)}`
                              : `${t.name}, ${eW.intl.string(eW.t.q5jLJB)}`,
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
    let r = np.Ay.getApplicationIconURL({ id: l.id, icon: l.icon });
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
                        alt: eW.intl.formatToPlainString(eW.t.rtm15P, { name: l }),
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
                                    children: eW.intl.format(eW.t["9rfonh"], { date: a }),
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
                            children: eW.intl.string(eW.t.syl6HS),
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
        c = (0, a.bG)([C.default], () => J.Ay.canUsePremiumProfileCustomization(C.default.getCurrentUser())),
        g = c ? nP : n,
        m = !c && s?.id === "premiumTryItOut",
        f = l.useCallback(() => {
            o(g);
        }, [g]),
        h = l.useMemo(
            () => ({ selectedPanel: g, readyPanel: s, handlePanelTransitionComplete: f, navigate: d, goBack: u }),
            [g, s, f, d, u],
        );
    return (0, i.jsx)(nO.Provider, { value: m, children: (0, i.jsx)(nT.Provider, { value: h, children: t }) });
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
    nM = n(534514),
    nD = n(805251),
    nG = n(43990),
    nU = n(39623),
    nF = n(890377),
    nB = n(517461),
    nW = n(609425),
    nH = n(145359),
    nV = n(804661),
    nz = n(465794),
    nY = n(468450),
    nK = n(462887),
    nq = n(765178),
    nX = n(736653),
    nZ = n(461797),
    nJ = n(469054),
    n$ = n(601298),
    nQ = n(207803);
function n0() {
    let e = (0, nX.Ay)(),
        t = (0, nK.q)(e),
        n = l.useCallback(
            (e) => {
                let n = (0, nZ.Wt)(e);
                (0, nQ.w5)({
                    banner: (0, n$.X)({
                        assetOrigin: nJ.E.NEW_ASSET,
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
            (nh.default.track(P.HAw.TRY_IT_OUT_PRESET_SHUFFLED, { preset: t }),
                n(t),
                nq.O.announce(eW.intl.formatToPlainString(eW.t.M2Hj9s, { presetName: i.getName() })));
        }, [n])
    );
}
var n1 = n(487233),
    n6 = n(999618),
    n4 = n(317097),
    n2 = n(602853),
    n3 = n(265872),
    n7 = n(79800),
    n8 = n(654107),
    n5 = n(930349);
function n9(e) {
    let { user: t, disabled: n = !1 } = e,
        r = l.useRef(null),
        s = (0, n2.r)(p.A.unsafe_rawColors.PRIMARY_530).hex(),
        o = (0, n8.rh)(t.getAvatarURL(null, 80), s, !1),
        { pendingAccentColor: d, savedAccentColor: u } = (0, a.cf)([eb.A, ee.A], () => ({
            pendingAccentColor: eb.A.getPendingChanges().pendingAccentColor,
            savedAccentColor: ee.A.getUserProfile(t.id)?.accentColor,
        })),
        c = d ?? u ?? (0, n4.LX)(o[0] ?? s),
        g = l.useCallback((e) => (0, ty.p)({ accentColor: e }), []);
    return (0, i.jsx)(n3.Y, {
        targetElementRef: r,
        renderPopout: (e) => (0, i.jsx)(n7.H7, { ...e, value: c, onChange: g, suggestedColors: o, showEyeDropper: !0 }),
        children: (e) =>
            (0, i.jsx)(n5.A, {
                ...e,
                variant: "bar",
                buttonRef: r,
                disabled: n,
                fieldA11yLabel: eW.intl.string(eW.t["/X3fkf"]),
                editButtonA11yLabel: eW.intl.string(eW.t.kRMJ1v),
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
        s = (0, n2.r)(p.A.unsafe_rawColors.PRIMARY_800).hex(),
        a = t?.primaryColor ?? (0, n4.LX)(s),
        { hex: o } = (0, it.A)(a),
        d = t?.getPreviewBanner(n, l, 296) ?? void 0;
    return null != d ? (0, i.jsx)(ir, { src: d, imageDescription: r }) : (0, i.jsx)(il, { backgroundColor: o });
}
function ia(e) {
    let {
        displayProfile: t,
        bannerChange: n,
        fieldA11yLabel: l = eW.intl.string(eW.t.yiRnNO),
        imageDescription: r,
        ...s
    } = e;
    return (0, i.jsx)(n5.A, {
        ...s,
        fieldA11yLabel: l,
        editButtonA11yLabel: eW.intl.string(eW.t["W86r+Q"]),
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
            currentProfileBanner: g,
            hasMainProfileFallback: m,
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
                o = null === i;
            return {
                displayProfile: n,
                pendingBanner: i,
                bannerChange: o && s && !a ? void 0 : i,
                currentValueA11yLabel: (0, ie.ID)(i, r),
                currentProfileBanner: r,
                hasMainProfileFallback: s && null != l,
            };
        })(t, n),
        f = (0, ev.Ac)(d, g)
            ? {
                  onClick: () => (0, nY.rM)(null, g, (e) => (0, ty.p)({ guildId: n ?? void 0, banner: e })),
                  type: m ? "reset" : "remove",
                  accessibleLabel: eW.intl.string(m ? eW.t.jHlJNS : eW.t.tT9n7D),
              }
            : void 0,
        h = (0, io.P)({ guildId: n, returnRef: a });
    return (0, i.jsx)(ia, {
        buttonRef: a,
        displayProfile: o,
        bannerChange: u,
        currentValueA11yLabel: c,
        variant: "square",
        affordance: f,
        onClick: h,
        "aria-haspopup": "dialog",
        disabled: r,
        errorMessageId: s,
    });
}
var iu = n(259065),
    ic = n(922301),
    ig = n(16371),
    im = n(523312);
let ih = "heading-xl/semibold";
function ip(e) {
    let { displayName: t, displayNameStyles: n, shouldAnimate: l = !1 } = e;
    return (0, i.jsx)("div", {
        "aria-hidden": !0,
        className: s()(im.MC, { [im.Xn]: null != n }),
        children:
            null != n
                ? (0, i.jsx)(eZ.E, {
                      variant: ih,
                      children: (0, i.jsx)(ig.A, {
                          userName: t,
                          displayNameStyles: n,
                          effectDisplayType: l ? ic.G.ANIMATED : ic.G.STATIC,
                          shouldWrap: !1,
                          inProfile: !0,
                          loop: !0,
                      }),
                  })
                : (0, i.jsx)(eZ.E, { variant: ih, className: im.kr, children: t }),
    });
}
function ix(e) {
    let {
        displayName: t,
        displayNameStyles: n,
        fieldA11yLabel: l = eW.intl.string(eW.t.vKBV4A),
        shouldAlwaysAnimate: r = !1,
        ...s
    } = e;
    return (0, i.jsx)(n5.A, {
        ...s,
        fieldA11yLabel: l,
        editButtonA11yLabel: eW.intl.string(eW.t.lsjENp),
        renderPreview: (e) => (0, i.jsx)(ip, { displayNameStyles: n, displayName: t, shouldAnimate: r || e }),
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
            userDisplayNameStyles: h,
            guildDisplayNameStyles: p,
            pendingDisplayNameStyles: x,
        } = (0, ev.B0)(t, n ?? void 0),
        A = u ? p : h,
        I = void 0 !== x,
        v = null === x,
        j = u && null != h,
        y = (0, ev.lw)({ pendingValue: x, userValue: h, guildValue: p, guildId: n ?? void 0 }),
        E = (0, ev.lw)({ pendingValue: u ? f : m, guildValue: c, userValue: g, guildId: n ?? void 0 }) ?? t.username,
        S = I ? null != x : null != A,
        N =
            null != y && S
                ? {
                      onClick: () => (0, ty.p)({ guildId: n ?? void 0, displayNameStyles: null }),
                      type: j ? "reset" : "remove",
                      accessibleLabel: eW.intl.string(j ? eW.t.en3ogK : eW.t["Wqmi/h"]),
                  }
                : void 0,
        k = l.useCallback(() => {
            (o?.(), (0, iu.L)({ analyticsLocations: d, guildId: n ?? void 0, stackingBehavior: "stack" }));
        }, [d, n, o]);
    return (0, i.jsx)(ix, {
        affordance: (!v && (I || null != A)) || j ? N : "add",
        variant: "bar",
        onClick: k,
        currentValueA11yLabel: (0, ie.I9)(y),
        "aria-haspopup": "dialog",
        errorMessageId: s,
        displayName: E,
        displayNameStyles: y,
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
                    (0, i.jsx)(nM.D, {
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
                  (0, i.jsx)(g.CircleErrorIcon, { size: "xs", color: p.A.colors.TEXT_FEEDBACK_CRITICAL }),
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
                            n.e(317446),
                            n.e(71866),
                            n.e(587882),
                            n.e(891473),
                            n.e(411938),
                            n.e(198496),
                            n.e(797845),
                            n.e(521332),
                            n.e(267526),
                            n.e(669174),
                            n.e(967062),
                            n.e(408734),
                            n.e(306968),
                            n.e(635014),
                            n.e(653383),
                            n.e(857052),
                            n.e(9796),
                            n.e(952068),
                            n.e(768289),
                            n.e(772565),
                            n.e(101013),
                            n.e(79492),
                            n.e(924526),
                            n.e(533781),
                            n.e(328276),
                            n.e(225307),
                            n.e(683426),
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
                            n.e(74336),
                            n.e(978898),
                            n.e(406322),
                            n.e(942571),
                            n.e(464759),
                            n.e(763343),
                            n.e(775417),
                            n.e(194704),
                            n.e(493888),
                            n.e(274461),
                            n.e(270520),
                            n.e(384054),
                            n.e(731841),
                            n.e(544242),
                            n.e(616090),
                            n.e(796662),
                            n.e(34494),
                            n.e(816348),
                            n.e(109383),
                            n.e(216804),
                            n.e(703728),
                            n.e(301815),
                            n.e(713398),
                            n.e(10985),
                            n.e(171206),
                            n.e(828178),
                            n.e(45036),
                            n.e(974119),
                            n.e(206988),
                            n.e(434683),
                            n.e(88878),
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
                            n.e(831854),
                            n.e(10886),
                            n.e(84993),
                            n.e(592268),
                            n.e(374962),
                            n.e(553627),
                            n.e(887141),
                            n.e(736919),
                            n.e(459257),
                            n.e(631323),
                            n.e(464452),
                            n.e(243852),
                            n.e(714144),
                            n.e(458855),
                            n.e(305161),
                            n.e(141648),
                            n.e(17256),
                            n.e(849071),
                            n.e(60268),
                            n.e(598761),
                            n.e(60955),
                            n.e(887093),
                            n.e(393336),
                            n.e(126437),
                            n.e(481647),
                            n.e(749248),
                            n.e(704434),
                            n.e(900361),
                            n.e(21921),
                            n.e(811310),
                            n.e(676418),
                            n.e(166495),
                            n.e(362274),
                            n.e(331549),
                            n.e(570849),
                            n.e(45072),
                            n.e(942724),
                            n.e(139970),
                            n.e(173764),
                            n.e(940258),
                            n.e(161275),
                            n.e(761253),
                            n.e(357688),
                            n.e(308555),
                            n.e(857467),
                            n.e(508371),
                            n.e(763096),
                            n.e(858164),
                            n.e(885434),
                            n.e(586127),
                            n.e(977547),
                            n.e(41250),
                            n.e(179049),
                            n.e(132737),
                            n.e(606949),
                            n.e(344502),
                            n.e(146070),
                            n.e(836863),
                            n.e(854622),
                            n.e(629482),
                            n.e(590365),
                            n.e(989088),
                            n.e(37977),
                            n.e(136149),
                            n.e(470068),
                            n.e(817989),
                            n.e(177102),
                            n.e(141049),
                            n.e(147626),
                            n.e(647177),
                            n.e(613867),
                            n.e(689393),
                            n.e(727779),
                            n.e(668802),
                            n.e(412743),
                            n.e(717602),
                            n.e(787813),
                            n.e(891585),
                            n.e(203589),
                            n.e(382465),
                            n.e(294857),
                            n.e(15481),
                            n.e(631358),
                            n.e(980925),
                            n.e(459414),
                            n.e(335395),
                            n.e(882777),
                            n.e(945413),
                            n.e(402026),
                            n.e(163235),
                            n.e(632756),
                            n.e(564850),
                            n.e(941040),
                            n.e(124791),
                            n.e(648344),
                            n.e(170104),
                            n.e(491793),
                            n.e(553984),
                            n.e(902564),
                            n.e(884601),
                            n.e(650489),
                            n.e(704727),
                            n.e(374916),
                            n.e(214285),
                            n.e(248330),
                            n.e(803332),
                            n.e(373004),
                            n.e(13974),
                            n.e(938149),
                            n.e(408362),
                            n.e(741678),
                            n.e(852617),
                            n.e(125964),
                            n.e(83835),
                            n.e(737021),
                            n.e(775951),
                            n.e(254506),
                            n.e(874342),
                            n.e(533015),
                            n.e(976516),
                            n.e(400501),
                            n.e(985794),
                            n.e(695358),
                            n.e(767837),
                            n.e(473384),
                            n.e(432209),
                            n.e(229657),
                            n.e(996868),
                            n.e(368062),
                            n.e(568071),
                            n.e(667092),
                            n.e(709657),
                            n.e(859991),
                            n.e(709371),
                            n.e(599719),
                            n.e(987478),
                            n.e(858337),
                            n.e(329004),
                            n.e(97210),
                            n.e(260218),
                            n.e(649520),
                            n.e(493014),
                            n.e(935948),
                            n.e(562168),
                            n.e(215920),
                            n.e(401518),
                            n.e(698547),
                            n.e(355949),
                            n.e(24922),
                            n.e(427527),
                            n.e(24889),
                            n.e(522261),
                            n.e(213924),
                            n.e(932606),
                            n.e(593020),
                            n.e(338601),
                            n.e(334119),
                            n.e(702813),
                            n.e(39038),
                            n.e(901922),
                            n.e(804786),
                            n.e(9205),
                            n.e(720590),
                            n.e(68532),
                            n.e(428367),
                            n.e(144989),
                            n.e(179745),
                            n.e(529570),
                            n.e(678050),
                            n.e(93286),
                            n.e(431714),
                            n.e(36947),
                            n.e(836150),
                            n.e(365074),
                            n.e(294607),
                            n.e(472789),
                            n.e(137937),
                            n.e(877745),
                            n.e(497746),
                            n.e(803191),
                            n.e(111346),
                            n.e(940248),
                            n.e(271217),
                            n.e(396325),
                            n.e(288688),
                            n.e(91145),
                            n.e(8679),
                            n.e(512162),
                            n.e(866008),
                            n.e(256983),
                            n.e(830750),
                            n.e(482511),
                            n.e(150200),
                            n.e(285350),
                            n.e(775627),
                            n.e(829961),
                            n.e(769369),
                            n.e(407327),
                            n.e(311471),
                            n.e(70008),
                            n.e(517583),
                            n.e(655602),
                            n.e(404686),
                            n.e(717460),
                            n.e(461437),
                            n.e(561622),
                            n.e(44761),
                            n.e(398254),
                            n.e(231839),
                            n.e(143302),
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
        affordance: o ? { onClick: d, type: "remove", accessibleLabel: eW.intl.string(eW.t["Wqmi/h"]) } : void 0,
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
    iM = 0;
var iD = n(993408),
    iG = n(841702),
    iU = n(515718),
    iF = n(94039);
function iB(e) {
    "" !== e.thumbnailPreviewSrc && (0, iU.NN)(e.thumbnailPreviewSrc).catch(() => {});
}
var iW = n(599752),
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
                s = l.useMemo(() => (0, iD.wo)(r, i), [r, i]),
                a = (0, iF.A)({ enabled: t, isInteracting: n, items: s, preload: iB });
            return null != a ? { skuId: a.skuId } : null;
        })({ enabled: r && !a && !o, isInteracting: n }),
        g = null != c,
        m = g ? c : t;
    return (
        l.useEffect(() => {
            n && ((iM += 1), iw.forEach((e) => e()));
        }, [n]),
        (0, i.jsxs)("div", {
            className: iW.ti,
            children: [
                (0, i.jsx)("img", { src: u, alt: "", className: iW.QQ }),
                m?.skuId != null &&
                    (0, i.jsx)("div", {
                        className: s()(iW.yY, { [iH.O]: g }),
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
        h = void 0 !== f,
        p = null === f || (!h && null == m),
        x = u && null != g,
        A = (0, ev.lw)({ pendingValue: f, userValue: g, guildValue: m, guildId: n ?? void 0 }),
        { product: I } = (0, iO.q)(A?.skuId),
        v = h ? null != f : null != m,
        j =
            null != A && v
                ? {
                      onClick: () => (0, ty.p)({ guildId: n ?? void 0, profileEffect: null }),
                      type: x ? "reset" : "remove",
                      accessibleLabel: eW.intl.string(x ? eW.t["SQy/Po"] : eW.t.uMuafO),
                  }
                : void 0,
        y = l.useCallback(() => {
            (0, iR.W)({ analyticsLocations: d, guild: c ?? void 0, stackingBehavior: "stack", returnRef: o });
        }, [d, c]);
    return (0, i.jsx)(n5.A, {
        buttonRef: o,
        affordance: p && !x ? "add" : j,
        variant: s,
        onClick: y,
        fieldA11yLabel: eW.intl.string(eW.t.wR5wOo),
        editButtonA11yLabel: eW.intl.string(eW.t["/6nv6N"]),
        currentValueA11yLabel: (function (e) {
            let { profileEffectPreview: t, productName: n, hasPendingSelection: i } = e;
            return null == t
                ? eW.intl.string(eW.t["3Xph0/"])
                : null != n && "" !== n
                  ? n
                  : eW.intl.string(i ? eW.t["1M4m8w"] : eW.t["+Du7ua"]);
        })({ profileEffectPreview: A, productName: (0, iL.VG)(I), hasPendingSelection: null != f }),
        "aria-haspopup": "dialog",
        disabled: r,
        renderPreview: (e) =>
            (0, i.jsx)(iY, { effect: A, shouldAnimate: e, isEmpty: p, hasMainProfileFallback: x, disabled: r }),
    });
}
var iq = n(163697),
    iX = n(515727),
    iZ = n(746002);
function iJ(e) {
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
var i$ = n(715196);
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
                s = l.useMemo(() => (0, iD.MG)(r, i), [r, i]);
            return (0, iF.A)({ enabled: t, isInteracting: n, items: s, preload: iJ });
        })({ enabled: n && !r && !o, isInteracting: a }),
        m = null != g,
        f = m ? g : c,
        { profileFrameStyle: h, profileFrameClassName: p } =
            null != f ? (0, iq.i)(f) : { profileFrameStyle: void 0, profileFrameClassName: void 0 };
    return (0, i.jsxs)(i.Fragment, {
        children: [
            null != f &&
                (0, i.jsx)("div", {
                    className: s()(i$.hm, p, { [iH.O]: m }),
                    style: h,
                    "aria-hidden": m,
                    children: (0, i.jsx)(w.A, { frame: f, filterLayer: iQ, isPreview: !0 }),
                }),
            (0, i.jsx)("div", {
                className: s()(i$.ti, { [i$.yT]: null == f }),
                children: (0, i.jsx)("img", { src: u, alt: "", className: i$.QQ, draggable: !1 }),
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
        h = null === m || (!f && null == g),
        p = d && null != c,
        x = (0, ev.lw)({ pendingValue: m, userValue: c, guildValue: g, guildId: n ?? void 0 }),
        { product: A } = (0, iO.q)(x?.skuId),
        I = f ? null != m : null != g,
        v =
            null != x && I
                ? {
                      onClick: () => (0, ty.p)({ guildId: n ?? void 0, profileFrame: null }),
                      type: p ? "reset" : "remove",
                      accessibleLabel: eW.intl.string(p ? eW.t.j6hZyM : eW.t.nQBruk),
                  }
                : void 0,
        j = l.useCallback(() => {
            (0, iX.w)({ analyticsLocations: o, guild: u ?? void 0, stackingBehavior: "stack", returnRef: s });
        }, [o, u]);
    return (0, i.jsx)(n5.A, {
        buttonRef: s,
        affordance: h && !p ? "add" : v,
        variant: "square",
        onClick: j,
        fieldA11yLabel: eW.intl.string(eW.t.GWrZOd),
        editButtonA11yLabel: eW.intl.string(eW.t["oTSa/q"]),
        currentValueA11yLabel: (function (e) {
            let { profileFramePreview: t, productName: n, hasPendingSelection: i } = e;
            return null == t
                ? eW.intl.string(eW.t["3Xph0/"])
                : null != n && "" !== n
                  ? n
                  : eW.intl.string(i ? eW.t.yFeGB5 : eW.t["2kAxKM"]);
        })({ profileFramePreview: x, productName: (0, iL.VG)(A), hasPendingSelection: null != m }),
        "aria-haspopup": "dialog",
        disabled: r,
        renderPreview: (e) =>
            (0, i.jsx)(i0, {
                profileFramePreview: x,
                isEmpty: h,
                hasMainProfileFallback: p,
                isInteracting: e,
                disabled: r,
            }),
    });
}
var i6 = n(684732),
    i4 = n(498596),
    i2 = n(871524);
function i3(e) {
    let { primaryColor: t, secondaryColor: n, children: l } = e,
        r = `linear-gradient(to bottom, ${(0, n4.Hl)(t)}, ${(0, n4.Hl)(n)})`;
    return (0, i.jsx)("div", { className: i2.D7, style: { background: r }, children: l });
}
function i7(e) {
    let { color: t } = e,
        n = (0, n4.Hl)(t),
        l = (0, n4.bJ)(t, 0xffffff) < i4.Tr.NonText;
    return (0, i.jsx)("div", {
        className: i2.OS,
        children: (0, i.jsx)("div", { className: s()(i2.Hy, { [i2.rY]: l }), style: { backgroundColor: n } }),
    });
}
function i8(e) {
    let { color: t, disabled: n, onClick: r, buttonRef: s, ...a } = e,
        o = l.useRef(null);
    return (0, i.jsx)(ts.D, {
        ...a,
        innerRef: s ?? o,
        className: i2.Dh,
        onClick: n ? void 0 : r,
        "aria-disabled": n,
        tabIndex: n ? -1 : 0,
        children: (0, i.jsx)(i7, { color: t }),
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
    return (0, i.jsx)(n3.Y, {
        targetElementRef: c,
        shouldShow: a,
        onRequestOpen: o,
        onRequestClose: d,
        renderPopout: (e) => (0, i.jsx)(n7.H7, { ...e, value: t, onChange: u, suggestedColors: r, showEyeDropper: !0 }),
        children: (e) => {
            let { onClick: r, ...a } = e;
            return (0, i.jsx)(i8, {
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
        [f, h] = l.useState(null),
        p = l.useRef(null),
        x = l.useRef(null),
        A = (0, n4.Hl)(n),
        I = (0, n4.Hl)(r),
        v = l.useId(),
        j = l.useId();
    l.useEffect(() => {
        if (null == g) return;
        let e = requestAnimationFrame(() => {
            let e = "theme-primary" === g ? p : x;
            (e.current?.focus(), h(g));
        });
        return () => cancelAnimationFrame(e);
    }, [g]);
    let b =
        null != u
            ? {
                  ...u,
                  onClick: () => {
                      (u.onClick(), p.current?.focus());
                  },
              }
            : void 0;
    return (0, i.jsxs)(n5.Y, {
        fieldA11yLabel: t,
        variant: c,
        disabled: d,
        deleteButton: b,
        children: [
            (0, i.jsx)(m.A, { id: v, children: eW.intl.formatToPlainString(eW.t.v4X2kc, { colorHex: A }) }),
            (0, i.jsx)(m.A, { id: j, children: eW.intl.formatToPlainString(eW.t.I0tmru, { colorHex: I }) }),
            (0, i.jsxs)(i3, {
                primaryColor: n,
                secondaryColor: r,
                children: [
                    (0, i.jsx)(i5, {
                        color: n,
                        ariaLabel: eW.intl.string(eW.t["1PvTpO"]),
                        ariaDescribedBy: v,
                        suggestedColors: o,
                        onSelect: s,
                        disabled: d,
                        isOpen: "theme-primary" === f,
                        onRequestOpen: () => h("theme-primary"),
                        onRequestClose: () => h(null),
                        buttonRef: p,
                    }),
                    (0, i.jsx)(i5, {
                        color: r,
                        ariaLabel: eW.intl.string(eW.t.stG76C),
                        ariaDescribedBy: j,
                        suggestedColors: o,
                        onSelect: a,
                        disabled: d,
                        isOpen: "theme-secondary" === f,
                        onRequestOpen: () => h("theme-secondary"),
                        onRequestClose: () => h(null),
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
        h = (0, n2.r)(p.A.unsafe_rawColors.PRIMARY_530).hex(),
        x = null != g ? g : t.getAvatarURL(n ?? void 0, 80),
        A = (0, n8.rh)(x, h, !1),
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
                      accessibleLabel: eW.intl.string(eW.t["L+GmoR"]),
                  }
                : void 0;
    return null == m || null == f
        ? null
        : (0, i.jsx)(i9, {
              fieldA11yLabel: eW.intl.string(eW.t.DMeO2X),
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
    let t = (0, a.bG)([C.default], () => J.Ay.isPremium(C.default.getCurrentUser())),
        n = (0, lc.O)();
    return t
        ? eW.intl.string(eW.t.AfRWI8)
        : (0, lg.U9)(n, lm.pe.TIER_2) && n?.discount.amount != null
          ? eW.intl.formatToPlainString(eW.t.bkQ4bH, { percent: n?.discount.amount })
          : e;
}
var lh = n(155053);
function lp() {
    let e = (0, ls.V)();
    return e?.subscriptionTrial?.skuId === lm.pe.TIER_2 ? e : null;
}
function lx() {
    let e = lf(eW.intl.string(eW.t.pj0XBN));
    return (0, i.jsx)(nz.A, { subscriptionTier: lm.pe.TIER_2, buttonTextOverride: e, size: "sm", fullWidth: !0 });
}
function lA(e) {
    let { trialOffer: t, onSubscribeClick: n, onSubscribeSuccess: l, onSubscribeClose: r } = e,
        s = lu(),
        a = (0, J.FY)({
            intervalType: t.subscriptionTrial?.interval,
            intervalCount: t.subscriptionTrial?.intervalCount,
        }),
        o = (0, la.ux)(t.expiresAt?.toISOString());
    return (0, i.jsxs)("div", {
        className: lh.nH,
        children: [
            (0, i.jsxs)("div", {
                className: lh.qf,
                children: [
                    (0, i.jsx)(m.A, { children: (0, i.jsx)(f.H, { children: eW.intl.string(eW.t.IBYG5U) }) }),
                    (0, i.jsx)("div", {
                        "aria-hidden": "true",
                        children: (0, i.jsx)(nD.E, { type: "free_trial", variant: "expressive" }),
                    }),
                ],
            }),
            (0, i.jsx)(eZ.E, {
                variant: "body-sm/medium",
                color: "text-default",
                children: eW.intl.format(eW.t["fF+cgd"], { onClick: s }),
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
                (0, i.jsx)(eZ.E, { variant: "body-xs/normal", color: "text-muted", className: lh.u8, children: o }),
        ],
    });
}
function lI() {
    let e = lp();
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
                children: eW.intl.string(eW.t.JFY17v),
            }),
            (0, i.jsx)(nG.$, {
                fullWidth: !0,
                variant: "secondary",
                size: "md",
                text: eW.intl.string(eW.t.R9GHya),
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
        fieldA11yLabel: eW.intl.string(eW.t["nP3V/U"]),
        variant: "full-height-bar",
        userId: t.id,
        avatarChange: s,
        currentValueA11yLabel: (0, ie.Fk)(s, t.avatar),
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
                      return eW.intl.formatToPlainString(eW.t.OIhEjF, { truncatedText: n });
                  })(u)
                : (0, ie.ID)(d, o);
    return (0, i.jsx)(ia, {
        ...n,
        fieldA11yLabel: eW.intl.string(eW.t["1SrATP"]),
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
        fieldA11yLabel: eW.intl.string(eW.t["3XtTTE"]),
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
        d = (0, n2.r)(p.A.unsafe_rawColors.PRIMARY_530).hex(),
        u = null != a ? a : t.getAvatarURL(void 0, 80),
        c = (0, n8.rh)(u, d, !1),
        g = l.useCallback((e) => {
            (0, nQ.a)(e);
        }, []);
    return null == r || null == s
        ? null
        : (0, i.jsx)(i9, {
              fieldA11yLabel: eW.intl.string(eW.t["/WsW/1"]),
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
        fieldA11yLabel: eW.intl.string(eW.t["/WsW/1"]),
        variant: "full-height-bar",
        children: [
            (0, i.jsx)(m.A, { id: o, children: eW.intl.formatToPlainString(eW.t.v4X2kc, { colorHex: u }) }),
            (0, i.jsx)(m.A, { id: d, children: eW.intl.formatToPlainString(eW.t.I0tmru, { colorHex: c }) }),
            (0, i.jsxs)(i3, {
                primaryColor: s,
                secondaryColor: a,
                children: [
                    (0, i.jsx)(i8, {
                        color: s,
                        onClick: n,
                        "aria-label": eW.intl.string(eW.t["1PvTpO"]),
                        "aria-describedby": o,
                    }),
                    (0, i.jsx)(i8, {
                        color: a,
                        onClick: r,
                        "aria-label": eW.intl.string(eW.t.stG76C),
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
                    heading: eW.intl.string(eW.t.NEzEws),
                    children: (0, i.jsx)(lN, {
                        user: t,
                        buttonRef: r,
                        onClick: f ? c : () => u({ id: "premiumTryItOut", initialTarget: "display-name-styles" }),
                        "aria-haspopup": "dialog",
                    }),
                }),
                (0, i.jsx)(ij, {
                    heading: eW.intl.string(eW.t.DMeO2X),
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
                    heading: eW.intl.string(eW.t.Vgdusv),
                    children: (0, i.jsx)(lS, {
                        userId: t.id,
                        buttonRef: a,
                        onClick: f ? m : () => u({ id: "premiumTryItOut", initialTarget: "banner" }),
                        "aria-haspopup": "dialog",
                    }),
                }),
                (0, i.jsx)(ij, {
                    heading: eW.intl.string(eW.t.Dt3ZUr),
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
    lw = n(682163),
    lM = n(711014),
    lD = n(941030),
    lG = n(561392),
    lU = n(286615),
    lF = n(15626),
    lB = n(715022),
    lW = n(44482),
    lH = n(470791);
function lV(e) {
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
            children: h,
        } = e,
        {
            isOpen: p,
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
                } = (0, lG.u)({ placement: "bottom-start", matchReferenceWidth: !1, transform: e.enabled }),
                { styles: d } = (0, lU.DL)(o, {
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
        C = l.useContext(lF._),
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
        M = l.useCallback(() => {
            u || x(!p);
        }, [u, x, p]),
        D = l.useCallback(
            (e) => {
                p && 0 === e.button && e.preventDefault();
            },
            [p],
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
                    if (p && null != T) {
                        let e = t[T];
                        null != e && !0 !== e.disabled && r(e.value);
                    }
                    p && x(!1);
                }
            },
            [p, T, t, r, x],
        ),
        F = l.useCallback(
            (e) => {
                if (u) return;
                let t = e[0];
                null != t && (r(t.value), G());
            },
            [u, r, G],
        ),
        { activeIndex: B, handleKeyDown: W } = (0, lD.l)(!0, t),
        H = l.useRef(null);
    l.useEffect(() => {
        let e = B !== H.current;
        ((H.current = B), null != B && e && (O(B), p || ((_.current = !0), x(!0))));
    }, [B, p, x]);
    let V = l.useCallback(
            (e) => {
                if (u) return;
                let n = t.length;
                switch (e.key) {
                    case "ArrowDown":
                    case "PageDown": {
                        let t = "PageDown" === e.key ? 10 : 1;
                        if (0 === n) return;
                        if ((e.preventDefault(), !p || e.altKey)) {
                            p || x(!0);
                            return;
                        }
                        O((e) => (null === e ? 0 : Math.min(e + t, n - 1)));
                        break;
                    }
                    case "ArrowUp":
                    case "PageUp": {
                        let i = "PageUp" === e.key ? 10 : 1;
                        if (0 === n) return;
                        if ((e.preventDefault(), e.altKey && p)) {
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
                        if (!p) return void x(!0);
                        O((e) => (null === e ? 0 : Math.max(e - i, 0)));
                        break;
                    }
                    case "Enter":
                    case " ":
                        if ((e.preventDefault(), e.stopPropagation(), !p)) return void x(!0);
                        if (null == T || T > n - 1) return;
                        {
                            let e = t[T];
                            if (null == e || !0 === e.disabled) return;
                            F([e]);
                        }
                        break;
                    case "Home":
                        if ((e.preventDefault(), 0 === n)) return;
                        (O(0), p || ((_.current = !0), x(!0)));
                        break;
                    case "End":
                        if ((e.preventDefault(), 0 === n)) return;
                        (O(n - 1), p || ((_.current = !0), x(!0)));
                        break;
                    case "Tab":
                        if (p && null != T) {
                            let e = t[T];
                            null != e && !0 !== e.disabled && r(e.value);
                        }
                        ((L.current = !0), x(!1));
                        break;
                    case "Escape":
                        p && (e.preventDefault(), e.stopPropagation(), G());
                        break;
                    default:
                        W(e);
                }
            },
            [u, p, t, T, F, G, r, x, W],
        ),
        z = Math.max(
            t.findIndex((e) => e.id === w[w.length - 1]?.id),
            0,
        ),
        Y = l.useRef(!1);
    l.useEffect(() => {
        c || !p || Y.current
            ? p || ((Y.current = !1), O(null), (_.current = !1))
            : ((Y.current = !0), _.current || O(t.length > 0 ? z : null), (_.current = !1), k.current?.focus());
    }, [c, p, z, t.length]);
    let K = {
        id: S,
        role: "combobox",
        "aria-haspopup": "listbox",
        "aria-controls": p ? N : void 0,
        "aria-expanded": p,
        "aria-activedescendant": R,
        "aria-disabled": !!u || void 0,
        "aria-labelledby": null != a ? `${E} ${S}` : void 0,
        "aria-errormessage": C?.errorMessageId,
        "aria-invalid": C?.errorMessageId != null || void 0,
        "aria-describedby": C?.describedById,
        onClick: M,
        onMouseDown: D,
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
            h({ buttonRef: k, selectButtonProps: K }),
            !u &&
                p &&
                (0, i.jsx)("div", {
                    ref: y,
                    className: s()(lH.S_, d),
                    ...j(),
                    style: { ...I, ...b },
                    children: (0, i.jsx)(lD.q, {
                        id: N,
                        tabIndex: -1,
                        items: t,
                        selectionMode: "single",
                        selectedItems: w,
                        onSelectionChange: F,
                        shouldFocusWrap: !1,
                        activeDescendantIndex: T,
                        renderListItem: (e) => (null != f ? f(e) : (0, i.jsx)(lW.c, { ...e })),
                        maxVisibleItems: g,
                        loading: c,
                    }),
                }),
        ],
    });
}
var lz = n(216384);
let lY = "MAIN_PROFILE";
function lK(e) {
    let { guild: t } = e;
    return (0, i.jsx)(lw.Ay, { className: lz.$f, guild: t, size: lw.Ay.Sizes.MINI, active: !0, "aria-hidden": !0 });
}
function lq(e) {
    let { leading: t, label: n, description: l } = e;
    return (0, i.jsxs)("div", {
        className: lz.XE,
        children: [
            null != t && (0, i.jsx)("div", { className: lz.fZ, children: t }),
            (0, i.jsxs)("div", {
                className: lz.qL,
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
function lX(e) {
    let { leading: t, label: n, disabled: l, buttonRef: r, selectButtonProps: a } = e;
    return (0, i.jsxs)(ts.D, {
        innerRef: r,
        className: s()(lz.L5, { [lz.r9]: l }),
        tabIndex: !0 === l ? -1 : 0,
        ...a,
        children: [
            t,
            (0, i.jsx)(eZ.E, {
                variant: "body-md/medium",
                color: !0 === l ? "text-muted" : "text-strong",
                lineClamp: 1,
                className: lz.v9,
                children: n,
            }),
            (0, i.jsx)(l_.ChevronSmallDownIcon, {
                className: lz.u4,
                size: "sm",
                color: !0 === l ? p.A.colors.ICON_MUTED : p.A.colors.ICON_DEFAULT,
            }),
        ],
    });
}
function lZ(e) {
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
                    id: lY,
                    label: eW.intl.string(eW.t["2p07FR"]),
                    value: lY,
                    leading: (0, i.jsx)(lL.ClydeIcon, { size: "refresh_sm", color: p.A.colors.ICON_DEFAULT }),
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
                                  leading: (0, i.jsx)(lK, { guild: n }),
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
                          leading: (0, i.jsx)(lK, { guild: r }),
                          description: g[r.id] ?? void 0,
                      },
                      ...l,
                  ];
        }, [d, u, n, c, g]),
        f = t ?? lY,
        h = m.find((e) => e.value === f) ?? m[0],
        x = l.useCallback(
            (e) => {
                let n = e === lY ? null : e;
                n !== t && r(n);
            },
            [r, t],
        );
    return (0, i.jsx)(lV, {
        className: lz.kL,
        label: eW.intl.string(eW.t.rki38K),
        listboxClassName: lz.yt,
        options: m,
        value: f,
        onSelectionChange: x,
        loading: s,
        disabled: o,
        renderListItem: (e) => (0, i.jsx)(lq, { leading: e.leading, label: e.label, description: e.description }),
        children: (e) =>
            (0, i.jsx)(lX, { leading: h.value === lY ? null : h.leading, label: h.label, disabled: o, ...e }),
    });
}
var lJ = n(464066),
    l$ = n(288490);
let lQ = "profile-editing-nameplate-error",
    l0 = "profile-editing-avatar-error",
    l1 = "profile-editing-avatar-decoration-error",
    l6 = "profile-editing-banner-error",
    l4 = "profile-editing-display-name-style-error";
function l2(e) {
    let { className: t } = e;
    return (0, i.jsx)("div", {
        className: s()(l$.D0, t),
        children: (0, i.jsx)("div", { className: l$.ZN, children: (0, i.jsx)(tU.LockIcon, { size: "xs" }) }),
    });
}
function l3() {
    let [e, t] = (0, nB.V)("per-server-profile-editing-notice-dismissed", !1);
    return e
        ? null
        : (0, i.jsxs)("div", {
              className: l$.X6,
              children: [
                  (0, i.jsx)(eZ.E, {
                      variant: "body-sm/normal",
                      color: "text-default",
                      children: eW.intl.string(eW.t["gBIG/N"]),
                  }),
                  (0, i.jsx)(ts.D, {
                      "aria-label": eW.intl.string(eW.t.rSe9ra),
                      className: l$.TD,
                      onClick: () => t(!0),
                      children: (0, i.jsx)(nw.XSmallIcon, { size: "refresh_sm", color: "currentColor" }),
                  }),
              ],
          });
}
function l7() {
    let e = lu(),
        t = lf(eW.intl.string(eW.t["7IWwak"]));
    return (0, i.jsxs)("div", {
        className: l$.eW,
        children: [
            (0, i.jsxs)("div", {
                className: l$.tm,
                children: [
                    (0, i.jsx)(nM.D, {
                        variant: "body-md/medium",
                        color: "text-default",
                        children: eW.intl.string(eW.t.bO0TOe),
                    }),
                    (0, i.jsx)(eZ.E, {
                        variant: "body-xs/medium",
                        color: "text-default",
                        children: eW.intl.format(eW.t["3PujdE"], { onClick: e }),
                    }),
                ],
            }),
            (0, i.jsx)(nz.A, { subscriptionTier: lm.pe.TIER_2, buttonTextOverride: t, size: "sm", fullWidth: !0 }),
            (0, i.jsx)(l2, { className: l$.nd }),
        ],
    });
}
function l8() {
    return (0, i.jsx)(eZ.E, {
        variant: "body-xs/normal",
        color: "text-subtle",
        className: l$.BJ,
        "aria-hidden": !0,
        children: eW.intl.format(eW.t.kYv9DM, {
            nitroIconHook: () =>
                (0, i.jsx)(tx.NitroWheelIcon, { size: "xxs", color: "currentColor", className: l$.qp }),
        }),
    });
}
function l5(e) {
    let { user: t, guildId: n, disabled: l, errorMessage: r } = e;
    return (0, i.jsxs)(ij, {
        heading: eW.intl.string(eW.t.x5CoXR),
        disabled: l,
        children: [
            (0, i.jsx)(iP.A, { user: t, guildId: n, disabled: l, errorMessageId: null != r ? lQ : void 0 }),
            (0, i.jsx)(ib, { id: lQ, message: r }),
        ],
    });
}
function l9(e) {
    let { user: t, guildId: n, disabled: l, avatarErrorMessage: r, avatarDecorationErrorMessage: s } = e;
    return (0, i.jsxs)(ij, {
        heading: eW.intl.string(eW.t["50Nwpc"]),
        disabled: l,
        children: [
            (0, i.jsx)(n1.A, { user: t, guildId: n, disabled: l, errorMessageId: null != r ? l0 : void 0 }),
            (0, i.jsx)(n6.A, { user: t, guildId: n, disabled: l, errorMessageId: null != s ? l1 : void 0 }),
            (0, i.jsx)(ib, { id: l0, message: (0, nY.d3)(r) }),
            (0, i.jsx)(ib, { id: l1, message: s }),
        ],
    });
}
function re(e) {
    let { user: t, guildId: n, disabled: l, errorMessage: r } = e,
        [s, a] = (0, eF.kn)(l ? [] : [eT.M.DISPLAY_NAME_STYLES_FLYWHEEL_NEW_BADGE_PROFILE_PAGE]),
        o = s === eT.M.DISPLAY_NAME_STYLES_FLYWHEEL_NEW_BADGE_PROFILE_PAGE,
        { pendingDisplayNameStyles: d } = (0, ev.B0)(t, n ?? void 0),
        u = (0, nW.A)({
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
        heading: eW.intl.string(eW.t.NEzEws),
        description: c ? eW.intl.string(lJ.default.WyZOg3) : void 0,
        disabled: l,
        showNitroIcon: !0,
        badge:
            o || g
                ? (0, i.jsx)("div", {
                      className: l$.IO,
                      "aria-hidden": !0,
                      children: (0, i.jsx)(nD.E, { type: "new", variant: "primary" }),
                  })
                : void 0,
        children: [
            (0, i.jsx)(iA, {
                user: t,
                guildId: n,
                disabled: l,
                errorMessageId: null != r ? l4 : void 0,
                onOpen: o ? () => a(eB.i.TAKE_ACTION) : void 0,
            }),
            (0, i.jsx)(ib, { id: l4, message: r }),
        ],
    });
}
function rt(e) {
    let { user: t, disabled: n } = e,
        { showCampaignFontBadge: l, dismissCampaignFontBadge: r } = (0, nV.wP)("UserProfileModalV2EditingPanel");
    return (0, i.jsx)(ij, {
        heading: eW.intl.string(eW.t.NEzEws),
        description: eW.intl.string(lJ.default.WyZOg3),
        disabled: n,
        badge: l
            ? (0, i.jsx)("div", {
                  className: l$.IO,
                  "aria-hidden": !0,
                  children: (0, i.jsx)(nD.E, { type: "new", variant: "primary" }),
              })
            : void 0,
        children: (0, i.jsx)(ik, { user: t, disabled: n, onOpen: l ? r : void 0 }),
    });
}
function rn(e) {
    let { user: t, guildId: n, disabled: l, canUsePremiumProfileFeatures: r, bannerErrorMessage: s } = e;
    return (0, i.jsxs)(ij, {
        heading: eW.intl.string(eW.t.Zenogr),
        disabled: l,
        showNitroIcon: !0,
        children: [
            (0, i.jsx)(le, { user: t, guildId: n, disabled: l || !r }),
            (0, i.jsx)(id, { userId: t.id, guildId: n, disabled: l || !r, errorMessageId: null != s ? l6 : void 0 }),
            (0, i.jsx)(ib, { id: l6, message: (0, nY.d3)(s) }),
        ],
    });
}
function ri(e) {
    let { user: t, disabled: n } = e;
    return (0, i.jsx)(ij, {
        heading: eW.intl.string(eW.t["/X3fkf"]),
        disabled: n,
        children: (0, i.jsx)(n9, { user: t, disabled: n }),
    });
}
function rl(e) {
    let { user: t, guildId: n, disabled: l } = e;
    return (0, i.jsxs)(ij, {
        heading: eW.intl.string(eW.t["Vfbar/"]),
        disabled: l,
        children: [
            (0, i.jsx)(iK, { user: t, guildId: n, disabled: l, variant: "square" }),
            (0, i.jsx)(i1, { user: t, guildId: n, disabled: l }),
        ],
    });
}
let rr = "premium-try-it-out-description";
function rs(e) {
    let { user: t } = e,
        n = lu(),
        { navigate: l } = nL();
    return (
        n0(),
        (0, i.jsxs)("div", {
            role: "group",
            "aria-labelledby": rr,
            className: l$.DX,
            children: [
                (0, i.jsx)(l2, { className: l$.x$ }),
                (0, i.jsxs)("div", {
                    className: l$.sb,
                    children: [
                        (0, i.jsx)(eZ.E, {
                            id: rr,
                            variant: "body-md/normal",
                            color: "text-default",
                            children: eW.intl.format(eW.t.TmfgI2, { onClick: n }),
                        }),
                        (0, i.jsx)(nG.$, {
                            variant: "primary",
                            size: "sm",
                            icon: nU.EyeIcon,
                            text: eW.intl.string(eW.t.PxUx8e),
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
function ra(e) {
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
        h = J.Ay.canUsePremiumProfileCustomization(t),
        p = f && !h,
        x = !h && !f,
        A = (0, nH.Lz)(iN.vB.DISPLAY_NAME_STYLE, "UserProfileModalV2EditingPanel"),
        I = x && A === iN.S9.SELECTABLE,
        v = f && !h && !g,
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
                className: l$.wx,
                children: [
                    (0, i.jsx)(nd.m, {
                        text: eW.intl.string(eW.t["l/A351"]),
                        ariaHidden: !0,
                        children: (0, i.jsx)(nN.K, {
                            buttonRef: d,
                            "aria-label": eW.intl.string(eW.t["l/A351"]),
                            icon: nF.DoubleChevronSmallRightIcon,
                            onClick: u,
                            "aria-controls": n,
                            "aria-expanded": !0,
                            variant: "icon-only",
                            size: "sm",
                        }),
                    }),
                    (0, i.jsx)(lZ, {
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
                              f && (h ? (0, i.jsx)(l3, {}) : (0, i.jsx)(l7, {})),
                              h && (0, i.jsx)(l8, {}),
                              (0, i.jsx)(l5, { user: t, guildId: l, disabled: j || p, errorMessage: y }),
                              (0, i.jsx)(l9, {
                                  user: t,
                                  guildId: l,
                                  disabled: j || p,
                                  avatarErrorMessage: C,
                                  avatarDecorationErrorMessage: E,
                              }),
                              h || f
                                  ? (0, i.jsxs)(i.Fragment, {
                                        children: [
                                            (0, i.jsx)(re, { user: t, guildId: l, disabled: j || p, errorMessage: N }),
                                            (0, i.jsx)(rn, {
                                                user: t,
                                                guildId: l,
                                                disabled: j || p,
                                                canUsePremiumProfileFeatures: h,
                                                bannerErrorMessage: S,
                                            }),
                                        ],
                                    })
                                  : (0, i.jsx)(ri, { user: t, disabled: j || p }),
                              (0, i.jsx)(rl, { user: t, guildId: l, disabled: j || p }),
                              I && (0, i.jsx)(rt, { user: t, disabled: j }),
                              x &&
                                  (0, i.jsxs)(i.Fragment, {
                                      children: [(0, i.jsx)(rs, { user: t }), (0, i.jsx)(lI, {})],
                                  }),
                          ],
                      }),
                  }),
        ],
    });
}
var ro = n(156150),
    rd = n(110654);
function ru(e) {
    return null;
}
function rc(e) {
    let { activeSlide: t, direction: n, onTransitionComplete: r, children: a } = e,
        o = new Map(a.map((e) => [e.props.id, e]));
    if (!o.has(t)) throw Error("EditingPanelSlides requires its active slide to be available");
    let [d, c] = l.useState(t),
        [g, m] = l.useState(!1),
        f = "forwards" === n ? 1 : -1,
        h = (0, u.p)(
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
        p = g || t !== d;
    return (0, i.jsx)("div", {
        className: s()(rd.kL, p && rd.ez),
        children: (0, i.jsx)("div", {
            className: rd.u4,
            children: h((e, t, n) => {
                let { key: l } = n,
                    r = o.get(t);
                return null == r
                    ? null
                    : (0, i.jsx)(
                          ro.animated.div,
                          {
                              className: rd.M6,
                              style: p
                                  ? { transform: e.offset.to((e) => `translate3d(${e * f * 100}%, 0, 0)`) }
                                  : void 0,
                              inert: p || t !== d,
                              "aria-hidden": p || t !== d,
                              children: r.props.children,
                          },
                          l,
                      );
            }),
        }),
    });
}
var rg = n(926321),
    rm = n(477155),
    rf = n(561243),
    rh = n(206697),
    rp = n(280406);
let rx = "shuffle-options-a11y-description";
function rA(e) {
    let { className: t, onShuffle: n } = e;
    return (0, i.jsxs)("div", {
        className: t,
        children: [
            (0, i.jsx)(nG.$, {
                icon: rg.DiceIcon,
                text: eW.intl.string(eW.t.VzqqFC),
                onClick: n,
                variant: "secondary",
                size: "sm",
                "aria-describedby": rx,
                fullWidth: !0,
            }),
            (0, i.jsx)(m.A, { id: rx, children: eW.intl.string(eW.t.bBRdiB) }),
        ],
    });
}
function rI(e) {
    let { user: t, onBack: n, backButtonRef: l } = e,
        r = n0(),
        s = lp();
    return (0, i.jsxs)(ln, {
        children: [
            (0, i.jsxs)("div", {
                className: rp.wx,
                children: [
                    (0, i.jsx)("div", {
                        className: rp.FS,
                        children: (0, i.jsx)(nd.m, {
                            text: eW.intl.string(eW.t["13/7kX"]),
                            ariaHidden: !0,
                            children: (0, i.jsx)(nN.K, {
                                buttonRef: l,
                                "aria-label": eW.intl.string(eW.t["4IYwrw"]),
                                icon: rm.ArrowSmallLeftIcon,
                                onClick: n,
                                variant: "icon-only",
                                size: "sm",
                            }),
                        }),
                    }),
                    (0, i.jsx)(nM.D, {
                        variant: "body-md/medium",
                        color: "text-default",
                        className: rp.R_,
                        children: eW.intl.string(eW.t.PxUx8e),
                    }),
                    (0, i.jsx)(eZ.E, {
                        variant: "body-sm/normal",
                        color: "text-default",
                        className: rp.Ij,
                        children: eW.intl.string(eW.t.X0ir7L),
                    }),
                    (0, i.jsx)(rA, { className: rp.ZZ, onShuffle: r }),
                ],
            }),
            (0, i.jsx)(lr, {
                children: (0, i.jsxs)(i.Fragment, {
                    children: [
                        (0, i.jsx)(lR, { user: t, mode: "edit" }),
                        null != s &&
                            (0, i.jsx)(lA, {
                                trialOffer: s,
                                onSubscribeClick: rh.t,
                                onSubscribeSuccess: rh.T,
                                onSubscribeClose: rf.J,
                            }),
                    ],
                }),
            }),
        ],
    });
}
var rv = n(199016);
let rj = "user-profile-editing-panel",
    rb = "profile-modal-editing-panel-heading";
function ry(e) {
    let { onClick: t, className: n, innerRef: l } = e;
    return (0, i.jsx)(nd.m, {
        text: eW.intl.string(eW.t.Qn47Ud),
        delay: 150,
        ariaHidden: !0,
        children: (0, i.jsx)(ts.D, {
            innerRef: l,
            "aria-label": eW.intl.string(eW.t.Qn47Ud),
            "aria-expanded": !1,
            "aria-controls": rj,
            className: s()(rv.eg, n),
            onClick: t,
            focusProps: { offset: { right: 6 } },
            children: (0, i.jsx)(nS.PaintbrushThinIcon, { size: "sm", color: "currentColor" }),
        }),
    });
}
function rC(e) {
    let { onClick: t, className: n, buttonRef: l } = e;
    return (0, i.jsx)("div", {
        className: n,
        children: (0, i.jsx)(nd.m, {
            text: eW.intl.string(eW.t.Qn47Ud),
            ariaHidden: !0,
            children: (0, i.jsx)(nN.K, {
                buttonRef: l,
                "aria-label": eW.intl.string(eW.t.Qn47Ud),
                "aria-expanded": !1,
                "aria-controls": rj,
                icon: nS.PaintbrushThinIcon,
                onClick: t,
                variant: "secondary",
                size: "sm",
            }),
        }),
    });
}
function rE(e) {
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
        h = (0, a.bG)([C.default], () => C.default.getCurrentUser()),
        { selectedPanel: p, readyPanel: x, handlePanelTransitionComplete: A, goBack: I } = nL(),
        v = l.useRef(null);
    return (l.useEffect(() => {
        if (null == x || "premiumTryItOut" !== x.id || null != x.initialTarget) return;
        let e = requestAnimationFrame(() => v.current?.focus());
        return () => cancelAnimationFrame(e);
    }, [x]),
    null == h)
        ? null
        : (0, i.jsx)("aside", {
              id: rj,
              "aria-labelledby": rb,
              className: s()(rv.nd, c),
              "aria-busy": o,
              children: (0, i.jsxs)("div", {
                  className: rv.l$,
                  children: [
                      (0, i.jsx)(m.A, {
                          children: (0, i.jsx)(f.H, { id: rb, children: eW.intl.string(eW.t["L+ch00"]) }),
                      }),
                      (0, i.jsxs)(rc, {
                          activeSlide: p.id,
                          direction: "premiumTryItOut" === p.id ? "forwards" : "backwards",
                          onTransitionComplete: A,
                          children: [
                              (0, i.jsx)(ru, {
                                  id: "default",
                                  children: (0, i.jsx)(ra, {
                                      panelId: rj,
                                      user: h,
                                      selectedGuildId: t,
                                      originGuildId: n,
                                      isLoading: o,
                                      isEditingDisabled: d,
                                      collapseButtonRef: g,
                                      onClosePanel: u,
                                      onSelectGuildId: r,
                                  }),
                              }),
                              (0, i.jsx)(ru, {
                                  id: "premiumTryItOut",
                                  children: (0, i.jsx)(rI, { user: h, onBack: I, backButtonRef: v }),
                              }),
                          ],
                      }),
                  ],
              }),
          });
}
var rS = n(425763),
    rN = n(447453),
    rk = n(957389),
    rP = n(874402);
function rT() {
    let e = n_(),
        { goBack: t } = nL(),
        n = lf(eW.intl.string(eW.t.pj0XBN));
    return (0, i.jsx)(rk.A, {
        subscriptionTier: lm.pe.TIER_2,
        onClick: rh.t,
        onSubscribeModalClose: (e) => {
            (e && (0, rh.T)(), (0, rf.J)());
        },
        children: (l) => {
            let { onClick: r } = l;
            return (0, i.jsx)(rP.$, {
                isVisible: e,
                labelId: "premium-try-it-out-footer-bar-label",
                noticeText: eW.intl.string(eW.t.X0ir7L),
                a11yAnnounceOnShow: eW.intl.string(eW.t.X0ir7L),
                a11yAnnounceOnHide: eW.intl.string(eW.t.ZcyFYa),
                secondaryAction: { text: eW.intl.string(eW.t.V3S9WW), onClick: t },
                primaryAction: { text: n, onClick: r, icon: tx.NitroWheelIcon, variant: "expressive" },
            });
        },
    });
}
var rO = n(803306),
    rR = n(631670),
    r_ = n(682618),
    rL = n(856383),
    rw = n(234e3),
    rM = n(159001),
    rD = n(933725),
    rG = n(967535),
    rU = n(188567),
    rF = n(435911),
    rB = n(424595),
    rW = n(289173),
    rH = n(958805),
    rV = n(61881),
    rz = n(735321),
    rY = n(624826),
    rK = n(419490),
    rq = n(489496),
    rX = n(132319),
    rZ = n(696016),
    rJ = n(384377);
function r$(e) {
    let { guildId: t } = e,
        { trackUserProfileEditSaved: n } = (0, $.NJ)(),
        [r, s] = l.useState(!1),
        [o, d] = l.useState(!1),
        {
            widgetsToSave: u,
            changedWidgets: c,
            removedWidgets: g,
            hasUnsavedWidgets: m,
            canSaveWidgets: f,
        } = (function () {
            let e = (0, a.yK)([rV.A], () => rV.A.getSaveablePendingWidgets() ?? []),
                t = (0, a.yK)([rV.A], () => rV.A.getChangedWidgets()),
                n = (0, a.yK)([rV.A], () => rV.A.getRemovedWidgets()),
                { hasUnsavedWidgets: i, canSaveWidgets: l } = (0, a.cf)([rV.A], () => ({
                    hasUnsavedWidgets: rV.A.hasUnsavedChanges(),
                    canSaveWidgets: rV.A.canSaveChanges(),
                }));
            return { widgetsToSave: e, changedWidgets: t, removedWidgets: n, hasUnsavedWidgets: i, canSaveWidgets: l };
        })(),
        {
            hasUnsavedProfileChanges: h,
            canSubmitProfileChanges: p,
            hasBadgeChangesToSave: x,
        } = (0, a.cf)([eb.A], () => ({
            hasUnsavedProfileChanges: eb.A.hasUnsavedChanges(),
            canSubmitProfileChanges: eb.A.canSubmit(),
            hasBadgeChangesToSave: (0, rw.gz)(eb.A.getPendingChanges()),
        })),
        A = m || h || x,
        I = m && !f,
        v = l.useCallback(() => {
            (rH.A.clearPendingWidgets(), (0, nQ.XQ)());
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
                            return (rL.A.captureException(e), !1);
                        }
                    })({ displayOrder: t.pendingBadgeDisplayOrder, hiddenBadges: t.pendingBadgeHiddenBadges });
                if (n) {
                    let e = C.default.getCurrentUser()?.id;
                    (null != e && (await (0, rO.eO)(e).catch(() => {})), await (0, r_.RS)(), (0, rw.Jp)());
                }
                e = n;
            }
            if (h)
                try {
                    if (null == t) {
                        let t = eb.A.getPendingChanges(),
                            n = (0, rF.Sk)(t),
                            i = (0, rF.yX)(t),
                            l =
                                (0, rG.Jy)(n.displayNameStyles) &&
                                !(0, rG.Jy)(C.default.getCurrentUser()?.displayNameStyles);
                        if (Object.keys(n).length > 0) {
                            let i = await (0, rR._L)(n);
                            ((e = e && (i?.ok ?? !1)),
                                i?.ok &&
                                    (void 0 !== t.pendingAvatar &&
                                        (0, rY.t)({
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
                                    (0, rR.pZ)()));
                        }
                        if (Object.keys(i).length > 0) {
                            let { bannerOriginalMd5: t, ...n } = i,
                                l = await (0, nQ.gi)(n, void 0, t);
                            ((e = e && (l?.ok ?? !1)), l?.ok && (0, nQ.RE)());
                        }
                    } else {
                        let n = eb.A.getPendingChanges(t),
                            i = (0, rF.C5)(n),
                            l = (0, rF.yX)(n, t),
                            r = C.default.getCurrentUser()?.id,
                            s =
                                (0, rG.Jy)(i.displayNameStyles) &&
                                null != r &&
                                !(0, rG.Jy)(z.Ay.getMember(t, r)?.displayNameStyles);
                        if (Object.keys(i).length > 0) {
                            let l = await (0, rM.GL)(t, i);
                            ((e = e && (l?.ok ?? !1)),
                                l?.ok &&
                                    (void 0 !== n.pendingAvatar &&
                                        (0, rY.t)({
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
                                    (0, rR.pZ)()));
                        }
                        if (Object.keys(l).length > 0) {
                            let { bannerOriginalMd5: n, ...i } = l,
                                r = await (0, nQ.gi)(i, t, n);
                            ((e = e && (r?.ok ?? !1)), r?.ok && (0, nQ.RE)());
                        }
                    }
                    let n = (0, rF.yg)(eb.A.getPendingChanges());
                    if (Object.keys(n).length > 0) {
                        let { primaryGuildId: t } = n;
                        if (void 0 !== t) {
                            let n = await (0, rD.m)(t, null !== t);
                            ((e = e && (n?.ok ?? !1)), n?.ok && (0, rR.fw)());
                        }
                    }
                } catch {
                    e = !1;
                }
            if (m)
                try {
                    let e = (0, rz.BF)();
                    for (let t of (await rH.A.savePendingWidgets(u), c)) {
                        let i = { widgetEdited: t.type, isWidgetRemoved: !1 };
                        if ((0, rW.fu)(t))
                            ((i.gameIds = t.games.map((e) => e.gameId)),
                                (i.tags = t.games.flatMap((e) => e.tags ?? []).map((e) => e.toString())),
                                (i.numCharactersCommentary = t.games.reduce(
                                    (e, t) => e + (t.comment?.length ?? 0),
                                    0,
                                )));
                        else if (t instanceof rB.kM)
                            for (let { localClipId: n, name: l } of ((i.gameIds = t.clips.map((e) => e.gameId)),
                            (i.tags = t.clips.flatMap((e) => e.tags ?? []).map((e) => e.toString())),
                            (function (e, t) {
                                let n = e.find((e) => e instanceof rB.kM),
                                    i = new Map(n?.clips.map((e) => [e.id, e.title])),
                                    l = [];
                                for (let e of t.getUploadedClips()) {
                                    if (null == e.localClipId || ("saved" === e.status && i.get(e.id) === e.title))
                                        continue;
                                    let t = rK.Ay.getClipById(e.localClipId);
                                    null != t &&
                                        ((null == e.title
                                            ? null == t.name || "" === t.name
                                            : (0, rX.l)(t) === e.title) ||
                                            l.push({ localClipId: e.localClipId, name: e.title }));
                                }
                                return l;
                            })(e, t)))
                                !(async function (e, t) {
                                    try {
                                        await (0, rq.Yy)(e, { name: t });
                                    } catch (e) {
                                        rZ.GU.warn(`Failed to sync profile clip title to the library: ${e}`);
                                    }
                                })(n, l);
                        n(i);
                    }
                    for (let e of g) n({ widgetEdited: e.type, isWidgetRemoved: !0 });
                } catch {
                    e = !1;
                }
            (e ? (0, rR.x8)() : (0, rJ.XA)(tn.jM.PROFILE_SAVE_GENERIC_FAILURE), d(!1));
        }, [h, x, m, u, c, g, n, t]);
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
                rU._.subscribe(P.jej.EMPHASIZE_NOTICE, t),
                () => {
                    (rU._.unsubscribe(P.jej.EMPHASIZE_NOTICE, t), null != e && clearTimeout(e));
                }
            );
        }, []),
        (0, i.jsx)(rP.$, {
            preventsPopoutDismiss: !0,
            isVisible: A,
            labelId: "user-profile-save-reset-toolbar-label",
            noticeText: eW.intl.string(eW.t["/lQiX/"]),
            isEmphasized: r,
            a11yAnnounceOnShow: eW.intl.string(eW.t["0Y/qkL"]),
            secondaryAction: { text: eW.intl.string(eW.t.yBZMsQ), onClick: v, disabled: !A || o },
            primaryAction: { text: eW.intl.string(eW.t["R3BPH+"]), onClick: j, loading: o, disabled: !(!I && p) || !A },
        })
    );
}
var rQ = n(485745),
    r0 = n(893757);
function r1() {
    let e = (0, rS.VU)(),
        t = (0, rQ.A)(),
        n = n_();
    return e ? "dnd" : n ? "premium-try-it-out" : t ? "save" : null;
}
function r6(e) {
    let { userId: t, guildId: n, className: r } = e,
        o = (0, a.bG)([eh.default], () => eh.default.getId() === t),
        d = r1(),
        [u, c] = l.useState(d);
    return (null != d && u !== d && c(d), o)
        ? (0, i.jsx)("div", {
              className: s()(r0.k, r),
              children:
                  "dnd" === u
                      ? (0, i.jsx)(rN.S, { className: r0.W })
                      : "premium-try-it-out" === u
                        ? (0, i.jsx)(rT, {})
                        : "save" === u
                          ? (0, i.jsx)(r$, { guildId: n })
                          : null,
          })
        : null;
}
var r4 = n(435558),
    r2 = n(62617);
let r3 = [
        function (e) {
            let { alt: t, ariaLabel: n, ariaHidden: r, role: s, width: a, height: o, className: d, style: u } = e,
                c = l.useMemo(
                    () => (0, r2.H)({ width: a, height: o, intrinsicWidth: 288, intrinsicHeight: 162, style: u }),
                    [a, o, u],
                );
            return (0, i.jsx)("img", {
                style: c,
                src: "https://cdn.discordapp.com/assets/content/7bf2418851510895d3d8fa567e4973945fe1d266164347fbef9fc8d0098cd252.svg",
                className: (0, r2.Z)(d),
                alt: t,
                "aria-label": n,
                "aria-hidden": r,
                role: s ?? "img",
            });
        },
        function (e) {
            let { alt: t, ariaLabel: n, ariaHidden: r, role: s, width: a, height: o, className: d, style: u } = e,
                c = l.useMemo(
                    () => (0, r2.H)({ width: a, height: o, intrinsicWidth: 288, intrinsicHeight: 192, style: u }),
                    [a, o, u],
                );
            return (0, i.jsx)("img", {
                style: c,
                src: "https://cdn.discordapp.com/assets/content/5b083923d43714765afd5f4303bee3c0289b35cab964751bb0c3dac38fa940f8.svg",
                className: (0, r2.Z)(d),
                alt: t,
                "aria-label": n,
                "aria-hidden": r,
                role: s ?? "img",
            });
        },
    ],
    r7 = [
        function (e) {
            let { alt: t, ariaLabel: n, ariaHidden: r, role: s, width: a, height: o, className: d, style: u } = e,
                c = l.useMemo(
                    () => (0, r2.H)({ width: a, height: o, intrinsicWidth: 288, intrinsicHeight: 162, style: u }),
                    [a, o, u],
                );
            return (0, i.jsx)("img", {
                style: c,
                src: "https://cdn.discordapp.com/assets/content/3398aacb3a4ca0c289936c55d1365947043212923ee4bd09aad18311f14ea93c.svg",
                className: (0, r2.Z)(d),
                alt: t,
                "aria-label": n,
                "aria-hidden": r,
                role: s ?? "img",
            });
        },
        function (e) {
            let { alt: t, ariaLabel: n, ariaHidden: r, role: s, width: a, height: o, className: d, style: u } = e,
                c = l.useMemo(
                    () => (0, r2.H)({ width: a, height: o, intrinsicWidth: 288, intrinsicHeight: 162, style: u }),
                    [a, o, u],
                );
            return (0, i.jsx)("img", {
                style: c,
                src: "https://cdn.discordapp.com/assets/content/302e864f51ac83a1bb26d77d44b2de9c48a0f3705f7766d121a2a64380e79519.svg",
                className: (0, r2.Z)(d),
                alt: t,
                "aria-label": n,
                "aria-hidden": r,
                role: s ?? "img",
            });
        },
    ];
function r8(e) {
    let { user: t, className: n } = e,
        [r] = l.useState(() => {
            let e = t.isSystemUser() ? r3 : r7;
            return (0, r4.sample)(e) ?? e[0];
        });
    return (0, i.jsx)("div", { className: n, children: (0, i.jsx)(r, { alt: "", ariaHidden: !0 }) });
}
var r5 = n(34011),
    r9 = n(612630),
    se = n(61426);
function st(e) {
    let { userId: t, className: n, autoFocus: r = !1, onUpdate: o } = e,
        d = (0, a.bG)([q.A], () => q.A.hidePersonalInformation),
        { loading: u, note: c } = (0, r9.A)(t),
        [g, m] = l.useState(),
        [f, h] = l.useState(),
        p = g ?? c,
        x = l.useCallback(
            async (e) => {
                if ((c ?? "") !== e) {
                    (h(void 0), m(e), o?.());
                    try {
                        let n, i;
                        await ((n = t),
                        (i = e),
                        E.Bo.put({ url: P.Rsh.NOTE(n), body: { note: i }, oldFormErrors: !0, rejectWithError: !0 }));
                    } catch {
                        h(eW.intl.string(eW.t.F8FvUy));
                    }
                }
            },
            [t, c, o],
        ),
        A = u && null == p,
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
        null != p && p.length > 0
            ? (0, i.jsx)(eZ.E, { variant: "body-sm/normal", color: "text-default", className: se.t, children: p })
            : null;
    return (0, i.jsx)("div", {
        className: s()(tN.kL, n),
        children: (0, i.jsx)(r5.w, {
            inputRef: I,
            value: p ?? "",
            onCommit: x,
            autoComplete: "off",
            defaultDirty: !0,
            hideLabel: !0,
            multiline: !0,
            paddingBlock: "md",
            scrollIntoViewOnFocus: !0,
            preview: j,
            label: eW.intl.string(eW.t.PbMNh2),
            placeholder: A ? eW.intl.string(eW.t["WLKx/9"]) : eW.intl.string(eW.t.VBhOe2),
            maxLength: 256,
            disabled: A,
            error: f,
        }),
    });
}
var sn = n(793222);
function si(e) {
    let { userId: t } = e,
        n = (0, eN.g)(),
        { trackUserProfileAction: l } = (0, $.NJ)();
    return (0, i.jsx)(tj, {
        heading: eW.intl.string(eW.t["mQKv+v"]),
        scrollTargetId: tn.bk.NOTE,
        children: (0, i.jsx)(st, {
            userId: t,
            className: sn.N,
            autoFocus: n === tn.bk.NOTE,
            onUpdate: () => l({ action: "SET_NOTE" }),
        }),
    });
}
var sl = n(123292),
    sr = n(667242);
function ss(e) {
    let { icon: t, message: n, actionLabel: r, onAction: s, actionDisabled: a, type: o, autoFocus: d } = e,
        u = l.useRef(null);
    return (
        l.useEffect(() => {
            d && u.current?.focus();
        }, [d]),
        (0, i.jsx)("div", {
            className: sr.kL,
            children: (0, i.jsxs)("div", {
                className: sr.Qs,
                "data-type": o,
                children: [
                    (0, i.jsx)("div", { className: sr.Kk, children: t }),
                    (0, i.jsx)(eZ.E, { color: "text-strong", variant: "body-sm/semibold", children: n }),
                    null != r &&
                        null != s &&
                        (0, i.jsx)("div", {
                            className: sr.hP,
                            children: (0, i.jsx)(sl.Q, {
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
var sa = n(346055),
    so = n(289873),
    sd = n(615019);
function su(e) {
    let { showScrim: t, showLoadingSpinner: n, className: r, children: a } = e;
    l.useEffect(() => {
        n && nq.O.announce(eW.intl.string(eW.t["QR+vBP"]));
    }, [n]);
    let o = l.useRef(null);
    return (
        (0, sa.f)(o, t),
        (0, i.jsxs)(i.Fragment, {
            children: [
                (0, i.jsx)("div", {
                    className: s()(sd.f, t && sd.z),
                    children: n && (0, i.jsx)(so.y, { type: so.t.SPINNING_CIRCLE_SIMPLE, animated: !0 }),
                }),
                (0, i.jsx)("div", { ref: o, "aria-hidden": t || void 0, className: r, children: a }),
            ],
        })
    );
}
var sc = n(568602);
function sg(e) {
    let { children: t } = e,
        [n, r] = l.useState(!1),
        [s, o] = l.useState(1.4),
        d = l.useRef(null),
        u = l.useRef(1.4),
        c = (0, a.bG)([rV.A, eb.A], () => rV.A.hasUnsavedChanges() || eb.A.hasUnsavedChanges());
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
                rU._.subscribe(P.jej.SHAKE_PROFILE_MODAL, e),
                () => {
                    rU._.unsubscribe(P.jej.SHAKE_PROFILE_MODAL, e);
                }
            );
        }, [g]),
        l.useEffect(
            () => () => {
                null != d.current && (clearTimeout(d.current), (d.current = null));
            },
            [],
        ),
        (0, i.jsx)(sc.b, { isShaking: n, intensity: s, children: t })
    );
}
n(46121);
var sm = n(761508),
    sf = n(329921),
    sh = n(695904),
    sp = n(573238),
    sx = n(107563),
    sA = n(517164),
    sI = n(290863),
    sv = n(894768),
    sj = n(146655),
    sb = n(489379);
function sy(e) {
    let { user: t, currentUser: n, displayProfile: i, guildId: l } = e,
        { live: r, recent: s, stream: o } = (0, sj.A)(t.id),
        { voiceChannel: d, voiceActivity: u } = (0, sb.A)({ userId: t.id, guildId: l }),
        c = (0, a.bG)([sA.A], () => sA.A.isFetchingUserOutbox(t.id)),
        g = t.id === n.id,
        m = (0, a.bG)([sv.A, sI.A], () => {
            let e = g ? sv.A.getStatus() : sI.A.getStatus(t.id);
            return e === P.clD.OFFLINE || e === P.clD.INVISIBLE;
        }),
        f = r.length > 0 || null != o,
        h = i?.private !== !0 && null == o && null == u && null != d,
        p = s.length > 0;
    return {
        live: r,
        recent: s,
        stream: o,
        voiceActivityChannel: h ? d : null,
        isFetching: c,
        isCurrentUser: g,
        hasCurrentActivity: !m && (f || h),
        hasRecentActivity: p,
    };
}
var sC = n(939496),
    sE = n(114212),
    sS = n(960549),
    sN = n(637865),
    sk = n(842241),
    sP = n(287746),
    sT = n(780964),
    sO = n(766075),
    sR = n(92795);
let s_ = [
        () => eW.intl.string(eW.t.madJdE),
        () => eW.intl.string(eW.t.NYmfoP),
        () => eW.intl.string(eW.t.R2PaCg),
        () => eW.intl.string(eW.t.laSR8h),
        () => eW.intl.string(eW.t.DnsJE8),
    ],
    sL = [
        () => eW.intl.string(eW.t.nFSbeE),
        () => eW.intl.string(eW.t.gTcxOz),
        () => eW.intl.string(eW.t["8T0wYj"]),
        () => eW.intl.string(eW.t.BIHl1g),
        () => eW.intl.string(eW.t["jhBm0+"]),
    ],
    sw = [
        () => eW.intl.string(eW.t.AyMGXA),
        () => eW.intl.string(eW.t.aAFW7V),
        (e) => eW.intl.formatToPlainString(eW.t.h2g0cM, { name: e }),
        () => eW.intl.string(eW.t.rrYh58),
        () => eW.intl.string(eW.t["HX3K+F"]),
        () => eW.intl.string(eW.t["/yW3aY"]),
        () => eW.intl.string(eW.t["PmL/v0"]),
        () => eW.intl.string(eW.t.IALa3h),
        () => eW.intl.string(eW.t.HRcTFL),
        () => eW.intl.string(eW.t.NuCqPt),
        () => eW.intl.string(eW.t["M1tw+4"]),
        () => eW.intl.string(eW.t.UBm1y2),
        () => eW.intl.string(eW.t.Cu95PQ),
        () => eW.intl.string(eW.t["R/wFuh"]),
        () => eW.intl.string(eW.t.HQPAVT),
        () => eW.intl.string(eW.t.YolGh4),
    ],
    sM = [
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
function sD(e) {
    let { heading: t, bodyText: n, children: l } = e;
    return (0, i.jsxs)("div", {
        className: sR.Ie,
        children: [
            (0, i.jsxs)("div", {
                className: sR.FS,
                children: [
                    (0, i.jsx)(nM.D, { variant: "heading-sm/medium", color: "text-strong", children: t }),
                    null != n && (0, i.jsx)(eZ.E, { variant: "body-sm/normal", color: "text-default", children: n }),
                ],
            }),
            l,
        ],
    });
}
function sG() {
    return (0, i.jsx)(sD, { heading: eW.intl.string(eW.t.YSNlV2) });
}
function sU() {
    let e = eW.intl.string(eW.t.RnD2yZ),
        [t] = l.useState(() => ((0, r4.sample)(s_) ?? s_[0])());
    return (0, i.jsx)(sD, { heading: e, bodyText: t });
}
function sF() {
    let e = eW.intl.string(eW.t.bFgqYJ),
        [t] = l.useState(() => ((0, r4.sample)(sL) ?? sL[0])());
    return (0, i.jsx)(sD, { heading: e, bodyText: t });
}
function sB(e) {
    let { user: t, guildId: n, channelId: r, onClose: s } = e,
        a = X.Ay.getName(n, r, t),
        o = eW.intl.formatToPlainString(eW.t.sjSitP, { name: a }),
        [d] = l.useState(() => ((0, r4.sample)(sw) ?? sw[0])(a)),
        u = l.useCallback(() => {
            (t2.A.openPrivateChannel({ recipientIds: t.id }), s?.());
        }, [t.id, s]);
    return (0, i.jsx)(sD, {
        heading: o,
        bodyText: d,
        children: (0, i.jsx)("div", {
            className: sR.v0,
            children: (0, i.jsx)(t3.FD, { icon: t4.ChatIcon, text: eW.intl.string(eW.t["g33r/P"]), onClick: u }),
        }),
    });
}
function sW() {
    let e = (0, nX.Ay)();
    return (0, i.jsx)("div", {
        className: sR.HU,
        children: sM.map((t, n) => {
            let l = eo.A.get(t);
            if (null == l) return null;
            let r = (0, iT.M)(e) ? l.icon.darkPNG : l.icon.lightPNG;
            return (0, i.jsx)("img", { src: r, alt: l.name, className: sR.gj }, n);
        }),
    });
}
function sH(e) {
    let { onClose: t } = e,
        n = l.useCallback(() => {
            (t?.(), (0, sO.openUserSettings)(sT.X.CONNECTIONS_CATEGORY));
        }, [t]),
        r = l.useCallback(() => {
            (t?.(), (0, sO.openUserSettings)(sT.X.CONNECTED_GAMES_CATEGORY));
        }, [t]);
    return (0, i.jsxs)(sD, {
        heading: eW.intl.string(eW.t.VB6LWY),
        bodyText: eW.intl.string(eW.t.KpjsU9),
        children: [
            (0, i.jsx)(sW, {}),
            (0, i.jsxs)("div", {
                className: sR.v0,
                children: [
                    (0, i.jsx)(t3.FD, { text: eW.intl.string(eW.t["/Hl24U"]), onClick: n }),
                    (0, i.jsx)(t3.FD, { text: eW.intl.string(eW.t.GTCx0p), onClick: r }),
                ],
            }),
        ],
    });
}
var sV = n(131058);
function sz(e) {
    let { children: t, className: n, scrollerRef: l, ...r } = e;
    return (0, i.jsx)(c.Ip, { ref: l, className: s()(sV.gN, n), fade: !0, ...r, children: t });
}
var sY = n(587763);
function sK(e) {
    let { user: t, currentUser: n, displayProfile: l, guildId: r, channelId: s, onClose: a } = e,
        {
            live: o,
            recent: d,
            stream: u,
            voiceActivityChannel: c,
            isFetching: g,
            isCurrentUser: m,
            hasCurrentActivity: f,
            hasRecentActivity: h,
        } = sy({ user: t, currentUser: n, displayProfile: l, guildId: r });
    return f || h || !g
        ? f || h || g
            ? (0, i.jsxs)(sz, {
                  className: sY.XG,
                  fade: !0,
                  children: [
                      f
                          ? (0, i.jsx)(tj, {
                                heading: eW.intl.string(eW.t.J6STd9),
                                children: (0, i.jsxs)("ul", {
                                    className: sY.kR,
                                    children: [
                                        null != u &&
                                            (0, i.jsx)("li", {
                                                children: (0, i.jsx)(sk.A, {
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
                                                    children: (0, i.jsx)(sS.A, {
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
                                                children: (0, i.jsx)(sP.A, {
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
                      h
                          ? (0, i.jsx)(tj, {
                                heading: eW.intl.string(eW.t.jzgEoL),
                                introText: m
                                    ? eW.intl.format(eW.t["4bk9Ak"], {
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
                                    className: sY.kR,
                                    children: d.map((e) =>
                                        (0, i.jsx)(
                                            "li",
                                            { children: (0, i.jsx)(sN.A, { user: t, entry: e, onClose: a }) },
                                            e.id,
                                        ),
                                    ),
                                }),
                            })
                          : null,
                  ],
              })
            : m
              ? (0, i.jsx)(sH, { onClose: a })
              : (0, i.jsx)(sB, { user: t, guildId: l?.guildId ?? r, channelId: s, onClose: a })
        : (0, i.jsx)("div", {
              className: sY.kR,
              children: Array.from({ length: 8 }).map((e, t) =>
                  (0, i.jsxs)(
                      "div",
                      {
                          className: sY.kr,
                          children: [
                              (0, i.jsx)(sE.F, { width: 60, opacity: 0.08 }),
                              (0, i.jsx)(sE.F, { width: 135, opacity: 0.08 }),
                          ],
                      },
                      t,
                  ),
              ),
          });
}
var sq = n(890856),
    sX = n(212613),
    sZ = n(392054),
    sJ = n(990474),
    s$ = n(734057),
    sQ = n(309010),
    s0 = n(244295);
n(827669);
var s1 = n(156559);
function s6(e) {
    let { command: t, onClick: n } = e,
        r = l.useId(),
        s = `/${t.displayName}`;
    return (0, i.jsx)(sq.s, {
        className: s1.OV,
        "aria-label": s,
        "aria-describedby": r,
        onClick: () => n(t),
        children: (0, i.jsxs)(e3.A.Overlay, {
            className: s1.Nr,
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
function s4(e) {
    let { channel: t, applicationId: n, commandIds: l, guildId: r, onClose: s } = e,
        { trackUserProfileAction: a } = (0, $.NJ)(),
        { commands: o } = (0, s0.A)(t, n, l);
    function d(e) {
        ((0, sJ.Ml)(t.id, e.untranslatedName, e.id, sZ.Oh.POPULAR_COMMANDS, e.applicationId),
            s(),
            a({ action: "PRESS_APP_COMMAND" }),
            nh.default.track(P.HAw.POPULAR_APPLICATION_COMMAND_CLICKED, {
                application_id: n,
                command_id: e.id,
                guild_id: r,
                ...(0, nm.Ou)(t.id),
            }));
    }
    return null == o
        ? (0, i.jsx)(sz, {
              className: s1.XG,
              children: l.map((e) =>
                  (0, i.jsxs)(
                      e3.A.Overlay,
                      {
                          className: s1.Nr,
                          children: [
                              (0, i.jsx)(sE.F, { width: 120, opacity: 0.08 }),
                              (0, i.jsx)(sE.F, { width: 240, opacity: 0.08 }),
                          ],
                      },
                      e,
                  ),
              ),
          })
        : 0 === o.length
          ? (0, i.jsx)(sG, {})
          : (0, i.jsxs)(sz, {
                className: s1.XG,
                children: [
                    o.map((e) => (0, i.jsx)(s6, { command: e, onClick: d }, e.id)),
                    (0, i.jsx)("div", {
                        className: s1.JO,
                        children: (0, i.jsx)(t3.FD, {
                            action: "PRESS_VIEW_APP_COMMANDS",
                            text: eW.intl.string(eW.t.VEfKyb),
                            onClick: function () {
                                ((0, sX.hg)(n), s());
                            },
                        }),
                    }),
                ],
            });
}
function s2(e) {
    let { user: t, guildId: n, onClose: l } = e,
        r = (0, a.bG)([ee.A], () => ee.A.getUserProfile(t.id)?.application),
        s = (0, a.bG)([s$.A, sQ.Ay], () => s$.A.getChannel(sQ.Ay.getChannelId()));
    return r?.popularApplicationCommandIds == null || null == s
        ? (0, i.jsx)(sG, {})
        : (0, i.jsx)(s4, {
              channel: s,
              applicationId: r.id,
              commandIds: r.popularApplicationCommandIds,
              guildId: n,
              onClose: l,
          });
}
var s3 = n(687966),
    s7 = n(177953),
    s8 = n(152249),
    s5 = n(662075);
function s9(e) {
    let { icon: t, title: n, description: l } = e;
    return (0, i.jsxs)("div", {
        className: s5.nM,
        children: [
            (0, i.jsx)("div", {
                className: s5.aL,
                children: (0, i.jsx)(t, { size: "custom", width: 20, height: 20, color: "currentColor" }),
            }),
            (0, i.jsxs)("div", {
                className: s5.qg,
                children: [
                    (0, i.jsx)(nM.D, { variant: "body-xs/semibold", children: n }),
                    (0, i.jsx)(eZ.E, { variant: "body-sm/normal", children: l }),
                ],
            }),
        ],
    });
}
function ae(e) {
    let { user: t } = e,
        n = (0, a.bG)([ee.A], () => ee.A.getUserProfile(t.id)?.application),
        { hasMessageContent: l, hasGuildPresences: r, hasGuildMembers: s } = (0, s8.Z)(n);
    return (0, i.jsxs)(sz, {
        className: s5.XG,
        children: [
            l &&
                (0, i.jsx)(s9, {
                    icon: t4.ChatIcon,
                    title: eW.intl.string(eW.t["7Tmhfu"]),
                    description: eW.intl.string(eW.t.eu5x7z),
                }),
            r &&
                (0, i.jsx)(s9, {
                    icon: s3.GameControllerIcon,
                    title: eW.intl.string(eW.t.awYSsM),
                    description: eW.intl.string(eW.t.TpsXoC),
                }),
            s &&
                (0, i.jsx)(s9, {
                    icon: s7.GroupIcon,
                    title: eW.intl.string(eW.t.WuKeSJ),
                    description: eW.intl.string(eW.t.wOBmtV),
                }),
            (0, i.jsx)(eZ.E, {
                variant: "body-xs/normal",
                children: eW.intl.format(eW.t.b6nqk0, {
                    helpCenterUrl: "https://support.discord.com/hc/articles/7933951485975",
                }),
            }),
        ],
    });
}
var at = n(163126),
    an = n(913453),
    ai = n(97808),
    al = n(442433),
    ar = n(297413),
    as = n(714114),
    aa = n(755388),
    ao = n(178418),
    ad = n(87664),
    au = n(449582),
    ac = n(88686),
    ag = n(214881),
    am = n(427262),
    af = n(253400),
    ah = n(854627),
    ap = n(135650);
let ax = d._3.SIZE_40,
    aA = af.Ay.getEnableHardwareAcceleration();
function aI(e) {
    let { user: t, status: r, guildId: o, channelId: d, onSelect: u } = e,
        { themeType: c } = (0, sC.E)(),
        g = l.useMemo(() => t.isNonUserBot() || (0, ao.c)(t, d), [t, d]),
        { activities: m, isMobileOnline: f } = (0, a.cf)([sI.A], () => ({
            activities: sI.A.getActivities(t.id),
            isMobileOnline: sI.A.isMobileOnline(t.id),
        })),
        h = (0, ad.A)(t.id),
        { voiceChannel: p } = (0, as.Ay)({ userId: t.id, guildId: o }),
        [x, A] = l.useState(!1),
        {
            avatarSrc: I,
            avatarDecorationSrc: v,
            eventHandlers: j,
        } = (0, ah.A)({ userId: t.id, guildId: o, size: ax, animateOnHover: !x }),
        b = aA ? ai.Js : ai.eu,
        y = l.useRef(null),
        C = l.useId(),
        E = (0, au.r)({ user: t, guildId: o }),
        S = (0, am.tx)(t),
        N = g ? null : (0, am.MU)(r, { isMobile: f }),
        k =
            null != N
                ? eW.intl.formatToPlainString(eW.t["9Gofqp"], { name: S, presence: N })
                : eW.intl.formatToPlainString(eW.t.fGlxFS, { name: S }),
        T = l.useCallback(() => A(!0), []),
        O = l.useCallback(() => A(!1), []);
    return (0, i.jsxs)(ts.D, {
        onMouseEnter: T,
        onMouseLeave: O,
        focusProps: c === ey.d.MODAL_V2 ? { offset: { top: 4, right: 4, left: 4 } } : { offset: { right: 8 } },
        className: s()(ap.nM, { [ap.EY]: null != E }),
        "aria-label": k,
        "aria-describedby": C,
        onClick: u,
        onContextMenu: function (e) {
            (0, al.L3)(e, async () => {
                let { default: e } = await Promise.all([
                    n.e(463317),
                    n.e(893190),
                    n.e(189673),
                    n.e(576432),
                    n.e(797558),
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
            (0, i.jsx)(ag.A, { nameplate: x ? E : null, hovered: x, content: y, placement: ac.u.MUTUAL_FRIENDS_LIST }),
            (0, i.jsxs)("div", {
                ref: y,
                className: ap.Qs,
                children: [
                    (0, i.jsx)(b, {
                        ...j,
                        src: I,
                        avatarDecoration: v,
                        "aria-hidden": !0,
                        size: ax,
                        status: g ? P.clD.UNKNOWN : r,
                        isMobile: f,
                        className: ap.my,
                    }),
                    (0, i.jsxs)("div", {
                        className: ap.zH,
                        children: [
                            (0, i.jsx)(ar.A, {
                                user: t,
                                className: ap.Tc,
                                usernameClass: ap.QC,
                                discriminatorClass: ap.D2,
                                showGuildTag: !0,
                            }),
                            (0, i.jsx)("div", {
                                id: C,
                                children: (0, i.jsx)(aa.A, {
                                    user: t,
                                    activities: m,
                                    applicationStream: h,
                                    voiceChannel: p,
                                }),
                            }),
                        ],
                    }),
                ],
            }),
        ],
    });
}
var av = n(393213);
function aj(e) {
    let { user: t, guildId: n, channelId: r, onClose: s } = e,
        { analyticsLocations: a } = (0, b.Ay)(),
        { context: o, trackUserProfileAction: d } = (0, $.NJ)(),
        { mutualFriends: u, mutualFriendsCount: c } = (0, an.A)(t),
        g = (0, at.A)();
    return (
        l.useEffect(() => {
            !(function (e, t) {
                if (ee.A.isFetchingFriends(e)) return;
                let n = ee.A.getMutualFriendsCount(e);
                if (0 === n) return;
                let i = ee.A.getMutualFriends(e);
                (null == n || null == i || i.length !== n) && (0, rO.q0)(e, t);
            })(t.id, g);
        }, [t.id, g]),
        (0, i.jsx)(sz, {
            className: av.XG,
            children:
                null == u
                    ? Array.from({ length: c ?? 10 }).map((e, t) =>
                          (0, i.jsxs)(
                              "div",
                              {
                                  className: av.D$,
                                  children: [
                                      (0, i.jsx)(sE.F, { width: 40, opacity: 0.08 }),
                                      (0, i.jsx)(sE.F, { width: 135, opacity: 0.08 }),
                                  ],
                              },
                              t,
                          ),
                      )
                    : 0 === u.length
                      ? (0, i.jsx)(sU, {})
                      : u.map((e) => {
                            let { key: t, user: l, status: u } = e;
                            return (0, i.jsx)(
                                aI,
                                {
                                    user: l,
                                    status: u,
                                    guildId: n,
                                    channelId: r,
                                    onSelect: () => {
                                        (s?.(),
                                            d({ action: "PRESS_MUTUAL_FRIEND" }),
                                            (0, tJ.openUserProfileModal)({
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
var ab = n(398590),
    ay = n(345942),
    aC = n(3026),
    aE = n(664343),
    aS = n(247261);
let aN = (0, d.FT)(d._3.SIZE_16);
function ak(e) {
    let { user: t, guild: r, nick: s, onSelect: a } = e,
        { theme: o, themeType: u } = (0, sC.E)(),
        c = t.hasAvatarForGuild(r.id),
        g = l.useId(),
        m = eW.intl.formatToPlainString(eW.t.Ce2iXp, { guildName: r.name });
    return (0, i.jsxs)(ts.D, {
        focusProps: u === ey.d.MODAL_V2 ? { offset: { top: 4, right: 4, left: 4 } } : { offset: { right: 8 } },
        className: aS.nM,
        "aria-label": m,
        "aria-describedby": c || null != s ? g : void 0,
        onClick: a,
        onContextMenu: function (e) {
            (0, al.L3)(e, async () => {
                let { default: e } = await Promise.all([
                    n.e(203112),
                    n.e(551353),
                    n.e(876364),
                    n.e(521332),
                    n.e(228550),
                    n.e(389321),
                    n.e(996907),
                    n.e(8159),
                    n.e(24312),
                    n.e(361922),
                    n.e(355059),
                    n.e(179028),
                    n.e(307564),
                    n.e(597622),
                    n.e(471505),
                    n.e(493888),
                    n.e(150615),
                    n.e(295570),
                    n.e(301850),
                    n.e(936875),
                    n.e(862179),
                    n.e(722784),
                    n.e(326794),
                    n.e(906470),
                    n.e(860350),
                    n.e(774550),
                    n.e(775417),
                    n.e(923981),
                    n.e(317446),
                    n.e(71866),
                    n.e(587882),
                    n.e(891473),
                    n.e(411938),
                    n.e(198496),
                    n.e(797845),
                    n.e(267526),
                    n.e(669174),
                    n.e(967062),
                    n.e(408734),
                    n.e(306968),
                    n.e(635014),
                    n.e(653383),
                    n.e(857052),
                    n.e(9796),
                    n.e(952068),
                    n.e(768289),
                    n.e(772565),
                    n.e(101013),
                    n.e(79492),
                    n.e(924526),
                    n.e(533781),
                    n.e(328276),
                    n.e(225307),
                    n.e(683426),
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
                    n.e(74336),
                    n.e(978898),
                    n.e(406322),
                    n.e(942571),
                    n.e(464759),
                    n.e(763343),
                    n.e(194704),
                    n.e(274461),
                    n.e(270520),
                    n.e(384054),
                    n.e(731841),
                    n.e(544242),
                    n.e(616090),
                    n.e(796662),
                    n.e(34494),
                    n.e(816348),
                    n.e(109383),
                    n.e(216804),
                    n.e(703728),
                    n.e(301815),
                    n.e(713398),
                    n.e(10985),
                    n.e(171206),
                    n.e(828178),
                    n.e(45036),
                    n.e(974119),
                    n.e(206988),
                    n.e(434683),
                    n.e(88878),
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
                    n.e(831854),
                    n.e(10886),
                    n.e(84993),
                    n.e(592268),
                    n.e(374962),
                    n.e(553627),
                    n.e(887141),
                    n.e(736919),
                    n.e(459257),
                    n.e(631323),
                    n.e(464452),
                    n.e(243852),
                    n.e(714144),
                    n.e(458855),
                    n.e(305161),
                    n.e(141648),
                    n.e(17256),
                    n.e(849071),
                    n.e(385504),
                    n.e(331696),
                    n.e(876400),
                    n.e(865429),
                    n.e(806391),
                    n.e(880472),
                    n.e(921528),
                    n.e(214566),
                    n.e(707551),
                    n.e(726399),
                    n.e(424216),
                    n.e(842429),
                    n.e(304350),
                    n.e(22865),
                    n.e(185661),
                    n.e(57358),
                    n.e(580305),
                    n.e(722765),
                    n.e(172413),
                    n.e(145006),
                    n.e(156912),
                    n.e(249169),
                    n.e(754596),
                    n.e(191601),
                    n.e(232e3),
                    n.e(21486),
                    n.e(304419),
                    n.e(622936),
                    n.e(45268),
                    n.e(291532),
                    n.e(3069),
                    n.e(733199),
                    n.e(18420),
                    n.e(655327),
                    n.e(335532),
                    n.e(138545),
                    n.e(919170),
                    n.e(536490),
                    n.e(771137),
                    n.e(403655),
                    n.e(387466),
                    n.e(577154),
                    n.e(877730),
                    n.e(611899),
                    n.e(527552),
                    n.e(903758),
                    n.e(768071),
                    n.e(96922),
                    n.e(769266),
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
                    n.e(401425),
                    n.e(275179),
                    n.e(242517),
                    n.e(19385),
                    n.e(692811),
                    n.e(60955),
                    n.e(887093),
                    n.e(62052),
                    n.e(122218),
                    n.e(393336),
                    n.e(126437),
                    n.e(481647),
                    n.e(749248),
                    n.e(704434),
                    n.e(900361),
                    n.e(21921),
                    n.e(391763),
                    n.e(811310),
                    n.e(676418),
                    n.e(844780),
                    n.e(571210),
                    n.e(166495),
                    n.e(362274),
                    n.e(331549),
                    n.e(570849),
                    n.e(45072),
                    n.e(942724),
                    n.e(139970),
                    n.e(173764),
                    n.e(940258),
                    n.e(161275),
                    n.e(761253),
                    n.e(357688),
                    n.e(308555),
                    n.e(857467),
                    n.e(508371),
                    n.e(763096),
                    n.e(858164),
                    n.e(885434),
                    n.e(88342),
                    n.e(586127),
                    n.e(977547),
                    n.e(41250),
                    n.e(179049),
                    n.e(132737),
                    n.e(606949),
                    n.e(344502),
                    n.e(146070),
                    n.e(836863),
                    n.e(311802),
                    n.e(854622),
                    n.e(629482),
                    n.e(590365),
                    n.e(989088),
                    n.e(37977),
                    n.e(136149),
                    n.e(470068),
                    n.e(817989),
                    n.e(177102),
                    n.e(141049),
                    n.e(147626),
                    n.e(647177),
                    n.e(613867),
                    n.e(689393),
                    n.e(727779),
                    n.e(668802),
                    n.e(412743),
                    n.e(717602),
                    n.e(787813),
                    n.e(891585),
                    n.e(203589),
                    n.e(382465),
                    n.e(294857),
                    n.e(15481),
                    n.e(631358),
                    n.e(980925),
                    n.e(459414),
                    n.e(335395),
                    n.e(882777),
                    n.e(945413),
                    n.e(402026),
                    n.e(163235),
                    n.e(632756),
                    n.e(564850),
                    n.e(941040),
                    n.e(124791),
                    n.e(648344),
                    n.e(170104),
                    n.e(491793),
                    n.e(553984),
                    n.e(902564),
                    n.e(884601),
                    n.e(650489),
                    n.e(704727),
                    n.e(374916),
                    n.e(214285),
                    n.e(248330),
                    n.e(803332),
                    n.e(373004),
                    n.e(13974),
                    n.e(938149),
                    n.e(408362),
                    n.e(741678),
                    n.e(676156),
                    n.e(852617),
                    n.e(125964),
                    n.e(83835),
                    n.e(737021),
                    n.e(775951),
                    n.e(254506),
                    n.e(874342),
                    n.e(533015),
                    n.e(976516),
                    n.e(400501),
                    n.e(985794),
                    n.e(695358),
                    n.e(767837),
                    n.e(473384),
                    n.e(432209),
                    n.e(229657),
                    n.e(996868),
                    n.e(368062),
                    n.e(568071),
                    n.e(667092),
                    n.e(709657),
                    n.e(859991),
                    n.e(709371),
                    n.e(599719),
                    n.e(480436),
                    n.e(987478),
                    n.e(652212),
                    n.e(390213),
                    n.e(939171),
                    n.e(490010),
                    n.e(916758),
                    n.e(258398),
                    n.e(531741),
                    n.e(858337),
                    n.e(929792),
                    n.e(465157),
                    n.e(660249),
                    n.e(60086),
                    n.e(612287),
                    n.e(720064),
                    n.e(329004),
                    n.e(733416),
                    n.e(97210),
                    n.e(305557),
                    n.e(321640),
                    n.e(938579),
                    n.e(36227),
                    n.e(144141),
                    n.e(260218),
                    n.e(248791),
                    n.e(856753),
                    n.e(356664),
                    n.e(460773),
                    n.e(93907),
                    n.e(26001),
                    n.e(229666),
                    n.e(92295),
                    n.e(208018),
                    n.e(589916),
                    n.e(309004),
                    n.e(159957),
                    n.e(848625),
                    n.e(458273),
                    n.e(968763),
                    n.e(495861),
                    n.e(163069),
                    n.e(649520),
                    n.e(883952),
                    n.e(493014),
                    n.e(935948),
                    n.e(562168),
                    n.e(414591),
                    n.e(652111),
                    n.e(215920),
                    n.e(658216),
                    n.e(401518),
                    n.e(698547),
                    n.e(740524),
                    n.e(430997),
                    n.e(355949),
                    n.e(728136),
                    n.e(411353),
                    n.e(258709),
                    n.e(24922),
                    n.e(427527),
                    n.e(24889),
                    n.e(522261),
                    n.e(213924),
                    n.e(932606),
                    n.e(593020),
                    n.e(338601),
                    n.e(276297),
                    n.e(365011),
                    n.e(201243),
                    n.e(950535),
                    n.e(269786),
                    n.e(113945),
                    n.e(334119),
                    n.e(678195),
                    n.e(702813),
                    n.e(39038),
                    n.e(680029),
                    n.e(343116),
                    n.e(901922),
                    n.e(583518),
                    n.e(804786),
                    n.e(507775),
                    n.e(9205),
                    n.e(720590),
                    n.e(68532),
                    n.e(978046),
                    n.e(428367),
                    n.e(144989),
                    n.e(807476),
                    n.e(179745),
                    n.e(529570),
                    n.e(678050),
                    n.e(93286),
                    n.e(275289),
                    n.e(431714),
                    n.e(36947),
                    n.e(127659),
                    n.e(836150),
                    n.e(365074),
                    n.e(635864),
                    n.e(294607),
                    n.e(472789),
                    n.e(137937),
                    n.e(877745),
                    n.e(497746),
                    n.e(447864),
                    n.e(774021),
                    n.e(428235),
                    n.e(803191),
                    n.e(111346),
                    n.e(610943),
                    n.e(637038),
                    n.e(940248),
                    n.e(271217),
                    n.e(396325),
                    n.e(288688),
                    n.e(91145),
                    n.e(794704),
                    n.e(636002),
                    n.e(396854),
                    n.e(897073),
                    n.e(710727),
                    n.e(966016),
                    n.e(8679),
                    n.e(967874),
                    n.e(66580),
                    n.e(512162),
                    n.e(866008),
                    n.e(256983),
                    n.e(830750),
                    n.e(482511),
                    n.e(760989),
                    n.e(466147),
                    n.e(462984),
                    n.e(150200),
                    n.e(285350),
                    n.e(775627),
                    n.e(369501),
                    n.e(829961),
                    n.e(303710),
                    n.e(769369),
                    n.e(407327),
                    n.e(311471),
                    n.e(643104),
                    n.e(70008),
                    n.e(256373),
                    n.e(517583),
                    n.e(655602),
                    n.e(404686),
                    n.e(50342),
                    n.e(847158),
                    n.e(710014),
                    n.e(10622),
                    n.e(717460),
                    n.e(461437),
                    n.e(561622),
                    n.e(409391),
                    n.e(44761),
                    n.e(645830),
                    n.e(398254),
                    n.e(231839),
                    n.e(810262),
                    n.e(479971),
                    n.e(995602),
                    n.e(346313),
                    n.e(553203),
                    n.e(218489),
                    n.e(143302),
                    n.e(946051),
                    n.e(115368),
                    n.e(343233),
                    n.e(96200),
                    n.e(569468),
                    n.e(561454),
                    n.e(836681),
                    n.e(836483),
                    n.e(785330),
                    n.e(756684),
                    n.e(736621),
                    n.e(146149),
                    n.e(419690),
                    n.e(583827),
                    n.e(495748),
                    n.e(322274),
                    n.e(708364),
                    n.e(452823),
                    n.e(781998),
                    n.e(408268),
                    n.e(647011),
                    n.e(205896),
                    n.e(269178),
                    n.e(331203),
                    n.e(157513),
                    n.e(466913),
                    n.e(983947),
                    n.e(632607),
                    n.e(752695),
                    n.e(911802),
                    n.e(71719),
                    n.e(893767),
                    n.e(213848),
                    n.e(660833),
                    n.e(588307),
                    n.e(462500),
                    n.e(676376),
                    n.e(898358),
                    n.e(159617),
                    n.e(787478),
                    n.e(639855),
                    n.e(842935),
                    n.e(73091),
                    n.e(37786),
                    n.e(102657),
                    n.e(695067),
                    n.e(214530),
                    n.e(886692),
                    n.e(248648),
                    n.e(675933),
                    n.e(865191),
                    n.e(697116),
                    n.e(944602),
                    n.e(916373),
                    n.e(81398),
                    n.e(540085),
                    n.e(500399),
                    n.e(93685),
                    n.e(118504),
                    n.e(9833),
                    n.e(8458),
                    n.e(11810),
                    n.e(376675),
                    n.e(404332),
                    n.e(890152),
                    n.e(174337),
                    n.e(347871),
                    n.e(287973),
                    n.e(245368),
                    n.e(314863),
                    n.e(366154),
                    n.e(623386),
                    n.e(375428),
                    n.e(384951),
                    n.e(560165),
                    n.e(940661),
                    n.e(712390),
                    n.e(884063),
                    n.e(876401),
                    n.e(113446),
                    n.e(306410),
                    n.e(128781),
                    n.e(606053),
                    n.e(613831),
                    n.e(229030),
                    n.e(700201),
                    n.e(574534),
                    n.e(161309),
                    n.e(694529),
                    n.e(303807),
                    n.e(473217),
                    n.e(995210),
                    n.e(899032),
                    n.e(185928),
                    n.e(557267),
                    n.e(228966),
                    n.e(317699),
                    n.e(204309),
                    n.e(593421),
                    n.e(772238),
                    n.e(845322),
                    n.e(945651),
                    n.e(114748),
                    n.e(426386),
                    n.e(916434),
                    n.e(805834),
                    n.e(652191),
                    n.e(8422),
                    n.e(671250),
                    n.e(149409),
                    n.e(258640),
                    n.e(415046),
                    n.e(935277),
                ]).then(n.bind(n, 587369));
                return (t) => (0, i.jsx)(e, { ...t, guild: r });
            });
        },
        children: [
            (0, i.jsx)(lw.Ay, {
                "aria-hidden": !0,
                tabIndex: -1,
                guild: r,
                showBadge: !0,
                className: null != r.icon ? aS.Kk : aS.lN,
                badgeStrokeColor: (0, nK.M)(o) ? p.A.unsafe_rawColors.PRIMARY_600.css : p.A.unsafe_rawColors.WHITE.css,
                badgeTooltipColor: aE.oM.PRIMARY,
                badgeTooltipDelay: 300,
                size: lw.Ay.Sizes.MEDIUM,
                active: !0,
            }),
            (0, i.jsxs)("div", {
                className: aS.zH,
                children: [
                    (0, i.jsx)("div", { className: aS.UU, children: r.name }),
                    c &&
                        (0, i.jsxs)("div", {
                            id: g,
                            className: aS.C9,
                            children: [
                                (0, i.jsx)(ai.eu, {
                                    src: t.getAvatarURL(r.id, aN),
                                    size: d._3.SIZE_16,
                                    className: aS.my,
                                    "aria-hidden": !0,
                                }),
                                (0, i.jsx)(eZ.E, {
                                    variant: "body-xs/medium",
                                    children: (0, i.jsx)(aC.A, {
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
                            children: (0, i.jsx)(aC.A, { delay: 300, children: s }),
                        }),
                ],
            }),
        ],
    });
}
function aP(e) {
    let { user: t, onClose: n } = e,
        { trackUserProfileAction: l } = (0, $.NJ)(),
        { mutualGuilds: r, isFetching: s } = (0, an.A)(t);
    return (0, i.jsx)(sz, {
        className: av.XG,
        fade: !0,
        children:
            null == r && s
                ? Array.from({ length: 10 }).map((e, t) =>
                      (0, i.jsxs)(
                          "div",
                          {
                              className: av.Y7,
                              children: [
                                  (0, i.jsx)(sE.F, { width: 40, opacity: 0.08 }),
                                  (0, i.jsx)(sE.F, { width: 135, opacity: 0.08 }),
                              ],
                          },
                          t,
                      ),
                  )
                : (null != r || s) && r?.length !== 0
                  ? r?.map((e) => {
                        let { guild: r, nick: s } = e;
                        return (0, i.jsx)(
                            ak,
                            {
                                user: t,
                                guild: r,
                                nick: s,
                                onSelect: () => {
                                    (l({ action: "PRESS_MUTUAL_GUILD" }), (0, ay.u)(r.id), n(), (0, ab.jH)());
                                },
                            },
                            r.id,
                        );
                    })
                  : (0, i.jsx)(sF, {}),
    });
}
var aT = n(885574),
    aO = n(669815),
    aR = n(331322),
    a_ = n(591410),
    aL = n(881116),
    aw = n(506774),
    aM = n(531913),
    aD = n(131411),
    aG = n(503275),
    aU = n(499466),
    aF = n(316601),
    aB = n(469958);
let aW = "conjureServerWidgetUpsellDismissals";
var aH = n(150981),
    aV = n(258576);
function az(e) {
    let { widget: t, guildId: n, currentUser: r, onDismiss: s } = e,
        o = (function (e, t, n) {
            let { applicationId: i } = t,
                r = (0, a.bG)([Y.A], () => Y.A.getGuild(n)),
                s = (0, ed.h)(i),
                o = (0, a.bG)([aF.A], () => aF.A.getProject(i)?.owner_user_id, [i]),
                d = (0, aU.m0)({ guildId: n, location: "ConjureServerWidgetUpsell" }) ? o : void 0,
                u = (0, aG.vm)(d),
                c = (0, aM.A)(e, i),
                g = l.useMemo(() => ({ ...c, isLoading: !1, hasIdentity: !0 }), [c]);
            return null == r || null == s
                ? null
                : { guild: r, application: s, creator: null != d ? u : null, rendererProps: g };
        })(r.id, t, n);
    if (null == o) return null;
    let { guild: d, application: u, creator: c, rendererProps: g } = o;
    return (0, i.jsx)(aR.B, {
        children: (0, i.jsx)(a_.A, {
            user: r,
            widget: t,
            rendererProps: g,
            allowEditing: !1,
            subtle: !0,
            exclusiveCTA: !0,
            cta: (0, i.jsx)(a_.A.Cta, {
                icon: (0, i.jsx)(lw.Ay, { guild: d, size: lw.Ay.Sizes.MEDIUM, active: !0, "aria-hidden": !0 }),
                heading: eW.intl.formatToPlainString(aV.default["uIb8U+"], { guildName: d.name }),
                content: eW.intl.formatToPlainString(aV.default.ZZywee, { applicationName: u.name }),
                attribution:
                    null != c
                        ? (0, i.jsx)(aR.B, {
                              direction: "horizontal",
                              gap: 8,
                              align: "center",
                              children: (0, i.jsx)(aL.A, { creator: c, guildId: n, color: "text-subtle" }),
                          })
                        : null,
                buttons: (0, i.jsxs)(i.Fragment, {
                    children: [
                        (0, i.jsx)(sl.Q, {
                            variant: "secondary",
                            textVariant: "body-sm/medium",
                            text: eW.intl.string(eW.t.WAI6xu),
                            onClick: s,
                        }),
                        (0, i.jsx)(nG.$, {
                            variant: "primary",
                            size: "sm",
                            text: eW.intl.string(aV.default.j6ztO0),
                            onClick: () => (0, aH.A)(t.applicationId, s),
                        }),
                    ],
                }),
            }),
        }),
    });
}
function aY(e) {
    let { currentUser: t } = e,
        n = (function (e) {
            let t = (0, aB.A)(),
                n = (0, aD.A)(),
                [i, r] = l.useState(() => aw.w.get(aW)?.[e] ?? []),
                s = t.find((e) => {
                    let { guildId: t } = e;
                    return !i.includes(t);
                }),
                a = s?.guildId,
                o = s?.widgets[0],
                d = l.useCallback(() => {
                    if (null != a) {
                        let t;
                        ((t = aw.w.get(aW) ?? {}),
                            aw.w.set(aW, { ...t, [e]: [...(t[e] ?? []), a] }),
                            r((e) => [...e, a]));
                    }
                }, [e, a]);
            return n || null == a || null == o ? null : { guildId: a, widget: o, dismiss: d };
        })(t.id);
    return null == n
        ? null
        : (0, i.jsx)(az, { widget: n.widget, guildId: n.guildId, currentUser: t, onDismiss: n.dismiss }, n.guildId);
}
function aK() {
    let e = (0, a.bG)([C.default], () => C.default.getCurrentUser());
    return null != e ? (0, i.jsx)(aY, { currentUser: e }, e.id) : null;
}
var aq = n(840387),
    aX = n(201718),
    aZ = n(615405),
    aJ = n(633075),
    a$ = n(813832),
    aQ = n(600761),
    a0 = n(667049);
function a1(e) {
    let t = ep(e),
        n = n_();
    return t && !n;
}
n(270544);
var a6 = n(410453);
function a4(e) {
    let { className: t } = e,
        { trackUserProfileEditAction: r } = (0, $.NJ)(),
        a = (0, aD.A)(),
        o = l.useCallback(() => {
            (r({ action: "PRESS_ADD_WIDGET" }),
                (0, t6.mM)(
                    async () => {
                        let { default: e } = await Promise.all([
                            n.e(546547),
                            n.e(487697),
                            n.e(752516),
                            n.e(360545),
                        ]).then(n.bind(n, 414904));
                        return (t) => (0, i.jsx)(e, { ...t, trackUserProfileEditAction: r });
                    },
                    { stackingBehavior: "stack" },
                ));
        }, [r]);
    return (0, i.jsxs)("div", {
        className: s()(a6.wx, t),
        children: [
            (0, i.jsx)(eZ.E, {
                className: a6.DD,
                variant: "body-sm/semibold",
                color: "text-subtle",
                children: eW.intl.string(eW.t.OYlggR),
            }),
            (0, i.jsx)(nG.$, {
                icon: ng.PlusSmallIcon,
                text: eW.intl.string(eW.t["lBG2s/"]),
                size: "sm",
                variant: "secondary",
                disabled: a,
                onClick: o,
            }),
            a &&
                (0, i.jsx)(eZ.E, {
                    className: a6.p0,
                    variant: "body-xs/normal",
                    color: "text-subtle",
                    tag: "p",
                    role: "status",
                    children: eW.intl.formatToPlainString(eW.t.PnKwcR, { maxWidgets: 10 }),
                }),
        ],
    });
}
var a2 = n(192),
    a3 = n(704824),
    a7 = n(382483),
    a8 = n(385113),
    a5 = n(334074),
    a9 = n(858899),
    oe = n(657718),
    ot = n(478016);
function on(e) {
    let { user: t, application: n, onDismiss: r } = e,
        { trackUserProfileEditAction: s } = (0, $.NJ)(),
        a = l.useMemo(() => new aJ.R({ applicationId: n.id }), [n.id]),
        o = l.useCallback(
            () =>
                (0, rz.Y5)(a)
                    ? (s({ action: "WIDGET_ADDED", ...a.getProfileEditAnalyticsOptions() }),
                      (0, rJ.XA)(tn.jM.WIDGET_ADDED),
                      !0)
                    : ((0, rz.eH)() &&
                          (0, a9.P0)({
                              text: eW.intl.formatToPlainString(eW.t.PnKwcR, { maxWidgets: 10 }),
                              variant: "critical",
                          }),
                      !1),
            [a, s],
        );
    return (0, i.jsx)(a_.A, {
        user: t,
        widget: a,
        allowEditing: !1,
        subtle: !0,
        cta: (0, i.jsx)(a_.A.Cta, {
            showSuggestedForYou: !0,
            heading: eW.intl.format(eW.t.OIzLCy, { applicationName: n.name }),
            content: eW.intl.format(eW.t.BQySru, { applicationName: n.name }),
            buttons: (0, i.jsxs)(i.Fragment, {
                children: [
                    (0, i.jsx)(nd.m, {
                        text: eW.intl.string(eW.t.WAI6xu),
                        ariaHidden: !0,
                        children: (0, i.jsx)(oe.S, {
                            variant: "secondary",
                            size: "sm",
                            icon: nw.XSmallIcon,
                            "aria-label": eW.intl.string(eW.t.WAI6xu),
                            onClick: () => {
                                r(eB.i.USER_DISMISS);
                            },
                        }),
                    }),
                    (0, i.jsx)(nd.m, {
                        text: eW.intl.string(eW.t["lBG2s/"]),
                        ariaHidden: !0,
                        children: (0, i.jsx)(oe.S, {
                            variant: "primary",
                            size: "sm",
                            icon: ot.CheckmarkSmallIcon,
                            "aria-label": eW.intl.formatToPlainString(eW.t.KfGahB, { applicationName: n.name }),
                            onClick: () => {
                                o() && r(eB.i.TAKE_ACTION);
                            },
                        }),
                    }),
                ],
            }),
        }),
    });
}
function oi() {
    let {
        isLoading: e,
        currentUser: t,
        eligibleApplications: n,
        markAsDismissed: r,
    } = (function () {
        let e = (0, a.yK)([a8.A], () => a8.A.getFeaturedApplicationIds());
        l.useEffect(() => {
            (0, a7.Wq)();
        }, []);
        let t = (0, a.bG)([C.default], () => C.default.getCurrentUser()),
            n = (0, ed.A)(e),
            { tokens: i, fetched: r } = (0, a3.j)(e),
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
            { eligibleToShow: u, markAsDismissed: c } = (0, a5.hj)({
                applications: d,
                dismissibleContent: eT.M.APP_WIDGET_V2_PROFILE_UPSELL_SUGGESTED,
                cooldownConfig: a5.SH,
            }),
            g = l.useMemo(() => d.filter((e) => u.includes(e.id)), [d, u]);
        return o
            ? { isLoading: o, currentUser: t }
            : { isLoading: o, currentUser: t, eligibleApplications: g, markAsDismissed: c };
    })();
    if (e || null == t) return null;
    let s = n[0];
    return null == s ? null : (0, i.jsx)(on, { user: t, application: s, onDismiss: (e) => r([s.id], e) }, s.id);
}
var ol = n(675816),
    or = n(575593),
    os = n(44120),
    oa = n(778705),
    oo = n(87719),
    od = n(317560),
    ou = n(306984),
    oc = n(661492);
let og = { sentGifts: {} };
function om(e, t) {
    return `${e}:${t}`;
}
class of extends a.Ay.PersistedStore {
    static displayName = "SentGiftsStore";
    static persistKey = "SentGiftsStore";
    initialize(e) {
        null != e && ((og = e), this.cleanupExpiredGifts());
    }
    getState() {
        return og;
    }
    hasSentGift(e, t) {
        let n = om(e, t),
            i = og.sentGifts[n];
        return !(null == i || new Date(i.expiresAt) < new Date());
    }
    getSentGift(e, t) {
        let n = om(e, t),
            i = og.sentGifts[n];
        return null == i || new Date(i.expiresAt) < new Date() ? null : i;
    }
    cleanupExpiredGifts() {
        let e = new Date();
        for (let [t, n] of Object.entries(og.sentGifts)) new Date(n.expiresAt) < e && delete og.sentGifts[t];
    }
}
let oh = new of(S.h, {
    WISHLIST_GIFT_SENT: function (e) {
        let t = om(e.skuId, e.recipientId),
            n = new Date(),
            i = new Date(n.getTime() + 1728e5);
        og.sentGifts[t] = {
            skuId: e.skuId,
            recipientId: e.recipientId,
            sentAt: n.toISOString(),
            expiresAt: i.toISOString(),
        };
    },
});
var op = n(88940),
    ox = n(146423),
    oA = n(590180),
    oI = n(301198),
    ov = n(349031),
    oj = n(124557),
    ob = n(471505),
    oy = n(376932);
function oC(e) {
    return { top: e.iconInset, insetInlineEnd: e.iconInset };
}
function oE(e) {
    let { spec: t, sku: n, location: l, onError: r, ...s } = e,
        o = (0, a.bG)([eh.default], () => eh.default.getId()),
        {
            isWishlisted: d,
            isBusy: u,
            isFirstTimeWishlister: c,
            handleToggle: g,
        } = (0, ob.G)({ userId: o, sku: n, location: l, onError: r }),
        m = oO();
    return (0, i.jsx)("div", {
        className: oy.U,
        style: oC(t),
        children: (0, i.jsx)(oI._, {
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
function oS(e) {
    let { spec: t, sku: n, location: l, onError: r, ...s } = e,
        o = (0, a.bG)([eh.default], () => eh.default.getId()),
        {
            isWishlisted: d,
            isBusy: u,
            isFirstTimeWishlister: c,
            handleToggle: g,
        } = (0, oj.c)({ userId: o, skuId: n.id, location: l, onError: r }),
        m = oO();
    return (0, i.jsx)("div", {
        className: oy.U,
        style: oC(t),
        children: (0, i.jsx)(oI._, {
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
function oN(e) {
    let { spec: t, sku: n, location: l, onError: r, ...s } = e,
        o = (0, a.bG)([eh.default], () => eh.default.getId()),
        {
            isWishlisted: d,
            isBusy: u,
            isFirstTimeWishlister: c,
            handleToggle: g,
        } = (0, oj.c)({ userId: o, skuId: n.id, location: l, onError: r }),
        m = oO();
    return (0, i.jsx)("div", {
        className: oy.U,
        style: oC(t),
        children: (0, i.jsx)(oI._, {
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
function ok(e) {
    let { spec: t, product: n, location: l, onError: r, ...s } = e,
        o = (0, a.bG)([eh.default], () => eh.default.getId()),
        {
            isWishlisted: d,
            isBusy: u,
            isFirstTimeWishlister: c,
            handleToggle: g,
            specificProductOrVariant: m,
            isPurchased: f,
        } = (0, ov.z)({ userId: o, product: n, location: l, onError: r }),
        h = (0, oc.q)(m),
        p = f && !d,
        x = !h || p,
        A = oO(h && p ? eW.intl.string(eW.t.nKA6v8) : void 0);
    return (0, i.jsx)("div", {
        className: oy.U,
        style: oC(t),
        children: (0, i.jsx)(oI._, {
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
function oP(e) {
    let { sku: t, isCardHovered: n, ...l } = e,
        r = (0, a.bG)([oA.A], () => oA.A.getProduct(t.id));
    switch (t.productLine) {
        case P.EZt.SOCIAL_LAYER_GAME_ITEM:
            return (0, i.jsx)(oE, { sku: t, isVisuallyHidden: !n, ...l });
        case P.EZt.COLLECTIBLES:
            if (null == r) return (0, i.jsx)(oS, { sku: t, isVisuallyHidden: !n, ...l });
            return (0, i.jsx)(ok, { product: r, isVisuallyHidden: !n, ...l });
        case P.EZt.PREMIUM:
            return (0, i.jsx)(oN, { sku: t, isVisuallyHidden: !n, ...l });
        default:
            return null;
    }
}
function oT(e) {
    let { location: t, ...n } = e;
    return (0, i.jsx)(oP, { location: t, ...n });
}
function oO(e) {
    return l.useMemo(
        () => ({
            firstTimeBody: eW.intl.string(eW.t["5B3F2W"]),
            add: eW.intl.string(eW.t.Hcgz2S),
            remove: eW.intl.string(eW.t["19b82d"]),
            disabled: e,
        }),
        [e],
    );
}
var oR = n(460442),
    o_ = n(662349),
    oL = n(802290),
    ow = n(479026),
    oM = n(636374),
    oD = n(699976),
    oG = n(181554),
    oU = n(880465);
let oF = oD.Z.SIZE_133;
function oB(e) {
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
            skuAssetHoverClassName: h,
            isHoveringOrFocusing: p,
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
        k = (0, op.A)(E ? r.shopUnpublishedAt : void 0),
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
    let { trackUserProfileWishlistAction: T } = (0, $.NJ)(),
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
            ((0, rJ.XA)(tn.jM.SOMETHING_WENT_WRONG), nq.O.announce(eW.intl.string(eW.t.F8FvUy)));
        }, []),
        L = null != g ? (0, i.jsx)("div", { ref: S, className: oG.BU, children: g }) : null,
        {
            onBodyClick: w,
            onOverlayClick: M,
            showOverlayButton: D,
            routesToGift: G,
            label: U,
            icon: F,
        } = (0, oM.P)({ wishlistOwner: a, isOwned: j, onDetailsClick: O, onPurchaseClick: R }),
        B = p && D;
    return (0, i.jsxs)("div", {
        className: oG.kL,
        children: [
            (0, i.jsxs)(ox.A, {
                sku: r.sku,
                user: a,
                guildId: o,
                spec: oF,
                cardStyle: s()(oG.Nr, u),
                skuPreviewStyle: s()(oG.ev, { [oG.go]: j && !p }, m, B ? f : void 0),
                skuAssetClassName: B ? h : void 0,
                disableHoverOrFocus: c,
                onHoverOrFocusChange: x,
                onClick: w,
                "aria-label":
                    ((t = r.sku),
                    (n = G ? (0, oc.T)(t) : eW.intl.formatToPlainString(eW.t.ZBB4Ty, { productName: (0, oc.T)(t) })),
                    !0 === y ? eW.intl.formatToPlainString(eW.t.s9RZ1r, { label: n }) : n),
                "aria-describedby": null != k ? N : void 0,
                topLeftContent: null != k ? (0, i.jsx)(oL.A, { id: N, countdown: k, variant: "profile" }) : void 0,
                children: [
                    !0 === y && (0, i.jsx)(sf.N, { className: oG.Pf }),
                    b,
                    D && (0, i.jsx)(o_.A, { spec: oF, onClick: M, isHoveringOrFocusing: p, label: U, icon: F }),
                    j && (0, i.jsx)(oR.gS, { isHoveringOrFocusing: p }),
                    a.id === d.id &&
                        null != v &&
                        (0, i.jsx)(oT, {
                            sku: r.sku,
                            isCardHovered: p,
                            spec: oF,
                            onError: _,
                            location: "UserProfileWishlistItemCardBase",
                        }),
                ],
            }),
            L,
        ],
    });
}
function oW(e) {
    let { item: t, isItemOwned: n, wishlistOwner: r, currentUser: s, analyticsLocations: a, ...o } = e,
        d = l.useCallback(() => {
            (0, od.R)({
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
            (0, ou.a)(
                t.sku,
                { isGift: !e, giftRecipient: r, giftingOrigin: lm.vQ.USER_PROFILE_WISHLIST },
                { analyticsLocations: [...a, j.A.SLAYER_STOREFRONT_WISHLIST_ITEM_CARD_GIFT_BUTTON] },
            );
        }, [t.sku, r, s.id, a]);
    return (0, i.jsx)(oB, {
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
function oH(e) {
    let {
            item: t,
            wishlistOwner: n,
            isItemOwned: r,
            analyticsLocations: a,
            currentUser: o,
            isHoveringOrFocusing: d,
            ...u
        } = e,
        c = (0, ow.e)({
            sku: t.sku,
            giftRecipient: n,
            giftingOrigin: lm.vQ.USER_PROFILE_WISHLIST,
            analyticsLocations: a,
        }),
        g = l.useMemo(
            () => () => {
                let e = n.id === o.id;
                (0, os.A)({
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
        f = m === or.R.AVATAR_DECORATION || m === or.R.PROFILE_FRAME;
    return (0, i.jsx)(oB, {
        item: t,
        wishlistOwner: n,
        isItemOwned: r,
        currentUser: o,
        onDetailsClick: c,
        onPurchaseClick: g,
        isHoveringOrFocusing: d,
        skuPreviewHoverStyle: s()({ [oG.mn]: f }),
        analyticsLocations: a,
        ...u,
    });
}
function oV(e) {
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
            if (n) return void (0, oo.x)(ld.M);
            let e = r.id === s.id,
                i = t.skuId;
            (0, oa.A)({
                isGift: !e,
                giftRecipient: r,
                giftingOrigin: lm.vQ.USER_PROFILE_WISHLIST,
                subscriptionTier: i,
                analyticsLocations: a,
            });
        }, [n, t.skuId, r, s.id, a]);
    return (0, i.jsx)(oB, {
        item: t,
        wishlistOwner: r,
        isItemOwned: n,
        currentUser: s,
        onDetailsClick: u,
        onPurchaseClick: u,
        isHoveringOrFocusing: o,
        skuPreviewStyle: oU.MO,
        skuAssetHoverClassName: oU.iR,
        analyticsLocations: a,
        ...d,
    });
}
function oz(e) {
    let { item: t, wishlistOwner: n, wishlistId: r, analyticsLocations: s, ...o } = e,
        { analyticsLocations: d } = (0, b.Ay)(
            ...(s ?? []),
            t.sku?.productLine === P.EZt.SOCIAL_LAYER_GAME_ITEM ? j.A.SLAYER_STOREFRONT_WISHLIST_ITEM_CARD : [],
        ),
        u = (0, a.bG)([C.default], () => C.default.getCurrentUser()),
        [c, g] = l.useState(!1),
        m = (0, a.bG)([oh], () => oh.hasSentGift(t.skuId, n.id), [n, t.skuId]),
        f = l.useMemo(
            () => t.skuProductLine !== P.EZt.PREMIUM && (!0 === t.isOwned || m),
            [t.isOwned, t.skuProductLine, m],
        );
    if (null == t.sku || null == u) return null;
    switch (t.sku.productLine) {
        case P.EZt.SOCIAL_LAYER_GAME_ITEM:
            return (0, i.jsx)(oW, {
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
            return (0, i.jsx)(oH, {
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
            return (0, i.jsx)(oV, {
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
var oY = n(10974),
    oK = n(132085),
    oq = n(741934),
    oX = n(766529),
    oZ = n(998556);
function oJ(e) {
    let { scrollerRef: t } = e,
        {
            isDragging: n,
            item: r,
            sourceClientOffset: s,
        } = (0, ol.V)((e) => ({
            isDragging: e.isDragging(),
            item: e.getItem(),
            sourceClientOffset: e.getSourceClientOffset(),
        })),
        o = (0, a.bG)([C.default], () => C.default.getCurrentUser()),
        d = (0, rS.VU)(),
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
                                  className: oZ.dt,
                                  style: { width: l },
                                  children: (0, i.jsx)(oX.u, {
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
                                  children: (0, i.jsx)(oY.A, {
                                      className: oZ.XJ,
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
                                  className: oZ.xB,
                                  style: { width: s },
                                  children: (0, i.jsx)(oK.A, {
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
                                  className: oZ.Zo,
                                  style: { width: n },
                                  children: (0, i.jsx)(oq.A, { item: e, ringSize: "sm" }),
                              });
                          }
                          if ("WISHLIST_ITEM" === l && r?.item != null) {
                              let { item: e } = r;
                              return (0, i.jsx)("div", {
                                  className: oZ.Xm,
                                  children: (0, i.jsx)(oz, {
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
        h = s.x - m - 60 * !!d,
        p = s.y - f;
    return (0, i.jsx)("div", { className: oZ.kL, style: { transform: `translate3d(${h}px, ${p}px, 0)` }, children: u });
}
var o$ = n(638495),
    oQ = n(854786),
    o0 = n(717421),
    o1 = n(367920);
let o6 = (0, n(945810).mj)({
    name: "2026-11-profile-widget-add-animation",
    kind: "user",
    defaultConfig: { enabled: !1 },
    variations: { 0: { enabled: !1 }, 1: { enabled: !0 } },
});
var o4 = n(366209);
let o2 = -(0, tA.xI)(p.A.space.PX_24);
function o3(e) {
    let { animate: t, modalKey: n, children: r } = e,
        s = (0, o$.k)(),
        a = (0, t6.Ry)(n, s),
        o = (0, t6.LA)(n, s),
        d = (0, o1.y)(s),
        u = (0, oQ.CG)(),
        c = l.useContext(eR.C).reducedMotion.enabled,
        g = u?.transition === x.ip.ENTERING,
        m = null == u || (o && (g || u.transition === x.ip.ENTERED)),
        f = g || u?.isTopModalVisually === !1,
        { opacity: h, offset: p } = (0, o0.z)(
            {
                from: { opacity: 0, offset: o2 },
                to: { opacity: 1, offset: 0 },
                pause: t && a && (!m || d),
                delay: t && f ? 100 : 0,
                config: { duration: c ? 100 : 133 },
            },
            t ? "animate-always" : "animate-never",
        );
    return (0, i.jsx)(ro.animated.div, {
        className: o4.HL,
        style: { opacity: h, transform: c ? "none" : p.to((e) => (0 === e ? "none" : `translateY(${e}px)`)) },
        children: r,
    });
}
function o7(e) {
    return o6.useConfig({ location: "UserProfileModalV2Widgets.add" }).enabled ? (0, i.jsx)(o3, { ...e }) : e.children;
}
var o8 = n(151869),
    o5 = n(540185);
function o9(e) {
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
        l && o(o5.x.CLIPS_GALLERY),
        o(o5.x.FAVORITE_GAMES),
        o(o5.x.PLAYED_GAMES),
        d("1346069614634864772"),
        o(o5.x.CURRENT_GAMES),
        o(o5.x.WANT_TO_PLAY_GAMES),
        d("1323482066758930452"),
        r.slice(0, 6)
    );
}
var de = n(116281),
    dt = n(661439),
    dn = n(90165);
function di(e) {
    let t = (0, a.bG)([a8.A], () => a8.A.getFeaturedApplicationIds()),
        n = l.useMemo(() => {
            let n = new Set(t);
            return e
                .filter((e) => e instanceof aJ.R)
                .map((e) => e.applicationId)
                .filter((e) => n.has(e));
        }, [t, e]),
        i = (0, ed.A)(n),
        r = l.useMemo(() => n.map((e, t) => i[t]?.parentId ?? e), [n, i]),
        { tokens: s } = (0, a3.j)(r),
        o = n.length > 0;
    l.useEffect(() => {
        o && (0, dt.X)();
    }, [o]);
    let d = l.useMemo(() => i.map((e) => e?.getCanonicalGameId() ?? null), [i]),
        u = (0, a.yK)([dn.A], () => d.map((e) => (null != e ? dn.A.getGameDuration(e) : 0))),
        c = (0, a.yK)([dn.A], () => d.map((e) => (null != e ? dn.A.getLastPlayedDateTime(e) : null)));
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
var dl = n(224360),
    dr = n(942742),
    ds = n(843393);
function da(e) {
    return e.getUniqueKey();
}
function dd(e) {
    let { children: t } = e,
        n = (0, de.A)(),
        r = di(n),
        s = (0, a.bG)([rK.Ay], () => rK.Ay.hasClips()),
        o = (0, aD.A)(),
        d = l.useMemo(() => o9({ addableWidgets: n, applicationAffinityData: r, hasClips: s }), [n, r, s]),
        u = !o && d.length >= 2;
    return (0, i.jsxs)(i.Fragment, { children: [u && (0, i.jsx)(du, { suggestions: d }), t] });
}
function du(e) {
    let { suggestions: t } = e,
        { trackUserProfileEditAction: n } = (0, $.NJ)(),
        { focusAddedWidget: r } = (0, a2.r)(),
        [a, o] = (0, eF.kn)([eT.M.USER_PROFILE_WIDGET_SUGGESTIONS], { bypassAutoDismiss: !0 }),
        d = l.useCallback(
            (e, t) =>
                (0, i.jsx)(dr.A, {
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
        : (0, i.jsx)(dl.A, {
              className: s()(ds.uW, ds.G1),
              compactHeader: !0,
              onDismiss: () => o(eB.i.USER_DISMISS),
              children: (0, i.jsx)(o8.A, {
                  items: t,
                  getItemKey: da,
                  renderItem: d,
                  gap: 8,
                  edgeFade: 80,
                  scrollStep: "item",
                  iconButtonSize: "sm",
                  className: ds.Dk,
                  scrollerClassName: ds.jv,
                  itemClassName: ds.Vs,
                  actionsClassName: ds.o1,
                  maintainFocusOnReorder: !0,
                  "aria-label": eW.intl.string(eW.t["+EIBSA"]),
              }),
          });
}
var dc = n(269507);
function dg(e) {
    let { widgets: t, trackUserProfileEditAction: n } = e;
    return (0, i.jsx)("ul", {
        className: dc.ZW,
        "aria-label": eW.intl.string(eW.t["+EIBSA"]),
        children: t.map((e) =>
            (0, i.jsx)(
                "li",
                { children: (0, i.jsx)(dr.A, { widget: e, size: "small", trackUserProfileEditAction: n }) },
                e.getUniqueKey(),
            ),
        ),
    });
}
function dm(e) {
    let { trackUserProfileEditAction: t } = e,
        r = (0, de.A)(),
        s = di(r),
        o = o9({ addableWidgets: r, applicationAffinityData: s, hasClips: (0, a.bG)([rK.Ay], () => rK.Ay.hasClips()) }),
        d = l.useCallback(() => {
            (t({ action: "PRESS_ADD_WIDGET" }),
                (0, t6.mM)(
                    async () => {
                        let { default: e } = await Promise.all([
                            n.e(546547),
                            n.e(487697),
                            n.e(752516),
                            n.e(360545),
                        ]).then(n.bind(n, 414904));
                        return (n) => (0, i.jsx)(e, { ...n, trackUserProfileEditAction: t });
                    },
                    { stackingBehavior: "stack" },
                ));
        }, [t]);
    return (0, i.jsxs)(i.Fragment, {
        children: [
            (0, i.jsx)(dg, { widgets: o, trackUserProfileEditAction: t }),
            (0, i.jsx)(nG.$, { text: eW.intl.string(eW.t["/NKLK5"]), size: "sm", variant: "secondary", onClick: d }),
        ],
    });
}
function df(e) {
    let { userId: t } = e,
        { trackUserProfileAction: n, trackUserProfileEditAction: r } = (0, $.NJ)(),
        s = l.useRef(!1),
        o = (0, a.bG)([ee.A], () => ee.A.getUserProfile(t)?.fetchError != null, [t]);
    return (
        l.useEffect(() => {
            s.current || o || (n({ action: "VIEW_WIDGETS_EMPTY_STATE" }), (s.current = !0));
        }, [o, n]),
        (0, i.jsxs)("div", {
            className: dc.Ie,
            children: [
                (0, i.jsxs)("div", {
                    className: dc.FS,
                    children: [
                        (0, i.jsx)(nM.D, {
                            variant: "heading-sm/medium",
                            color: "text-strong",
                            children: eW.intl.string(eW.t["oqalC+"]),
                        }),
                        (0, i.jsx)(eZ.E, {
                            variant: "body-sm/normal",
                            color: "text-default",
                            children: o ? eW.intl.string(eW.t["+W59o5"]) : eW.intl.string(eW.t.O9SQ1c),
                        }),
                    ],
                }),
                !o &&
                    (0, i.jsxs)(i.Fragment, {
                        children: [(0, i.jsx)(aK, {}), (0, i.jsx)(dm, { trackUserProfileEditAction: r })],
                    }),
            ],
        })
    );
}
function dh() {
    return (0, i.jsxs)("div", {
        className: o4.mJ,
        children: [
            (0, i.jsx)(aT.CircleInformationIcon, { size: "xs" }),
            (0, i.jsx)(eZ.E, {
                variant: "body-xs/normal",
                color: "text-muted",
                children: eW.intl.string(eW.t["7blcz6"]),
            }),
        ],
    });
}
function dp(e) {
    let { user: t, guildId: n, channelId: r, modalKey: s } = e,
        o = (0, a0.A)(t.id),
        d = (0, a.bG)([eh.default, rV.A], () => eh.default.getId() === t.id && null !== rV.A.getPendingWidgets(), [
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
        f = a1(t.id),
        h = (function () {
            let [e, t] = (0, a.yK)([aZ.A], () => [aZ.A.ipCountryCode, aZ.A.ipCountryCodeRequest]),
                n = (0, aq.Z)();
            return (
                l.useEffect(() => {
                    null == e && null == t && n && (0, aO.xe)();
                }, [e, t, n]),
                "GB" === e && n
            );
        })(),
        p = 0 === o.length && f,
        x = l.useMemo(() => o.filter(rW.fu), [o]),
        A = l.useMemo(() => o.filter((e) => e instanceof aJ.R), [o]);
    function I() {
        let e = o.map((e, l) => {
            let a = e.getUniqueKey(),
                o = (0, i.jsx)(oX.u, { widget: e, user: t, guildId: n, channelId: r, allowEditing: f, index: l }, a);
            return m.has(a) ? (0, i.jsx)(o7, { modalKey: s, animate: g.has(a), children: o }, a) : o;
        });
        return (0, i.jsxs)(i.Fragment, {
            children: [
                f &&
                    (0, i.jsxs)(i.Fragment, {
                        children: [
                            (0, i.jsx)(a4, { className: o4.cG }),
                            h && (0, i.jsx)(dh, {}),
                            (0, i.jsx)(oi, {}),
                            (0, i.jsx)(aK, {}),
                        ],
                    }),
                f ? (0, i.jsx)(dd, { children: e }) : e,
            ],
        });
    }
    return ((0, a$.Y)(f, x),
    !(function (e, t) {
        let n = l.useMemo(() => t.map((e) => e.applicationId), [t]);
        (0, ed.A)(n);
        let { data: i, refetch: r } = (0, aX.P)(e),
            s = l.useRef(null !== i);
        l.useEffect(() => {
            s.current && ((s.current = !1), r());
        }, [r]);
    })(t.id, A),
    p)
        ? (0, i.jsx)(df, { userId: t.id })
        : f
          ? (0, i.jsx)(a2.D, { children: I() })
          : I();
}
function dx(e) {
    var t;
    let n,
        r,
        { user: o, ...d } = e,
        u = l.useRef(null);
    (0, aQ.i)({ containerRef: u });
    let c = ((t = o.id), (n = (0, a.bG)([eh.default], () => eh.default.getId() === t)), (r = r1()), n && null != r);
    return (0, i.jsxs)(sz, {
        "data-scroller": !0,
        scrollerRef: u,
        className: s()(o4.XG, { [o4.az]: c }),
        fade: !0,
        children: [(0, i.jsx)(oJ, { scrollerRef: u }), (0, i.jsx)(dp, { user: o, ...d })],
    });
}
var dA = n(115560),
    dI = n(777480),
    dv = n(825484),
    dj = n(952270),
    db = n(444927),
    dy = n(895360),
    dC = n(521440),
    dE = n(721932),
    dS = n(832163),
    dN = n(501838),
    dk = n(44724),
    dP = n(808247),
    dT = n(673843),
    dO = n(855052),
    dR = n(342442),
    d_ = n(658946),
    dL = n(535089),
    dw = n(698253),
    dM = n(174947),
    dD = n(840411),
    dG = n(387325),
    dU = n(416415),
    dF = n(419731),
    dB = n(451395),
    dW = n(823016),
    dH = n(100741);
function dV(e) {
    let { item: t, index: n, wishlistId: l, onReorder: r, children: s } = e,
        { manageFocusOnReorder: a } = (0, dW.r)();
    return (0, i.jsx)(dB.mG, {
        index: n,
        itemId: String(t.skuId),
        listType: String(l),
        itemType: "WISHLIST_ITEM",
        itemPreviewProps: { item: t },
        "aria-label": eW.intl.formatToPlainString(eW.t["7SnyMA"], { positionNumber: n + 1 }),
        onReorder: r,
        onEnd: () => a(String(t.skuId)),
        className: dH.C,
        dropBeforeClassName: dH.A,
        dropAfterClassName: dH.Ze,
        draggingClassName: dH.Id,
        children: (0, i.jsx)("div", { className: dH.An, children: s }),
    });
}
let dz = l.memo(function (e) {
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
        { registerDragHandleRef: f } = (0, dW.r)(),
        h = l.useCallback(() => {
            g(t.skuId);
        }, [g, t.skuId]),
        p = l.useMemo(
            () =>
                a
                    ? (0, i.jsx)(dB.jV, {
                          buttonRef: f(String(t.skuId)),
                          className: dH.BU,
                          onFocus: (e) => e.stopPropagation(),
                      })
                    : void 0,
            [a, f, t.skuId],
        ),
        x = l.useMemo(
            () =>
                (0, i.jsx)(oz, {
                    item: t,
                    wishlistOwner: r,
                    guildId: s,
                    wishlistId: o,
                    isDragging: d,
                    dragHandle: p,
                    isNew: c,
                    onClick: h,
                    showShopUnpublishLabel: m,
                }),
            [t, r, s, d, p, o, c, h, m],
        );
    return a
        ? (0, i.jsx)("li", {
              children: (0, i.jsx)(dV, { item: t, index: n, wishlistId: o, onReorder: u, children: x }),
          })
        : (0, i.jsx)("li", { children: x });
});
function dY(e) {
    let { items: t, profileOwner: n, guildId: r, showEditingControls: s, ackedAt: o } = e,
        d = C.default.getCurrentUser(),
        { labelsEnabled: u, reorderEnabled: c } = (0, dG.Zf)("UserProfileModalV2WishlistGrid"),
        g = l.useMemo(() => t.filter(dM.xZ).map((e) => e.shopUnpublishedAt), [t]),
        m = (0, op.N)(g),
        { defaultWishlistId: f } = (0, a.cf)([ee.A], () => ({ defaultWishlistId: ee.A.getFirstWishlistId(n.id) })),
        h = (0, dU.Ay)(t, c && null != d && d.id !== n.id),
        { isDragging: p } = (0, ol.V)((e) => ({ isDragging: e.isDragging() })),
        [x, A] = l.useState([]),
        I = l.useCallback((e) => {
            A((t) => (t.includes(e) ? t : [...t, e]));
        }, []),
        v = l.useCallback(
            (e, t) => {
                if (e === t || null == f || 0 === h.length || e < 0 || e >= h.length || t < 0 || t >= h.length) return;
                let n = sx.A.getWishlist(f);
                if (null == n) return;
                let i = h[e],
                    { newWishlistData: l, previousSkuId: r, nextSkuId: s } = (0, dD.Ap)(n, h, e, t);
                dP.A.reorderWishlistItem(f, i.skuId, { previousSkuId: r, nextSkuId: s, newWishlistData: l });
            },
            [f, h],
        );
    if (null == d || null == f) return null;
    let j = (0, i.jsxs)(i.Fragment, {
        children: [
            m && (0, i.jsx)(dG.m4, { location: "UserProfileModalV2WishlistGrid" }),
            (0, i.jsx)("ul", {
                className: dH.Vg,
                children: h.map((e, t) =>
                    (0, i.jsx)(
                        dz,
                        {
                            item: e,
                            index: t,
                            profileOwner: n,
                            guildId: r,
                            showEditingControls: s,
                            wishlistId: f,
                            isDragging: p,
                            onReorder: v,
                            isNew: (0, dF.f3)(e.addedAt, o) && !x.includes(e.skuId),
                            onClick: I,
                            showShopUnpublishLabel: u,
                        },
                        e.skuId,
                    ),
                ),
            }),
        ],
    });
    return s ? (0, i.jsx)(dW.B, { emptyListFallbackRef: null, children: j }) : j;
}
function dK(e) {
    let t = C.default.getCurrentUser()?.id,
        n = null != t && t !== e.profileOwner.id;
    return (0, i.jsx)(dw.P, { isGifting: n, children: (0, i.jsx)(dY, { ...e }) });
}
var dq = n(815021),
    dX = n(299679),
    dZ = n(820847);
n(667532);
var dJ = n(802494),
    d$ = n(172218),
    dQ = n(2157),
    d0 = n(95817),
    d1 = n(74135),
    d6 = n(964164);
let d4 = oD.Z.SIZE_90;
function d2(e) {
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
        { trackUserProfileWishlistAction: f } = (0, $.NJ)(),
        h = (0, dX.Ar)(),
        p = (0, db.A)(() => (0, dA.A)()),
        { handleVisibilityChange: x } = (0, d0.G)(p),
        A = (0, d$.K)(x, 0.5, h?.surface != null),
        I = l.useCallback(() => {
            (f({
                wishlistId: g,
                action: tn.Mq.WISHLIST_ITEM_CLICKED,
                skuId: t.id,
                productLines: new Set([t.productLine]),
            }),
                h?.surface != null &&
                    nh.default.track(P.HAw.WISHLIST_ITEM_CLICKED, {
                        sku_id: t.id,
                        wishlist_id: g,
                        wishlist_owner_id: h.wishlistOwnerId,
                        surface: h.surface,
                        position_in_section: h.positionInSection,
                        item_source: h.itemSource,
                        click_type: "add_to_wishlist",
                        product_line: t.productLine,
                        card_id: p,
                        impression_session_id: h.impressionSessionId,
                        location_stack: h.analyticsLocations,
                    }),
                u());
        }, [u, t.id, t.productLine, f, g, h, p]);
    return (0, i.jsx)("div", {
        ref: A,
        children: (0, i.jsx)(ox.A, {
            sku: t,
            user: n,
            guildId: r,
            spec: d4,
            cardStyle: s()(d6.Nr, a),
            skuPreviewStyle: s()(d6.ev, o),
            onHoverOrFocusChange: d,
            onClick: I,
            "aria-label": c,
            children: m,
        }),
    });
}
function d3(e) {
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
        h = l.useCallback(async () => {
            if (!m) {
                f(!0);
                try {
                    (await dP.A.addSkuToWishlist(t.id, n), u?.(), a?.({ tabSection: tn.RP.WISHLIST }));
                } catch (e) {
                    ((0, a9.P0)({ text: eW.intl.string(eW.t.F8FvUy), variant: "critical" }),
                        nq.O.announce(eW.intl.string(eW.t.F8FvUy)));
                } finally {
                    f(!1);
                }
            }
        }, [t, n, m, a, u]),
        p = l.useMemo(() => s()({ [d6.zW]: r || m }, o), [r, m, o]);
    return (0, i.jsxs)(d2, {
        "aria-label": eW.intl.formatToPlainString(eW.t.xRjJBe, { productName: (0, oc.T)(t) }),
        sku: t,
        wishlistOwner: d,
        skuPreviewStyle: p,
        onClick: h,
        isHoveringOrFocusing: r,
        ...g,
        children: [(0, i.jsx)(oR.oU, { isHoveringOrFocusing: r, loading: m }), !r && !m && c],
    });
}
function d7(e) {
    let { sku: t, analyticsLocations: n, ...l } = e,
        { analyticsLocations: r } = (0, b.Ay)(...(n ?? []), j.A.SLAYER_STOREFRONT_WISHLIST_ITEM_CARD),
        s = (0, dQ.D)({ surface: "sku_purchase_badge", applicationId: t.applicationId, skuId: t.id });
    return (0, i.jsx)(d3, {
        sku: t,
        analyticsLocations: r,
        promotion: null != s ? (0, i.jsx)(d1.s, { spec: d4, icon: s.Icon, tooltipText: s.tooltip }) : null,
        ...l,
    });
}
function d8(e) {
    let { sku: t, ...n } = e,
        r = l.useMemo(() => {
            switch (t?.tenantMetadata?.collectibles?.type) {
                case or.R.PROFILE_EFFECT:
                case or.R.NAMEPLATE:
                case or.R.BUNDLE:
                case or.R.PROFILE_FRAME:
                    return;
                case or.R.AVATAR_DECORATION:
                    return d6.ML;
                default:
                    return s()(d6.ML, d6.ZY);
            }
        }, [t?.tenantMetadata?.collectibles?.type]);
    return (0, i.jsx)(d3, { sku: t, skuPreviewStyle: r, ...n });
}
function d5(e) {
    let { sku: t, ...n } = e;
    return (0, i.jsx)(d3, { sku: t, skuPreviewStyle: oU.MO, ...n });
}
function d9(e) {
    let { sku: t, ...n } = e,
        [r, s] = l.useState(!1);
    switch (t.productLine) {
        case P.EZt.SOCIAL_LAYER_GAME_ITEM:
            return (0, i.jsx)(d7, { sku: t, isHoveringOrFocusing: r, setIsHoveringOrFocusing: s, ...n });
        case P.EZt.COLLECTIBLES:
            return (0, i.jsx)(d8, { sku: t, isHoveringOrFocusing: r, setIsHoveringOrFocusing: s, ...n });
        case P.EZt.PREMIUM:
            return (0, i.jsx)(d5, { sku: t, isHoveringOrFocusing: r, setIsHoveringOrFocusing: s, ...n });
        default:
            return null;
    }
}
var ue = n(609965);
function ut(e) {
    let { wishlist: t, guildId: n, handleOpenUserProfileModal: l, analyticsLocations: r, className: o, items: d } = e,
        u = (0, a.bG)([C.default], () => C.default.getUser(t?.userId));
    return (0, i.jsx)("ul", {
        className: s()(ue.Vg, o),
        children: d.map((e, s) => {
            let { sku: a, itemSource: o } = e;
            return (0, i.jsx)(
                dX.dB,
                {
                    newValue: { positionInSection: s, skuId: a.id, itemSource: o, productLine: a.productLine },
                    children: (0, i.jsx)(d9, {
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
var un = n(927813);
let ui = 90 * un.A.Millis.DAY,
    ul = 90 * un.A.Millis.DAY;
var ur = n(469364);
function us(e) {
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
                    { showAfterTimestamp: d + ul, cooldownDurationMs: ui },
                    void 0,
                    !0,
                ),
                g = u === eT.M.USER_PROFILE_WISHLIST_RECOMMENDATIONS;
            return {
                isVisible: i && (g || s || !r),
                isDismissible: r,
                markAsDismissed: l.useCallback(() => {
                    (o(!1), c(eB.i.USER_DISMISS));
                }, [c]),
            };
        })({ userId: t.id, wishlist: r, hasFetchedWishlist: s });
    return c
        ? (0, i.jsx)(ua, {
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
function ua(e) {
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
                { recommendations: a, status: o } = (0, dJ.Ul)({ userId: t, numItems: i, source: s }),
                d = l.useMemo(() => new Set(n?.items.map((e) => e.skuId) ?? []), [n]),
                u = "success" === o && !d.has(lm.pe.TIER_2);
            return {
                items: l.useMemo(() => {
                    let e = a.filter((e) => !d.has(e.id)).map((e) => ({ sku: e, itemSource: "recommendation" }));
                    return (u && e.unshift({ sku: (0, dD.rI)(), itemSource: "takeover" }), e.slice(0, r));
                }, [a, d, u, r]),
                status: o,
            };
        })({
            userId: t.id,
            wishlist: r,
            numWishlistItemsToRecommend: 15,
            maxWishlistItemsToShow: 8,
            source: dZ.B.USER_PROFILE,
        });
    return 0 === g.length
        ? null
        : (0, i.jsxs)("div", {
              className: s()(ur.kL, d),
              children: [
                  (0, i.jsxs)("div", {
                      className: ur.wx,
                      children: [
                          (0, i.jsx)(eZ.E, {
                              variant: "body-xs/normal",
                              color: "text-subtle",
                              children: eW.intl.string(eW.t["+GB8Kt"]),
                          }),
                          u &&
                              (0, i.jsx)("div", {
                                  className: ur.b,
                                  children: (0, i.jsx)(dq.J, { size: "xs", onClick: c }),
                              }),
                      ],
                  }),
                  (0, i.jsx)(dX.dB, {
                      newValue: {
                          impressionSessionId: o,
                          surface: "user_profile_wishlist_suggestions_grid",
                          wishlistOwnerId: t.id,
                          wishlistId: r?.id,
                          analyticsLocations: a,
                      },
                      children: (0, i.jsx)(ut, {
                          items: g,
                          guildId: n,
                          wishlist: r,
                          className: s()(ur.Vg, ur.e6),
                          analyticsLocations: a,
                      }),
                  }),
              ],
          });
}
var uo = n(165862),
    ud = n(431194);
function uu(e) {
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
                        let t = np.Ay.getApplicationIconURL({ id: e.id, icon: e.icon, size: 20 });
                        return {
                            id: `browse-social-layer-storefront-${e.id}`,
                            label: eW.intl.formatToPlainString(eW.t["HDT/rg"], { applicationName: e.name }),
                            iconLeft:
                                null != t ? () => (0, i.jsx)("img", { className: ud.I, src: t, alt: "" }) : ne.ShopIcon,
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
                                label: eW.intl.string(eW.t["5upuqx"]),
                                iconLeft: ne.ShopIcon,
                                leadingAccessory: { type: "icon", icon: ne.ShopIcon },
                                action: r,
                            }),
                        null != a &&
                            (0, i.jsx)(tZ.Dr, {
                                id: "add-nitro-to-wishlist",
                                label: eW.intl.string(eW.t.lG6a5x),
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
    return (0, i.jsx)(n3.Y, {
        targetElementRef: d,
        position: "bottom",
        onRequestOpen: () => c(!0),
        onRequestClose: () => c(!1),
        renderPopout: (e) => {
            let { closePopout: t } = e;
            return (0, i.jsx)(uo.W, {
                "data-menu-migrated": !0,
                navId: "wishlist-overflow-menu",
                onSelect: void 0,
                onClose: t,
                "aria-label": eW.intl.string(eW.t.GdNkvG),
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
var uc = n(365199);
let ug = eV.A.getArticleURL(P.MVz.CUSTOM_PROFILES_WISHLIST);
function um(e) {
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
                                  label: eW.intl.string(eW.t.b2nFyA),
                                  subtext: eW.intl.string(eW.t.dw58pE),
                                  checked: n,
                                  action: r,
                              }),
                              (0, i.jsx)(tZ.bX, {}),
                              (0, i.jsx)(tZ.Dr, {
                                  id: "wishlist-privacy-setting2",
                                  label: eW.intl.string(eW.t.hvVgAZ),
                                  icon: nc.LinkExternalSmallIcon,
                                  trailingIndicator: { type: "icon", icon: nc.LinkExternalSmallIcon },
                                  action: () => window.open(ug),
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
              children: (0, i.jsx)(n3.Y, {
                  targetElementRef: s,
                  renderPopout: (e) => {
                      let { closePopout: t } = e;
                      return (0, i.jsx)(uo.W, {
                          "data-menu-migrated": !0,
                          navId: "wishlist-overflow-menu",
                          onSelect: void 0,
                          onClose: t,
                          "aria-label": eW.intl.string(eW.t.GdNkvG),
                          children: o,
                      });
                  },
                  children: (e) =>
                      (0, i.jsx)(t3.q3, {
                          buttonRef: s,
                          icon: uc.MoreHorizontalIcon,
                          tooltipText: eW.intl.string(eW.t["UKOtz+"]),
                          action: "PRESS_OPTIONS",
                          ...e,
                      }),
              }),
          });
}
var uf = n(526725);
function uh(e) {
    let { socialLayerStorefrontApplicationIds: t, handleOpenShop: n, handleOpenGameShop: l } = e;
    return t.length > 0
        ? (0, i.jsx)(uu, {
              title: eW.intl.string(eW.t["i/yzHs"]),
              handleOpenCollectiblesShop: n,
              handleOpenGameShop: l,
              socialLayerStorefrontApplicationIds: t,
          })
        : (0, i.jsx)(nG.$, {
              variant: "secondary",
              size: "sm",
              icon: ne.ShopIcon,
              text: eW.intl.string(eW.t["i/yzHs"]),
              onClick: n,
          });
}
function up(e) {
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
        className: uf.$s,
        children: [
            t &&
                (n.length > 0 || null != a
                    ? (0, i.jsx)(uu, {
                          title: eW.intl.string(eW.t.SDUwM0),
                          handleOpenCollectiblesShop: r,
                          handleOpenGameShop: n.length > 0 ? s : void 0,
                          handleAddNitroToWishlist: a,
                          socialLayerStorefrontApplicationIds: n,
                      })
                    : (0, i.jsx)(nG.$, {
                          variant: "secondary",
                          size: "sm",
                          icon: ng.PlusSmallIcon,
                          text: eW.intl.string(eW.t.SDUwM0),
                          onClick: r,
                      })),
            (0, i.jsx)(um, { isOwner: !0, isWishlistPublic: l, onToggleVisibility: o }),
        ],
    });
}
function ux(e) {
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
        text: eW.intl.formatToPlainString(eW.t["HDT/rg"], { applicationName: t.name }),
        onClick: s,
        onMouseDown: a,
    });
}
function uA(e) {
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
                    : (0, i.jsx)(ux, { application: t, handleOpenGameShop: s, handleOpenGameShopMouseDown: a });
            }
            return (0, i.jsx)(uu, {
                title: eW.intl.string(eW.t.FkjcWY),
                variant: "primary",
                handleOpenGameShop: s,
                socialLayerStorefrontApplicationIds: n,
            });
        }, [o, n, s, d, a]);
    return (0, i.jsxs)("div", {
        className: uf.y7,
        children: [
            (0, i.jsxs)("div", {
                className: uf.q6,
                children: [
                    (0, i.jsx)(nM.D, {
                        variant: "heading-sm/medium",
                        color: "text-strong",
                        children: eW.intl.string(eW.t.HGnLLT),
                    }),
                    (0, i.jsx)(eZ.E, {
                        variant: "body-sm/normal",
                        color: "text-default",
                        children: eW.intl.string(eW.t["/X1ny6"]),
                    }),
                ],
            }),
            (t || null != u) &&
                (0, i.jsxs)(dv.e, {
                    size: "sm",
                    children: [
                        t &&
                            (0, i.jsx)(nG.$, {
                                variant: "primary",
                                size: "sm",
                                icon: ne.ShopIcon,
                                text: eW.intl.string(eW.t.ZbS4QB),
                                onClick: r,
                            }),
                        u,
                    ],
                }),
        ],
    });
}
function uI(e) {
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
        { trackUserProfileWishlistAction: f } = (0, $.NJ)(),
        h = !1 === r.nsfwAllowed,
        [p, x] = l.useState(!0);
    l.useEffect(() => {
        m?.visibility != null && x(m.visibility === dI.a.PUBLIC);
    }, [m?.visibility]);
    let A = l.useCallback(
            (e) => {
                let { wishlistId: t, action: n, productLines: i } = e;
                null != t && f({ wishlistId: t, action: n, productLines: i });
            },
            [f],
        ),
        I = (0, dL.A)({ wishlistId: g, onAction: A, productLines: null != s ? (0, dO.y9)(s) : null }),
        v = l.useCallback(() => {
            if (null == g) return;
            let e = p ? dI.a.PRIVATE : dI.a.PUBLIC;
            (x(!p),
                dP.A.updateWishlistVisibility(g, e),
                f({
                    wishlistId: g,
                    action: p ? tn.Mq.WISHLIST_TOGGLE_PRIVATE : tn.Mq.WISHLIST_TOGGLE_PUBLIC,
                    productLines: null != s ? (0, dO.y9)(s) : void 0,
                }));
        }, [g, p, f, s]);
    return (0, i.jsxs)(i.Fragment, {
        children: [
            !p &&
                (0, i.jsxs)("div", {
                    className: uf.lm,
                    children: [
                        (0, i.jsx)(dj.EyeSlashIcon, { size: "custom", width: 16, height: 16 }),
                        (0, i.jsx)(eZ.E, {
                            variant: "body-xs/normal",
                            color: "text-subtle",
                            children: eW.intl.string(eW.t.RX7D9h),
                        }),
                    ],
                }),
            p &&
                h &&
                (0, i.jsxs)("div", {
                    className: uf.lm,
                    children: [
                        (0, i.jsx)(aT.CircleInformationIcon, { size: "custom", width: 16, height: 16 }),
                        (0, i.jsx)(eZ.E, {
                            variant: "body-xs/normal",
                            color: "text-subtle",
                            children: eW.intl.string(eW.t.d78ChW),
                        }),
                    ],
                }),
            (0, i.jsxs)("div", {
                ref: I,
                className: uf.U1,
                children: [
                    (0, i.jsx)(eZ.E, {
                        variant: "body-xs/semibold",
                        color: "text-subtle",
                        children: eW.intl.format(eW.t.r6Y1Lg, { count: s.items.length }),
                    }),
                    t
                        ? (0, i.jsx)(up, {
                              showEditingControls: n,
                              socialLayerStorefrontApplicationIds: o,
                              isWishlistPublic: p,
                              handleOpenShop: d,
                              handleOpenGameShop: u,
                              handleAddNitroToWishlist: c,
                              handleToggleWishlistVisibility: v,
                          })
                        : (0, i.jsx)(uh, {
                              socialLayerStorefrontApplicationIds: o,
                              handleOpenShop: d,
                              handleOpenGameShop: u,
                          }),
                ],
            }),
        ],
    });
}
function uv(e) {
    let { profileOwner: t, guildId: n } = e,
        r = l.useRef(null);
    (0, aQ.i)({ containerRef: r, itemType: "WISHLIST_ITEM" });
    let { wishlistId: o, currentUser: d } = (0, a.cf)([ee.A, C.default], () => ({
            wishlistId: ee.A.getFirstWishlistId(t.id),
            currentUser: C.default.getCurrentUser(),
        })),
        { analyticsLocations: u } = (0, b.Ay)(),
        c = (function (e) {
            let { ownerId: t, wishlistId: n, isVisible: i = !0 } = e,
                r = (0, sh.bq)(),
                s = (0, a.bG)(
                    [ee.A],
                    () => (null != t ? ee.A.getProfileReadStateSectionAckedAt(t, dR.o.WISHLIST) : null),
                    [t],
                ),
                [o, d] = l.useState(void 0);
            (i || void 0 === o || d(void 0), i && null != t && null != r && void 0 === o && d(r.enabled ? s : null));
            let u = (0, a.bG)([sx.A, ee.A], () => null != t && (0, d_.Y)(t, n), [t, n]),
                c = void 0 !== o;
            return (
                l.useEffect(() => {
                    i && c && u && null != t && (0, d_.U)(t);
                }, [i, c, u, t]),
                o
            );
        })({ ownerId: t.id, wishlistId: o }),
        g = a1(t.id),
        { wishlist: m, wasFetched: f, error: h } = (0, V.fw)({ wishlistId: o, userId: t.id }),
        [p, x] = l.useState(!1);
    (f && !p && x(!0), (0, dT.A)(m));
    let A = (function (e) {
            let { wishlist: t, profileOwner: n, currentUser: i } = e,
                r = n.id === i?.id,
                s = l.useMemo(() => (t?.userId != null ? [t.userId] : []), [t]),
                o = (0, a.bG)([dS.A], () => dS.A.getDetectableIdsToApplicationIds()),
                d = l.useMemo(() => {
                    let e = [];
                    for (let n of t?.items ?? [])
                        (0, dE.$)(n) && null != o[n.sku.applicationId] && e.push(n.sku.applicationId);
                    return e;
                }, [t, o]),
                u = (0, dN.w)({ userIds: s }),
                c = (0, dN.mn)({ userIds: s }),
                g = (0, dN.tR)(s),
                m = (0, dN.rY)(),
                f = (0, dN.qx)(),
                h = (0, dN.px)();
            return l.useMemo(
                () => (0, r4.uniq)([...d, ...u, ...c, ...g, ...(r ? [...m, ...f, ...h] : [])].filter(ec.Vq)),
                [d, u, c, g, m, f, h, r],
            );
        })({ wishlist: m, profileOwner: t, currentUser: d }),
        I = (0, db.A)(() => (0, dA.A)()),
        v = l.useCallback(() => {
            (0, nt.Cz)({ analyticsLocations: u, analyticsSource: j.A.USER_PROFILE_WISHLIST });
        }, [u]),
        y = l.useCallback((e) => {
            (0, dk.G)({ applicationId: e });
        }, []),
        E = l.useCallback((e) => {
            ((0, ld.M)(), (0, dk.default)({ applicationId: e }));
        }, []),
        { handleToggle: S } = (0, oj.c)({
            userId: d?.id,
            skuId: lm.pe.TIER_2,
            nuxGraphic: dC.g,
            onNuxShow: dy.D,
            location: j.A.USER_PROFILE_WISHLIST,
        });
    if (null == d || null != h) return null;
    let N = null == m || 0 === m.items.length;
    return (0, i.jsxs)(sz, {
        scrollerRef: r,
        className: s()({ [uf.XG]: !N }),
        fade: !0,
        children: [
            N
                ? (0, i.jsx)(uA, {
                      showEditingControls: g,
                      socialLayerStorefrontApplicationIds: A,
                      handleOpenShop: v,
                      handleOpenGameShop: E,
                      handleOpenGameShopMouseDown: y,
                  })
                : (0, i.jsxs)(i.Fragment, {
                      children: [
                          (0, i.jsx)(oJ, { scrollerRef: r }),
                          (0, i.jsx)(uI, {
                              isOwner: d?.id === t.id,
                              showEditingControls: g,
                              profileOwner: t,
                              wishlist: m,
                              socialLayerStorefrontApplicationIds: A,
                              handleOpenShop: v,
                              handleOpenGameShop: E,
                              handleAddNitroToWishlist: (0, dO.C3)(m, lm.pe.TIER_2) ? void 0 : S,
                          }),
                          (0, i.jsx)(dK, {
                              items: m.items,
                              profileOwner: t,
                              guildId: n,
                              showEditingControls: g,
                              ackedAt: c,
                          }),
                      ],
                  }),
            g &&
                (0, i.jsx)(us, {
                    user: t,
                    guildId: n,
                    wishlist: m,
                    hasFetchedWishlist: p,
                    analyticsLocations: u,
                    impressionSessionId: I,
                    className: N ? uf._E : uf.HZ,
                }),
        ],
    });
}
function uj(e) {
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
        ? (0, i.jsx)(sK, { user: t, currentUser: n, displayProfile: r, guildId: s, channelId: a, onClose: d })
        : l === tn.RP.MUTUAL_FRIENDS
          ? (0, i.jsx)(aj, { user: t, guildId: s, channelId: a, onClose: d })
          : l === tn.RP.MUTUAL_GUILDS
            ? (0, i.jsx)(aP, { user: t, onClose: d })
            : l === tn.RP.WIDGETS
              ? (0, i.jsx)(dx, { user: t, guildId: s, channelId: a, modalKey: o })
              : l === tn.RP.WISHLIST
                ? (0, i.jsx)(uv, { profileOwner: t, guildId: s })
                : l === tn.RP.BOT_COMMANDS
                  ? (0, i.jsx)(s2, { user: t, guildId: s, onClose: d })
                  : l === tn.RP.BOT_DATA_ACCESS
                    ? (0, i.jsx)(ae, { user: t })
                    : null;
}
function ub(e) {
    let {
            user: t,
            currentUser: n,
            displayProfile: r,
            guildId: s,
            channelId: o,
            modalKey: d,
            items: u,
            initialSection: g,
            onClose: h,
        } = e,
        { trackUserProfileAction: p } = (0, $.NJ)(),
        { shouldLogExposure: x } = (0, sp.A)(t),
        { primaryColor: A } = (0, sC.E)(),
        I = null != A ? "neutral" : "primary",
        v = l.useRef(!1),
        j = u.some((e) => !0 === e.showNewContentDot);
    l.useEffect(() => {
        j && !v.current && ((v.current = !0), p({ action: "VIEW_NEW_CONTENT_TAB_BADGE" }));
    }, [j, p]);
    let [b, y] = l.useState(() => (u.find((e) => e.section === g) ?? u[0]).section),
        C = (function (e) {
            let { user: t, currentUser: n, displayProfile: i, guildId: l, items: r } = e,
                {
                    isFetching: s,
                    isCurrentUser: o,
                    hasCurrentActivity: d,
                    hasRecentActivity: u,
                } = sy({ user: t, currentUser: n, displayProfile: i, guildId: l }),
                c = (0, a.bG)(
                    [ee.A, sx.A],
                    () => {
                        if (null == ee.A.getUserProfile(t.id) || ee.A.isFetchingProfile(t.id, l)) return !0;
                        let e = ee.A.getFirstWishlistId(t.id);
                        if (null == e) return !1;
                        let n = sx.A.getStatus(e);
                        if ("not_loaded" === n || "fetching" === n) return !0;
                        let i = ee.A.getWishlistSettings(t.id, e)?.updated_at;
                        return "success" === n && null != i && sx.A.getUpdatedAt(e) !== i;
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
        [E, S] = l.useState(!1);
    !E && null != C && (S(!0), null == g && C && y(tn.RP.WISHLIST));
    let N = u.find((e) => e.section === b) ?? u[0];
    return (
        N.section !== b && y(N.section),
        (0, i.jsxs)("div", {
            className: sV.kL,
            children: [
                x && (0, i.jsx)(sh.kM, { location: "UserProfileModalV2Tabs" }),
                (0, i.jsx)(c.Ip, {
                    orientation: "horizontal",
                    className: sV.gU,
                    fade: !0,
                    scrollbarGutter: !1,
                    children: (0, i.jsx)(sm.V, {
                        type: "top",
                        look: "custom",
                        selectedItem: N.section,
                        onItemSelect: function (e) {
                            rV.A.hasUnsavedChanges() && N.section === tn.RP.WIDGETS
                                ? (0, nQ.VQ)()
                                : (p({ action: "PRESS_SECTION", section: e }), y(e), S(!0));
                        },
                        children: u.map((e) =>
                            (0, i.jsxs)(
                                sm.V.Item,
                                {
                                    className: sV.YU,
                                    id: e.section,
                                    "aria-label":
                                        !0 === e.showNewContentDot
                                            ? eW.intl.formatToPlainString(eW.t.c4JwHL, { tabName: e.text })
                                            : e.text,
                                    children: [
                                        e.text,
                                        !0 === e.showNewContentDot &&
                                            (0, i.jsx)(sf.N, { variant: I, className: sV.Pf }),
                                    ],
                                },
                                e.section,
                            ),
                        ),
                    }),
                }),
                (0, i.jsx)(sm.V.Panel, {
                    id: N.section,
                    "aria-label": N.text,
                    className: sV.NM,
                    children: (0, i.jsx)(f.F, {
                        component: (0, i.jsx)(m.A, { children: (0, i.jsx)(f.H, { children: N.text }) }),
                        children: (0, i.jsx)(uj, {
                            user: t,
                            currentUser: n,
                            displayProfile: r,
                            guildId: s,
                            channelId: o,
                            modalKey: d,
                            section: N.section,
                            onClose: h,
                        }),
                    }),
                }),
            ],
        })
    );
}
var uy = n(933832),
    uC = n(972213);
let uE = {
        [tn.jM.WIDGET_ADDED]: {
            message: eW.intl.string(eW.t.fFP1Uy),
            icon: (0, i.jsx)(uy.CheckmarkLargeIcon, { size: "sm", color: p.A.colors.STATUS_POSITIVE.css }),
        },
        [tn.jM.WIDGET_REMOVED]: {
            message: eW.intl.string(eW.t.zzsK7h),
            icon: (0, i.jsx)(uy.CheckmarkLargeIcon, { size: "sm", color: p.A.colors.STATUS_POSITIVE.css }),
        },
        [tn.jM.PROFILE_SAVE_GENERIC_FAILURE]: {
            message: eW.intl.string(eW.t["84MExs"]),
            icon: (0, i.jsx)(uC.XLargeIcon, { size: "sm", color: p.A.colors.ICON_FEEDBACK_CRITICAL }),
            type: "failure",
        },
        [tn.jM.SOMETHING_WENT_WRONG]: {
            message: eW.intl.string(eW.t.F8FvUy),
            icon: (0, i.jsx)(uC.XLargeIcon, { size: "sm", color: p.A.colors.ICON_FEEDBACK_CRITICAL }),
            type: "failure",
        },
    },
    uS = (e) => {
        let { className: t } = e,
            n = (0, rJ.fu)(),
            r = (0, a.bG)([tS.Ay], () => tS.Ay.useReducedMotion),
            [s, o] = l.useState(!1),
            [d, c] = l.useState(null);
        l.useEffect(() => {
            null !== n ? (o(!0), c(uE[n]), nq.O.announce(uE[n].message)) : o(!1);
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
            l.useEffect(() => () => (0, rJ.XA)(null), []),
            l.useEffect(() => {
                if (s) {
                    let e = setTimeout(() => {
                        (0, rJ.XA)(null);
                    }, 2e3);
                    return () => clearTimeout(e);
                }
            }, [s]),
            (0, i.jsx)(i.Fragment, {
                children: g(
                    (e, n) =>
                        n &&
                        null !== d &&
                        (0, i.jsx)(ro.animated.div, { className: t, style: e, children: (0, i.jsx)(ss, { ...d }) }),
                ),
            })
        );
    };
var uN = n(465829),
    uk = n(826673),
    uP = n(73392),
    uT = n(997394);
function uO(e) {
    return null == e || "" === e ? void 0 : e;
}
function uR(e) {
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
        { user: h, displayProfile: x } = e,
        { analyticsLocations: A } = (0, b.Ay)(),
        I = x?.guildId != null,
        v = x?.guildId ?? void 0,
        j = J.Ay.canUsePremiumProfileCustomization(h),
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
        (o = (0, a.bG)([z.Ay], () => (null != t ? (z.Ay.getMember(t, h.id)?.nick ?? null) : null))),
        (d = (0, a.bG)([eb.A], () => eb.A.getPendingChanges(null).pendingGlobalName)),
        (u = (0, a.bG)([eb.A], () => eb.A.getPendingChanges(t).pendingNickname)),
        (m = (g = void 0 !== (c = n ? u : d) ? c : n ? o : r) ?? ""),
        (f = n ? (uO(r) ?? h.username) : h.username),
        {
            value: m,
            previewValue: uO(g) ?? f,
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
        M = (0, a.bG)([eb.A], () => eb.A.getPendingChanges(v).pendingDisplayNameStyles),
        D = (0, nW.A)({ userId: h.id, guildId: v, pendingDisplayNameStyles: M }),
        G = (0, uP.a)({ displayNameStyles: D, compensateForSafari: !1 }),
        U = eW.intl.string(I ? eW.t.mq6Cg9 : eW.t.XuZU7A),
        F = I ? eW.intl.string(eW.t.YcDKr8) : h.username,
        B = l.useRef(null),
        W = l.useCallback(
            (e) => {
                (e.stopPropagation(),
                    (0, uk.Dr)(eT.M.DISPLAY_NAME_STYLES_FLYWHEEL_NEW_BADGE_PROFILE_PAGE, {
                        dismissAction: eB.i.INDIRECT_ACTION,
                    }),
                    (0, iu.L)({ analyticsLocations: A, guildId: v, stackingBehavior: "stack", returnRef: B }));
            },
            [A, v],
        ),
        H = {
            icon: nS.PaintbrushThinIcon,
            tooltip: eW.intl.string(eW.t.lqKKI2),
            "aria-label": eW.intl.string(eW.t["Wkg/CF"]),
            "aria-haspopup": "dialog",
            onClick: W,
            buttonRef: B,
        },
        V = S
            ? (0, i.jsx)("span", {
                  className: uT.Cs,
                  children: (0, i.jsx)(tU.LockIcon, { size: "refresh_sm", color: p.A.colors.ICON_SUBTLE }),
              })
            : null;
    return (0, i.jsx)("div", {
        className: tN.kL,
        children: (0, i.jsx)(eZ.E, {
            variant: uN.gU.lg,
            color: "none",
            className: G,
            children: (0, i.jsx)(r5.w, {
                value: N,
                onCommit: O,
                autoComplete: "off",
                defaultDirty: !0,
                hideLabel: !0,
                fullWidth: !1,
                paddingBlock: "none",
                size: "md",
                scrollIntoViewOnFocus: !0,
                preview: (e, t) => {
                    let { focused: n } = t;
                    return (0, i.jsx)(uN.c$, {
                        user: h,
                        guildId: v,
                        displayName: n ? (uO(e) ?? T) : k,
                        size: "lg",
                        pendingDisplayNameStyles: M,
                        className: s()(uT.dt, { [uT.jW]: n && "" === e }),
                        displayNameTrailing: V,
                    });
                },
                placeholder: F,
                label: U,
                maxLength: 32,
                textVariant: "inherit",
                trailing: y && j ? H : void 0,
                error: L,
                helperText: S ? eW.intl.string(eW.t.gzjxQi) : w,
                disabled: !y,
            }),
        }),
    });
}
var u_ = n(405691);
function uL(e) {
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
        h = null != g && g.length > 0,
        p = eW.intl.string(f ? eW.t.AXiE0i : eW.t["76Aqhl"]);
    return (0, i.jsx)("div", {
        className: s()(tN.kL, tN.oE, u_.k),
        children: (0, i.jsx)(r5.w, {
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
            preview: h ? (0, i.jsx)(uN.n2, { pronouns: g }) : null,
            label: eW.intl.string(eW.t["rniRE+"]),
            placeholder: p,
            maxLength: 40,
            spellCheck: !1,
        }),
    });
}
var uw = n(873200),
    uM = n(305866),
    uD = n(145497),
    uG = n(572034),
    uU = n(685073),
    uF = n(2967),
    uB = n(318785),
    uW = n(534400),
    uH = n(152313),
    uV = n(830543),
    uz = n(415916),
    uY = n(743981),
    uK = n(295930),
    uq = n(594615);
let uX = "no-server-tag";
function uZ(e) {
    let { buttonRef: t, guildId: n, guildTag: l, guildBadge: r, ...a } = e,
        o = null == l || null == n;
    return (0, i.jsx)(ts.D, {
        innerRef: t,
        className: s()(uK.qJ, { [uK.wK]: o }),
        "aria-label": o ? eW.intl.string(eW.t.Pdd1nd) : eW.intl.formatToPlainString(eW.t.R1AXap, { tag: l }),
        "aria-haspopup": "dialog",
        ...a,
        children: (0, i.jsxs)(eZ.E, {
            variant: "body-xs/normal",
            color: o ? "input-placeholder-text-default" : "text-default",
            className: uK.W3,
            tag: "span",
            children: [
                o
                    ? eW.intl.string(eW.t.Pdd1nd)
                    : (0, i.jsxs)(i.Fragment, {
                          children: [
                              (0, i.jsx)(
                                  uW.Z9,
                                  {
                                      src: (0, uU.gC)(n, r, uY.Sl.SIZE_14),
                                      size: uY.Sl.SIZE_14,
                                      className: uK.Ap,
                                      "aria-hidden": !0,
                                  },
                                  (0, uU.gC)(n, r, uY.Sl.SIZE_14) ?? n,
                              ),
                              l,
                          ],
                      }),
                (0, i.jsx)(l_.ChevronSmallDownIcon, { size: "xs", color: "currentColor", className: uK.u4 }),
            ],
        }),
    });
}
let uJ = "UserProfileModalV2GuildTagSelect";
function u$() {
    let e = l.useRef(null),
        t = l.useId(),
        n = (0, uB.b)(),
        { creatableGuilds: r, isUpsellVisible: o } = (0, uF.Z)(uJ),
        d = l.useMemo(() => new Map(n.map((e) => [e.id, e])), [n]),
        u = (0, a.cf)([C.default], () => {
            let e = C.default.getCurrentUser();
            return (0, uU.Zo)(e?.primaryGuild);
        }),
        c = u.guildId ?? null,
        g = (0, a.bG)([eb.A], () => eb.A.getPendingChanges(null).pendingPrimaryGuildId),
        m = void 0 !== g ? g : c,
        f = null != m ? (d.get(m) ?? null) : null,
        h = null == f && m === c,
        p = f?.profile?.tag ?? (h ? (u.tag ?? null) : null),
        x = f?.profile?.badge ?? (h ? u.badge : void 0),
        A = l.useCallback(
            (e) =>
                e.id === uX
                    ? (0, i.jsx)("div", {
                          className: uq.uN,
                          children: (0, i.jsx)(eZ.E, {
                              variant: "body-md/normal",
                              color: "input-placeholder-text-default",
                              className: uK.ve,
                              children: e.label,
                          }),
                      })
                    : (0, i.jsx)(lW.c, { ...e }),
            [],
        ),
        I = l.useMemo(
            () => [
                { id: uX, label: eW.intl.string(eW.t.VxdWWH), value: uX },
                ...n.flatMap((e) => {
                    let t = e.profile?.tag;
                    if (null == t) return [];
                    let n = e.profile?.badge ?? void 0;
                    return [
                        {
                            id: e.id,
                            label: e.name,
                            value: e.id,
                            leading: (0, i.jsx)(uD.j, {
                                guildId: e.id,
                                guildName: e.name,
                                guildIcon: e.icon,
                                iconSize: 20,
                                animate: !1,
                            }),
                            trailing: (0, i.jsx)(uW.o9, { guildId: e.id, guildTag: t, guildBadge: n }),
                        },
                    ];
                }),
            ],
            [n],
        ),
        v = 0 === n.length && null == c;
    if (v && !o) return null;
    function b(e) {
        ((0, uG.K)(uJ, (0, uz.d)(!0)),
            e(),
            (0, uz.A)(!0, () => {
                ((0, ld.M)(), (0, uV.default)(), (0, uH.A)(r, j.A.USER_PROFILE_GUILD_TAG_CREATE_UPSELL));
            }));
    }
    let y = (0, i.jsx)(uw.a3, {
        label: eW.intl.string(eW.t["5h0QOP"]),
        hideLabel: !0,
        placeholder: eW.intl.string(eW.t["5h0QOP"]),
        autoFocus: !0,
    });
    return (0, i.jsx)(n3.Y, {
        targetElementRef: e,
        position: "bottom",
        renderPopout: (e) => {
            let { closePopout: n } = e;
            return (0, i.jsx)(uM.l, {
                className: s()(uK.yt, { [uK.R4]: o && !v, [uK.Lo]: v }),
                "aria-label": eW.intl.string(eW.t.Fo0g9x),
                "aria-describedby": v ? t : void 0,
                children: v
                    ? (0, i.jsxs)("div", {
                          className: uK.p$,
                          children: [
                              (0, i.jsx)(eZ.E, {
                                  id: t,
                                  variant: "body-sm/normal",
                                  color: "text-muted",
                                  children: eW.intl.string(eW.t["NV+MBV"]),
                              }),
                              (0, i.jsx)(nG.$, {
                                  text: eW.intl.string(eW.t["65zBhE"]),
                                  variant: "secondary",
                                  onClick: () => b(n),
                              }),
                          ],
                      })
                    : (0, i.jsxs)(uw.iS, {
                          selectionMode: "single",
                          options: I,
                          onSelectionChange: (e) => {
                              ((0, ty.p)({ primaryGuildId: e === uX ? null : e }), n());
                          },
                          children: [
                              o
                                  ? (0, i.jsxs)("div", {
                                        className: uK.wx,
                                        children: [
                                            y,
                                            (0, i.jsx)(nG.$, {
                                                text: eW.intl.string(eW.t.CumH4u),
                                                variant: "secondary",
                                                onClick: () => b(n),
                                            }),
                                        ],
                                    })
                                  : y,
                              (0, i.jsx)(uw.X2, { renderListItem: A }),
                          ],
                      }),
            });
        },
        children: (t) => (0, i.jsx)(uZ, { buttonRef: e, guildId: m, guildTag: p, guildBadge: x, ...t }),
    });
}
var uQ = n(956495);
function u0(e) {
    let { displayProfile: t, nickname: n, displayNameStylesOverride: l, ...r } = e;
    return (0, i.jsx)(uN.Ay, {
        ...r,
        guildId: t?.guildId ?? void 0,
        displayName: n,
        displayNameSize: "lg",
        pronouns: t?.pronouns,
        pendingDisplayNameStyles: l,
    });
}
function u1(e) {
    let t = (0, a.bG)([eb.A], () => eb.A.getTryItOutChanges().tryItOutDisplayNameStyles);
    return (0, i.jsx)(u0, { ...e, displayNameStylesOverride: t });
}
function u6(e) {
    let { user: t, displayProfile: n, trailing: l } = e,
        r = t.isProvisional
            ? null
            : (0, i.jsx)(ar.A, {
                  user: t,
                  forceUsername: !0,
                  className: uQ.a1,
                  usernameClass: uQ.eb,
                  discriminatorClass: uQ.sw,
                  hideBotTag: !0,
              });
    return (0, i.jsxs)("div", {
        children: [
            (0, i.jsx)(uR, { displayProfile: n, user: t }),
            (0, i.jsxs)("div", {
                className: s()(uQ.AK, uQ.j6),
                children: [r, (0, i.jsx)(uN.Ce, {}), (0, i.jsx)(uL, { displayProfile: n }), (0, i.jsx)(u$, {}), l],
            }),
        ],
    });
}
function u4(e) {
    let { editingMode: t, ...n } = e;
    switch (t) {
        case "read-only":
            return (0, i.jsx)(u0, { ...n });
        case "try-it-out":
            return (0, i.jsx)(u1, { ...n });
        case "edit":
            return (0, i.jsx)(u6, { ...n });
        default:
            return (0, ec.xb)(t);
    }
}
var u2 = n(22231),
    u3 = n(601255),
    u7 = n(562819),
    u8 = n(339984),
    u5 = n(329801),
    u9 = n(884362);
let ce = af.Ay.getEnableHardwareAcceleration() ? ai.Js : ai.eu;
function ct(e) {
    Promise.resolve().then(() => requestAnimationFrame(e));
}
function cn(e) {
    let { onMenuClose: t, items: n, ...l } = e;
    return (0, i.jsx)(uo.W, {
        ...l,
        "data-menu-migrated": !0,
        navId: "avatar-edit-context",
        onClose: t,
        onSelect: t,
        "aria-label": eW.intl.string(eW.t.YAgq3W),
        children: (0, i.jsx)(tZ.rX, { children: n }),
    });
}
function ci(e) {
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
                h = u && null != t.avatar,
                p = J.Ay.canUsePremiumProfileCustomization(t),
                x = p || null == n,
                A = p || null == n,
                I = (0, a.bG)([Y.A], () => (null != n ? Y.A.getGuild(n) : null)),
                v = (0, ev.a4)({ user: t }),
                j = (0, ev.a4)({ user: t, guildId: n ?? void 0 }),
                { pendingAvatarDecoration: y } = (0, ev.CP)(n ?? void 0),
                C = void 0 !== y,
                E = null != (0, u3.A)(C ? y : j) && (C ? null != y : null != j),
                S = u && null != v,
                N = l.useCallback(() => {
                    (r(),
                        ct(() =>
                            (0, nY.XD)({
                                uploadType: u8.HL.AVATAR,
                                analyticsSource: o,
                                guildId: n ?? void 0,
                                stackingBehavior: "stack",
                                returnRef: s,
                            }),
                        ));
                }, [r, o, n, s]),
                k = l.useCallback(() => {
                    (r(),
                        ct(() =>
                            (0, u7.L)({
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
                        (0, ev.WU)(h ? "reset" : "remove"));
                }, [r, n, m, h]),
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
                                { id: "change-avatar", label: eW.intl.string(eW.t["4OynCD"]), action: N },
                                "change-avatar",
                            ),
                        ),
                    A &&
                        e.push(
                            (0, i.jsx)(
                                tZ.Dr,
                                { id: "change-decoration", label: eW.intl.string(eW.t.HykynS), action: k },
                                "change-decoration",
                            ),
                        ),
                    x &&
                        f &&
                        e.push(
                            h
                                ? (0, i.jsx)(
                                      tZ.Dr,
                                      {
                                          id: "reset-avatar",
                                          color: "danger",
                                          label: eW.intl.string(eW.t.TDjKDm),
                                          action: P,
                                      },
                                      "reset-avatar",
                                  )
                                : (0, i.jsx)(
                                      tZ.Dr,
                                      {
                                          id: "remove-avatar",
                                          color: "danger",
                                          label: eW.intl.string(eW.t.twB3fz),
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
                                          label: eW.intl.string(eW.t["2u5yu0"]),
                                          action: T,
                                      },
                                      "reset-decoration",
                                  )
                                : (0, i.jsx)(
                                      tZ.Dr,
                                      {
                                          id: "remove-decoration",
                                          color: "danger",
                                          label: eW.intl.string(eW.t["9rx5GO"]),
                                          action: T,
                                      },
                                      "remove-decoration",
                                  ),
                        ),
                    e
                );
            }, [h, x, A, S, f, E, N, k, P, T]);
        })({ user: t, guildId: n, onClose: m, returnRef: g });
    return 0 === f.length
        ? (0, i.jsx)(eY.A, { ...e })
        : (0, i.jsxs)("div", {
              ...o,
              className: s()(u5.my, u5.vk, u9.kL, { [u9.MO]: d }),
              onMouseDown: (e) => {
                  c.current?.contains(e.target) || u(!0);
              },
              children: [
                  (0, i.jsx)(ce, { ...r, imageClassName: s()(u5.Lw, u9.HU) }),
                  (0, i.jsx)(n3.Y, {
                      targetElementRef: c,
                      shouldShow: d,
                      animation: n3.Y.Animation.NONE,
                      position: "right",
                      align: "top",
                      onRequestClose: m,
                      renderPopout: (e) => (0, i.jsx)(cn, { ...e, items: f, onMenuClose: m }),
                      children: (e) =>
                          (0, i.jsx)("div", {
                              ref: c,
                              className: u9.r9,
                              children: (0, i.jsx)(nN.K, {
                                  ...e,
                                  buttonRef: g,
                                  variant: "overlay-secondary",
                                  size: "sm",
                                  icon: u2.PencilIcon,
                                  "aria-label": eW.intl.string(eW.t.YAgq3W),
                                  onClick: (e) => {
                                      (e.stopPropagation(), u((e) => !e));
                                  },
                              }),
                          }),
                  }),
              ],
          });
}
var cl = n(514905);
function cr(e) {
    let { onMenuClose: t, items: n, ...l } = e;
    return (0, i.jsx)(uo.W, {
        ...l,
        "data-menu-migrated": !0,
        navId: "banner-edit-context",
        onClose: t,
        onSelect: t,
        "aria-label": eW.intl.string(eW.t.FzU73A),
        children: (0, i.jsx)(tZ.rX, { children: n }),
    });
}
function cs(e) {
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
                m = J.Ay.canUsePremiumProfileCustomization(t),
                f = null == n,
                h = f || m,
                p = f || m,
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
                M = l.useCallback(() => {
                    (r(),
                        (0, nY.XD)({
                            uploadType: u8.HL.BANNER,
                            analyticsSource: o,
                            guildId: n ?? void 0,
                            stackingBehavior: "stack",
                            returnRef: s,
                        }));
                }, [r, o, n, s]),
                D = l.useCallback(() => {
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
                B = l.useCallback(() => {
                    (r(), (0, ty.p)({ guildId: n ?? void 0, profileFrame: null }));
                }, [r, n]);
            return l.useMemo(() => {
                let e = [];
                return (
                    m &&
                        e.push(
                            (0, i.jsx)(
                                tZ.Dr,
                                { id: "change-banner", label: eW.intl.string(eW.t.N0bC3P), action: M },
                                "change-banner",
                            ),
                        ),
                    h &&
                        e.push(
                            (0, i.jsx)(
                                tZ.Dr,
                                { id: "change-effect", label: eW.intl.string(eW.t["/6nv6N"]), action: D },
                                "change-effect",
                            ),
                        ),
                    p &&
                        e.push(
                            (0, i.jsx)(
                                tZ.Dr,
                                { id: "change-frame", label: eW.intl.string(eW.t["oTSa/q"]), action: F },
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
                                          label: eW.intl.string(eW.t.jHlJNS),
                                          action: G,
                                      },
                                      "reset-banner",
                                  )
                                : (0, i.jsx)(
                                      tZ.Dr,
                                      {
                                          id: "remove-banner",
                                          color: "danger",
                                          label: eW.intl.string(eW.t.tT9n7D),
                                          action: G,
                                      },
                                      "remove-banner",
                                  ),
                        ),
                    h &&
                        O &&
                        e.push(
                            P
                                ? (0, i.jsx)(
                                      tZ.Dr,
                                      {
                                          id: "reset-effect",
                                          color: "danger",
                                          label: eW.intl.string(eW.t.Lb7lu9),
                                          action: U,
                                      },
                                      "reset-effect",
                                  )
                                : (0, i.jsx)(
                                      tZ.Dr,
                                      {
                                          id: "remove-effect",
                                          color: "danger",
                                          label: eW.intl.string(eW.t.zUOlT6),
                                          action: U,
                                      },
                                      "remove-effect",
                                  ),
                        ),
                    p &&
                        R &&
                        e.push(
                            T
                                ? (0, i.jsx)(
                                      tZ.Dr,
                                      {
                                          id: "reset-frame",
                                          color: "danger",
                                          label: eW.intl.string(eW.t.A0pzWn),
                                          action: B,
                                      },
                                      "reset-frame",
                                  )
                                : (0, i.jsx)(
                                      tZ.Dr,
                                      {
                                          id: "remove-frame",
                                          color: "danger",
                                          label: eW.intl.string(eW.t["8DfADq"]),
                                          action: B,
                                      },
                                      "remove-frame",
                                  ),
                        ),
                    e
                );
            }, [k, m, h, p, P, T, N, O, R, M, D, F, G, U, B]);
        })({ user: t, guildId: n, onClose: c, returnRef: u });
    return 0 === g.length
        ? (0, i.jsx)(eq.A, { ...e })
        : (0, i.jsxs)("div", {
              className: s()(cl.kL, { [cl.MO]: r }),
              onMouseDown: (e) => {
                  d.current?.contains(e.target) || o(!0);
              },
              children: [
                  (0, i.jsx)(eq.A, { ...e, className: cl.Pr }),
                  (0, i.jsx)(n3.Y, {
                      targetElementRef: d,
                      shouldShow: r,
                      animation: n3.Y.Animation.NONE,
                      position: "right",
                      align: "top",
                      onRequestClose: c,
                      renderPopout: (e) => (0, i.jsx)(cr, { ...e, items: g, onMenuClose: c }),
                      children: (e) =>
                          (0, i.jsx)("div", {
                              ref: d,
                              className: cl.r9,
                              children: (0, i.jsx)(nN.K, {
                                  ...e,
                                  buttonRef: u,
                                  variant: "overlay-secondary",
                                  size: "sm",
                                  icon: u2.PencilIcon,
                                  "aria-label": eW.intl.string(eW.t.FzU73A),
                                  onClick: (e) => {
                                      (e.stopPropagation(), o((e) => !e));
                                  },
                              }),
                          }),
                  }),
              ],
          });
}
var ca = n(419341),
    co = n(776879),
    cd = n(167074),
    cu = n(343129),
    cc = n(837531),
    cg = n(186272),
    cm = n(447538);
let cf = (e) => e * (2 - e),
    ch = { "compact-sm": { avatarOffsetX: 16 }, "compact-xs": { avatarSize: d._3.SIZE_96, avatarOffsetX: 16 } };
function cp(e) {
    let { type: t, anchor: n } = e;
    return "staple" !== t || "bottom" !== n;
}
function cx(e) {
    let { displayProfile: t, pendingBanner: n } = e;
    if ((0, es.Nx)()) return null;
    let l = t?.getPreviewBanner(n, !1, 1024);
    return null == l
        ? null
        : (0, i.jsx)("div", { className: cm.backgroundImage, style: { backgroundImage: `url(${l})` } });
}
function cA(e) {
    let { displayProfile: t, profileEffectOverride: n, isHovering: r } = e,
        s = void 0 !== n ? n : t?.profileEffect,
        a = l.useSyncExternalStore(
            (e) => (iw.add(e), () => iw.delete(e)),
            () => iM,
        );
    return null == s ? null : (0, i.jsx)(O.A, { skuId: s.skuId, isHovering: r, restartKey: a });
}
function cI(e) {
    var t, n;
    let r,
        o,
        d,
        {
            user: u,
            currentUser: m,
            guildId: f,
            originGuildId: h,
            channelId: p,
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
        M = u.id === m.id,
        D = "edit" === _,
        W = l.useRef(null),
        V = l.useRef(null),
        X = l.useRef(null);
    l.useEffect(() => {
        if (M) return () => y.A.setState({ isOpen: !1 });
    }, [M]);
    let { isHoveringOrFocusing: J } = (0, G.A)(W),
        [$, Q] = l.useState(),
        et = l.useCallback((e) => {
            let t = e.contentRect.width;
            t <= 350 ? Q("compact-xs") : t <= 380 ? Q("compact-sm") : Q(void 0);
        }, []);
    (0, I.g)(W, et, [], { fireOnMount: !0 });
    let er = null != $ ? ch[$] : void 0,
        es = l.useMemo(() => j ?? (0, U.A)(), [j]),
        { relationshipType: ef, originApplicationId: eh } = (0, a.cf)([K.A], () => ({
            relationshipType: K.A.getRelationshipType(u.id),
            originApplicationId: K.A.getOriginApplicationId(u.id),
        })),
        ep = (0, a.bG)([Y.A, z.Ay], () => {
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
        eI = (0, B.q)({ userId: u.id }),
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
        ek = D ? cs : eq.A,
        eP = x?.guildId ?? f,
        eT = {
            user: u,
            displayProfile: x,
            guildId: f,
            channelId: p,
            avatarSize: er?.avatarSize ?? eC.T[ey.d.MODAL_V2].avatarSize,
            avatarDecorationOverride: E,
            avatarOverride: S,
        },
        eO = l.useCallback(() => {
            (0, tl.A)({ user: u, guildId: eP, alt: A });
        }, [A, eP, u]);
    return (0, i.jsxs)("main", {
        className: s()(cm.profile, null != $ && cm[$]),
        ref: W,
        "aria-busy": L,
        children: [
            (0, i.jsxs)("div", {
                className: cm.profileHeader,
                children: [
                    (0, i.jsx)("div", {
                        className: cm.profileHeaderBannerContainer,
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
                    D
                        ? (0, i.jsx)(ci, { ...eT })
                        : (0, i.jsx)(eY.A, {
                              ...eT,
                              onOpenAvatar: "read-only" === _ ? eO : void 0,
                              imageAnimatingClassName: "try-it-out" === _ && null == S ? lC.$T : void 0,
                          }),
                    (0, i.jsx)(e7.A, {
                        user: u,
                        guildId: f,
                        channelId: p,
                        themeType: ey.d.MODAL_V2,
                        hasEntered: v,
                        prompt: M ? es : null,
                    }),
                ],
            }),
            (0, i.jsxs)(c.Ip, {
                fade: !0,
                className: cm.profileBody,
                children: [
                    (0, i.jsxs)("div", {
                        children: [
                            (0, i.jsx)(u4, {
                                user: u,
                                displayProfile: x,
                                nickname: A,
                                trailing: (0, i.jsx)(eK.A, {
                                    displayProfile: x,
                                    themeType: ey.d.MODAL_V2,
                                    onClose: b,
                                    showPendingBadgeEdits: M,
                                    popoutAnchorRef: v ? V : void 0,
                                    containerRef: X,
                                }),
                                onClose: b,
                                onCreateTag: C,
                                editingMode: _,
                            }),
                            (0, i.jsx)("div", { ref: V }),
                            M &&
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
                        (0, i.jsx)(e3.A.Overlay, {
                            className: cm.profileOverlay,
                            children: (0, i.jsx)(eQ.A, {
                                user: u,
                                applicationId: eh,
                                guildId: x?.guildId ?? void 0,
                                channelId: p,
                                className: cm.profileBanner,
                            }),
                        }),
                    ev.map((e) => {
                        let { applicationId: t } = e;
                        return (0, i.jsx)(
                            e3.A.Overlay,
                            {
                                className: cm.profileOverlay,
                                children: (0, i.jsx)(eQ.A, {
                                    user: u,
                                    guildId: x?.guildId ?? void 0,
                                    channelId: p,
                                    isGameRelationship: !0,
                                    applicationId: t,
                                    className: cm.profileBanner,
                                }),
                            },
                            t,
                        );
                    }),
                    u.isProvisional &&
                        (0, i.jsx)(e3.A.Overlay, {
                            className: cm.profileOverlay,
                            children: (0, i.jsx)(tj, {
                                heading: eW.intl.string(eW.t.Iyka0U),
                                headingVariant: "body-md/semibold",
                                headingIcon: { icon: g.CircleErrorIcon, size: "xs" },
                                className: cm.profileBanner,
                                children: (0, i.jsx)(H.T, { userId: u.id, variant: "body-sm/normal" }),
                            }),
                        }),
                    (0, i.jsx)(e2.A, { user: u, className: cm.profileBanner }),
                    x?.private &&
                        (0, i.jsx)(e3.A.Overlay, {
                            className: cm.profileOverlay,
                            children: (0, i.jsx)(e4.A, { username: A }),
                        }),
                    (0, i.jsx)("div", {
                        className: cm.profileButtons,
                        children: (0, i.jsx)(na, {
                            user: u,
                            currentUser: m,
                            guildId: f,
                            originGuildId: h,
                            channelId: p,
                            displayProfile: x,
                            relationshipType: ef,
                            onClose: b,
                        }),
                    }),
                    M && "try-it-out" !== _ && (0, i.jsx)(eX.A, { isPremiumUser: (0, Z.ki)(m) }),
                    !eA && (0, i.jsx)(tD, { currentUser: m, displayProfile: x, canEditInPlace: D }),
                    u.bot && !u.isNonUserBot() && (0, i.jsx)(tV, { userId: u.id }),
                    eI.length > 0 &&
                        (0, i.jsx)(tj, {
                            heading: eW.intl.string(eW.t["Uv/eTx"]),
                            children: (0, i.jsx)(e$.A, { applicationIds: eI }),
                        }),
                    (0, i.jsx)(tj, {
                        heading: eW.intl.string(ep ? eW.t["A//N4k"] : eW.t.a6XYD9),
                        children: (0, i.jsx)(e1.A, { userId: u.id, guildId: x?.guildId, tooltipDelay: 300 }),
                    }),
                    null != ex &&
                        (0, i.jsx)(tj, {
                            heading: eW.intl.string(eW.t.wlTO8v),
                            children: (0, i.jsx)(eJ, { friendsSinceDate: ex }),
                        }),
                    x?.guildId != null &&
                        (0, i.jsx)(ti, {
                            userId: u.id,
                            guildId: x.guildId,
                            className: cm.profileRolesSection,
                            headingVariant: "body-xs/medium",
                            headingColor: "text-subtle",
                        }),
                    !eA &&
                        (D || eS) &&
                        (0, i.jsx)(tj, {
                            heading: eW.intl.string(eW.t["3fe7U5"]),
                            scrollTargetId: tn.bk.CONNECTIONS,
                            children: (0, i.jsx)(nE, {
                                applicationIdentities: ej,
                                connections: eb,
                                userId: u.id,
                                allowEditing: D,
                                className: cm.profileAppConnections,
                            }),
                        }),
                    !eA &&
                        eN &&
                        (0, i.jsx)(tj, {
                            heading: eW.intl.string(eW.t.PHjkRE),
                            scrollTargetId: tn.bk.APPS,
                            children: (0, i.jsx)(tp, {
                                applicationRoleConnections: eE,
                                onClose: b,
                                className: cm.profileAppConnections,
                            }),
                        }),
                    !u.isNonUserBot() && (0, i.jsx)(si, { userId: u.id }),
                ],
            }),
            (0, i.jsx)(cA, { displayProfile: x, profileEffectOverride: T, isHovering: J }),
            null != O && (0, i.jsx)(w.A, { frame: O, filterLayer: cp, fadeIn: R }),
        ],
    });
}
function cv(e) {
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
function cj(e) {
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
            customStatusPrompt: B,
            openedAt: H,
            onClose: K,
            sourceAnalyticsLocations: Z = [],
            themeContainerClassName: en,
        } = e,
        ei = r.id === d.id,
        el = l.useCallback(() => (0, uz.A)(ei, K), [ei, K]),
        er = l.useCallback(
            (e, t) => {
                (t((0, uz.d)(ei)),
                    (0, uz.A)(ei, () => {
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
                h = l.useCallback((e) => {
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
                    handleSelectUserProfile: h,
                    handleRetry: 404 !== m && 429 !== m ? f : void 0,
                }
            );
        })({ userId: r.id, initialGuildId: c }),
        eg = (0, eP.n)(r.id, c),
        em = l.useMemo(() => (null != es ? { [es]: [r.id] } : {}), [es, r.id]);
    (0, v.Eq)(em, "UserProfileModalV2");
    let ef = n_(),
        eh = (0, a.bG)([q.A], () => q.A.hidePersonalInformation),
        eA = ep(r.id),
        eC = (0, ex.W)(r.id),
        eT = ec && !eC,
        eO = eA && !eh && !ec && !ef,
        eR = ef ? "try-it-out" : eO ? "edit" : "read-only",
        {
            pendingThemeColors: e_,
            avatarDecorationOverride: eL,
            avatarOverride: ew,
            bannerOverride: eM,
            accentColorOverride: eD,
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
            isAnimating: eB,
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
                    config: { duration: 300, easing: cf },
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
        eZ = eA && (!eF || eB),
        { defaultWishlistId: eJ } = (0, a.cf)([ee.A], () => ({ defaultWishlistId: ee.A.getFirstWishlistId(r.id) }));
    ((0, V.fw)({ wishlistId: eJ, userId: r.id }),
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
    let e$ = (0, ek.fC)(),
        eQ = eT && (!eA || !eo),
        e1 = eA && ec,
        e4 = ea !== es || e1 || null != e$.interactionType,
        e2 = (function (e) {
            let { user: t, currentUser: n } = e,
                { mutualFriendsCount: i, mutualGuilds: l } = (0, an.A)(t),
                r = l?.length,
                s = (0, co.A)(t),
                o = (0, a0.A)(t.id),
                d = (0, ca.A)(t),
                { hasNewWishlistItems: u } = (0, sp.A)(t),
                c = [],
                g = t.id === n?.id,
                m = a1(t.id),
                f = (0, a.bG)([ee.A, sQ.Ay, s$.A, z.Ay, C.default, e5.A], () => {
                    if (!t.bot) return !1;
                    let e = ee.A.getUserProfile(t.id)?.application?.popularApplicationCommandIds;
                    if (null == e || 0 === e.length) return !1;
                    let n = s$.A.getChannel(sQ.Ay.getChannelId());
                    return null != n && (0, cd.D)(n, z.Ay, C.default, e5.A);
                }),
                h = (0, a.bG)([sI.A], () => t.bot && (0, cu.U)(sI.A.getActivities(t.id)).length > 0);
            if (t.isNonUserBot()) return [];
            if (t.bot)
                return (
                    f && c.push({ text: eW.intl.string(eW.t["0hKkS+"]), section: tn.RP.BOT_COMMANDS }),
                    h && c.push({ text: eW.intl.string(eW.t.chq59f), section: tn.RP.ACTIVITY }),
                    c.push({ text: (0, cg.A)(r), section: tn.RP.MUTUAL_GUILDS }),
                    c.push({ text: eW.intl.string(eW.t.WstFb0), section: tn.RP.BOT_DATA_ACCESS }),
                    c
                );
            let p = o.length > 0;
            return (
                (m || p) && c.push({ text: eW.intl.string(eW.t.laViwx), section: tn.RP.WIDGETS }),
                c.push({ text: eW.intl.string(eW.t.chq59f), section: tn.RP.ACTIVITY }),
                (g || (!g && d)) &&
                    c.push({ text: eW.intl.string(eW.t["7lZ31J"]), section: tn.RP.WISHLIST, showNewContentDot: u }),
                t.id !== n?.id &&
                    s &&
                    (c.push({ text: (0, cc.A)(i), section: tn.RP.MUTUAL_FRIENDS }),
                    c.push({ text: (0, cg.A)(r), section: tn.RP.MUTUAL_GUILDS })),
                c
            );
        })({ user: r, currentUser: d }),
        { analyticsLocations: e7 } = (0, b.Ay)([...Z, j.A.USER_PROFILE_MODAL_V2]),
        e8 = (0, $.pb)({
            layout: "MODAL_V2",
            userId: r.id,
            sourceSessionId: w,
            guildId: es,
            channelId: I,
            messageId: y,
            roleId: O,
        }),
        e9 = l.useCallback(() => {
            ((0, Q.Wn)({ analyticsLocations: e7, ...e8, action: tn.pt.SHOW_STYLES_PANEL }), eV());
        }, [e7, e8, eV]),
        te = l.useCallback(() => {
            ((0, Q.Wn)({ analyticsLocations: e7, ...e8, action: tn.pt.HIDE_STYLES_PANEL }), ez());
        }, [e7, e8, ez]),
        tt = (0, et.Ay)(r.id, es);
    (0, W.A)(e7, tt, tn.R7.MODAL_V2);
    let ti = void 0 !== eU ? eU?.skuId : tt?.profileFrame?.skuId,
        tl = (0, _.A)(ti),
        tr = (0, R.A)(ti),
        { profileFrameStyle: ts, profileFrameClassName: ta } = (0, M.A)(tl);
    (0, L.A)({ skuId: tt?.profileFrame?.skuId, openedAt: H, context: e8, analyticsLocations: e7 });
    let to = (0, a.bG)([C.default], () => J.Ay.canUsePremiumProfileCustomization(C.default.getCurrentUser())),
        td = ef || (ei && null != tt && to),
        tu = X.Ay.useName(tt?.guildId, I, r),
        tc = (0, D.GV)(),
        tg = (0, a.bG)([Y.A], () => (null != es ? Y.A.getGuild(es) : null)),
        tm = ei
            ? null != tg
                ? eW.intl.formatToPlainString(eW.t.M7OhOF, { guildName: tg.name })
                : eW.intl.string(eW.t.egQPgM)
            : eW.intl.format(eW.t.KRe1Fk, { name: tu });
    return (0, i.jsx)(b.f5, {
        value: e7,
        children: (0, i.jsx)($.of, {
            value: e8,
            openedAt: H,
            fetchStartedAt: tt?.fetchStartedAt,
            fetchEndedAt: tt?.fetchEndedAt,
            isLoaded: tt?.isLoaded,
            children: (0, i.jsx)(ek.Hl, {
                value: e$,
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
                            (0, i.jsx)(sg, {
                                children: (0, i.jsxs)("div", {
                                    className: s()(cm.layoutContainer, ta, {
                                        [cm.editingPanelEnabled]: eA,
                                        [cm.editingPanelExpanded]: eA && eF,
                                        [cm.isAnimating]: eB,
                                    }),
                                    style: ts,
                                    children: [
                                        (0, i.jsxs)(cv, {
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
                                                            (0, i.jsx)(rC, {
                                                                buttonRef: eY,
                                                                onClick: e9,
                                                                className: cm.editingPanelExpandButtonCompact,
                                                            }),
                                                    ],
                                                }),
                                                eX &&
                                                    (0, i.jsx)("div", {
                                                        className: cm.editingPanelExpandButtonDefaultContainer,
                                                        children: (0, i.jsx)(ry, {
                                                            innerRef: eK,
                                                            onClick: e9,
                                                            className: cm.editingPanelExpandButtonDefault,
                                                        }),
                                                    }),
                                            ],
                                        }),
                                        (0, i.jsxs)(f.F, {
                                            children: [
                                                eA &&
                                                    eH((e, t) =>
                                                        t
                                                            ? (0, i.jsx)(rE, {
                                                                  className: s()(cm.editingPanel, {
                                                                      [cm.isExpanded]: eF,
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
                                                (0, i.jsxs)(e3.A, {
                                                    className: s()(en, lC.A7, cm.profileContentOuter),
                                                    innerClassName: cm.profileContentInner,
                                                    user: r,
                                                    displayProfile: tt,
                                                    themeType: ey.d.MODAL_V2,
                                                    pendingThemeColors: e_,
                                                    isPrivate: tt?.private === !0,
                                                    forceShowPremium: td,
                                                    children: [
                                                        (0, i.jsx)(cx, { displayProfile: tt, pendingBanner: eM }),
                                                        tt?.private === !0 && (0, i.jsx)(e6.A, {}),
                                                        !eT && (0, i.jsx)(uS, { className: cm.noticeContainer }),
                                                        eQ &&
                                                            (0, i.jsx)("div", {
                                                                className: cm.noticeContainer,
                                                                role: "alert",
                                                                children: (0, i.jsx)(ss, {
                                                                    icon: (0, i.jsx)(h.WarningIcon, {
                                                                        size: "sm",
                                                                        color: p.A.colors.ICON_FEEDBACK_WARNING,
                                                                    }),
                                                                    message: eW.intl.string(eW.t.L9wE7H),
                                                                    actionLabel:
                                                                        null != eu
                                                                            ? eW.intl.string(eW.t["5911Lb"])
                                                                            : void 0,
                                                                    onAction: eu,
                                                                    actionDisabled: !eA && eo,
                                                                    autoFocus: !0,
                                                                }),
                                                            }),
                                                        (0, i.jsx)("div", {
                                                            className: cm.profileCardToastContainer,
                                                            children: (0, i.jsx)(e0.A, {}),
                                                        }),
                                                        (0, i.jsxs)(su, {
                                                            showScrim: e4,
                                                            showLoadingSpinner: eo,
                                                            className: cm.profileContentColumns,
                                                            children: [
                                                                (0, i.jsx)(cI, {
                                                                    user: r,
                                                                    currentUser: d,
                                                                    guildId: es,
                                                                    channelId: I,
                                                                    displayProfile: tt,
                                                                    nickname: tu,
                                                                    originGuildId: g,
                                                                    hasEntered: F === x.ip.ENTERED,
                                                                    customStatusPrompt: B,
                                                                    onClose: el,
                                                                    onCreateTag: er,
                                                                    avatarDecorationOverride: eL,
                                                                    avatarOverride: ew,
                                                                    bannerOverride: eM,
                                                                    accentColorOverride: eD,
                                                                    profileEffectOverride: eG,
                                                                    profileFrame: tl,
                                                                    fadeInProfileFrame: tr,
                                                                    editingMode: eR,
                                                                    isLoading: eo,
                                                                }),
                                                                r.isNonUserBot() &&
                                                                    (0, i.jsx)(r8, {
                                                                        user: r,
                                                                        className: cm.nonUserBotIllustration,
                                                                    }),
                                                                e2.length > 0 &&
                                                                    (0, i.jsx)(ub, {
                                                                        user: r,
                                                                        currentUser: d,
                                                                        displayProfile: tt,
                                                                        guildId: es,
                                                                        channelId: I,
                                                                        modalKey: eg,
                                                                        items: e2,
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
                            (0, i.jsx)(r6, { userId: r.id, guildId: es, className: cm.pendingChangesToolbar }),
                        ],
                    }),
                }),
            }),
        }),
    });
}
function cb(e) {
    return (0, i.jsx)(nR, { children: (0, i.jsx)(cj, { ...e }) });
}
