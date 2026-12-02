n.d(t, { A: () => cy });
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
    J = n(448645),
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
    eL = n(643056),
    ew = n(139523),
    eM = n(327791),
    eD = n(70283),
    eG = n(982240);
function eU() {
    return (0, a.bG)([C.default, eG.Ay], () => {
        let e = C.default.getCurrentUser()?.id;
        return null != e && (eG.Ay.getBadgeById(eD.$.PREMIUM_TENURE, e)?.auto_unhidden ?? !1);
    });
}
var eF = n(262),
    eB = n(263775),
    eW = n(49999),
    eH = n(792996);
function eV(e) {
    let t,
        n,
        r,
        s,
        { targetElementRef: o } = e,
        d = (0, eL.d)({ location: "BadgeCustomizationProfileCoachmark" }),
        u = (0, eM.A)(),
        c =
            ((t = (0, a.bG)([C.default], () => C.default.getCurrentUser()?.id)),
            (n = (0, a.bG)(
                [eG.Ay],
                () => (null != t && eG.Ay.hasCatalogFor(t) ? eG.Ay.getBadges(t).some((e) => e.owned) : null),
                [t],
            )),
            (r = (0, et.Ay)(t)),
            (s = (0, eF.A)(r)),
            n ?? s.length > 0),
        g = (0, a.bG)([C.default], () => C.default.getCurrentUser()?.id),
        m = (0, ew.V)({ currentUserId: g, enabled: d }),
        f = eU(),
        { reducedMotion: h } = l.useContext(eR.C),
        p = (0, y.A)((e) => e.isOpen),
        x = c && d && !m.isPending && !f,
        [A, I] = (0, eB.kn)(x && !p ? [eT.M.BADGE_CUSTOMIZATION_WEB_COACHMARK] : []),
        v = A === eT.M.BADGE_CUSTOMIZATION_WEB_COACHMARK;
    return (l.useLayoutEffect(() => {
        if (v)
            return () => {
                y.A.getState().isOpen && I(eW.i.TAKE_ACTION);
            };
    }, [v, I]),
    v)
        ? (0, i.jsx)(eO.A, {
              targetElementRef: o,
              position: "right",
              gradientColor: "blue",
              graphic: { type: "rive", rive: e_.U, props: { dataBinding: { on: !0, reducedMotion: h.enabled } } },
              title: eH.intl.string(eH.t["9JoKQb"]),
              body: eH.intl.string(u ? eH.t.p82vky : eH.t.IDh31t),
              onRequestClose: () => I(eW.i.USER_DISMISS),
              actions: [
                  {
                      text: eH.intl.string(eH.t["4P5I8V"]),
                      onClick: function () {
                          y.A.setState({ isOpen: !0 });
                      },
                  },
              ],
          })
        : null;
}
var ez = n(975571);
function eY(e) {
    let { targetElementRef: t } = e,
        n = eU(),
        [l, r] = (0, eB.kn)(n ? [eT.M.NITRO_BADGE_UNHIDDEN_NOTICE] : [], { bypassAutoDismiss: !0 });
    return l !== eT.M.NITRO_BADGE_UNHIDDEN_NOTICE
        ? null
        : (0, i.jsx)(eO.A, {
              targetElementRef: t,
              position: "right",
              title: eH.intl.string(eH.t.ZRLAIy),
              body: eH.intl.string(eH.t.sEGQaJ),
              onRequestClose: () => r(eW.i.USER_DISMISS),
              actions: [
                  {
                      text: eH.intl.string(eH.t.hvVgAZ),
                      onClick: function () {
                          (r(eW.i.TAKE_ACTION),
                              window.open(
                                  ez.A.getArticleURL(P.MVz.PROFILE_BADGES_MANAGEMENT),
                                  "_blank",
                                  "noopener,noreferrer",
                              ));
                      },
                  },
              ],
          });
}
var eK = n(718019),
    eq = n(56810),
    eX = n(915614),
    eZ = n(689233),
    eJ = n(834730);
function e$(e) {
    let { friendsSinceDate: t } = e;
    return (0, i.jsx)(eJ.E, { variant: "body-sm/normal", children: t });
}
var eQ = n(361311),
    e0 = n(477534),
    e1 = n(439053),
    e6 = n(743987),
    e2 = n(312381),
    e4 = n(501193),
    e3 = n(383448),
    e7 = n(946356),
    e8 = n(804329),
    e5 = n(317525),
    e9 = n(576705),
    te = n(7864),
    tt = n(166005),
    tn = n(900179),
    ti = n(518477);
function tl(e) {
    let { userId: t, guildId: n, ...l } = e,
        { trackUserProfileAction: r } = (0, $.NJ)(),
        s = (0, a.bG)([Y.A], () => Y.A.getGuild(n)),
        o = (0, a.bG)([z.Ay], () => z.Ay.getMember(n, t)),
        d = o?.roles,
        u = (0, a.yK)([e5.A], () => e5.A.getManyRoles(n, d ?? []).sort(te.AT), [d, n]),
        [c] = (0, a.yK)([e9.A], () => [e9.A.can(P.xBc.MANAGE_ROLES, s), e9.A.getGuildVersion(n)]);
    if (null == s) return null;
    let g = c && null != o;
    return 0 !== u.length || g
        ? (0, i.jsx)(tn.A, {
              heading: eH.intl.string(eH.t["LPJmL/"]),
              scrollTargetId: ti.bk.ROLES,
              ...l,
              children: (0, i.jsx)(tt.YR, {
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
var tr = n(305385),
    ts = n(109112),
    ta = n(939249),
    to = n(730134),
    td = n(169869),
    tu = n(837057),
    tc = n(310419),
    tg = n(619019),
    tm = n(967198),
    tf = n(488995),
    th = n(576849);
function tp(e) {
    let { applicationRoleConnection: t, locale: n, onApplicationClicked: l, selectedGuildId: r } = e,
        s = (0, td.VW)(t, n);
    return (0, i.jsxs)(i.Fragment, {
        children: [
            (0, i.jsx)("div", {
                className: th.k_,
                children:
                    null != t.application.bot
                        ? (0, i.jsx)(to.A, { user: new tg.A(t.application.bot), size: d._3.SIZE_16 })
                        : (0, i.jsx)(ts.UnknownGameIcon, { color: "currentColor", size: "sm" }),
            }),
            (0, i.jsxs)("div", {
                className: th.Hd,
                children: [
                    (0, i.jsxs)(ta.D, {
                        className: th.OB,
                        onClick: function () {
                            (l?.(),
                                (0, tu.transitionToGlobalDiscovery)({
                                    tab: tf.GlobalDiscoveryTab.APPS,
                                    applicationId: t.application.id,
                                    newSessionState: {
                                        entrypoint: { name: tc.sW.APPLICATION_DIRECTORY_URL },
                                        guildId: r,
                                    },
                                }));
                        },
                        children: [
                            null != t.platform_name
                                ? (0, i.jsx)(eJ.E, {
                                      variant: "body-sm/normal",
                                      color: "text-default",
                                      children: t.platform_name,
                                  })
                                : null,
                            null != t.platform_username
                                ? (0, i.jsx)(eJ.E, {
                                      variant: "body-sm/normal",
                                      color: "text-default",
                                      children: t.platform_username,
                                  })
                                : null,
                            (0, i.jsx)(eJ.E, {
                                variant: "footnote/normal",
                                color: "text-default",
                                className: th.nk,
                                children: eH.intl.format(eH.t.zIT9YA, { applicationHook: () => t.application.name }),
                            }),
                        ],
                    }),
                    null != s && s.length > 0 ? (0, i.jsx)("div", { className: th.yu, children: s }) : null,
                ],
            }),
        ],
    });
}
function tx(e) {
    let { applicationRoleConnections: t, className: n, onClose: l } = e,
        { trackUserProfileAction: r } = (0, $.NJ)(),
        o = (0, a.bG)([el.default], () => el.default.locale),
        d = (0, a.bG)([tm.A], () => tm.A.getGuildId());
    return 0 === t.length
        ? null
        : (0, i.jsx)("ul", {
              className: s()(th.kL, n),
              children: t.map((e, t) =>
                  (0, i.jsx)(
                      "li",
                      {
                          className: th.FI,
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
var tA = n(403581),
    tI = n(240248),
    tv = n(501925),
    tj = n(677295);
function tb(e) {
    let { className: t, ...n } = e;
    return (0, i.jsx)(tn.A, {
        className: s()(tj.u, t),
        headingVariant: "body-xs/medium",
        headingColor: "text-subtle",
        ...n,
    });
}
var ty = n(81400),
    tC = n(84540),
    tE = n(290386),
    tS = n(621466);
n(321073);
var tN = n(775602),
    tk = n(404760);
function tP(e) {
    let { id: t, message: n, type: l } = e,
        r = "error" === l,
        s = r ? g.CircleErrorIcon : h.WarningIcon;
    return (0, i.jsxs)(eJ.E, {
        id: t,
        role: r ? "alert" : void 0,
        variant: "body-xs/normal",
        color: r ? "text-feedback-critical" : "text-feedback-warning",
        className: tk.VP,
        children: [(0, i.jsx)(s, { size: "xs", color: "currentColor", className: r ? tk.ik : tk.QW }), n],
    });
}
function tT(e) {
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
        ((0, tS.vq)(e, HTMLElement) && e.blur(), u());
    }
    let P = (0, i.jsxs)("div", {
        ref: x,
        className: s()(tk.LL, { [tk.JD]: j, [tk.xe]: b }),
        onMouseDown: function (e) {
            e.preventDefault();
        },
        onClick: k,
        children: [
            v
                ? (0, i.jsx)(eJ.E, {
                      id: A,
                      variant: "body-sm/normal",
                      color: "text-muted",
                      className: tk.qf,
                      children: r,
                  })
                : n,
            (0, i.jsx)(ta.D, {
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
        className: s()(tk.kL, m),
        onBlur: h,
        onKeyDown: p,
        children: (0, i.jsx)(
            "div",
            {
                children: t
                    ? a
                    : (0, i.jsxs)(i.Fragment, {
                          children: [
                              (0, i.jsx)("div", { className: tk.VH, children: P }),
                              E && (0, i.jsx)(tP, { id: I, message: C, type: y }),
                          ],
                      }),
            },
            t ? "editing" : "preview",
        ),
    });
}
var tO = n(786826);
function tR(e) {
    return e?.querySelector('[aria-expanded="true"][aria-controls]') ?? null;
}
function t_(e) {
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
            (null != I && t.length > I ? eH.intl.formatToPlainString(eH.t.ICT5S6, { maxLength: I }) : void 0) ?? j);
    return (0, i.jsx)(tT, {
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
        input: (0, i.jsx)(tO.f, {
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
let tL = [
    { value: "HAIKU", label: () => eH.intl.string(eH.t["azW8+y"]) },
    { value: "GAME_CHARACTER", label: () => eH.intl.string(eH.t.CXkR1L) },
    { value: "TELL_US", label: () => eH.intl.string(eH.t.eutr4P) },
    { value: "FUN_FACT", label: () => eH.intl.string(eH.t.wA2XhW) },
    { value: "THREE_EMOJI", label: () => eH.intl.string(eH.t["ZPB6+J"]) },
    { value: "LIFE_ONE_SENTENCE", label: () => eH.intl.string(eH.t.qqCBRd) },
    { value: "VILLAIN_ORIGIN", label: () => eH.intl.string(eH.t.lnZQ9J) },
    { value: "BRIEF_INTRO", label: () => eH.intl.string(eH.t.w0Xxhk) },
    { value: "VIBE_CHAOTIC_OR_CALM", label: () => eH.intl.string(eH.t.ul8ANJ) },
    { value: "VIBE_FIVE_WORDS", label: () => eH.intl.string(eH.t.u7WCGI) },
];
var tw = n(307731);
function tM(e) {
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
        h = (0, tE.U)({ location: "user_profile_modal_edit" }),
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
                    (0, tC.p)({ bio: e.trim(), guildId: d?.guildId ?? void 0 });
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
                        c = (0, a.bG)([tN.Ay], () => tN.Ay.useReducedMotion),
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
                            let n = tR(t),
                                i = n?.getAttribute("aria-controls");
                            return null != i && null != e.closest(`#${i}`);
                        })(e, n.current),
                    [n],
                );
            l.useEffect(() => {
                if (!t) return;
                let e = n.current?.ownerDocument ?? document;
                function l(e) {
                    (0, tS.vq)(e.target) && !s(e.target) && i();
                }
                return (e.addEventListener("mousedown", l), () => e.removeEventListener("mousedown", l));
            }, [t, n, s, i]);
            let o = l.useCallback(
                (e) => {
                    if (!t) return;
                    let l = e.relatedTarget;
                    !(0, tS.vq)(l) || s(l) || (null == tR(n.current) && i());
                },
                [t, s, i, n],
            );
            return { isEditing: t, wrapperRef: n, handleCommit: i, ...r, onBlur: o };
        })({ value: p, onCommit: A }),
        v = !(0, tI.uJ)(x),
        j = (0, a.bG)([eb.A], () => eb.A.getErrors(m)),
        b = (0, ty.EC)(m),
        y = j.bio?.[0],
        E = b?.bio?.[0],
        S = l.useMemo(() => {
            let e;
            return ((e = Math.floor(Math.random() * tL.length)), tL[e]);
        }, []),
        N = g ? eH.intl.string(eH.t.yPJ9xr) : S.label();
    return !g || f
        ? (0, i.jsx)(t_, {
              ...I,
              className: u,
              preview: v ? (0, i.jsx)(tv.A, { userBio: x, setLineClamp: !1 }) : null,
              placeholder: N,
              editButtonAriaLabel: eH.intl.string(eH.t.lO3n7a),
              label: eH.intl.string(eH.t["YWo+Zd"]),
              emojiPickerIntention: tw.EmojiIntention.PROFILE,
              maxLength: h,
              error: y,
              warning: E,
          })
        : v
          ? (0, i.jsx)(tv.A, { userBio: x, setLineClamp: !1, textColor: "text-muted" })
          : null;
}
var tD = n(430626);
function tG(e) {
    let { currentUser: t, displayProfile: n, canEditInPlace: l } = e,
        { context: r } = (0, $.NJ)(),
        s = n?.bio,
        a = !(0, tI.uJ)(s),
        o = n?.guildId != null,
        d = o && J.Ay.canUsePremiumProfileCustomization(t),
        u = d ? eH.intl.string(eH.t.jVai8N) : eH.intl.string(eH.t.ZzAR2Y),
        c = (0, J.TW)(t) ? eH.intl.string(eH.t["5AFxuK"]) : eH.intl.string(eH.t.N6ixy8),
        g = l && d ? { icon: tA.NitroWheelIcon, tooltip: c } : void 0;
    return (l || a) && (!l || !o || a || d)
        ? (0, i.jsx)(tb, {
              heading: u,
              hideHeading: !l,
              headingIcon: g,
              children: l
                  ? (0, i.jsx)(tM, { displayProfile: n, className: tD.u })
                  : (0, i.jsx)(tv.A, { userBio: s, guildId: r?.guildId, setLineClamp: !1 }),
          })
        : null;
}
var tU = n(514042),
    tF = n(194261),
    tB = n(9578),
    tW = n(125369);
function tH(e) {
    let { termsOfServiceUrl: t, privacyPolicyUrl: n, sectionComponent: l = tn.A } = e;
    return null == t && null == n
        ? null
        : (0, i.jsx)(l, {
              heading: eH.intl.string(eH.t.l6DP2n),
              children: (0, i.jsxs)("div", {
                  className: tW.p_,
                  children: [
                      null != t && (0, i.jsx)(tV, { icon: tU.FileIcon, url: t, children: eH.intl.string(eH.t.s7STcY) }),
                      null != n && (0, i.jsx)(tV, { icon: tF.LockIcon, url: n, children: eH.intl.string(eH.t.kH3JR5) }),
                  ],
              }),
          });
}
function tV(e) {
    let { icon: t, url: n, children: l } = e;
    return (0, i.jsxs)(tB.A, {
        href: n,
        className: tW.SF,
        useDefaultUnderlineStyles: !1,
        trusted: !1,
        children: [
            (0, i.jsx)(t, { className: tW.wP, color: "currentColor", width: 20, height: 20, size: "custom" }),
            (0, i.jsx)(eJ.E, { variant: "body-sm/medium", color: "text-default", selectable: !0, children: l }),
        ],
    });
}
function tz(e) {
    let { userId: t } = e,
        n = (0, a.bG)([ee.A], () => ee.A.getUserProfile(t)?.application);
    return (0, i.jsx)(tH, {
        termsOfServiceUrl: n?.termsOfServiceUrl,
        privacyPolicyUrl: n?.privacyPolicyUrl,
        sectionComponent: tb,
    });
}
var tY = n(136969),
    tK = n(658575),
    tq = n(738676),
    tX = n(708645),
    tZ = n(771855),
    tJ = n(477782),
    t$ = n(100663),
    tQ = n(570314),
    t0 = n(200035),
    t1 = n(571077),
    t6 = n(603131),
    t2 = n(192308),
    t4 = n(534890),
    t3 = n(308528),
    t7 = n(993401);
function t8(e) {
    let { userId: t, onClose: n } = e,
        i = l.useCallback(() => {
            (t3.A.openPrivateChannel({ recipientIds: t }), n?.(), (0, t2.s7)());
        }, [t, n]);
    return { action: ti.pt.SEND_MESSAGE, icon: t4.ChatIcon, onClick: i, text: eH.intl.string(eH.t.zROXEV) };
}
function t5(e) {
    let { userId: t, onClose: n, variant: l = "primary", ...r } = e,
        s = t8({ userId: t, onClose: n });
    return (0, i.jsx)(t7.FD, { variant: l, ...s, ...r });
}
function t9(e) {
    let { userId: t, onClose: n, variant: l = "primary", ...r } = e,
        { text: s, ...a } = t8({ userId: t, onClose: n });
    return (0, i.jsx)(t7.q3, { tooltipText: s, "aria-label": s, variant: l, ...a, ...r });
}
var ne = n(666297),
    nt = n(34188),
    nn = n(969935);
function ni(e) {
    let { analyticsLocations: t, newestAnalyticsLocation: n } = (0, b.Ay)(),
        r = l.useCallback(() => {
            (0, nn.Cz)({ analyticsLocations: t, analyticsSource: n });
        }, [t, n]);
    return (0, i.jsx)(t7.q3, {
        action: "VISIT_SHOP",
        icon: nt.ShopIcon,
        tooltipText: eH.intl.string(eH.t.b2d0N0),
        onClick: r,
        ...e,
    });
}
var nl = n(508882),
    nr = n(102951);
function ns(e) {
    let { user: t, guildId: n, viewProfileItem: l } = e,
        { application: r, isVisible: s } = (0, tZ.A)(t),
        a = (0, tK.G)(r?.id ?? ""),
        o = null != r && !s && !a;
    return (0, i.jsxs)(i.Fragment, {
        children: [
            (0, i.jsx)(tQ.A, { user: t, variant: a ? "secondary" : "primary" }),
            (0, i.jsx)(t1.A, { user: t, guildId: n }),
            o
                ? (0, i.jsx)(t5, { userId: t.id, onClose: tY.A.popAll, variant: "secondary", autoFocus: !0 })
                : (0, i.jsx)(t9, { userId: t.id, onClose: tY.A.popAll, variant: "secondary" }),
            (0, i.jsx)(tq.kc, { user: t, guildId: n }),
            (0, i.jsx)(t0.A, { user: t, guildId: n, viewProfileItem: l }),
        ],
    });
}
function na(e) {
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
                  ? (0, i.jsx)(tJ.Dr, {
                        id: "view-main-profile",
                        label: eH.intl.string(eH.t.GISTta),
                        subtext: eH.intl.formatToPlainString(eH.t["mn/nW2"], {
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
                    : (0, i.jsx)(tJ.Dr, {
                          id: "view-server-profile",
                          label: eH.intl.string(eH.t.DisZzB),
                          subtext: eH.intl.formatToPlainString(eH.t["mn/nW2"], { displayName: X.Ay.getName(n, l, t) }),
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
        } = (0, nr.J)({ userId: t.id }),
        h = g.length > 0 || m || f;
    return t.isNonUserBot()
        ? (0, i.jsx)(t6.l, { user: t, viewProfileItem: c })
        : t.bot
          ? (0, i.jsx)(ns, { user: t, guildId: l, viewProfileItem: c })
          : o === P.eA$.BLOCKED
            ? null
            : t.id === n.id
              ? (0, i.jsxs)(i.Fragment, {
                    children: [
                        (0, i.jsx)(t5, { userId: t.id, variant: "primary", disabled: !0 }),
                        (0, i.jsx)(ni, {}),
                        (0, i.jsx)(ne.Zt, { user: t, guildId: l, viewProfileItem: c }),
                    ],
                })
              : o === P.eA$.PENDING_INCOMING
                ? (0, i.jsxs)(i.Fragment, {
                      children: [
                          (0, i.jsx)(t5, { userId: t.id, onClose: tY.A.popAll, autoFocus: !0 }),
                          (0, i.jsx)(tq.kc, { user: t, guildId: l }),
                          (0, i.jsx)(ne.Zt, { user: t, guildId: l }),
                      ],
                  })
                : o === P.eA$.FRIEND || o === P.eA$.PENDING_OUTGOING
                  ? (0, i.jsxs)(i.Fragment, {
                        children: [
                            (0, i.jsx)(t5, { userId: t.id, onClose: tY.A.popAll, autoFocus: !0 }),
                            (0, i.jsx)(nl.Ef, { user: t, relationshipType: o, analyticsLocation: u }),
                            (0, i.jsx)(tq.kc, { user: t, guildId: l }),
                            (0, i.jsx)(ne.Zt, { user: t, guildId: l, viewProfileItem: c }),
                        ],
                    })
                  : o === P.eA$.NONE && h
                    ? (0, i.jsxs)(i.Fragment, {
                          children: [
                              (0, i.jsx)(t5, { userId: t.id, onClose: tY.A.popAll, autoFocus: !0 }),
                              (0, i.jsx)(nl.ES, {
                                  user: t,
                                  analyticsLocation: u,
                                  gameFriends: g,
                                  tooltipPosition: "top",
                                  tooltipAlign: "center",
                                  hasIncomingPendingGameFriends: f,
                                  hasOutgoingPendingGameFriends: m,
                              }),
                              (0, i.jsx)(tq.kc, { user: t, guildId: l }),
                              (0, i.jsx)(ne.Zt, { user: t, guildId: l, viewProfileItem: c }),
                          ],
                      })
                    : (0, i.jsxs)(i.Fragment, {
                          children: [
                              (0, i.jsx)(nl.cO, {
                                  variant: "primary",
                                  userId: t.id,
                                  analyticsLocation: u,
                                  autoFocus: !0,
                              }),
                              (0, i.jsx)(t9, { userId: t.id, onClose: tY.A.popAll, variant: "secondary" }),
                              (0, i.jsx)(tq.kc, { user: t, guildId: l }),
                              (0, i.jsx)(ne.Zt, { user: t, guildId: l, viewProfileItem: c }),
                          ],
                      });
}
function no(e) {
    return e.user.id === e.currentUser.id || e.relationshipType === P.eA$.BLOCKED
        ? (0, i.jsx)(na, { ...e })
        : (0, i.jsx)(tX.ZQ, {
              user: e.user,
              guildId: e.guildId,
              location: "FullProfileShopThisLook",
              children: (0, i.jsx)(tq.vy, { user: e.user, guildId: e.guildId, children: (0, i.jsx)(na, { ...e }) }),
          });
}
var nd = n(463156),
    nu = n(866665),
    nc = n(28863),
    ng = n(509434),
    nm = n(307301),
    nf = n(149468),
    nh = n(522978),
    np = n(129230),
    nx = n(486020),
    nA = n(889558),
    nI = n(783419);
let nv = "User Profile Modal V2";
function nj(e) {
    let t = eo.A.get(e);
    ((0, nh.A)({ platformType: t.type, location: nv }),
        np.default.track(P.HAw.ACCOUNT_LINK_STEP, {
            previous_step: nv,
            current_step: "desktop oauth",
            platform_type: t.type,
        }));
}
function nb() {
    S.h.dispatch({ type: "CONNECTIONS_GRID_MODAL_SHOW", onComplete: nj, stackingBehavior: "stack" });
}
function ny(e) {
    let { account: t, locale: n, userId: l } = e,
        r = t.metadata ?? {},
        s = (0, ei.An)(r[nI.pK.CREATED_AT], n),
        a = eo.A.get((0, eg.ML)(t.type));
    return (0, i.jsx)(nE, {
        renderAccountName: function () {
            let e = a?.getPlatformUserUrl?.(t);
            return null == e
                ? (0, i.jsx)(nu.m, {
                      overflowOnly: !0,
                      text: t.name,
                      children: (0, i.jsx)(eJ.E, { variant: "body-sm/normal", className: th.GW, children: t.name }),
                  })
                : (0, i.jsx)(nc.Anchor, {
                      href: e,
                      className: th.Y2,
                      useDefaultUnderlineStyles: !1,
                      "aria-label":
                          a?.name != null
                              ? `${a.name}, ${t.name}, ${eH.intl.string(eH.t.q5jLJB)}`
                              : `${t.name}, ${eH.intl.string(eH.t.q5jLJB)}`,
                      onClick: (n) => {
                          ((0, nf.zV)(P.HAw.CONNECTED_ACCOUNT_VIEWED, { platform_type: t.type, other_user_id: l }),
                              (0, nA.h)({ href: e, trusted: a?.type !== P.fg2.DOMAIN }, n));
                      },
                      children: (0, i.jsxs)("div", {
                          className: th.vi,
                          children: [
                              (0, i.jsx)(nu.m, {
                                  overflowOnly: !0,
                                  text: t.name,
                                  children: (0, i.jsx)(eJ.E, {
                                      variant: "body-sm/normal",
                                      className: th.GW,
                                      children: t.name,
                                  }),
                              }),
                              (0, i.jsx)(ng.LinkExternalSmallIcon, {
                                  size: "xs",
                                  color: "currentColor",
                                  className: th.wP,
                              }),
                          ],
                      }),
                  });
        },
        renderMetadata: function () {
            return t.type === P.fg2.REDDIT
                ? (0, td.xE)(r)
                : t.type === P.fg2.STEAM
                  ? (0, td.dy)(r)
                  : t.type === P.fg2.LETTERBOXD
                    ? (0, td.uq)(r)
                    : t.type === P.fg2.BLUESKY || t.type === P.fg2.MASTODON || t.type === P.fg2.TWITTER
                      ? (0, td.ED)(r)
                      : t.type === P.fg2.PAYPAL
                        ? (0, td.gZ)(r)
                        : t.type === P.fg2.EBAY
                          ? (0, td.ub)(r)
                          : t.type === P.fg2.TIKTOK
                            ? (0, td.HU)(r)
                            : null;
        },
        platformIcon: a?.icon.lightPNG,
        platformName: a?.name,
        createdAtDate: s,
    });
}
function nC(e) {
    let { identityWithApplication: t } = e,
        { identity: n, application: l } = t;
    if (null == n.profile || null == n.profile.username || null == l) return null;
    let r = nx.Ay.getApplicationIconURL({ id: l.id, icon: l.icon });
    return (0, i.jsx)(nE, {
        renderAccountName: function () {
            return (0, i.jsx)(nu.m, {
                overflowOnly: !0,
                text: n.profile.username,
                children: (0, i.jsx)(eJ.E, {
                    variant: "body-sm/normal",
                    className: th.GW,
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
function nE(e) {
    let {
        renderAccountName: t,
        renderMetadata: n,
        platformName: l,
        platformIcon: r,
        createdAtDate: a,
        applyIconBorderRadius: o = !1,
    } = e;
    return (0, i.jsxs)("li", {
        className: th.FI,
        children: [
            (0, i.jsx)(nu.m, {
                __unsupportedReactNodeAsText: l,
                children: (0, i.jsx)("div", {
                    className: th.k_,
                    children: (0, i.jsx)("img", {
                        alt: eH.intl.formatToPlainString(eH.t.rtm15P, { name: l }),
                        className: s()(th.tV, o ? th.sN : null),
                        src: r,
                    }),
                }),
            }),
            (0, i.jsxs)("div", {
                className: th.Hd,
                children: [
                    (0, i.jsxs)("div", {
                        children: [
                            t(),
                            null != a &&
                                (0, i.jsx)(eJ.E, {
                                    variant: "body-xs/normal",
                                    children: eH.intl.format(eH.t["9rfonh"], { date: a }),
                                }),
                        ],
                    }),
                    (0, i.jsx)("div", { className: th.yu, children: n() }),
                ],
            }),
        ],
    });
}
function nS(e) {
    let { connections: t, applicationIdentities: n, userId: l, allowEditing: r, className: o } = e,
        d = (0, a.bG)([el.default], () => el.default.locale);
    if (!r && 0 === t.length && 0 === n.length) return null;
    let u = t.length > 0 || n.length > 0;
    return (0, i.jsxs)("div", {
        className: s()(th.kL, o),
        children: [
            u &&
                (0, i.jsxs)("ul", {
                    className: th.V,
                    children: [
                        t.map((e) => (0, i.jsx)(ny, { account: e, userId: l, locale: d }, `${e.type}:${e.id}`)),
                        n?.map((e) => (0, i.jsx)(nC, { identityWithApplication: e }, e.identity.application_id)),
                    ],
                }),
            r &&
                (0, i.jsxs)(ta.D, {
                    className: th.qG,
                    onClick: nb,
                    children: [
                        (0, i.jsx)(nm.PlusSmallIcon, { size: "sm", color: "currentColor" }),
                        (0, i.jsx)(eJ.E, {
                            variant: "body-xs/medium",
                            color: "none",
                            children: eH.intl.string(eH.t.syl6HS),
                        }),
                    ],
                }),
        ],
    });
}
var nN = n(193885),
    nk = n(408278),
    nP = n(23722);
let nT = { id: "default" },
    nO = l.createContext(null),
    nR = l.createContext(null);
function n_(e) {
    let { children: t } = e,
        [n, r] = l.useState(nT),
        [s, o] = l.useState(null),
        d = (0, nP.A)((e) => {
            r(e);
        }),
        u = l.useCallback(() => {
            r(nT);
        }, []),
        c = (0, a.bG)([C.default], () => J.Ay.canUsePremiumProfileCustomization(C.default.getCurrentUser())),
        g = c ? nT : n,
        m = !c && s?.id === "premiumTryItOut",
        f = l.useCallback(() => {
            o(g);
        }, [g]),
        h = l.useMemo(
            () => ({ selectedPanel: g, readyPanel: s, handlePanelTransitionComplete: f, navigate: d, goBack: u }),
            [g, s, f, d, u],
        );
    return (0, i.jsx)(nR.Provider, { value: m, children: (0, i.jsx)(nO.Provider, { value: h, children: t }) });
}
function nL() {
    let e = l.useContext(nR);
    if (null == e)
        throw Error(
            "useIsUserProfileModalV2PremiumTryItOut must be used within UserProfileModalV2EditingPanelNavigationProvider",
        );
    return e;
}
function nw() {
    let {
        selectedPanel: e,
        readyPanel: t,
        handlePanelTransitionComplete: n,
        navigate: i,
        goBack: r,
    } = (function () {
        let e = l.useContext(nO);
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
var nM = n(789645),
    nD = n(534514),
    nG = n(805251),
    nU = n(821609),
    nF = n(39623),
    nB = n(890377),
    nW = n(517461),
    nH = n(609425),
    nV = n(145359),
    nz = n(804661),
    nY = n(465794),
    nK = n(468450),
    nq = n(462887),
    nX = n(765178),
    nZ = n(736653),
    nJ = n(461797),
    n$ = n(469054),
    nQ = n(601298),
    n0 = n(207803);
function n1() {
    let e = (0, nZ.Ay)(),
        t = (0, nq.q)(e),
        n = l.useCallback(
            (e) => {
                let n = (0, nJ.Wt)(e);
                (0, n0.w5)({
                    banner: (0, nQ.X)({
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
            eb.A.hasTryItOutChanges() || n((0, nJ.B$)());
        }, [n]),
        l.useCallback(() => {
            let e = eb.A.getTryItOutChanges().tryItOutLastPreset,
                t = (0, nJ.B$)(e),
                i = (0, nJ.Wt)(t);
            (np.default.track(P.HAw.TRY_IT_OUT_PRESET_SHUFFLED, { preset: t }),
                n(t),
                nX.O.announce(eH.intl.formatToPlainString(eH.t.M2Hj9s, { presetName: i.getName() })));
        }, [n])
    );
}
var n6 = n(487233),
    n2 = n(999618),
    n4 = n(317097),
    n3 = n(602853),
    n7 = n(265872),
    n8 = n(508274),
    n5 = n(654107),
    n9 = n(930349);
function ie(e) {
    let { user: t, disabled: n = !1 } = e,
        r = l.useRef(null),
        s = (0, n3.r)(p.A.unsafe_rawColors.PRIMARY_530).hex(),
        o = (0, n5.rh)(t.getAvatarURL(null, 80), s, !1),
        { pendingAccentColor: d, savedAccentColor: u } = (0, a.cf)([eb.A, ee.A], () => ({
            pendingAccentColor: eb.A.getPendingChanges().pendingAccentColor,
            savedAccentColor: ee.A.getUserProfile(t.id)?.accentColor,
        })),
        c = d ?? u ?? (0, n4.LX)(o[0] ?? s),
        g = l.useCallback((e) => (0, tC.p)({ accentColor: e }), []);
    return (0, i.jsx)(n7.Y, {
        targetElementRef: r,
        renderPopout: (e) => (0, i.jsx)(n8.VN, { ...e, value: c, onChange: g, suggestedColors: o, showEyeDropper: !0 }),
        children: (e) =>
            (0, i.jsx)(n9.A, {
                ...e,
                variant: "bar",
                buttonRef: r,
                disabled: n,
                fieldA11yLabel: eH.intl.string(eH.t["/X3fkf"]),
                editButtonA11yLabel: eH.intl.string(eH.t.kRMJ1v),
                currentValueA11yLabel: (0, n4.Hl)(c),
                showOverlayOnHover: !0,
                renderPreview: () =>
                    (0, i.jsx)("div", { style: { width: "100%", height: "100%", backgroundColor: (0, n4.Hl)(c) } }),
            }),
    });
}
var it = n(841183),
    ii = n(450373),
    il = n(317139);
function ir(e) {
    let { backgroundColor: t } = e;
    return (0, i.jsx)("div", { className: il.o, style: { backgroundColor: t } });
}
function is(e) {
    let { src: t, imageDescription: n } = e;
    return (0, i.jsx)("img", { src: t, alt: n ?? "", className: il._ });
}
function ia(e) {
    let { displayProfile: t, bannerChange: n, shouldAnimate: l, imageDescription: r } = e,
        s = (0, n3.r)(p.A.unsafe_rawColors.PRIMARY_800).hex(),
        a = t?.primaryColor ?? (0, n4.LX)(s),
        { hex: o } = (0, ii.A)(a),
        d = t?.getPreviewBanner(n, l, 296) ?? void 0;
    return null != d ? (0, i.jsx)(is, { src: d, imageDescription: r }) : (0, i.jsx)(ir, { backgroundColor: o });
}
function io(e) {
    let {
        displayProfile: t,
        bannerChange: n,
        fieldA11yLabel: l = eH.intl.string(eH.t.yiRnNO),
        imageDescription: r,
        ...s
    } = e;
    return (0, i.jsx)(n9.A, {
        ...s,
        fieldA11yLabel: l,
        editButtonA11yLabel: eH.intl.string(eH.t["W86r+Q"]),
        showOverlayOnHover: !0,
        renderPreview: (e) =>
            (0, i.jsx)(ia, { displayProfile: t, bannerChange: n, shouldAnimate: e, imageDescription: r }),
    });
}
var id = n(569059);
function iu(e) {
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
                currentValueA11yLabel: (0, it.ID)(i, r),
                currentProfileBanner: r,
                hasMainProfileFallback: s && null != l,
            };
        })(t, n),
        f = (0, ev.Ac)(d, g)
            ? {
                  onClick: () => (0, nK.rM)(null, g, (e) => (0, tC.p)({ guildId: n ?? void 0, banner: e })),
                  type: m ? "reset" : "remove",
                  accessibleLabel: eH.intl.string(m ? eH.t.jHlJNS : eH.t.tT9n7D),
              }
            : void 0,
        h = (0, id.P)({ guildId: n, returnRef: a });
    return (0, i.jsx)(io, {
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
var ic = n(259065),
    ig = n(922301),
    im = n(16371),
    ih = n(523312);
let ip = "heading-xl/semibold";
function ix(e) {
    let { displayName: t, displayNameStyles: n, shouldAnimate: l = !1 } = e;
    return (0, i.jsx)("div", {
        "aria-hidden": !0,
        className: s()(ih.MC, { [ih.Xn]: null != n }),
        children:
            null != n
                ? (0, i.jsx)(eJ.E, {
                      variant: ip,
                      children: (0, i.jsx)(im.A, {
                          userName: t,
                          displayNameStyles: n,
                          effectDisplayType: l ? ig.G.ANIMATED : ig.G.STATIC,
                          shouldWrap: !1,
                          inProfile: !0,
                          loop: !0,
                      }),
                  })
                : (0, i.jsx)(eJ.E, { variant: ip, className: ih.kr, children: t }),
    });
}
function iA(e) {
    let {
        displayName: t,
        displayNameStyles: n,
        fieldA11yLabel: l = eH.intl.string(eH.t.vKBV4A),
        shouldAlwaysAnimate: r = !1,
        ...s
    } = e;
    return (0, i.jsx)(n9.A, {
        ...s,
        fieldA11yLabel: l,
        editButtonA11yLabel: eH.intl.string(eH.t.lsjENp),
        renderPreview: (e) => (0, i.jsx)(ix, { displayNameStyles: n, displayName: t, shouldAnimate: r || e }),
    });
}
function iI(e) {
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
                      onClick: () => (0, tC.p)({ guildId: n ?? void 0, displayNameStyles: null }),
                      type: j ? "reset" : "remove",
                      accessibleLabel: eH.intl.string(j ? eH.t.en3ogK : eH.t["Wqmi/h"]),
                  }
                : void 0,
        k = l.useCallback(() => {
            (o?.(), (0, ic.L)({ analyticsLocations: d, guildId: n ?? void 0, stackingBehavior: "stack" }));
        }, [d, n, o]);
    return (0, i.jsx)(iA, {
        affordance: (!v && (I || null != A)) || j ? N : "add",
        variant: "bar",
        onClick: k,
        currentValueA11yLabel: (0, it.I9)(y),
        "aria-haspopup": "dialog",
        errorMessageId: s,
        displayName: E,
        displayNameStyles: y,
        disabled: r,
    });
}
var iv = n(450232),
    ij = n(89851);
function ib(e) {
    let { heading: t, description: n, children: l, disabled: r = !1, showNitroIcon: a = !1, badge: o } = e;
    return (0, i.jsxs)("div", {
        className: ij.Os,
        children: [
            (0, i.jsxs)("div", {
                className: s()(ij.Pf, { [ij.r9]: r }),
                children: [
                    (0, i.jsx)(nD.D, {
                        className: ij.DV,
                        variant: "body-sm/medium",
                        color: "currentColor",
                        children: t,
                    }),
                    a && (0, i.jsx)(iv.A, { className: ij.IX, size: "xs", color: "inherit", disabled: r }),
                    null != o && (0, i.jsx)("span", { className: ij.ot, children: o }),
                    null != n && (0, i.jsx)(eJ.E, { variant: "body-xs/normal", color: "text-subtle", children: n }),
                ],
            }),
            l,
        ],
    });
}
function iy(e) {
    let { id: t, message: n } = e;
    return null == n
        ? null
        : (0, i.jsxs)("div", {
              className: ij.gJ,
              role: "alert",
              children: [
                  (0, i.jsx)(g.CircleErrorIcon, { size: "xs", color: p.A.colors.TEXT_FEEDBACK_CRITICAL }),
                  (0, i.jsx)(eJ.E, { variant: "body-xs/normal", color: "text-feedback-critical", id: t, children: n }),
              ],
          });
}
var iC = n(897661),
    iE = n(332560),
    iS = n(659373),
    iN = n(506988),
    ik = n(211824);
function iP(e) {
    let { user: t, disabled: r, onOpen: s } = e;
    (0, iE.UF)(iN.uF.DISPLAY_NAME_STYLES_SETTINGS, iE.rl.NON_NITRO_CARD, !0);
    let a = (0, iC.b)(t),
        { isApplied: o, removeCampaignDisplayNameStyle: d } = (0, iS.K)(t),
        u = o ? ik.AA : null,
        c = l.useCallback(() => {
            (s?.(),
                (0, t2.mM)(
                    async () => {
                        let { default: e } = await Promise.all([
                            n.e(249169),
                            n.e(317446),
                            n.e(71866),
                            n.e(587882),
                            n.e(891473),
                            n.e(411938),
                            n.e(198496),
                            n.e(77413),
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
                            n.e(10234),
                            n.e(274461),
                            n.e(270520),
                            n.e(384054),
                            n.e(731841),
                            n.e(544242),
                            n.e(616090),
                            n.e(796662),
                            n.e(34494),
                            n.e(816348),
                            n.e(331764),
                            n.e(957643),
                            n.e(301815),
                            n.e(713398),
                            n.e(10985),
                            n.e(171206),
                            n.e(828178),
                            n.e(45036),
                            n.e(974119),
                            n.e(109383),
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
                            n.e(377016),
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
                            n.e(980925),
                            n.e(631358),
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
                            n.e(423775),
                            n.e(704727),
                            n.e(374916),
                            n.e(214285),
                            n.e(248330),
                            n.e(373004),
                            n.e(803332),
                            n.e(862490),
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
                            n.e(667092),
                            n.e(296244),
                            n.e(709657),
                            n.e(859991),
                            n.e(709371),
                            n.e(599719),
                            n.e(987478),
                            n.e(858337),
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
                            n.e(830221),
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
                            n.e(797618),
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
    return (0, i.jsx)(iA, {
        affordance: o ? { onClick: d, type: "remove", accessibleLabel: eH.intl.string(eH.t["Wqmi/h"]) } : void 0,
        variant: "bar",
        onClick: c,
        currentValueA11yLabel: (0, it.I9)(u),
        "aria-haspopup": "dialog",
        displayName: a,
        displayNameStyles: u,
        disabled: r,
    });
}
var iT = n(887988),
    iO = n(366010),
    iR = n(674658),
    i_ = n(617061),
    iL = n(203632),
    iw = n(536572);
let iM = new Set(),
    iD = 0;
var iG = n(993408),
    iU = n(841702),
    iF = n(515718),
    iB = n(94039);
function iW(e) {
    "" !== e.thumbnailPreviewSrc && (0, iF.NN)(e.thumbnailPreviewSrc).catch(() => {});
}
var iH = n(599752),
    iV = n(249360);
let iz =
        "https://cdn.discordapp.com/assets/content/6ccc97f30d0e11f23e116bb2534831ca573533a9dd726f5859ae527e82cdf37a.png",
    iY =
        "https://cdn.discordapp.com/assets/content/82b9aaf680c9ca85c8e9cdb51056df7d33d865e18e645393934b76c03b944611.png";
function iK(e) {
    let { effect: t, shouldAnimate: n, isEmpty: r, hasMainProfileFallback: a, disabled: o } = e,
        d = (0, nZ.Ay)(),
        u = (0, iO.M)(d) ? iz : iY,
        c = (function (e) {
            let { enabled: t, isInteracting: n } = e,
                { categories: i, purchases: r } = (0, iU.Ay)({ stalePurchasesOK: !0, skipFetch: !t }),
                s = l.useMemo(() => (0, iG.wo)(r, i), [r, i]),
                a = (0, iB.A)({ enabled: t, isInteracting: n, items: s, preload: iW });
            return null != a ? { skuId: a.skuId } : null;
        })({ enabled: r && !a && !o, isInteracting: n }),
        g = null != c,
        m = g ? c : t;
    return (
        l.useEffect(() => {
            n && ((iD += 1), iM.forEach((e) => e()));
        }, [n]),
        (0, i.jsxs)("div", {
            className: iH.ti,
            children: [
                (0, i.jsx)("img", { src: u, alt: "", className: iH.QQ }),
                m?.skuId != null &&
                    (0, i.jsx)("div", {
                        className: s()(iH.yY, { [iV.O]: g }),
                        "aria-hidden": g,
                        children: (0, i.jsx)(O.A, {
                            skuId: m.skuId,
                            autoPlay: !1,
                            resetOnHover: !0,
                            restartMethod: iL.HL.FromStart,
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
function iq(e) {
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
        { product: I } = (0, iR.q)(A?.skuId),
        v = h ? null != f : null != m,
        j =
            null != A && v
                ? {
                      onClick: () => (0, tC.p)({ guildId: n ?? void 0, profileEffect: null }),
                      type: x ? "reset" : "remove",
                      accessibleLabel: eH.intl.string(x ? eH.t["SQy/Po"] : eH.t.uMuafO),
                  }
                : void 0,
        y = l.useCallback(() => {
            (0, i_.W)({ analyticsLocations: d, guild: c ?? void 0, stackingBehavior: "stack", returnRef: o });
        }, [d, c]);
    return (0, i.jsx)(n9.A, {
        buttonRef: o,
        affordance: p && !x ? "add" : j,
        variant: s,
        onClick: y,
        fieldA11yLabel: eH.intl.string(eH.t.wR5wOo),
        editButtonA11yLabel: eH.intl.string(eH.t["/6nv6N"]),
        currentValueA11yLabel: (function (e) {
            let { profileEffectPreview: t, productName: n, hasPendingSelection: i } = e;
            return null == t
                ? eH.intl.string(eH.t["3Xph0/"])
                : null != n && "" !== n
                  ? n
                  : eH.intl.string(i ? eH.t["1M4m8w"] : eH.t["+Du7ua"]);
        })({ profileEffectPreview: A, productName: (0, iw.VG)(I), hasPendingSelection: null != f }),
        "aria-haspopup": "dialog",
        disabled: r,
        renderPreview: (e) =>
            (0, i.jsx)(iK, { effect: A, shouldAnimate: e, isEmpty: p, hasMainProfileFallback: x, disabled: r }),
    });
}
var iX = n(163697),
    iZ = n(515727),
    iJ = n(746002);
function i$(e) {
    e.layers
        .filter((e) => !0 !== e.responsive)
        .forEach((t) => {
            let n = (0, iJ.getCollectiblesItemAssetUrl)({
                skuId: e.skuId,
                assetFormat: iJ.CollectiblesItemAssetFormat.STATIC,
                assetId: t.id,
            });
            null != n && (0, iF.NN)(n).catch(() => {});
        });
}
var iQ = n(715196);
function i0(e) {
    let { responsive: t } = e;
    return !0 !== t;
}
function i1(e) {
    let { profileFramePreview: t, isEmpty: n, hasMainProfileFallback: r, isInteracting: a, disabled: o } = e,
        d = (0, nZ.Ay)(),
        u = (0, iO.M)(d) ? iz : iY,
        c = (0, _.A)(t?.skuId),
        g = (function (e) {
            let { enabled: t, isInteracting: n } = e,
                { categories: i, purchases: r } = (0, iU.Ay)({ stalePurchasesOK: !0, skipFetch: !t }),
                s = l.useMemo(() => (0, iG.MG)(r, i), [r, i]);
            return (0, iB.A)({ enabled: t, isInteracting: n, items: s, preload: i$ });
        })({ enabled: n && !r && !o, isInteracting: a }),
        m = null != g,
        f = m ? g : c,
        { profileFrameStyle: h, profileFrameClassName: p } =
            null != f ? (0, iX.i)(f) : { profileFrameStyle: void 0, profileFrameClassName: void 0 };
    return (0, i.jsxs)(i.Fragment, {
        children: [
            null != f &&
                (0, i.jsx)("div", {
                    className: s()(iQ.hm, p, { [iV.O]: m }),
                    style: h,
                    "aria-hidden": m,
                    children: (0, i.jsx)(w.A, { frame: f, filterLayer: i0, isPreview: !0 }),
                }),
            (0, i.jsx)("div", {
                className: s()(iQ.ti, { [iQ.yT]: null == f }),
                children: (0, i.jsx)("img", { src: u, alt: "", className: iQ.QQ, draggable: !1 }),
            }),
        ],
    });
}
function i6(e) {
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
        { product: A } = (0, iR.q)(x?.skuId),
        I = f ? null != m : null != g,
        v =
            null != x && I
                ? {
                      onClick: () => (0, tC.p)({ guildId: n ?? void 0, profileFrame: null }),
                      type: p ? "reset" : "remove",
                      accessibleLabel: eH.intl.string(p ? eH.t.j6hZyM : eH.t.nQBruk),
                  }
                : void 0,
        j = l.useCallback(() => {
            (0, iZ.w)({ analyticsLocations: o, guild: u ?? void 0, stackingBehavior: "stack", returnRef: s });
        }, [o, u]);
    return (0, i.jsx)(n9.A, {
        buttonRef: s,
        affordance: h && !p ? "add" : v,
        variant: "square",
        onClick: j,
        fieldA11yLabel: eH.intl.string(eH.t.GWrZOd),
        editButtonA11yLabel: eH.intl.string(eH.t["oTSa/q"]),
        currentValueA11yLabel: (function (e) {
            let { profileFramePreview: t, productName: n, hasPendingSelection: i } = e;
            return null == t
                ? eH.intl.string(eH.t["3Xph0/"])
                : null != n && "" !== n
                  ? n
                  : eH.intl.string(i ? eH.t.yFeGB5 : eH.t["2kAxKM"]);
        })({ profileFramePreview: x, productName: (0, iw.VG)(A), hasPendingSelection: null != m }),
        "aria-haspopup": "dialog",
        disabled: r,
        renderPreview: (e) =>
            (0, i.jsx)(i1, {
                profileFramePreview: x,
                isEmpty: h,
                hasMainProfileFallback: p,
                isInteracting: e,
                disabled: r,
            }),
    });
}
var i2 = n(684732),
    i4 = n(498596),
    i3 = n(871524);
function i7(e) {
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
function i5(e) {
    let { color: t, disabled: n, onClick: r, buttonRef: s, ...a } = e,
        o = l.useRef(null);
    return (0, i.jsx)(ta.D, {
        ...a,
        innerRef: s ?? o,
        className: i3.Dh,
        onClick: n ? void 0 : r,
        "aria-disabled": n,
        tabIndex: n ? -1 : 0,
        children: (0, i.jsx)(i8, { color: t }),
    });
}
function i9(e) {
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
    return (0, i.jsx)(n7.Y, {
        targetElementRef: c,
        shouldShow: a,
        onRequestOpen: o,
        onRequestClose: d,
        renderPopout: (e) => (0, i.jsx)(n8.VN, { ...e, value: t, onChange: u, suggestedColors: r, showEyeDropper: !0 }),
        children: (e) => {
            let { onClick: r, ...a } = e;
            return (0, i.jsx)(i5, {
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
function le(e) {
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
    return (0, i.jsxs)(n9.Y, {
        fieldA11yLabel: t,
        variant: c,
        disabled: d,
        deleteButton: b,
        children: [
            (0, i.jsx)(m.A, { id: v, children: eH.intl.formatToPlainString(eH.t.v4X2kc, { colorHex: A }) }),
            (0, i.jsx)(m.A, { id: j, children: eH.intl.formatToPlainString(eH.t.I0tmru, { colorHex: I }) }),
            (0, i.jsxs)(i7, {
                primaryColor: n,
                secondaryColor: r,
                children: [
                    (0, i.jsx)(i9, {
                        color: n,
                        ariaLabel: eH.intl.string(eH.t["1PvTpO"]),
                        ariaDescribedBy: v,
                        suggestedColors: o,
                        onSelect: s,
                        disabled: d,
                        isOpen: "theme-primary" === f,
                        onRequestOpen: () => h("theme-primary"),
                        onRequestClose: () => h(null),
                        buttonRef: p,
                    }),
                    (0, i.jsx)(i9, {
                        color: r,
                        ariaLabel: eH.intl.string(eH.t.stG76C),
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
function lt(e) {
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
        h = (0, n3.r)(p.A.unsafe_rawColors.PRIMARY_530).hex(),
        x = null != g ? g : t.getAvatarURL(n ?? void 0, 80),
        A = (0, n5.rh)(x, h, !1),
        I = l.useCallback(
            (e) => {
                (0, tC.p)({ guildId: n ?? void 0, themeColors: e });
            },
            [n],
        ),
        v =
            null != n && (0, i2.l)(d, o)
                ? {
                      onClick: () => (0, tC.p)({ guildId: n, themeColors: [null, null] }),
                      type: "reset",
                      accessibleLabel: eH.intl.string(eH.t["L+GmoR"]),
                  }
                : void 0;
    return null == m || null == f
        ? null
        : (0, i.jsx)(le, {
              fieldA11yLabel: eH.intl.string(eH.t.DMeO2X),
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
var ln = n(629985);
function li(e) {
    let { children: t, hasGradientBackground: n = !1 } = e;
    return (0, i.jsx)(f.F, { children: (0, i.jsx)("div", { className: s()(ln.k, { [ln.V]: n }), children: t }) });
}
var ll = n(516521),
    lr = n(424290);
function ls(e) {
    let { children: t } = e;
    return (0, i.jsx)(ll.zC, { className: lr.X, children: (0, i.jsx)("div", { className: lr.Q, children: t }) });
}
var la = n(77528),
    lo = n(811611),
    ld = n(976860),
    lu = n(38145);
function lc() {
    return l.useCallback(() => {
        ((0, ld.pX)(P.BVt.NITRO_HOME), (0, lu.M)());
    }, []);
}
var lg = n(423814),
    lm = n(511484),
    lf = n(682901);
function lh(e) {
    let t = (0, a.bG)([C.default], () => J.Ay.isPremium(C.default.getCurrentUser())),
        n = (0, lg.O)();
    return t
        ? eH.intl.string(eH.t.AfRWI8)
        : (0, lm.U9)(n, lf.pe.TIER_2) && n?.discount.amount != null
          ? eH.intl.formatToPlainString(eH.t.bkQ4bH, { percent: n?.discount.amount })
          : e;
}
var lp = n(155053);
function lx() {
    let e = (0, la.V)();
    return e?.subscriptionTrial?.skuId === lf.pe.TIER_2 ? e : null;
}
function lA() {
    let e = lh(eH.intl.string(eH.t.pj0XBN));
    return (0, i.jsx)(nY.A, { subscriptionTier: lf.pe.TIER_2, buttonTextOverride: e, size: "sm", fullWidth: !0 });
}
function lI(e) {
    let { trialOffer: t, onSubscribeClick: n, onSubscribeSuccess: l, onSubscribeClose: r } = e,
        s = lc(),
        a = (0, J.FY)({
            intervalType: t.subscriptionTrial?.interval,
            intervalCount: t.subscriptionTrial?.intervalCount,
        }),
        o = (0, lo.ux)(t.expiresAt?.toISOString());
    return (0, i.jsxs)("div", {
        className: lp.nH,
        children: [
            (0, i.jsxs)("div", {
                className: lp.qf,
                children: [
                    (0, i.jsx)(m.A, { children: (0, i.jsx)(f.H, { children: eH.intl.string(eH.t.IBYG5U) }) }),
                    (0, i.jsx)("div", {
                        "aria-hidden": "true",
                        children: (0, i.jsx)(nG.E, { type: "free_trial", variant: "expressive" }),
                    }),
                ],
            }),
            (0, i.jsx)(eJ.E, {
                variant: "body-sm/medium",
                color: "text-default",
                children: eH.intl.format(eH.t["fF+cgd"], { onClick: s }),
            }),
            (0, i.jsx)(nY.A, {
                subscriptionTier: lf.pe.TIER_2,
                buttonTextOverride: a,
                onClick: n,
                onSubscribeModalClose: (e) => {
                    (e && l?.(), r?.());
                },
                size: "sm",
                fullWidth: !0,
            }),
            null != o &&
                (0, i.jsx)(eJ.E, { variant: "body-xs/normal", color: "text-muted", className: lp.u8, children: o }),
        ],
    });
}
function lv() {
    let e = lx();
    return null == e ? (0, i.jsx)(lA, {}) : (0, i.jsx)(lI, { trialOffer: e });
}
var lj = n(55619),
    lb = n(848717);
function ly() {
    return (0, i.jsxs)("div", {
        className: lb.k,
        children: [
            (0, i.jsx)(eJ.E, {
                variant: "body-sm/medium",
                color: "text-strong",
                children: eH.intl.string(eH.t.JFY17v),
            }),
            (0, i.jsx)(nU.$, {
                fullWidth: !0,
                variant: "secondary",
                size: "md",
                text: eH.intl.string(eH.t.R9GHya),
                onClick: function () {
                    return lj.A.setEnabled(!1);
                },
            }),
        ],
    });
}
var lC = n(342866),
    lE = n(968475);
function lS(e) {
    let { user: t, ...n } = e,
        { pendingAvatar: l, tryItOutAvatar: r } = (0, a.cf)([eb.A], () => ({
            pendingAvatar: eb.A.getPendingChanges().pendingAvatar,
            tryItOutAvatar: eb.A.getTryItOutChanges().tryItOutAvatar,
        })),
        s = void 0 !== r ? r : l;
    return (0, i.jsx)(lC.A, {
        ...n,
        fieldA11yLabel: eH.intl.string(eH.t["nP3V/U"]),
        variant: "full-height-bar",
        userId: t.id,
        avatarChange: s,
        currentValueA11yLabel: (0, it.Fk)(s, t.avatar),
        imageInteractingClassName: null == r ? lE.$T : void 0,
    });
}
function lN(e) {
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
                      return eH.intl.formatToPlainString(eH.t.OIhEjF, { truncatedText: n });
                  })(u)
                : (0, it.ID)(d, o);
    return (0, i.jsx)(io, {
        ...n,
        fieldA11yLabel: eH.intl.string(eH.t["1SrATP"]),
        currentValueA11yLabel: c,
        imageDescription: u,
        variant: "full-height-bar",
        displayProfile: l,
        bannerChange: d,
    });
}
function lk(e) {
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
    return (0, i.jsx)(iA, {
        ...n,
        fieldA11yLabel: eH.intl.string(eH.t["3XtTTE"]),
        variant: "bar",
        displayNameStyles: d,
        displayName: u,
        currentValueA11yLabel: (0, it.I9)(d),
        shouldAlwaysAnimate: null == r,
    });
}
function lP(e) {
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
function lT(e) {
    let { user: t, initialOpenPopout: n } = e,
        { primaryColor: r, secondaryColor: s, pendingAvatarSrc: a, tryItOutThemeColors: o } = lP(t),
        d = (0, n3.r)(p.A.unsafe_rawColors.PRIMARY_530).hex(),
        u = null != a ? a : t.getAvatarURL(void 0, 80),
        c = (0, n5.rh)(u, d, !1),
        g = l.useCallback((e) => {
            (0, n0.a)(e);
        }, []);
    return null == r || null == s
        ? null
        : (0, i.jsx)(le, {
              fieldA11yLabel: eH.intl.string(eH.t["/WsW/1"]),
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
function lO(e) {
    let { user: t, onClickPrimary: n, onClickSecondary: r } = e,
        { primaryColor: s, secondaryColor: a } = lP(t),
        o = l.useId(),
        d = l.useId();
    if (null == s || null == a) return null;
    let u = (0, n4.Hl)(s),
        c = (0, n4.Hl)(a);
    return (0, i.jsxs)(n9.Y, {
        fieldA11yLabel: eH.intl.string(eH.t["/WsW/1"]),
        variant: "full-height-bar",
        children: [
            (0, i.jsx)(m.A, { id: o, children: eH.intl.formatToPlainString(eH.t.v4X2kc, { colorHex: u }) }),
            (0, i.jsx)(m.A, { id: d, children: eH.intl.formatToPlainString(eH.t.I0tmru, { colorHex: c }) }),
            (0, i.jsxs)(i7, {
                primaryColor: s,
                secondaryColor: a,
                children: [
                    (0, i.jsx)(i5, {
                        color: s,
                        onClick: n,
                        "aria-label": eH.intl.string(eH.t["1PvTpO"]),
                        "aria-describedby": o,
                    }),
                    (0, i.jsx)(i5, {
                        color: a,
                        onClick: r,
                        "aria-label": eH.intl.string(eH.t.stG76C),
                        "aria-describedby": d,
                    }),
                ],
            }),
        ],
    });
}
var lR = n(847081);
function l_(e) {
    let { user: t, mode: n } = e,
        r = l.useRef(null),
        s = l.useRef(null),
        a = l.useRef(null),
        o = l.useRef(!1),
        { initialTarget: d, navigate: u } = nw(),
        c = (function (e) {
            let { analyticsLocations: t } = (0, b.Ay)();
            return l.useCallback(() => {
                (0, ic.L)({ analyticsLocations: t, isPremiumTryItOut: !0, stackingBehavior: "stack", returnRef: e });
            }, [t, e]);
        })(r),
        g = (0, id._)({ isPremiumTryItOut: !0, returnRef: s }),
        m = (0, id.P)({ isPremiumTryItOut: !0, returnRef: a }),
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
            className: lR.T,
            children: [
                (0, i.jsx)(ib, {
                    heading: eH.intl.string(eH.t.NEzEws),
                    children: (0, i.jsx)(lk, {
                        user: t,
                        buttonRef: r,
                        onClick: f ? c : () => u({ id: "premiumTryItOut", initialTarget: "display-name-styles" }),
                        "aria-haspopup": "dialog",
                    }),
                }),
                (0, i.jsx)(ib, {
                    heading: eH.intl.string(eH.t.DMeO2X),
                    children: f
                        ? (0, i.jsx)(lT, {
                              user: t,
                              initialOpenPopout: "theme-primary" === d || "theme-secondary" === d ? d : void 0,
                          })
                        : (0, i.jsx)(lO, {
                              user: t,
                              onClickPrimary: () => u({ id: "premiumTryItOut", initialTarget: "theme-primary" }),
                              onClickSecondary: () => u({ id: "premiumTryItOut", initialTarget: "theme-secondary" }),
                          }),
                }),
                (0, i.jsx)(ib, {
                    heading: eH.intl.string(eH.t.Vgdusv),
                    children: (0, i.jsx)(lN, {
                        userId: t.id,
                        buttonRef: a,
                        onClick: f ? m : () => u({ id: "premiumTryItOut", initialTarget: "banner" }),
                        "aria-haspopup": "dialog",
                    }),
                }),
                (0, i.jsx)(ib, {
                    heading: eH.intl.string(eH.t.Dt3ZUr),
                    children: (0, i.jsx)(lS, {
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
var lL = n(847374),
    lw = n(111159),
    lM = n(682163),
    lD = n(711014),
    lG = n(941030),
    lU = n(561392),
    lF = n(286615),
    lB = n(15626),
    lW = n(715022),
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
        C = l.useContext(lB._),
        E = l.useId(),
        S = l.useId(),
        N = l.useId(),
        k = l.useRef(null),
        P = l.useRef(null),
        [T, O] = l.useState(null),
        R = null != T ? (0, lW.ZN)(N, T) : void 0,
        _ = l.useRef(!1),
        L = l.useRef(!1),
        w = l.useMemo(() => t.filter((e) => (0, lW.fI)(e.value, [n])), [n, t]),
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
        { activeIndex: B, handleKeyDown: W } = (0, lG.l)(!0, t),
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
var lY = n(216384);
let lK = "MAIN_PROFILE";
function lq(e) {
    let { guild: t } = e;
    return (0, i.jsx)(lM.Ay, { className: lY.$f, guild: t, size: lM.Ay.Sizes.MINI, active: !0, "aria-hidden": !0 });
}
function lX(e) {
    let { leading: t, label: n, description: l } = e;
    return (0, i.jsxs)("div", {
        className: lY.XE,
        children: [
            null != t && (0, i.jsx)("div", { className: lY.fZ, children: t }),
            (0, i.jsxs)("div", {
                className: lY.qL,
                children: [
                    (0, i.jsx)(eJ.E, { variant: "body-md/normal", color: "currentColor", lineClamp: 1, children: n }),
                    null != l &&
                        "" !== l &&
                        (0, i.jsx)(eJ.E, {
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
function lZ(e) {
    let { leading: t, label: n, disabled: l, buttonRef: r, selectButtonProps: a } = e;
    return (0, i.jsxs)(ta.D, {
        innerRef: r,
        className: s()(lY.L5, { [lY.r9]: l }),
        tabIndex: !0 === l ? -1 : 0,
        ...a,
        children: [
            t,
            (0, i.jsx)(eJ.E, {
                variant: "body-md/medium",
                color: !0 === l ? "text-muted" : "text-strong",
                lineClamp: 1,
                className: lY.v9,
                children: n,
            }),
            (0, i.jsx)(lL.ChevronSmallDownIcon, {
                className: lY.u4,
                size: "sm",
                color: !0 === l ? p.A.colors.ICON_MUTED : p.A.colors.ICON_DEFAULT,
            }),
        ],
    });
}
function lJ(e) {
    let { selectedGuildId: t, originGuildId: n, onChange: r, loading: s, disabled: o } = e,
        d = (0, a.bG)([lD.Ay], () => lD.Ay.getFlattenedGuildIds()),
        u = (0, a.bG)([Y.A], () => Y.A.getGuilds()),
        c = (0, a.bG)([tm.A], () => {
            let e = tm.A.getGuildId();
            return null == e || eb._.has(e) ? null : e;
        }),
        g = (0, a.cf)([z.Ay, lD.Ay], () => {
            let e = {};
            for (let t of lD.Ay.getFlattenedGuildIds()) {
                let n = z.Ay.getSelfMember(t)?.nick;
                null != n && (e[t] = n);
            }
            return e;
        }),
        m = l.useMemo(() => {
            let e = {
                    id: lK,
                    label: eH.intl.string(eH.t["2p07FR"]),
                    value: lK,
                    leading: (0, i.jsx)(lw.ClydeIcon, { size: "refresh_sm", color: p.A.colors.ICON_DEFAULT }),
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
                                  leading: (0, i.jsx)(lq, { guild: n }),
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
                          leading: (0, i.jsx)(lq, { guild: r }),
                          description: g[r.id] ?? void 0,
                      },
                      ...l,
                  ];
        }, [d, u, n, c, g]),
        f = t ?? lK,
        h = m.find((e) => e.value === f) ?? m[0],
        x = l.useCallback(
            (e) => {
                let n = e === lK ? null : e;
                n !== t && r(n);
            },
            [r, t],
        );
    return (0, i.jsx)(lz, {
        className: lY.kL,
        label: eH.intl.string(eH.t.rki38K),
        listboxClassName: lY.yt,
        options: m,
        value: f,
        onSelectionChange: x,
        loading: s,
        disabled: o,
        renderListItem: (e) => (0, i.jsx)(lX, { leading: e.leading, label: e.label, description: e.description }),
        children: (e) =>
            (0, i.jsx)(lZ, { leading: h.value === lK ? null : h.leading, label: h.label, disabled: o, ...e }),
    });
}
var l$ = n(464066),
    lQ = n(288490);
let l0 = "profile-editing-nameplate-error",
    l1 = "profile-editing-avatar-error",
    l6 = "profile-editing-avatar-decoration-error",
    l2 = "profile-editing-banner-error",
    l4 = "profile-editing-display-name-style-error";
function l3(e) {
    let { className: t } = e;
    return (0, i.jsx)("div", {
        className: s()(lQ.D0, t),
        children: (0, i.jsx)("div", { className: lQ.ZN, children: (0, i.jsx)(tF.LockIcon, { size: "xs" }) }),
    });
}
function l7() {
    let [e, t] = (0, nW.V)("per-server-profile-editing-notice-dismissed", !1);
    return e
        ? null
        : (0, i.jsxs)("div", {
              className: lQ.X6,
              children: [
                  (0, i.jsx)(eJ.E, {
                      variant: "body-sm/normal",
                      color: "text-default",
                      children: eH.intl.string(eH.t["gBIG/N"]),
                  }),
                  (0, i.jsx)(ta.D, {
                      "aria-label": eH.intl.string(eH.t.rSe9ra),
                      className: lQ.TD,
                      onClick: () => t(!0),
                      children: (0, i.jsx)(nM.XSmallIcon, { size: "refresh_sm", color: "currentColor" }),
                  }),
              ],
          });
}
function l8() {
    let e = lc(),
        t = lh(eH.intl.string(eH.t["7IWwak"]));
    return (0, i.jsxs)("div", {
        className: lQ.eW,
        children: [
            (0, i.jsxs)("div", {
                className: lQ.tm,
                children: [
                    (0, i.jsx)(nD.D, {
                        variant: "body-md/medium",
                        color: "text-default",
                        children: eH.intl.string(eH.t.bO0TOe),
                    }),
                    (0, i.jsx)(eJ.E, {
                        variant: "body-xs/medium",
                        color: "text-default",
                        children: eH.intl.format(eH.t["3PujdE"], { onClick: e }),
                    }),
                ],
            }),
            (0, i.jsx)(nY.A, { subscriptionTier: lf.pe.TIER_2, buttonTextOverride: t, size: "sm", fullWidth: !0 }),
            (0, i.jsx)(l3, { className: lQ.nd }),
        ],
    });
}
function l5() {
    return (0, i.jsx)(eJ.E, {
        variant: "body-xs/normal",
        color: "text-subtle",
        className: lQ.BJ,
        "aria-hidden": !0,
        children: eH.intl.format(eH.t.kYv9DM, {
            nitroIconHook: () =>
                (0, i.jsx)(tA.NitroWheelIcon, { size: "xxs", color: "currentColor", className: lQ.qp }),
        }),
    });
}
function l9(e) {
    let { user: t, guildId: n, disabled: l, errorMessage: r } = e;
    return (0, i.jsxs)(ib, {
        heading: eH.intl.string(eH.t.x5CoXR),
        disabled: l,
        children: [
            (0, i.jsx)(iT.A, { user: t, guildId: n, disabled: l, errorMessageId: null != r ? l0 : void 0 }),
            (0, i.jsx)(iy, { id: l0, message: r }),
        ],
    });
}
function re(e) {
    let { user: t, guildId: n, disabled: l, avatarErrorMessage: r, avatarDecorationErrorMessage: s } = e;
    return (0, i.jsxs)(ib, {
        heading: eH.intl.string(eH.t["50Nwpc"]),
        disabled: l,
        children: [
            (0, i.jsx)(n6.A, { user: t, guildId: n, disabled: l, errorMessageId: null != r ? l1 : void 0 }),
            (0, i.jsx)(n2.A, { user: t, guildId: n, disabled: l, errorMessageId: null != s ? l6 : void 0 }),
            (0, i.jsx)(iy, { id: l1, message: (0, nK.d3)(r) }),
            (0, i.jsx)(iy, { id: l6, message: s }),
        ],
    });
}
function rt(e) {
    let { user: t, guildId: n, disabled: l, errorMessage: r } = e,
        [s, a] = (0, eB.kn)(l ? [] : [eT.M.DISPLAY_NAME_STYLES_FLYWHEEL_NEW_BADGE_PROFILE_PAGE]),
        o = s === eT.M.DISPLAY_NAME_STYLES_FLYWHEEL_NEW_BADGE_PROFILE_PAGE,
        { pendingDisplayNameStyles: d } = (0, ev.B0)(t, n ?? void 0),
        u = (0, nH.A)({
            userId: t.id,
            guildId: n ?? void 0,
            pendingDisplayNameStyles: d,
            ignoreDisabledStylesSetting: !0,
        }),
        { showCampaignPromo: c, showCampaignNewBadge: g } = (0, nz.hh)({
            location: "UserProfileModalV2EditingPanel",
            displayNameStyles: u,
            disabled: l,
        });
    return (0, i.jsxs)(ib, {
        heading: eH.intl.string(eH.t.NEzEws),
        description: c ? eH.intl.string(l$.default.WyZOg3) : void 0,
        disabled: l,
        showNitroIcon: !0,
        badge:
            o || g
                ? (0, i.jsx)("div", {
                      className: lQ.IO,
                      "aria-hidden": !0,
                      children: (0, i.jsx)(nG.E, { type: "new", variant: "primary" }),
                  })
                : void 0,
        children: [
            (0, i.jsx)(iI, {
                user: t,
                guildId: n,
                disabled: l,
                errorMessageId: null != r ? l4 : void 0,
                onOpen: o ? () => a(eW.i.TAKE_ACTION) : void 0,
            }),
            (0, i.jsx)(iy, { id: l4, message: r }),
        ],
    });
}
function rn(e) {
    let { user: t, disabled: n } = e,
        { showCampaignFontBadge: l, dismissCampaignFontBadge: r } = (0, nz.wP)("UserProfileModalV2EditingPanel");
    return (0, i.jsx)(ib, {
        heading: eH.intl.string(eH.t.NEzEws),
        description: eH.intl.string(l$.default.WyZOg3),
        disabled: n,
        badge: l
            ? (0, i.jsx)("div", {
                  className: lQ.IO,
                  "aria-hidden": !0,
                  children: (0, i.jsx)(nG.E, { type: "new", variant: "primary" }),
              })
            : void 0,
        children: (0, i.jsx)(iP, { user: t, disabled: n, onOpen: l ? r : void 0 }),
    });
}
function ri(e) {
    let { user: t, guildId: n, disabled: l, canUsePremiumProfileFeatures: r, bannerErrorMessage: s } = e;
    return (0, i.jsxs)(ib, {
        heading: eH.intl.string(eH.t.Zenogr),
        disabled: l,
        showNitroIcon: !0,
        children: [
            (0, i.jsx)(lt, { user: t, guildId: n, disabled: l || !r }),
            (0, i.jsx)(iu, { userId: t.id, guildId: n, disabled: l || !r, errorMessageId: null != s ? l2 : void 0 }),
            (0, i.jsx)(iy, { id: l2, message: (0, nK.d3)(s) }),
        ],
    });
}
function rl(e) {
    let { user: t, disabled: n } = e;
    return (0, i.jsx)(ib, {
        heading: eH.intl.string(eH.t["/X3fkf"]),
        disabled: n,
        children: (0, i.jsx)(ie, { user: t, disabled: n }),
    });
}
function rr(e) {
    let { user: t, guildId: n, disabled: l } = e;
    return (0, i.jsxs)(ib, {
        heading: eH.intl.string(eH.t["Vfbar/"]),
        disabled: l,
        children: [
            (0, i.jsx)(iq, { user: t, guildId: n, disabled: l, variant: "square" }),
            (0, i.jsx)(i6, { user: t, guildId: n, disabled: l }),
        ],
    });
}
let rs = "premium-try-it-out-description";
function ra(e) {
    let { user: t } = e,
        n = lc(),
        { navigate: l } = nw();
    return (
        n1(),
        (0, i.jsxs)("div", {
            role: "group",
            "aria-labelledby": rs,
            className: lQ.DX,
            children: [
                (0, i.jsx)(l3, { className: lQ.x$ }),
                (0, i.jsxs)("div", {
                    className: lQ.sb,
                    children: [
                        (0, i.jsx)(eJ.E, {
                            id: rs,
                            variant: "body-md/normal",
                            color: "text-default",
                            children: eH.intl.format(eH.t.TmfgI2, { onClick: n }),
                        }),
                        (0, i.jsx)(nU.$, {
                            variant: "primary",
                            size: "sm",
                            icon: nF.EyeIcon,
                            text: eH.intl.string(eH.t.PxUx8e),
                            onClick: () => l({ id: "premiumTryItOut" }),
                            fullWidth: !0,
                        }),
                    ],
                }),
                (0, i.jsx)(l_, { user: t, mode: "entrypoint" }),
            ],
        })
    );
}
function ro(e) {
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
        m = (0, nP.A)(c),
        f = null != l,
        h = J.Ay.canUsePremiumProfileCustomization(t),
        p = f && !h,
        x = !h && !f,
        A = (0, nV.Lz)(ik.vB.DISPLAY_NAME_STYLE, "UserProfileModalV2EditingPanel"),
        I = x && A === ik.S9.SELECTABLE,
        v = f && !h && !g,
        j = s || o,
        b = (0, a.bG)([eb.A], () => eb.A.getErrors(l)),
        y = b.nameplate?.[0] ?? b.nameplate_sku_id?.[0],
        C = b.avatar?.[0],
        E = b.avatar_decoration_sku_id?.[0],
        S = b.banner?.[0],
        N = b.display_name_font_id?.[0] ?? b.display_name_effect_id?.[0] ?? b.display_name_colors?.[0];
    return (0, i.jsxs)(li, {
        hasGradientBackground: v,
        children: [
            (0, i.jsxs)("div", {
                className: lQ.wx,
                children: [
                    (0, i.jsx)(nu.m, {
                        text: eH.intl.string(eH.t["l/A351"]),
                        ariaHidden: !0,
                        children: (0, i.jsx)(nk.K, {
                            buttonRef: d,
                            "aria-label": eH.intl.string(eH.t["l/A351"]),
                            icon: nB.DoubleChevronSmallRightIcon,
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
                ? (0, i.jsx)(ly, {})
                : (0, i.jsx)(ls, {
                      children: (0, i.jsxs)(i.Fragment, {
                          children: [
                              f && (h ? (0, i.jsx)(l7, {}) : (0, i.jsx)(l8, {})),
                              h && (0, i.jsx)(l5, {}),
                              (0, i.jsx)(l9, { user: t, guildId: l, disabled: j || p, errorMessage: y }),
                              (0, i.jsx)(re, {
                                  user: t,
                                  guildId: l,
                                  disabled: j || p,
                                  avatarErrorMessage: C,
                                  avatarDecorationErrorMessage: E,
                              }),
                              h || f
                                  ? (0, i.jsxs)(i.Fragment, {
                                        children: [
                                            (0, i.jsx)(rt, { user: t, guildId: l, disabled: j || p, errorMessage: N }),
                                            (0, i.jsx)(ri, {
                                                user: t,
                                                guildId: l,
                                                disabled: j || p,
                                                canUsePremiumProfileFeatures: h,
                                                bannerErrorMessage: S,
                                            }),
                                        ],
                                    })
                                  : (0, i.jsx)(rl, { user: t, disabled: j || p }),
                              (0, i.jsx)(rr, { user: t, guildId: l, disabled: j || p }),
                              I && (0, i.jsx)(rn, { user: t, disabled: j }),
                              x &&
                                  (0, i.jsxs)(i.Fragment, {
                                      children: [(0, i.jsx)(ra, { user: t }), (0, i.jsx)(lv, {})],
                                  }),
                          ],
                      }),
                  }),
        ],
    });
}
var rd = n(156150),
    ru = n(110654);
function rc(e) {
    return null;
}
function rg(e) {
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
        className: s()(ru.kL, p && ru.ez),
        children: (0, i.jsx)("div", {
            className: ru.u4,
            children: h((e, t, n) => {
                let { key: l } = n,
                    r = o.get(t);
                return null == r
                    ? null
                    : (0, i.jsx)(
                          rd.animated.div,
                          {
                              className: ru.M6,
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
var rm = n(926321),
    rf = n(477155),
    rh = n(561243),
    rp = n(206697),
    rx = n(280406);
let rA = "shuffle-options-a11y-description";
function rI(e) {
    let { className: t, onShuffle: n } = e;
    return (0, i.jsxs)("div", {
        className: t,
        children: [
            (0, i.jsx)(nU.$, {
                icon: rm.DiceIcon,
                text: eH.intl.string(eH.t.VzqqFC),
                onClick: n,
                variant: "secondary",
                size: "sm",
                "aria-describedby": rA,
                fullWidth: !0,
            }),
            (0, i.jsx)(m.A, { id: rA, children: eH.intl.string(eH.t.bBRdiB) }),
        ],
    });
}
function rv(e) {
    let { user: t, onBack: n, backButtonRef: l } = e,
        r = n1(),
        s = lx();
    return (0, i.jsxs)(li, {
        children: [
            (0, i.jsxs)("div", {
                className: rx.wx,
                children: [
                    (0, i.jsx)("div", {
                        className: rx.FS,
                        children: (0, i.jsx)(nu.m, {
                            text: eH.intl.string(eH.t["13/7kX"]),
                            ariaHidden: !0,
                            children: (0, i.jsx)(nk.K, {
                                buttonRef: l,
                                "aria-label": eH.intl.string(eH.t["4IYwrw"]),
                                icon: rf.ArrowSmallLeftIcon,
                                onClick: n,
                                variant: "icon-only",
                                size: "sm",
                            }),
                        }),
                    }),
                    (0, i.jsx)(nD.D, {
                        variant: "body-md/medium",
                        color: "text-default",
                        className: rx.R_,
                        children: eH.intl.string(eH.t.PxUx8e),
                    }),
                    (0, i.jsx)(eJ.E, {
                        variant: "body-sm/normal",
                        color: "text-default",
                        className: rx.Ij,
                        children: eH.intl.string(eH.t.X0ir7L),
                    }),
                    (0, i.jsx)(rI, { className: rx.ZZ, onShuffle: r }),
                ],
            }),
            (0, i.jsx)(ls, {
                children: (0, i.jsxs)(i.Fragment, {
                    children: [
                        (0, i.jsx)(l_, { user: t, mode: "edit" }),
                        null != s &&
                            (0, i.jsx)(lI, {
                                trialOffer: s,
                                onSubscribeClick: rp.t,
                                onSubscribeSuccess: rp.T,
                                onSubscribeClose: rh.J,
                            }),
                    ],
                }),
            }),
        ],
    });
}
var rj = n(199016);
let rb = "user-profile-editing-panel",
    ry = "profile-modal-editing-panel-heading";
function rC(e) {
    let { onClick: t, className: n, innerRef: l } = e;
    return (0, i.jsx)(nu.m, {
        text: eH.intl.string(eH.t.Qn47Ud),
        delay: 150,
        ariaHidden: !0,
        children: (0, i.jsx)(ta.D, {
            innerRef: l,
            "aria-label": eH.intl.string(eH.t.Qn47Ud),
            "aria-expanded": !1,
            "aria-controls": rb,
            className: s()(rj.eg, n),
            onClick: t,
            focusProps: { offset: { right: 6 } },
            children: (0, i.jsx)(nN.PaintbrushThinIcon, { size: "sm", color: "currentColor" }),
        }),
    });
}
function rE(e) {
    let { onClick: t, className: n, buttonRef: l } = e;
    return (0, i.jsx)("div", {
        className: n,
        children: (0, i.jsx)(nu.m, {
            text: eH.intl.string(eH.t.Qn47Ud),
            ariaHidden: !0,
            children: (0, i.jsx)(nk.K, {
                buttonRef: l,
                "aria-label": eH.intl.string(eH.t.Qn47Ud),
                "aria-expanded": !1,
                "aria-controls": rb,
                icon: nN.PaintbrushThinIcon,
                onClick: t,
                variant: "secondary",
                size: "sm",
            }),
        }),
    });
}
function rS(e) {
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
        { selectedPanel: p, readyPanel: x, handlePanelTransitionComplete: A, goBack: I } = nw(),
        v = l.useRef(null);
    return (l.useEffect(() => {
        if (null == x || "premiumTryItOut" !== x.id || null != x.initialTarget) return;
        let e = requestAnimationFrame(() => v.current?.focus());
        return () => cancelAnimationFrame(e);
    }, [x]),
    null == h)
        ? null
        : (0, i.jsx)("aside", {
              id: rb,
              "aria-labelledby": ry,
              className: s()(rj.nd, c),
              "aria-busy": o,
              children: (0, i.jsxs)("div", {
                  className: rj.l$,
                  children: [
                      (0, i.jsx)(m.A, {
                          children: (0, i.jsx)(f.H, { id: ry, children: eH.intl.string(eH.t["L+ch00"]) }),
                      }),
                      (0, i.jsxs)(rg, {
                          activeSlide: p.id,
                          direction: "premiumTryItOut" === p.id ? "forwards" : "backwards",
                          onTransitionComplete: A,
                          children: [
                              (0, i.jsx)(rc, {
                                  id: "default",
                                  children: (0, i.jsx)(ro, {
                                      panelId: rb,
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
                              (0, i.jsx)(rc, {
                                  id: "premiumTryItOut",
                                  children: (0, i.jsx)(rv, { user: h, onBack: I, backButtonRef: v }),
                              }),
                          ],
                      }),
                  ],
              }),
          });
}
var rN = n(425763),
    rk = n(447453),
    rP = n(783420),
    rT = n(874402);
function rO() {
    let e = nL(),
        { goBack: t } = nw(),
        n = lh(eH.intl.string(eH.t.pj0XBN));
    return (0, i.jsx)(rP.A, {
        subscriptionTier: lf.pe.TIER_2,
        onClick: rp.t,
        onSubscribeModalClose: (e) => {
            (e && (0, rp.T)(), (0, rh.J)());
        },
        children: (l) => {
            let { onClick: r } = l;
            return (0, i.jsx)(rT.$, {
                isVisible: e,
                labelId: "premium-try-it-out-footer-bar-label",
                noticeText: eH.intl.string(eH.t.X0ir7L),
                a11yAnnounceOnShow: eH.intl.string(eH.t.X0ir7L),
                a11yAnnounceOnHide: eH.intl.string(eH.t.ZcyFYa),
                secondaryAction: { text: eH.intl.string(eH.t.V3S9WW), onClick: t },
                primaryAction: { text: n, onClick: r, icon: tA.NitroWheelIcon, variant: "expressive" },
            });
        },
    });
}
var rR = n(803306),
    r_ = n(631670),
    rL = n(682618),
    rw = n(856383),
    rM = n(234e3),
    rD = n(159001),
    rG = n(933725),
    rU = n(967535),
    rF = n(188567),
    rB = n(435911),
    rW = n(424595),
    rH = n(289173),
    rV = n(958805),
    rz = n(61881),
    rY = n(735321),
    rK = n(624826),
    rq = n(419490),
    rX = n(489496),
    rZ = n(132319),
    rJ = n(696016),
    r$ = n(384377);
function rQ(e) {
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
            let e = (0, a.yK)([rz.A], () => rz.A.getSaveablePendingWidgets() ?? []),
                t = (0, a.yK)([rz.A], () => rz.A.getChangedWidgets()),
                n = (0, a.yK)([rz.A], () => rz.A.getRemovedWidgets()),
                { hasUnsavedWidgets: i, canSaveWidgets: l } = (0, a.cf)([rz.A], () => ({
                    hasUnsavedWidgets: rz.A.hasUnsavedChanges(),
                    canSaveWidgets: rz.A.canSaveChanges(),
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
            hasBadgeChangesToSave: (0, rM.gz)(eb.A.getPendingChanges()),
        })),
        A = m || h || x,
        I = m && !f,
        v = l.useCallback(() => {
            (rV.A.clearPendingWidgets(), (0, n0.XQ)());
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
                            return (rw.A.captureException(e), !1);
                        }
                    })({ displayOrder: t.pendingBadgeDisplayOrder, hiddenBadges: t.pendingBadgeHiddenBadges });
                if (n) {
                    let e = C.default.getCurrentUser()?.id;
                    (null != e && (await (0, rR.eO)(e).catch(() => {})), await (0, rL.RS)(), (0, rM.Jp)());
                }
                e = n;
            }
            if (h)
                try {
                    if (null == t) {
                        let t = eb.A.getPendingChanges(),
                            n = (0, rB.Sk)(t),
                            i = (0, rB.yX)(t),
                            l =
                                (0, rU.Jy)(n.displayNameStyles) &&
                                !(0, rU.Jy)(C.default.getCurrentUser()?.displayNameStyles);
                        if (Object.keys(n).length > 0) {
                            let i = await (0, r_._L)(n);
                            ((e = e && (i?.ok ?? !1)),
                                i?.ok &&
                                    (void 0 !== t.pendingAvatar &&
                                        (0, rK.t)({
                                            avatarHash: i.body.avatar,
                                            avatarId: n.avatarId,
                                            avatarAssetOrigin: t.pendingAvatar?.assetOrigin,
                                        }),
                                    l &&
                                        (0, iE.Cy)({
                                            perks: [ik.vB.DISPLAY_NAME_STYLE],
                                            content: iN.uF.DISPLAY_NAME_STYLES_SETTINGS,
                                            contentSurface: iE.rl.USER_PROFILE,
                                        }),
                                    (0, r_.pZ)()));
                        }
                        if (Object.keys(i).length > 0) {
                            let { bannerOriginalMd5: t, ...n } = i,
                                l = await (0, n0.gi)(n, void 0, t);
                            ((e = e && (l?.ok ?? !1)), l?.ok && (0, n0.RE)());
                        }
                    } else {
                        let n = eb.A.getPendingChanges(t),
                            i = (0, rB.C5)(n),
                            l = (0, rB.yX)(n, t),
                            r = C.default.getCurrentUser()?.id,
                            s =
                                (0, rU.Jy)(i.displayNameStyles) &&
                                null != r &&
                                !(0, rU.Jy)(z.Ay.getMember(t, r)?.displayNameStyles);
                        if (Object.keys(i).length > 0) {
                            let l = await (0, rD.GL)(t, i);
                            ((e = e && (l?.ok ?? !1)),
                                l?.ok &&
                                    (void 0 !== n.pendingAvatar &&
                                        (0, rK.t)({
                                            isGuildProfile: !0,
                                            avatarHash: l.body.avatar,
                                            avatarId: i.avatarId,
                                            avatarAssetOrigin: n.pendingAvatar?.assetOrigin,
                                        }),
                                    s &&
                                        (0, iE.Cy)({
                                            perks: [ik.vB.DISPLAY_NAME_STYLE],
                                            content: iN.uF.DISPLAY_NAME_STYLES_SETTINGS,
                                            contentSurface: iE.rl.GUILD_PROFILE,
                                        }),
                                    (0, r_.pZ)()));
                        }
                        if (Object.keys(l).length > 0) {
                            let { bannerOriginalMd5: n, ...i } = l,
                                r = await (0, n0.gi)(i, t, n);
                            ((e = e && (r?.ok ?? !1)), r?.ok && (0, n0.RE)());
                        }
                    }
                    let n = (0, rB.yg)(eb.A.getPendingChanges());
                    if (Object.keys(n).length > 0) {
                        let { primaryGuildId: t } = n;
                        if (void 0 !== t) {
                            let n = await (0, rG.m)(t, null !== t);
                            ((e = e && (n?.ok ?? !1)), n?.ok && (0, r_.fw)());
                        }
                    }
                } catch {
                    e = !1;
                }
            if (m)
                try {
                    let e = (0, rY.BF)();
                    for (let t of (await rV.A.savePendingWidgets(u), c)) {
                        let i = { widgetEdited: t.type, isWidgetRemoved: !1 };
                        if ((0, rH.fu)(t))
                            ((i.gameIds = t.games.map((e) => e.gameId)),
                                (i.tags = t.games.flatMap((e) => e.tags ?? []).map((e) => e.toString())),
                                (i.numCharactersCommentary = t.games.reduce(
                                    (e, t) => e + (t.comment?.length ?? 0),
                                    0,
                                )));
                        else if (t instanceof rW.kM)
                            for (let { localClipId: n, name: l } of ((i.gameIds = t.clips.map((e) => e.gameId)),
                            (i.tags = t.clips.flatMap((e) => e.tags ?? []).map((e) => e.toString())),
                            (function (e, t) {
                                let n = e.find((e) => e instanceof rW.kM),
                                    i = new Map(n?.clips.map((e) => [e.id, e.title])),
                                    l = [];
                                for (let e of t.getUploadedClips()) {
                                    if (null == e.localClipId || ("saved" === e.status && i.get(e.id) === e.title))
                                        continue;
                                    let t = rq.Ay.getClipById(e.localClipId);
                                    null != t &&
                                        ((null == e.title
                                            ? null == t.name || "" === t.name
                                            : (0, rZ.l)(t) === e.title) ||
                                            l.push({ localClipId: e.localClipId, name: e.title }));
                                }
                                return l;
                            })(e, t)))
                                !(async function (e, t) {
                                    try {
                                        await (0, rX.Yy)(e, { name: t });
                                    } catch (e) {
                                        rJ.GU.warn(`Failed to sync profile clip title to the library: ${e}`);
                                    }
                                })(n, l);
                        n(i);
                    }
                    for (let e of g) n({ widgetEdited: e.type, isWidgetRemoved: !0 });
                } catch {
                    e = !1;
                }
            (e ? (0, r_.x8)() : (0, r$.XA)(ti.jM.PROFILE_SAVE_GENERIC_FAILURE), d(!1));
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
                rF._.subscribe(P.jej.EMPHASIZE_NOTICE, t),
                () => {
                    (rF._.unsubscribe(P.jej.EMPHASIZE_NOTICE, t), null != e && clearTimeout(e));
                }
            );
        }, []),
        (0, i.jsx)(rT.$, {
            preventsPopoutDismiss: !0,
            isVisible: A,
            labelId: "user-profile-save-reset-toolbar-label",
            noticeText: eH.intl.string(eH.t["/lQiX/"]),
            isEmphasized: r,
            a11yAnnounceOnShow: eH.intl.string(eH.t["0Y/qkL"]),
            secondaryAction: { text: eH.intl.string(eH.t.yBZMsQ), onClick: v, disabled: !A || o },
            primaryAction: { text: eH.intl.string(eH.t["R3BPH+"]), onClick: j, loading: o, disabled: !(!I && p) || !A },
        })
    );
}
var r0 = n(485745),
    r1 = n(893757);
function r6() {
    let e = (0, rN.VU)(),
        t = (0, r0.A)(),
        n = nL();
    return e ? "dnd" : n ? "premium-try-it-out" : t ? "save" : null;
}
function r2(e) {
    let { userId: t, guildId: n, className: r } = e,
        o = (0, a.bG)([eh.default], () => eh.default.getId() === t),
        d = r6(),
        [u, c] = l.useState(d);
    return (null != d && u !== d && c(d), o)
        ? (0, i.jsx)("div", {
              className: s()(r1.k, r),
              children:
                  "dnd" === u
                      ? (0, i.jsx)(rk.S, { className: r1.W })
                      : "premium-try-it-out" === u
                        ? (0, i.jsx)(rO, {})
                        : "save" === u
                          ? (0, i.jsx)(rQ, { guildId: n })
                          : null,
          })
        : null;
}
var r4 = n(435558),
    r3 = n(62617);
let r7 = [
        function (e) {
            let { alt: t, ariaLabel: n, ariaHidden: r, role: s, width: a, height: o, className: d, style: u } = e,
                c = l.useMemo(
                    () => (0, r3.H)({ width: a, height: o, intrinsicWidth: 288, intrinsicHeight: 162, style: u }),
                    [a, o, u],
                );
            return (0, i.jsx)("img", {
                style: c,
                src: "https://cdn.discordapp.com/assets/content/7bf2418851510895d3d8fa567e4973945fe1d266164347fbef9fc8d0098cd252.svg",
                className: (0, r3.Z)(d),
                alt: t,
                "aria-label": n,
                "aria-hidden": r,
                role: s ?? "img",
            });
        },
        function (e) {
            let { alt: t, ariaLabel: n, ariaHidden: r, role: s, width: a, height: o, className: d, style: u } = e,
                c = l.useMemo(
                    () => (0, r3.H)({ width: a, height: o, intrinsicWidth: 288, intrinsicHeight: 192, style: u }),
                    [a, o, u],
                );
            return (0, i.jsx)("img", {
                style: c,
                src: "https://cdn.discordapp.com/assets/content/5b083923d43714765afd5f4303bee3c0289b35cab964751bb0c3dac38fa940f8.svg",
                className: (0, r3.Z)(d),
                alt: t,
                "aria-label": n,
                "aria-hidden": r,
                role: s ?? "img",
            });
        },
    ],
    r8 = [
        function (e) {
            let { alt: t, ariaLabel: n, ariaHidden: r, role: s, width: a, height: o, className: d, style: u } = e,
                c = l.useMemo(
                    () => (0, r3.H)({ width: a, height: o, intrinsicWidth: 288, intrinsicHeight: 162, style: u }),
                    [a, o, u],
                );
            return (0, i.jsx)("img", {
                style: c,
                src: "https://cdn.discordapp.com/assets/content/3398aacb3a4ca0c289936c55d1365947043212923ee4bd09aad18311f14ea93c.svg",
                className: (0, r3.Z)(d),
                alt: t,
                "aria-label": n,
                "aria-hidden": r,
                role: s ?? "img",
            });
        },
        function (e) {
            let { alt: t, ariaLabel: n, ariaHidden: r, role: s, width: a, height: o, className: d, style: u } = e,
                c = l.useMemo(
                    () => (0, r3.H)({ width: a, height: o, intrinsicWidth: 288, intrinsicHeight: 162, style: u }),
                    [a, o, u],
                );
            return (0, i.jsx)("img", {
                style: c,
                src: "https://cdn.discordapp.com/assets/content/302e864f51ac83a1bb26d77d44b2de9c48a0f3705f7766d121a2a64380e79519.svg",
                className: (0, r3.Z)(d),
                alt: t,
                "aria-label": n,
                "aria-hidden": r,
                role: s ?? "img",
            });
        },
    ];
function r5(e) {
    let { user: t, className: n } = e,
        [r] = l.useState(() => {
            let e = t.isSystemUser() ? r7 : r8;
            return (0, r4.sample)(e) ?? e[0];
        });
    return (0, i.jsx)("div", { className: n, children: (0, i.jsx)(r, { alt: "", ariaHidden: !0 }) });
}
var r9 = n(34011),
    se = n(612630),
    st = n(61426);
function sn(e) {
    let { userId: t, className: n, autoFocus: r = !1, onUpdate: o } = e,
        d = (0, a.bG)([q.A], () => q.A.hidePersonalInformation),
        { loading: u, note: c } = (0, se.A)(t),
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
                        h(eH.intl.string(eH.t.F8FvUy));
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
            ? (0, i.jsx)(eJ.E, { variant: "body-sm/normal", color: "text-default", className: st.t, children: p })
            : null;
    return (0, i.jsx)("div", {
        className: s()(tk.kL, n),
        children: (0, i.jsx)(r9.w, {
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
            label: eH.intl.string(eH.t.PbMNh2),
            placeholder: A ? eH.intl.string(eH.t["WLKx/9"]) : eH.intl.string(eH.t.VBhOe2),
            maxLength: 256,
            disabled: A,
            error: f,
        }),
    });
}
var si = n(793222);
function sl(e) {
    let { userId: t } = e,
        n = (0, eN.g)(),
        { trackUserProfileAction: l } = (0, $.NJ)();
    return (0, i.jsx)(tb, {
        heading: eH.intl.string(eH.t["mQKv+v"]),
        scrollTargetId: ti.bk.NOTE,
        children: (0, i.jsx)(sn, {
            userId: t,
            className: si.N,
            autoFocus: n === ti.bk.NOTE,
            onUpdate: () => l({ action: "SET_NOTE" }),
        }),
    });
}
var sr = n(123292),
    ss = n(667242);
function sa(e) {
    let { icon: t, message: n, actionLabel: r, onAction: s, actionDisabled: a, type: o, autoFocus: d } = e,
        u = l.useRef(null);
    return (
        l.useEffect(() => {
            d && u.current?.focus();
        }, [d]),
        (0, i.jsx)("div", {
            className: ss.kL,
            children: (0, i.jsxs)("div", {
                className: ss.Qs,
                "data-type": o,
                children: [
                    (0, i.jsx)("div", { className: ss.Kk, children: t }),
                    (0, i.jsx)(eJ.E, { color: "text-strong", variant: "body-sm/semibold", children: n }),
                    null != r &&
                        null != s &&
                        (0, i.jsx)("div", {
                            className: ss.hP,
                            children: (0, i.jsx)(sr.Q, {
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
var so = n(346055),
    sd = n(289873),
    su = n(615019);
function sc(e) {
    let { showScrim: t, showLoadingSpinner: n, className: r, children: a } = e;
    l.useEffect(() => {
        n && nX.O.announce(eH.intl.string(eH.t["QR+vBP"]));
    }, [n]);
    let o = l.useRef(null);
    return (
        (0, so.f)(o, t),
        (0, i.jsxs)(i.Fragment, {
            children: [
                (0, i.jsx)("div", {
                    className: s()(su.f, t && su.z),
                    children: n && (0, i.jsx)(sd.y, { type: sd.t.SPINNING_CIRCLE_SIMPLE, animated: !0 }),
                }),
                (0, i.jsx)("div", { ref: o, "aria-hidden": t || void 0, className: r, children: a }),
            ],
        })
    );
}
var sg = n(568602);
function sm(e) {
    let { children: t } = e,
        [n, r] = l.useState(!1),
        [s, o] = l.useState(1.4),
        d = l.useRef(null),
        u = l.useRef(1.4),
        c = (0, a.bG)([rz.A, eb.A], () => rz.A.hasUnsavedChanges() || eb.A.hasUnsavedChanges());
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
                rF._.subscribe(P.jej.SHAKE_PROFILE_MODAL, e),
                () => {
                    rF._.unsubscribe(P.jej.SHAKE_PROFILE_MODAL, e);
                }
            );
        }, [g]),
        l.useEffect(
            () => () => {
                null != d.current && (clearTimeout(d.current), (d.current = null));
            },
            [],
        ),
        (0, i.jsx)(sg.b, { isShaking: n, intensity: s, children: t })
    );
}
n(46121);
var sf = n(761508),
    sh = n(329921),
    sp = n(695904),
    sx = n(573238),
    sA = n(107563),
    sI = n(517164),
    sv = n(290863),
    sj = n(894768),
    sb = n(146655),
    sy = n(489379);
function sC(e) {
    let { user: t, currentUser: n, displayProfile: i, guildId: l } = e,
        { live: r, recent: s, stream: o } = (0, sb.A)(t.id),
        { voiceChannel: d, voiceActivity: u } = (0, sy.A)({ userId: t.id, guildId: l }),
        c = (0, a.bG)([sI.A], () => sI.A.isFetchingUserOutbox(t.id)),
        g = t.id === n.id,
        m = (0, a.bG)([sj.A, sv.A], () => {
            let e = g ? sj.A.getStatus() : sv.A.getStatus(t.id);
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
var sE = n(939496),
    sS = n(114212),
    sN = n(960549),
    sk = n(637865),
    sP = n(842241),
    sT = n(287746),
    sO = n(780964),
    sR = n(766075),
    s_ = n(92795);
let sL = [
        () => eH.intl.string(eH.t.madJdE),
        () => eH.intl.string(eH.t.NYmfoP),
        () => eH.intl.string(eH.t.R2PaCg),
        () => eH.intl.string(eH.t.laSR8h),
        () => eH.intl.string(eH.t.DnsJE8),
    ],
    sw = [
        () => eH.intl.string(eH.t.nFSbeE),
        () => eH.intl.string(eH.t.gTcxOz),
        () => eH.intl.string(eH.t["8T0wYj"]),
        () => eH.intl.string(eH.t.BIHl1g),
        () => eH.intl.string(eH.t["jhBm0+"]),
    ],
    sM = [
        () => eH.intl.string(eH.t.AyMGXA),
        () => eH.intl.string(eH.t.aAFW7V),
        (e) => eH.intl.formatToPlainString(eH.t.h2g0cM, { name: e }),
        () => eH.intl.string(eH.t.rrYh58),
        () => eH.intl.string(eH.t["HX3K+F"]),
        () => eH.intl.string(eH.t["/yW3aY"]),
        () => eH.intl.string(eH.t["PmL/v0"]),
        () => eH.intl.string(eH.t.IALa3h),
        () => eH.intl.string(eH.t.HRcTFL),
        () => eH.intl.string(eH.t.NuCqPt),
        () => eH.intl.string(eH.t["M1tw+4"]),
        () => eH.intl.string(eH.t.UBm1y2),
        () => eH.intl.string(eH.t.Cu95PQ),
        () => eH.intl.string(eH.t["R/wFuh"]),
        () => eH.intl.string(eH.t.HQPAVT),
        () => eH.intl.string(eH.t.YolGh4),
    ],
    sD = [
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
function sG(e) {
    let { heading: t, bodyText: n, children: l } = e;
    return (0, i.jsxs)("div", {
        className: s_.Ie,
        children: [
            (0, i.jsxs)("div", {
                className: s_.FS,
                children: [
                    (0, i.jsx)(nD.D, { variant: "heading-sm/medium", color: "text-strong", children: t }),
                    null != n && (0, i.jsx)(eJ.E, { variant: "body-sm/normal", color: "text-default", children: n }),
                ],
            }),
            l,
        ],
    });
}
function sU() {
    return (0, i.jsx)(sG, { heading: eH.intl.string(eH.t.YSNlV2) });
}
function sF() {
    let e = eH.intl.string(eH.t.RnD2yZ),
        [t] = l.useState(() => ((0, r4.sample)(sL) ?? sL[0])());
    return (0, i.jsx)(sG, { heading: e, bodyText: t });
}
function sB() {
    let e = eH.intl.string(eH.t.bFgqYJ),
        [t] = l.useState(() => ((0, r4.sample)(sw) ?? sw[0])());
    return (0, i.jsx)(sG, { heading: e, bodyText: t });
}
function sW(e) {
    let { user: t, guildId: n, channelId: r, onClose: s } = e,
        a = X.Ay.getName(n, r, t),
        o = eH.intl.formatToPlainString(eH.t.sjSitP, { name: a }),
        [d] = l.useState(() => ((0, r4.sample)(sM) ?? sM[0])(a)),
        u = l.useCallback(() => {
            (t3.A.openPrivateChannel({ recipientIds: t.id }), s?.());
        }, [t.id, s]);
    return (0, i.jsx)(sG, {
        heading: o,
        bodyText: d,
        children: (0, i.jsx)("div", {
            className: s_.v0,
            children: (0, i.jsx)(t7.FD, { icon: t4.ChatIcon, text: eH.intl.string(eH.t["g33r/P"]), onClick: u }),
        }),
    });
}
function sH() {
    let e = (0, nZ.Ay)();
    return (0, i.jsx)("div", {
        className: s_.HU,
        children: sD.map((t, n) => {
            let l = eo.A.get(t);
            if (null == l) return null;
            let r = (0, iO.M)(e) ? l.icon.darkPNG : l.icon.lightPNG;
            return (0, i.jsx)("img", { src: r, alt: l.name, className: s_.gj }, n);
        }),
    });
}
function sV(e) {
    let { onClose: t } = e,
        n = l.useCallback(() => {
            (t?.(), (0, sR.openUserSettings)(sO.X.CONNECTIONS_CATEGORY));
        }, [t]),
        r = l.useCallback(() => {
            (t?.(), (0, sR.openUserSettings)(sO.X.CONNECTED_GAMES_CATEGORY));
        }, [t]);
    return (0, i.jsxs)(sG, {
        heading: eH.intl.string(eH.t.VB6LWY),
        bodyText: eH.intl.string(eH.t.KpjsU9),
        children: [
            (0, i.jsx)(sH, {}),
            (0, i.jsxs)("div", {
                className: s_.v0,
                children: [
                    (0, i.jsx)(t7.FD, { text: eH.intl.string(eH.t["/Hl24U"]), onClick: n }),
                    (0, i.jsx)(t7.FD, { text: eH.intl.string(eH.t.GTCx0p), onClick: r }),
                ],
            }),
        ],
    });
}
var sz = n(131058);
function sY(e) {
    let { children: t, className: n, scrollerRef: l, ...r } = e;
    return (0, i.jsx)(c.Ip, { ref: l, className: s()(sz.gN, n), fade: !0, ...r, children: t });
}
var sK = n(587763);
function sq(e) {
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
        } = sC({ user: t, currentUser: n, displayProfile: l, guildId: r });
    return f || h || !g
        ? f || h || g
            ? (0, i.jsxs)(sY, {
                  className: sK.XG,
                  fade: !0,
                  children: [
                      f
                          ? (0, i.jsx)(tb, {
                                heading: eH.intl.string(eH.t.J6STd9),
                                children: (0, i.jsxs)("ul", {
                                    className: sK.kR,
                                    children: [
                                        null != u &&
                                            (0, i.jsx)("li", {
                                                children: (0, i.jsx)(sP.A, {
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
                                                    children: (0, i.jsx)(sN.A, {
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
                                                children: (0, i.jsx)(sT.A, {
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
                          ? (0, i.jsx)(tb, {
                                heading: eH.intl.string(eH.t.jzgEoL),
                                introText: m
                                    ? eH.intl.format(eH.t["4bk9Ak"], {
                                          learnMoreHook: (e, t) =>
                                              (0, i.jsx)(
                                                  nc.Anchor,
                                                  {
                                                      href: ez.A.getArticleURL(P.MVz.ACTIVITY_STATUS_SETTINGS),
                                                      children: e,
                                                  },
                                                  t,
                                              ),
                                      })
                                    : void 0,
                                scrollTargetId: ti.bk.RECENT_ACTIVITY,
                                children: (0, i.jsx)("ul", {
                                    className: sK.kR,
                                    children: d.map((e) =>
                                        (0, i.jsx)(
                                            "li",
                                            { children: (0, i.jsx)(sk.A, { user: t, entry: e, onClose: a }) },
                                            e.id,
                                        ),
                                    ),
                                }),
                            })
                          : null,
                  ],
              })
            : m
              ? (0, i.jsx)(sV, { onClose: a })
              : (0, i.jsx)(sW, { user: t, guildId: l?.guildId ?? r, channelId: s, onClose: a })
        : (0, i.jsx)("div", {
              className: sK.kR,
              children: Array.from({ length: 8 }).map((e, t) =>
                  (0, i.jsxs)(
                      "div",
                      {
                          className: sK.kr,
                          children: [
                              (0, i.jsx)(sS.F, { width: 60, opacity: 0.08 }),
                              (0, i.jsx)(sS.F, { width: 135, opacity: 0.08 }),
                          ],
                      },
                      t,
                  ),
              ),
          });
}
var sX = n(890856),
    sZ = n(212613),
    sJ = n(392054),
    s$ = n(990474),
    sQ = n(734057),
    s0 = n(309010),
    s1 = n(244295);
n(827669);
var s6 = n(156559);
function s2(e) {
    let { command: t, onClick: n } = e,
        r = l.useId(),
        s = `/${t.displayName}`;
    return (0, i.jsx)(sX.s, {
        className: s6.OV,
        "aria-label": s,
        "aria-describedby": r,
        onClick: () => n(t),
        children: (0, i.jsxs)(e7.A.Overlay, {
            className: s6.Nr,
            children: [
                (0, i.jsx)(eJ.E, { variant: "body-md/semibold", color: "text-strong", children: s }),
                (0, i.jsx)(eJ.E, {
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
        { commands: o } = (0, s1.A)(t, n, l);
    function d(e) {
        ((0, s$.Ml)(t.id, e.untranslatedName, e.id, sJ.Oh.POPULAR_COMMANDS, e.applicationId),
            s(),
            a({ action: "PRESS_APP_COMMAND" }),
            np.default.track(P.HAw.POPULAR_APPLICATION_COMMAND_CLICKED, {
                application_id: n,
                command_id: e.id,
                guild_id: r,
                ...(0, nf.Ou)(t.id),
            }));
    }
    return null == o
        ? (0, i.jsx)(sY, {
              className: s6.XG,
              children: l.map((e) =>
                  (0, i.jsxs)(
                      e7.A.Overlay,
                      {
                          className: s6.Nr,
                          children: [
                              (0, i.jsx)(sS.F, { width: 120, opacity: 0.08 }),
                              (0, i.jsx)(sS.F, { width: 240, opacity: 0.08 }),
                          ],
                      },
                      e,
                  ),
              ),
          })
        : 0 === o.length
          ? (0, i.jsx)(sU, {})
          : (0, i.jsxs)(sY, {
                className: s6.XG,
                children: [
                    o.map((e) => (0, i.jsx)(s2, { command: e, onClick: d }, e.id)),
                    (0, i.jsx)("div", {
                        className: s6.JO,
                        children: (0, i.jsx)(t7.FD, {
                            action: "PRESS_VIEW_APP_COMMANDS",
                            text: eH.intl.string(eH.t.VEfKyb),
                            onClick: function () {
                                ((0, sZ.hg)(n), s());
                            },
                        }),
                    }),
                ],
            });
}
function s3(e) {
    let { user: t, guildId: n, onClose: l } = e,
        r = (0, a.bG)([ee.A], () => ee.A.getUserProfile(t.id)?.application),
        s = (0, a.bG)([sQ.A, s0.Ay], () => sQ.A.getChannel(s0.Ay.getChannelId()));
    return r?.popularApplicationCommandIds == null || null == s
        ? (0, i.jsx)(sU, {})
        : (0, i.jsx)(s4, {
              channel: s,
              applicationId: r.id,
              commandIds: r.popularApplicationCommandIds,
              guildId: n,
              onClose: l,
          });
}
var s7 = n(687966),
    s8 = n(177953),
    s5 = n(152249),
    s9 = n(662075);
function ae(e) {
    let { icon: t, title: n, description: l } = e;
    return (0, i.jsxs)("div", {
        className: s9.nM,
        children: [
            (0, i.jsx)("div", {
                className: s9.aL,
                children: (0, i.jsx)(t, { size: "custom", width: 20, height: 20, color: "currentColor" }),
            }),
            (0, i.jsxs)("div", {
                className: s9.qg,
                children: [
                    (0, i.jsx)(nD.D, { variant: "body-xs/semibold", children: n }),
                    (0, i.jsx)(eJ.E, { variant: "body-sm/normal", children: l }),
                ],
            }),
        ],
    });
}
function at(e) {
    let { user: t } = e,
        n = (0, a.bG)([ee.A], () => ee.A.getUserProfile(t.id)?.application),
        { hasMessageContent: l, hasGuildPresences: r, hasGuildMembers: s } = (0, s5.Z)(n);
    return (0, i.jsxs)(sY, {
        className: s9.XG,
        children: [
            l &&
                (0, i.jsx)(ae, {
                    icon: t4.ChatIcon,
                    title: eH.intl.string(eH.t["7Tmhfu"]),
                    description: eH.intl.string(eH.t.eu5x7z),
                }),
            r &&
                (0, i.jsx)(ae, {
                    icon: s7.GameControllerIcon,
                    title: eH.intl.string(eH.t.awYSsM),
                    description: eH.intl.string(eH.t.TpsXoC),
                }),
            s &&
                (0, i.jsx)(ae, {
                    icon: s8.GroupIcon,
                    title: eH.intl.string(eH.t.WuKeSJ),
                    description: eH.intl.string(eH.t.wOBmtV),
                }),
            (0, i.jsx)(eJ.E, {
                variant: "body-xs/normal",
                children: eH.intl.format(eH.t.b6nqk0, {
                    helpCenterUrl: "https://support.discord.com/hc/articles/7933951485975",
                }),
            }),
        ],
    });
}
var an = n(163126),
    ai = n(913453),
    al = n(97808),
    ar = n(442433),
    as = n(297413),
    aa = n(714114),
    ao = n(755388),
    ad = n(178418),
    au = n(87664),
    ac = n(449582),
    ag = n(88686),
    am = n(214881),
    af = n(427262),
    ah = n(253400),
    ap = n(854627),
    ax = n(135650);
let aA = d._3.SIZE_40,
    aI = ah.Ay.getEnableHardwareAcceleration();
function av(e) {
    let { user: t, status: r, guildId: o, channelId: d, onSelect: u } = e,
        { themeType: c } = (0, sE.E)(),
        g = l.useMemo(() => t.isNonUserBot() || (0, ad.c)(t, d), [t, d]),
        { activities: m, isMobileOnline: f } = (0, a.cf)([sv.A], () => ({
            activities: sv.A.getActivities(t.id),
            isMobileOnline: sv.A.isMobileOnline(t.id),
        })),
        h = (0, au.A)(t.id),
        { voiceChannel: p } = (0, aa.Ay)({ userId: t.id, guildId: o }),
        [x, A] = l.useState(!1),
        {
            avatarSrc: I,
            avatarDecorationSrc: v,
            eventHandlers: j,
        } = (0, ap.A)({ userId: t.id, guildId: o, size: aA, animateOnHover: !x }),
        b = aI ? al.Js : al.eu,
        y = l.useRef(null),
        C = l.useId(),
        E = (0, ac.r)({ user: t, guildId: o }),
        S = (0, af.tx)(t),
        N = g ? null : (0, af.MU)(r, { isMobile: f }),
        k =
            null != N
                ? eH.intl.formatToPlainString(eH.t["9Gofqp"], { name: S, presence: N })
                : eH.intl.formatToPlainString(eH.t.fGlxFS, { name: S }),
        T = l.useCallback(() => A(!0), []),
        O = l.useCallback(() => A(!1), []);
    return (0, i.jsxs)(ta.D, {
        onMouseEnter: T,
        onMouseLeave: O,
        focusProps: c === ey.d.MODAL_V2 ? { offset: { top: 4, right: 4, left: 4 } } : { offset: { right: 8 } },
        className: s()(ax.nM, { [ax.EY]: null != E }),
        "aria-label": k,
        "aria-describedby": C,
        onClick: u,
        onContextMenu: function (e) {
            (0, ar.L3)(e, async () => {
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
            (0, i.jsx)(am.A, { nameplate: x ? E : null, hovered: x, content: y, placement: ag.u.MUTUAL_FRIENDS_LIST }),
            (0, i.jsxs)("div", {
                ref: y,
                className: ax.Qs,
                children: [
                    (0, i.jsx)(b, {
                        ...j,
                        src: I,
                        avatarDecoration: v,
                        "aria-hidden": !0,
                        size: aA,
                        status: g ? P.clD.UNKNOWN : r,
                        isMobile: f,
                        className: ax.my,
                    }),
                    (0, i.jsxs)("div", {
                        className: ax.zH,
                        children: [
                            (0, i.jsx)(as.A, {
                                user: t,
                                className: ax.Tc,
                                usernameClass: ax.QC,
                                discriminatorClass: ax.D2,
                                showGuildTag: !0,
                            }),
                            (0, i.jsx)("div", {
                                id: C,
                                children: (0, i.jsx)(ao.A, {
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
var aj = n(393213);
function ab(e) {
    let { user: t, guildId: n, channelId: r, onClose: s } = e,
        { analyticsLocations: a } = (0, b.Ay)(),
        { context: o, trackUserProfileAction: d } = (0, $.NJ)(),
        { mutualFriends: u, mutualFriendsCount: c } = (0, ai.A)(t),
        g = (0, an.A)();
    return (
        l.useEffect(() => {
            !(function (e, t) {
                if (ee.A.isFetchingFriends(e)) return;
                let n = ee.A.getMutualFriendsCount(e);
                if (0 === n) return;
                let i = ee.A.getMutualFriends(e);
                (null == n || null == i || i.length !== n) && (0, rR.q0)(e, t);
            })(t.id, g);
        }, [t.id, g]),
        (0, i.jsx)(sY, {
            className: aj.XG,
            children:
                null == u
                    ? Array.from({ length: c ?? 10 }).map((e, t) =>
                          (0, i.jsxs)(
                              "div",
                              {
                                  className: aj.D$,
                                  children: [
                                      (0, i.jsx)(sS.F, { width: 40, opacity: 0.08 }),
                                      (0, i.jsx)(sS.F, { width: 135, opacity: 0.08 }),
                                  ],
                              },
                              t,
                          ),
                      )
                    : 0 === u.length
                      ? (0, i.jsx)(sF, {})
                      : u.map((e) => {
                            let { key: t, user: l, status: u } = e;
                            return (0, i.jsx)(
                                av,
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
var ay = n(398590),
    aC = n(345942),
    aE = n(3026),
    aS = n(664343),
    aN = n(247261);
let ak = (0, d.FT)(d._3.SIZE_16);
function aP(e) {
    let { user: t, guild: r, nick: s, onSelect: a } = e,
        { theme: o, themeType: u } = (0, sE.E)(),
        c = t.hasAvatarForGuild(r.id),
        g = l.useId(),
        m = eH.intl.formatToPlainString(eH.t.Ce2iXp, { guildName: r.name });
    return (0, i.jsxs)(ta.D, {
        focusProps: u === ey.d.MODAL_V2 ? { offset: { top: 4, right: 4, left: 4 } } : { offset: { right: 8 } },
        className: aN.nM,
        "aria-label": m,
        "aria-describedby": c || null != s ? g : void 0,
        onClick: a,
        onContextMenu: function (e) {
            (0, ar.L3)(e, async () => {
                let { default: e } = await Promise.all([
                    n.e(203112),
                    n.e(551353),
                    n.e(876364),
                    n.e(521332),
                    n.e(668756),
                    n.e(697395),
                    n.e(996907),
                    n.e(8159),
                    n.e(24312),
                    n.e(361922),
                    n.e(355059),
                    n.e(179028),
                    n.e(307564),
                    n.e(597622),
                    n.e(471505),
                    n.e(10234),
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
                    n.e(77413),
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
                    n.e(331764),
                    n.e(957643),
                    n.e(301815),
                    n.e(713398),
                    n.e(10985),
                    n.e(171206),
                    n.e(828178),
                    n.e(45036),
                    n.e(974119),
                    n.e(109383),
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
                    n.e(377016),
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
                    n.e(212037),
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
                    n.e(980925),
                    n.e(631358),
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
                    n.e(423775),
                    n.e(704727),
                    n.e(374916),
                    n.e(214285),
                    n.e(248330),
                    n.e(373004),
                    n.e(803332),
                    n.e(862490),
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
                    n.e(667092),
                    n.e(296244),
                    n.e(709657),
                    n.e(859991),
                    n.e(709371),
                    n.e(599719),
                    n.e(480436),
                    n.e(987478),
                    n.e(531741),
                    n.e(390213),
                    n.e(939171),
                    n.e(465157),
                    n.e(490010),
                    n.e(916758),
                    n.e(258398),
                    n.e(858337),
                    n.e(929792),
                    n.e(660249),
                    n.e(652212),
                    n.e(60086),
                    n.e(612287),
                    n.e(720064),
                    n.e(733416),
                    n.e(97210),
                    n.e(260218),
                    n.e(305557),
                    n.e(321640),
                    n.e(938579),
                    n.e(159957),
                    n.e(36227),
                    n.e(144141),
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
                    n.e(830221),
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
                    n.e(797618),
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
                    n.e(528038),
                    n.e(81398),
                    n.e(733314),
                    n.e(540085),
                    n.e(932747),
                    n.e(93685),
                    n.e(118504),
                    n.e(994905),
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
                    n.e(129034),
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
            (0, i.jsx)(lM.Ay, {
                "aria-hidden": !0,
                tabIndex: -1,
                guild: r,
                showBadge: !0,
                className: null != r.icon ? aN.Kk : aN.lN,
                badgeStrokeColor: (0, nq.M)(o) ? p.A.unsafe_rawColors.PRIMARY_600.css : p.A.unsafe_rawColors.WHITE.css,
                badgeTooltipColor: aS.oM.PRIMARY,
                badgeTooltipDelay: 300,
                size: lM.Ay.Sizes.MEDIUM,
                active: !0,
            }),
            (0, i.jsxs)("div", {
                className: aN.zH,
                children: [
                    (0, i.jsx)("div", { className: aN.UU, children: r.name }),
                    c &&
                        (0, i.jsxs)("div", {
                            id: g,
                            className: aN.C9,
                            children: [
                                (0, i.jsx)(al.eu, {
                                    src: t.getAvatarURL(r.id, ak),
                                    size: d._3.SIZE_16,
                                    className: aN.my,
                                    "aria-hidden": !0,
                                }),
                                (0, i.jsx)(eJ.E, {
                                    variant: "body-xs/medium",
                                    children: (0, i.jsx)(aE.A, {
                                        delay: 300,
                                        children: s ?? X.Ay.getName(r.id, void 0, t),
                                    }),
                                }),
                            ],
                        }),
                    !c &&
                        null != s &&
                        (0, i.jsx)(eJ.E, {
                            id: g,
                            variant: "body-xs/medium",
                            children: (0, i.jsx)(aE.A, { delay: 300, children: s }),
                        }),
                ],
            }),
        ],
    });
}
function aT(e) {
    let { user: t, onClose: n } = e,
        { trackUserProfileAction: l } = (0, $.NJ)(),
        { mutualGuilds: r, isFetching: s } = (0, ai.A)(t);
    return (0, i.jsx)(sY, {
        className: aj.XG,
        fade: !0,
        children:
            null == r && s
                ? Array.from({ length: 10 }).map((e, t) =>
                      (0, i.jsxs)(
                          "div",
                          {
                              className: aj.Y7,
                              children: [
                                  (0, i.jsx)(sS.F, { width: 40, opacity: 0.08 }),
                                  (0, i.jsx)(sS.F, { width: 135, opacity: 0.08 }),
                              ],
                          },
                          t,
                      ),
                  )
                : (null != r || s) && r?.length !== 0
                  ? r?.map((e) => {
                        let { guild: r, nick: s } = e;
                        return (0, i.jsx)(
                            aP,
                            {
                                user: t,
                                guild: r,
                                nick: s,
                                onSelect: () => {
                                    (l({ action: "PRESS_MUTUAL_GUILD" }), (0, aC.u)(r.id), n(), (0, ay.jH)());
                                },
                            },
                            r.id,
                        );
                    })
                  : (0, i.jsx)(sB, {}),
    });
}
var aO = n(885574),
    aR = n(669815),
    a_ = n(331322),
    aL = n(591410),
    aw = n(881116),
    aM = n(506774),
    aD = n(531913),
    aG = n(131411),
    aU = n(503275),
    aF = n(316601),
    aB = n(469958);
let aW = "conjureServerWidgetUpsellDismissals";
var aH = n(763314),
    aV = n(258576);
function az(e) {
    let { widget: t, guildId: n, currentUser: r, onDismiss: s } = e,
        o = (function (e, t, n) {
            let { applicationId: i } = t,
                r = (0, a.bG)([Y.A], () => Y.A.getGuild(n)),
                s = (0, ed.h)(i),
                o = (0, a.bG)([aF.A], () => aF.A.getProject(i)?.owner_user_id, [i]),
                d = (0, aU.vm)(o),
                u = (0, aD.A)(e, i),
                c = l.useMemo(() => ({ ...u, isLoading: !1, hasIdentity: !0 }), [u]);
            return null == r || null == s
                ? null
                : { guild: r, application: s, creator: null != o ? d : null, rendererProps: c };
        })(r.id, t, n);
    if (null == o) return null;
    let { guild: d, application: u, creator: c, rendererProps: g } = o;
    return (0, i.jsx)(a_.B, {
        children: (0, i.jsx)(aL.A, {
            user: r,
            widget: t,
            rendererProps: g,
            allowEditing: !1,
            subtle: !0,
            exclusiveCTA: !0,
            cta: (0, i.jsx)(aL.A.Cta, {
                icon: (0, i.jsx)(lM.Ay, { guild: d, size: lM.Ay.Sizes.MEDIUM, active: !0, "aria-hidden": !0 }),
                heading: eH.intl.formatToPlainString(aV.default["uIb8U+"], { guildName: d.name }),
                content: eH.intl.formatToPlainString(aV.default.ZZywee, { applicationName: u.name }),
                attribution:
                    null != c
                        ? (0, i.jsx)(a_.B, {
                              direction: "horizontal",
                              gap: 8,
                              align: "center",
                              children: (0, i.jsx)(aw.A, { creator: c, guildId: n, color: "text-subtle" }),
                          })
                        : null,
                buttons: (0, i.jsxs)(i.Fragment, {
                    children: [
                        (0, i.jsx)(sr.Q, {
                            variant: "secondary",
                            textVariant: "body-sm/medium",
                            text: eH.intl.string(eH.t.WAI6xu),
                            onClick: s,
                        }),
                        (0, i.jsx)(nU.$, {
                            variant: "primary",
                            size: "sm",
                            text: eH.intl.string(aV.default.j6ztO0),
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
                n = (0, aG.A)(),
                [i, r] = l.useState(() => aM.w.get(aW)?.[e] ?? []),
                s = t.find((e) => {
                    let { guildId: t } = e;
                    return !i.includes(t);
                }),
                a = s?.guildId,
                o = s?.widgets[0],
                d = l.useCallback(() => {
                    if (null != a) {
                        let t;
                        ((t = aM.w.get(aW) ?? {}),
                            aM.w.set(aW, { ...t, [e]: [...(t[e] ?? []), a] }),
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
        n = nL();
    return t && !n;
}
n(270544);
var a6 = n(410453);
function a2(e) {
    let { className: t } = e,
        { trackUserProfileEditAction: r } = (0, $.NJ)(),
        a = (0, aG.A)(),
        o = l.useCallback(() => {
            (r({ action: "PRESS_ADD_WIDGET" }),
                (0, t2.mM)(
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
            (0, i.jsx)(eJ.E, {
                className: a6.DD,
                variant: "body-sm/semibold",
                color: "text-subtle",
                children: eH.intl.string(eH.t.OYlggR),
            }),
            (0, i.jsx)(nU.$, {
                icon: nm.PlusSmallIcon,
                text: eH.intl.string(eH.t["lBG2s/"]),
                size: "sm",
                variant: "secondary",
                disabled: a,
                onClick: o,
            }),
            a &&
                (0, i.jsx)(eJ.E, {
                    className: a6.p0,
                    variant: "body-xs/normal",
                    color: "text-subtle",
                    tag: "p",
                    role: "status",
                    children: eH.intl.formatToPlainString(eH.t.PnKwcR, { maxWidgets: 10 }),
                }),
        ],
    });
}
var a4 = n(192),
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
                (0, rY.Y5)(a)
                    ? (s({ action: "WIDGET_ADDED", ...a.getProfileEditAnalyticsOptions() }),
                      (0, r$.XA)(ti.jM.WIDGET_ADDED),
                      !0)
                    : ((0, rY.eH)() &&
                          (0, a9.P0)({
                              text: eH.intl.formatToPlainString(eH.t.PnKwcR, { maxWidgets: 10 }),
                              variant: "critical",
                          }),
                      !1),
            [a, s],
        );
    return (0, i.jsx)(aL.A, {
        user: t,
        widget: a,
        allowEditing: !1,
        subtle: !0,
        cta: (0, i.jsx)(aL.A.Cta, {
            showSuggestedForYou: !0,
            heading: eH.intl.format(eH.t.OIzLCy, { applicationName: n.name }),
            content: eH.intl.format(eH.t.BQySru, { applicationName: n.name }),
            buttons: (0, i.jsxs)(i.Fragment, {
                children: [
                    (0, i.jsx)(nu.m, {
                        text: eH.intl.string(eH.t.WAI6xu),
                        ariaHidden: !0,
                        children: (0, i.jsx)(oe.S, {
                            variant: "secondary",
                            size: "sm",
                            icon: nM.XSmallIcon,
                            "aria-label": eH.intl.string(eH.t.WAI6xu),
                            onClick: () => {
                                r(eW.i.USER_DISMISS);
                            },
                        }),
                    }),
                    (0, i.jsx)(nu.m, {
                        text: eH.intl.string(eH.t["lBG2s/"]),
                        ariaHidden: !0,
                        children: (0, i.jsx)(oe.S, {
                            variant: "primary",
                            size: "sm",
                            icon: ot.CheckmarkSmallIcon,
                            "aria-label": eH.intl.formatToPlainString(eH.t.KfGahB, { applicationName: n.name }),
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
        A = oO(h && p ? eH.intl.string(eH.t.nKA6v8) : void 0);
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
            firstTimeBody: eH.intl.string(eH.t["5B3F2W"]),
            add: eH.intl.string(eH.t.Hcgz2S),
            remove: eH.intl.string(eH.t["19b82d"]),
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
                        action: ti.Mq.WISHLIST_ITEM_CLICKED,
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
                        action: ti.Mq.WISHLIST_ITEM_CLICKED,
                        skuId: r.sku.id,
                        productLines: new Set([r.sku.productLine]),
                    }),
                    I()));
        }, [I, r.sku, v, T, C]),
        _ = l.useCallback(() => {
            ((0, r$.XA)(ti.jM.SOMETHING_WENT_WRONG), nX.O.announce(eH.intl.string(eH.t.F8FvUy)));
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
                    (n = G ? (0, oc.T)(t) : eH.intl.formatToPlainString(eH.t.ZBB4Ty, { productName: (0, oc.T)(t) })),
                    !0 === y ? eH.intl.formatToPlainString(eH.t.s9RZ1r, { label: n }) : n),
                "aria-describedby": null != k ? N : void 0,
                topLeftContent: null != k ? (0, i.jsx)(oL.A, { id: N, countdown: k, variant: "profile" }) : void 0,
                children: [
                    !0 === y && (0, i.jsx)(sh.N, { className: oG.Pf }),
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
                giftingOrigin: lf.vQ.USER_PROFILE_WISHLIST,
                analyticsLocations: a,
            });
        }, [t.sku.id, t.sku.applicationId, r, a]),
        u = l.useCallback(() => {
            let e = r.id === s.id;
            (0, ou.a)(
                t.sku,
                { isGift: !e, giftRecipient: r, giftingOrigin: lf.vQ.USER_PROFILE_WISHLIST },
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
            giftingOrigin: lf.vQ.USER_PROFILE_WISHLIST,
            analyticsLocations: a,
        }),
        g = l.useMemo(
            () => () => {
                let e = n.id === o.id;
                (0, os.A)({
                    skuId: t.sku.id,
                    isGift: !e,
                    giftingOrigin: lf.vQ.USER_PROFILE_WISHLIST,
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
            if (n) return void (0, oo.x)(lu.M);
            let e = r.id === s.id,
                i = t.skuId;
            (0, oa.A)({
                isGift: !e,
                giftRecipient: r,
                giftingOrigin: lf.vQ.USER_PROFILE_WISHLIST,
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
var oY = n(788593),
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
        d = (0, rN.VU)(),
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
    o1 = n(367920),
    o6 = n(945810);
let o2 = (0, o6.mj)({
    name: "2026-11-profile-widget-add-animation",
    kind: "user",
    defaultConfig: { enabled: !1 },
    variations: { 0: { enabled: !1 }, 1: { enabled: !0 } },
});
var o4 = n(366209);
let o3 = -(0, tI.xI)(p.A.space.PX_24);
function o7(e) {
    let { animate: t, modalKey: n, children: r } = e,
        s = (0, o$.k)(),
        a = (0, t2.Ry)(n, s),
        o = (0, t2.LA)(n, s),
        d = (0, o1.y)(s),
        u = (0, oQ.CG)(),
        c = l.useContext(eR.C).reducedMotion.enabled,
        g = u?.transition === x.ip.ENTERING,
        m = null == u || (o && (g || u.transition === x.ip.ENTERED)),
        f = g || u?.isTopModalVisually === !1,
        { opacity: h, offset: p } = (0, o0.z)(
            {
                from: { opacity: 0, offset: o3 },
                to: { opacity: 1, offset: 0 },
                pause: t && a && (!m || d),
                delay: t && f ? 100 : 0,
                config: { duration: c ? 100 : 133 },
            },
            t ? "animate-always" : "animate-never",
        );
    return (0, i.jsx)(rd.animated.div, {
        className: o4.HL,
        style: { opacity: h, transform: c ? "none" : p.to((e) => (0 === e ? "none" : `translateY(${e}px)`)) },
        children: r,
    });
}
function o8(e) {
    return o2.useConfig({ location: "UserProfileModalV2Widgets.add" }).enabled ? (0, i.jsx)(o7, { ...e }) : e.children;
}
var o5 = n(151869),
    o9 = n(540185);
function de(e) {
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
        l && o(o9.x.CLIPS_GALLERY),
        o(o9.x.FAVORITE_GAMES),
        o(o9.x.PLAYED_GAMES),
        d("1346069614634864772"),
        o(o9.x.CURRENT_GAMES),
        o(o9.x.WANT_TO_PLAY_GAMES),
        d("1323482066758930452"),
        r.slice(0, 6)
    );
}
let dt = (0, o6.mj)({
    name: "2026-10-user-profile-widget-suggestions",
    kind: "user",
    defaultConfig: { enabled: !1 },
    variations: { 1: { enabled: !0, suggestionsLocation: "below" }, 2: { enabled: !0, suggestionsLocation: "above" } },
});
var dn = n(116281),
    di = n(661439),
    dl = n(90165);
function dr(e) {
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
        o && (0, di.X)();
    }, [o]);
    let d = l.useMemo(() => i.map((e) => e?.getCanonicalGameId() ?? null), [i]),
        u = (0, a.yK)([dl.A], () => d.map((e) => (null != e ? dl.A.getGameDuration(e) : 0))),
        c = (0, a.yK)([dl.A], () => d.map((e) => (null != e ? dl.A.getLastPlayedDateTime(e) : null)));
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
var ds = n(224360),
    da = n(942742),
    dd = n(843393);
function du(e) {
    return e.getUniqueKey();
}
function dc(e) {
    let { children: t, onWidgetAddedFromBelow: n } = e,
        r = (0, dn.A)(),
        s = dr(r),
        o = (0, a.bG)([rq.Ay], () => rq.Ay.hasClips()),
        d = (0, aG.A)(),
        u = l.useMemo(() => de({ addableWidgets: r, applicationAffinityData: s, hasClips: o }), [r, s, o]),
        c = !d && u.length >= 2;
    return (0, i.jsxs)(i.Fragment, {
        children: [
            c && (0, i.jsx)(dg, { suggestions: u, suggestionsLocation: "above" }),
            t,
            c && (0, i.jsx)(dg, { suggestions: u, suggestionsLocation: "below", onWidgetAdded: n }),
        ],
    });
}
function dg(e) {
    let t = dt.useConfig({ location: "UserProfileModalV2WidgetSuggestions" });
    return t.enabled && t.suggestionsLocation === e.suggestionsLocation ? (0, i.jsx)(dm, { ...e }) : null;
}
function dm(e) {
    let { suggestions: t, suggestionsLocation: n, onWidgetAdded: r } = e,
        { trackUserProfileEditAction: a } = (0, $.NJ)(),
        { focusAddedWidget: o } = (0, a4.r)(),
        [d, u] = (0, eB.kn)([eT.M.USER_PROFILE_WIDGET_SUGGESTIONS], { bypassAutoDismiss: !0 }),
        c = l.useCallback(
            (e, t) =>
                (0, i.jsx)(da.A, {
                    widget: e,
                    size: "small",
                    compact: !0,
                    listItemProps: t,
                    onAddWidget: () => {
                        (o(e.getUniqueKey()), r?.());
                    },
                    trackUserProfileEditAction: a,
                }),
            [o, r, a],
        );
    return d !== eT.M.USER_PROFILE_WIDGET_SUGGESTIONS
        ? null
        : (0, i.jsx)(ds.A, {
              className: s()(dd.uW, "above" === n && dd.G1),
              compactHeader: !0,
              headingVariant: "below" === n ? "body-xs/normal" : void 0,
              onDismiss: () => u(eW.i.USER_DISMISS),
              children: (0, i.jsx)(o5.A, {
                  items: t,
                  getItemKey: du,
                  renderItem: c,
                  gap: 8,
                  edgeFade: 80,
                  scrollStep: "item",
                  iconButtonSize: "sm",
                  className: dd.Dk,
                  scrollerClassName: dd.jv,
                  itemClassName: dd.Vs,
                  actionsClassName: dd.o1,
                  maintainFocusOnReorder: !0,
                  "aria-label": eH.intl.string(eH.t["+EIBSA"]),
              }),
          });
}
var df = n(269507);
function dh(e) {
    let { widgets: t, trackUserProfileEditAction: n } = e;
    return (0, i.jsx)("ul", {
        className: df.ZW,
        "aria-label": eH.intl.string(eH.t["+EIBSA"]),
        children: t.map((e) =>
            (0, i.jsx)(
                "li",
                { children: (0, i.jsx)(da.A, { widget: e, size: "small", trackUserProfileEditAction: n }) },
                e.getUniqueKey(),
            ),
        ),
    });
}
function dp(e) {
    let { trackUserProfileEditAction: t } = e,
        r = (0, dn.A)(),
        s = dr(r),
        o = de({ addableWidgets: r, applicationAffinityData: s, hasClips: (0, a.bG)([rq.Ay], () => rq.Ay.hasClips()) }),
        d = l.useCallback(() => {
            (t({ action: "PRESS_ADD_WIDGET" }),
                (0, t2.mM)(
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
            (0, i.jsx)(dh, { widgets: o, trackUserProfileEditAction: t }),
            (0, i.jsx)(nU.$, { text: eH.intl.string(eH.t["/NKLK5"]), size: "sm", variant: "secondary", onClick: d }),
        ],
    });
}
function dx(e) {
    let { userId: t } = e,
        { trackUserProfileAction: n, trackUserProfileEditAction: r } = (0, $.NJ)(),
        s = l.useRef(!1),
        o = (0, a.bG)([ee.A], () => ee.A.getUserProfile(t)?.fetchError != null, [t]);
    return (
        l.useEffect(() => {
            s.current || o || (n({ action: "VIEW_WIDGETS_EMPTY_STATE" }), (s.current = !0));
        }, [o, n]),
        (0, i.jsxs)("div", {
            className: df.Ie,
            children: [
                (0, i.jsxs)("div", {
                    className: df.FS,
                    children: [
                        (0, i.jsx)(nD.D, {
                            variant: "heading-sm/medium",
                            color: "text-strong",
                            children: eH.intl.string(eH.t["oqalC+"]),
                        }),
                        (0, i.jsx)(eJ.E, {
                            variant: "body-sm/normal",
                            color: "text-default",
                            children: o ? eH.intl.string(eH.t["+W59o5"]) : eH.intl.string(eH.t.O9SQ1c),
                        }),
                    ],
                }),
                !o &&
                    (0, i.jsxs)(i.Fragment, {
                        children: [(0, i.jsx)(aK, {}), (0, i.jsx)(dp, { trackUserProfileEditAction: r })],
                    }),
            ],
        })
    );
}
function dA() {
    return (0, i.jsxs)("div", {
        className: o4.mJ,
        children: [
            (0, i.jsx)(aO.CircleInformationIcon, { size: "xs" }),
            (0, i.jsx)(eJ.E, {
                variant: "body-xs/normal",
                color: "text-muted",
                children: eH.intl.string(eH.t["7blcz6"]),
            }),
        ],
    });
}
function dI(e) {
    let { user: t, guildId: n, channelId: r, modalKey: s, onWidgetAddedFromBelow: o } = e,
        d = (0, a0.A)(t.id),
        u = (0, a.bG)([eh.default, rz.A], () => eh.default.getId() === t.id && null !== rz.A.getPendingWidgets(), [
            t.id,
        ]),
        [c, g] = (0, a.yK)(
            [ee.A],
            () => [
                ee.A.isFetchingProfile(t.id) || ee.A.isFetchingProfile(t.id, n),
                ee.A.getUserProfile(t.id)?.fetchEndedAt,
            ],
            [t.id, n],
        ),
        { addedKeys: m, entranceKeys: f } = (function (e) {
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
        })({ userId: t.id, widgets: d, isFetchingProfile: c, fetchEndedAt: g, isShowingPendingWidgets: u }),
        h = a1(t.id),
        p = (function () {
            let [e, t] = (0, a.yK)([aZ.A], () => [aZ.A.ipCountryCode, aZ.A.ipCountryCodeRequest]),
                n = (0, aq.Z)();
            return (
                l.useEffect(() => {
                    null == e && null == t && n && (0, aR.xe)();
                }, [e, t, n]),
                "GB" === e && n
            );
        })(),
        x = 0 === d.length && h,
        A = l.useMemo(() => d.filter(rH.fu), [d]),
        I = l.useMemo(() => d.filter((e) => e instanceof aJ.R), [d]);
    function v() {
        let e = d.map((e, l) => {
            let a = e.getUniqueKey(),
                o = (0, i.jsx)(oX.u, { widget: e, user: t, guildId: n, channelId: r, allowEditing: h, index: l }, a);
            return f.has(a) ? (0, i.jsx)(o8, { modalKey: s, animate: m.has(a), children: o }, a) : o;
        });
        return (0, i.jsxs)(i.Fragment, {
            children: [
                h &&
                    (0, i.jsxs)(i.Fragment, {
                        children: [
                            (0, i.jsx)(a2, { className: o4.cG }),
                            p && (0, i.jsx)(dA, {}),
                            (0, i.jsx)(oi, {}),
                            (0, i.jsx)(aK, {}),
                        ],
                    }),
                h ? (0, i.jsx)(dc, { onWidgetAddedFromBelow: o, children: e }) : e,
            ],
        });
    }
    return ((0, a$.Y)(h, A),
    !(function (e, t) {
        let n = l.useMemo(() => t.map((e) => e.applicationId), [t]);
        (0, ed.A)(n);
        let { data: i, refetch: r } = (0, aX.P)(e),
            s = l.useRef(null !== i);
        l.useEffect(() => {
            s.current && ((s.current = !1), r());
        }, [r]);
    })(t.id, I),
    x)
        ? (0, i.jsx)(dx, { userId: t.id })
        : h
          ? (0, i.jsx)(a4.D, { children: v() })
          : v();
}
function dv(e) {
    var t;
    let n,
        r,
        { user: o, ...d } = e,
        u = l.useRef(null);
    (0, aQ.i)({ containerRef: u });
    let c = l.useCallback(() => {
            requestAnimationFrame(() => {
                u.current?.scrollTo({ top: 0, behavior: tN.Ay.useReducedMotion ? "auto" : "smooth" });
            });
        }, []),
        g = ((t = o.id), (n = (0, a.bG)([eh.default], () => eh.default.getId() === t)), (r = r6()), n && null != r);
    return (0, i.jsxs)(sY, {
        "data-scroller": !0,
        scrollerRef: u,
        className: s()(o4.XG, { [o4.az]: g }),
        fade: !0,
        children: [(0, i.jsx)(oJ, { scrollerRef: u }), (0, i.jsx)(dI, { user: o, onWidgetAddedFromBelow: c, ...d })],
    });
}
var dj = n(115560),
    db = n(777480),
    dy = n(825484),
    dC = n(952270),
    dE = n(444927),
    dS = n(895360),
    dN = n(521440),
    dk = n(721932),
    dP = n(832163),
    dT = n(501838),
    dO = n(44724),
    dR = n(808247),
    d_ = n(673843),
    dL = n(855052),
    dw = n(342442),
    dM = n(658946),
    dD = n(535089),
    dG = n(698253),
    dU = n(174947),
    dF = n(840411),
    dB = n(387325),
    dW = n(416415),
    dH = n(419731),
    dV = n(451395),
    dz = n(823016),
    dY = n(100741);
function dK(e) {
    let { item: t, index: n, wishlistId: l, onReorder: r, children: s } = e,
        { manageFocusOnReorder: a } = (0, dz.r)();
    return (0, i.jsx)(dV.mG, {
        index: n,
        itemId: String(t.skuId),
        listType: String(l),
        itemType: "WISHLIST_ITEM",
        itemPreviewProps: { item: t },
        "aria-label": eH.intl.formatToPlainString(eH.t["7SnyMA"], { positionNumber: n + 1 }),
        onReorder: r,
        onEnd: () => a(String(t.skuId)),
        className: dY.C,
        dropBeforeClassName: dY.A,
        dropAfterClassName: dY.Ze,
        draggingClassName: dY.Id,
        children: (0, i.jsx)("div", { className: dY.An, children: s }),
    });
}
let dq = l.memo(function (e) {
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
        { registerDragHandleRef: f } = (0, dz.r)(),
        h = l.useCallback(() => {
            g(t.skuId);
        }, [g, t.skuId]),
        p = l.useMemo(
            () =>
                a
                    ? (0, i.jsx)(dV.jV, {
                          buttonRef: f(String(t.skuId)),
                          className: dY.BU,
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
              children: (0, i.jsx)(dK, { item: t, index: n, wishlistId: o, onReorder: u, children: x }),
          })
        : (0, i.jsx)("li", { children: x });
});
function dX(e) {
    let { items: t, profileOwner: n, guildId: r, showEditingControls: s, ackedAt: o } = e,
        d = C.default.getCurrentUser(),
        { labelsEnabled: u, reorderEnabled: c } = (0, dB.Zf)("UserProfileModalV2WishlistGrid"),
        g = l.useMemo(() => t.filter(dU.xZ).map((e) => e.shopUnpublishedAt), [t]),
        m = (0, op.N)(g),
        { defaultWishlistId: f } = (0, a.cf)([ee.A], () => ({ defaultWishlistId: ee.A.getFirstWishlistId(n.id) })),
        h = (0, dW.Ay)(t, c && null != d && d.id !== n.id),
        { isDragging: p } = (0, ol.V)((e) => ({ isDragging: e.isDragging() })),
        [x, A] = l.useState([]),
        I = l.useCallback((e) => {
            A((t) => (t.includes(e) ? t : [...t, e]));
        }, []),
        v = l.useCallback(
            (e, t) => {
                if (e === t || null == f || 0 === h.length || e < 0 || e >= h.length || t < 0 || t >= h.length) return;
                let n = sA.A.getWishlist(f);
                if (null == n) return;
                let i = h[e],
                    { newWishlistData: l, previousSkuId: r, nextSkuId: s } = (0, dF.Ap)(n, h, e, t);
                dR.A.reorderWishlistItem(f, i.skuId, { previousSkuId: r, nextSkuId: s, newWishlistData: l });
            },
            [f, h],
        );
    if (null == d || null == f) return null;
    let j = (0, i.jsxs)(i.Fragment, {
        children: [
            m && (0, i.jsx)(dB.m4, { location: "UserProfileModalV2WishlistGrid" }),
            (0, i.jsx)("ul", {
                className: dY.Vg,
                children: h.map((e, t) =>
                    (0, i.jsx)(
                        dq,
                        {
                            item: e,
                            index: t,
                            profileOwner: n,
                            guildId: r,
                            showEditingControls: s,
                            wishlistId: f,
                            isDragging: p,
                            onReorder: v,
                            isNew: (0, dH.f3)(e.addedAt, o) && !x.includes(e.skuId),
                            onClick: I,
                            showShopUnpublishLabel: u,
                        },
                        e.skuId,
                    ),
                ),
            }),
        ],
    });
    return s ? (0, i.jsx)(dz.B, { emptyListFallbackRef: null, children: j }) : j;
}
function dZ(e) {
    let t = C.default.getCurrentUser()?.id,
        n = null != t && t !== e.profileOwner.id;
    return (0, i.jsx)(dG.P, { isGifting: n, children: (0, i.jsx)(dX, { ...e }) });
}
var dJ = n(815021),
    d$ = n(299679),
    dQ = n(820847);
n(667532);
var d0 = n(802494),
    d1 = n(172218),
    d6 = n(2157),
    d2 = n(95817),
    d4 = n(74135),
    d3 = n(964164);
let d7 = oD.Z.SIZE_90;
function d8(e) {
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
        h = (0, d$.Ar)(),
        p = (0, dE.A)(() => (0, dj.A)()),
        { handleVisibilityChange: x } = (0, d2.G)(p),
        A = (0, d1.K)(x, 0.5, h?.surface != null),
        I = l.useCallback(() => {
            (f({
                wishlistId: g,
                action: ti.Mq.WISHLIST_ITEM_CLICKED,
                skuId: t.id,
                productLines: new Set([t.productLine]),
            }),
                h?.surface != null &&
                    np.default.track(P.HAw.WISHLIST_ITEM_CLICKED, {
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
            spec: d7,
            cardStyle: s()(d3.Nr, a),
            skuPreviewStyle: s()(d3.ev, o),
            onHoverOrFocusChange: d,
            onClick: I,
            "aria-label": c,
            children: m,
        }),
    });
}
function d5(e) {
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
                    (await dR.A.addSkuToWishlist(t.id, n), u?.(), a?.({ tabSection: ti.RP.WISHLIST }));
                } catch (e) {
                    ((0, a9.P0)({ text: eH.intl.string(eH.t.F8FvUy), variant: "critical" }),
                        nX.O.announce(eH.intl.string(eH.t.F8FvUy)));
                } finally {
                    f(!1);
                }
            }
        }, [t, n, m, a, u]),
        p = l.useMemo(() => s()({ [d3.zW]: r || m }, o), [r, m, o]);
    return (0, i.jsxs)(d8, {
        "aria-label": eH.intl.formatToPlainString(eH.t.xRjJBe, { productName: (0, oc.T)(t) }),
        sku: t,
        wishlistOwner: d,
        skuPreviewStyle: p,
        onClick: h,
        isHoveringOrFocusing: r,
        ...g,
        children: [(0, i.jsx)(oR.oU, { isHoveringOrFocusing: r, loading: m }), !r && !m && c],
    });
}
function d9(e) {
    let { sku: t, analyticsLocations: n, ...l } = e,
        { analyticsLocations: r } = (0, b.Ay)(...(n ?? []), j.A.SLAYER_STOREFRONT_WISHLIST_ITEM_CARD),
        s = (0, d6.D)({ surface: "sku_purchase_badge", applicationId: t.applicationId, skuId: t.id });
    return (0, i.jsx)(d5, {
        sku: t,
        analyticsLocations: r,
        promotion: null != s ? (0, i.jsx)(d4.s, { spec: d7, icon: s.Icon, tooltipText: s.tooltip }) : null,
        ...l,
    });
}
function ue(e) {
    let { sku: t, ...n } = e,
        r = l.useMemo(() => {
            switch (t?.tenantMetadata?.collectibles?.type) {
                case or.R.PROFILE_EFFECT:
                case or.R.NAMEPLATE:
                case or.R.BUNDLE:
                case or.R.PROFILE_FRAME:
                    return;
                case or.R.AVATAR_DECORATION:
                    return d3.ML;
                default:
                    return s()(d3.ML, d3.ZY);
            }
        }, [t?.tenantMetadata?.collectibles?.type]);
    return (0, i.jsx)(d5, { sku: t, skuPreviewStyle: r, ...n });
}
function ut(e) {
    let { sku: t, ...n } = e;
    return (0, i.jsx)(d5, { sku: t, skuPreviewStyle: oU.MO, ...n });
}
function un(e) {
    let { sku: t, ...n } = e,
        [r, s] = l.useState(!1);
    switch (t.productLine) {
        case P.EZt.SOCIAL_LAYER_GAME_ITEM:
            return (0, i.jsx)(d9, { sku: t, isHoveringOrFocusing: r, setIsHoveringOrFocusing: s, ...n });
        case P.EZt.COLLECTIBLES:
            return (0, i.jsx)(ue, { sku: t, isHoveringOrFocusing: r, setIsHoveringOrFocusing: s, ...n });
        case P.EZt.PREMIUM:
            return (0, i.jsx)(ut, { sku: t, isHoveringOrFocusing: r, setIsHoveringOrFocusing: s, ...n });
        default:
            return null;
    }
}
var ui = n(609965);
function ul(e) {
    let { wishlist: t, guildId: n, handleOpenUserProfileModal: l, analyticsLocations: r, className: o, items: d } = e,
        u = (0, a.bG)([C.default], () => C.default.getUser(t?.userId));
    return (0, i.jsx)("ul", {
        className: s()(ui.Vg, o),
        children: d.map((e, s) => {
            let { sku: a, itemSource: o } = e;
            return (0, i.jsx)(
                d$.dB,
                {
                    newValue: { positionInSection: s, skuId: a.id, itemSource: o, productLine: a.productLine },
                    children: (0, i.jsx)(un, {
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
var ur = n(927813);
let us = 90 * ur.A.Millis.DAY,
    ua = 90 * ur.A.Millis.DAY;
var uo = n(469364);
function ud(e) {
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
                [u, c] = (0, eB.Wl)(
                    eT.M.USER_PROFILE_WISHLIST_RECOMMENDATIONS,
                    { showAfterTimestamp: d + ua, cooldownDurationMs: us },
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
        ? (0, i.jsx)(uu, {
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
function uu(e) {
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
                { recommendations: a, status: o } = (0, d0.Ul)({ userId: t, numItems: i, source: s }),
                d = l.useMemo(() => new Set(n?.items.map((e) => e.skuId) ?? []), [n]),
                u = "success" === o && !d.has(lf.pe.TIER_2);
            return {
                items: l.useMemo(() => {
                    let e = a.filter((e) => !d.has(e.id)).map((e) => ({ sku: e, itemSource: "recommendation" }));
                    return (u && e.unshift({ sku: (0, dF.rI)(), itemSource: "takeover" }), e.slice(0, r));
                }, [a, d, u, r]),
                status: o,
            };
        })({
            userId: t.id,
            wishlist: r,
            numWishlistItemsToRecommend: 15,
            maxWishlistItemsToShow: 8,
            source: dQ.B.USER_PROFILE,
        });
    return 0 === g.length
        ? null
        : (0, i.jsxs)("div", {
              className: s()(uo.kL, d),
              children: [
                  (0, i.jsxs)("div", {
                      className: uo.wx,
                      children: [
                          (0, i.jsx)(eJ.E, {
                              variant: "body-xs/normal",
                              color: "text-subtle",
                              children: eH.intl.string(eH.t["+GB8Kt"]),
                          }),
                          u &&
                              (0, i.jsx)("div", {
                                  className: uo.b,
                                  children: (0, i.jsx)(dJ.J, { size: "xs", onClick: c }),
                              }),
                      ],
                  }),
                  (0, i.jsx)(d$.dB, {
                      newValue: {
                          impressionSessionId: o,
                          surface: "user_profile_wishlist_suggestions_grid",
                          wishlistOwnerId: t.id,
                          wishlistId: r?.id,
                          analyticsLocations: a,
                      },
                      children: (0, i.jsx)(ul, {
                          items: g,
                          guildId: n,
                          wishlist: r,
                          className: s()(uo.Vg, uo.e6),
                          analyticsLocations: a,
                      }),
                  }),
              ],
          });
}
var uc = n(165862),
    ug = n(431194);
function um(e) {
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
                        let t = nx.Ay.getApplicationIconURL({ id: e.id, icon: e.icon, size: 20 });
                        return {
                            id: `browse-social-layer-storefront-${e.id}`,
                            label: eH.intl.formatToPlainString(eH.t["HDT/rg"], { applicationName: e.name }),
                            iconLeft:
                                null != t ? () => (0, i.jsx)("img", { className: ug.I, src: t, alt: "" }) : nt.ShopIcon,
                            leadingAccessory:
                                null != t ? { type: "image", src: t } : { type: "icon", icon: nt.ShopIcon },
                            action: () => n?.(e.id),
                        };
                    }),
                [t, n],
            );
        })({ applications: (0, ed.A)(o), handleOpenGameShop: s }),
        m = l.useMemo(
            () =>
                (0, i.jsxs)(tJ.rX, {
                    children: [
                        null != r &&
                            (0, i.jsx)(tJ.Dr, {
                                id: "browse-collectibles-shop",
                                label: eH.intl.string(eH.t["5upuqx"]),
                                iconLeft: nt.ShopIcon,
                                leadingAccessory: { type: "icon", icon: nt.ShopIcon },
                                action: r,
                            }),
                        null != a &&
                            (0, i.jsx)(tJ.Dr, {
                                id: "add-nitro-to-wishlist",
                                label: eH.intl.string(eH.t.lG6a5x),
                                iconLeft: tA.NitroWheelIcon,
                                leadingAccessory: { type: "icon", icon: tA.NitroWheelIcon },
                                action: a,
                            }),
                        null != s &&
                            g.map((e) => {
                                let { id: t, label: n, iconLeft: l, leadingAccessory: r, action: s } = e;
                                return (0, i.jsx)(
                                    tJ.Dr,
                                    { id: t, label: n, iconLeft: l, leadingAccessory: r, action: s },
                                    t,
                                );
                            }),
                    ],
                }),
            [r, s, a, g],
        );
    return (0, i.jsx)(n7.Y, {
        targetElementRef: d,
        position: "bottom",
        onRequestOpen: () => c(!0),
        onRequestClose: () => c(!1),
        renderPopout: (e) => {
            let { closePopout: t } = e;
            return (0, i.jsx)(uc.W, {
                "data-menu-migrated": !0,
                navId: "wishlist-overflow-menu",
                onSelect: void 0,
                onClose: t,
                "aria-label": eH.intl.string(eH.t.GdNkvG),
                children: m,
            });
        },
        children: (e) =>
            (0, i.jsx)(nU.$, {
                buttonRef: d,
                variant: n,
                size: "sm",
                icon: u ? nM.XSmallIcon : lL.ChevronSmallDownIcon,
                iconPosition: "end",
                text: t,
                ...e,
            }),
    });
}
var uf = n(365199);
let uh = ez.A.getArticleURL(P.MVz.CUSTOM_PROFILES_WISHLIST);
function up(e) {
    let { isOwner: t, isWishlistPublic: n, onToggleVisibility: r } = e,
        s = l.useRef(null),
        { analyticsLocations: a } = (0, b.Ay)(j.A.USER_PROFILE_WISHLIST),
        o = l.useMemo(
            () =>
                t
                    ? (0, i.jsxs)(tJ.rX, {
                          children: [
                              (0, i.jsx)(tJ.fP, {
                                  id: "wishlist-privacy-setting",
                                  label: eH.intl.string(eH.t.b2nFyA),
                                  subtext: eH.intl.string(eH.t.dw58pE),
                                  checked: n,
                                  action: r,
                              }),
                              (0, i.jsx)(tJ.bX, {}),
                              (0, i.jsx)(tJ.Dr, {
                                  id: "wishlist-privacy-setting2",
                                  label: eH.intl.string(eH.t.hvVgAZ),
                                  icon: ng.LinkExternalSmallIcon,
                                  trailingIndicator: { type: "icon", icon: ng.LinkExternalSmallIcon },
                                  action: () => window.open(uh),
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
              children: (0, i.jsx)(n7.Y, {
                  targetElementRef: s,
                  renderPopout: (e) => {
                      let { closePopout: t } = e;
                      return (0, i.jsx)(uc.W, {
                          "data-menu-migrated": !0,
                          navId: "wishlist-overflow-menu",
                          onSelect: void 0,
                          onClose: t,
                          "aria-label": eH.intl.string(eH.t.GdNkvG),
                          children: o,
                      });
                  },
                  children: (e) =>
                      (0, i.jsx)(t7.q3, {
                          buttonRef: s,
                          icon: uf.MoreHorizontalIcon,
                          tooltipText: eH.intl.string(eH.t["UKOtz+"]),
                          action: "PRESS_OPTIONS",
                          ...e,
                      }),
              }),
          });
}
var ux = n(526725);
function uA(e) {
    let { socialLayerStorefrontApplicationIds: t, handleOpenShop: n, handleOpenGameShop: l } = e;
    return t.length > 0
        ? (0, i.jsx)(um, {
              title: eH.intl.string(eH.t["i/yzHs"]),
              handleOpenCollectiblesShop: n,
              handleOpenGameShop: l,
              socialLayerStorefrontApplicationIds: t,
          })
        : (0, i.jsx)(nU.$, {
              variant: "secondary",
              size: "sm",
              icon: nt.ShopIcon,
              text: eH.intl.string(eH.t["i/yzHs"]),
              onClick: n,
          });
}
function uI(e) {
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
        className: ux.$s,
        children: [
            t &&
                (n.length > 0 || null != a
                    ? (0, i.jsx)(um, {
                          title: eH.intl.string(eH.t.SDUwM0),
                          handleOpenCollectiblesShop: r,
                          handleOpenGameShop: n.length > 0 ? s : void 0,
                          handleAddNitroToWishlist: a,
                          socialLayerStorefrontApplicationIds: n,
                      })
                    : (0, i.jsx)(nU.$, {
                          variant: "secondary",
                          size: "sm",
                          icon: nm.PlusSmallIcon,
                          text: eH.intl.string(eH.t.SDUwM0),
                          onClick: r,
                      })),
            (0, i.jsx)(up, { isOwner: !0, isWishlistPublic: l, onToggleVisibility: o }),
        ],
    });
}
function uv(e) {
    let { application: t, handleOpenGameShop: n, handleOpenGameShopMouseDown: r } = e,
        s = l.useCallback(() => {
            n(t.id);
        }, [t, n]),
        a = l.useCallback(() => {
            r(t.id);
        }, [t, r]);
    return (0, i.jsx)(nU.$, {
        variant: "primary",
        size: "sm",
        icon: nt.ShopIcon,
        text: eH.intl.formatToPlainString(eH.t["HDT/rg"], { applicationName: t.name }),
        onClick: s,
        onMouseDown: a,
    });
}
function uj(e) {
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
                    : (0, i.jsx)(uv, { application: t, handleOpenGameShop: s, handleOpenGameShopMouseDown: a });
            }
            return (0, i.jsx)(um, {
                title: eH.intl.string(eH.t.FkjcWY),
                variant: "primary",
                handleOpenGameShop: s,
                socialLayerStorefrontApplicationIds: n,
            });
        }, [o, n, s, d, a]);
    return (0, i.jsxs)("div", {
        className: ux.y7,
        children: [
            (0, i.jsxs)("div", {
                className: ux.q6,
                children: [
                    (0, i.jsx)(nD.D, {
                        variant: "heading-sm/medium",
                        color: "text-strong",
                        children: eH.intl.string(eH.t.HGnLLT),
                    }),
                    (0, i.jsx)(eJ.E, {
                        variant: "body-sm/normal",
                        color: "text-default",
                        children: eH.intl.string(eH.t["/X1ny6"]),
                    }),
                ],
            }),
            (t || null != u) &&
                (0, i.jsxs)(dy.e, {
                    size: "sm",
                    children: [
                        t &&
                            (0, i.jsx)(nU.$, {
                                variant: "primary",
                                size: "sm",
                                icon: nt.ShopIcon,
                                text: eH.intl.string(eH.t.ZbS4QB),
                                onClick: r,
                            }),
                        u,
                    ],
                }),
        ],
    });
}
function ub(e) {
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
        m?.visibility != null && x(m.visibility === db.a.PUBLIC);
    }, [m?.visibility]);
    let A = l.useCallback(
            (e) => {
                let { wishlistId: t, action: n, productLines: i } = e;
                null != t && f({ wishlistId: t, action: n, productLines: i });
            },
            [f],
        ),
        I = (0, dD.A)({ wishlistId: g, onAction: A, productLines: null != s ? (0, dL.y9)(s) : null }),
        v = l.useCallback(() => {
            if (null == g) return;
            let e = p ? db.a.PRIVATE : db.a.PUBLIC;
            (x(!p),
                dR.A.updateWishlistVisibility(g, e),
                f({
                    wishlistId: g,
                    action: p ? ti.Mq.WISHLIST_TOGGLE_PRIVATE : ti.Mq.WISHLIST_TOGGLE_PUBLIC,
                    productLines: null != s ? (0, dL.y9)(s) : void 0,
                }));
        }, [g, p, f, s]);
    return (0, i.jsxs)(i.Fragment, {
        children: [
            !p &&
                (0, i.jsxs)("div", {
                    className: ux.lm,
                    children: [
                        (0, i.jsx)(dC.EyeSlashIcon, { size: "custom", width: 16, height: 16 }),
                        (0, i.jsx)(eJ.E, {
                            variant: "body-xs/normal",
                            color: "text-subtle",
                            children: eH.intl.string(eH.t.RX7D9h),
                        }),
                    ],
                }),
            p &&
                h &&
                (0, i.jsxs)("div", {
                    className: ux.lm,
                    children: [
                        (0, i.jsx)(aO.CircleInformationIcon, { size: "custom", width: 16, height: 16 }),
                        (0, i.jsx)(eJ.E, {
                            variant: "body-xs/normal",
                            color: "text-subtle",
                            children: eH.intl.string(eH.t.d78ChW),
                        }),
                    ],
                }),
            (0, i.jsxs)("div", {
                ref: I,
                className: ux.U1,
                children: [
                    (0, i.jsx)(eJ.E, {
                        variant: "body-xs/semibold",
                        color: "text-subtle",
                        children: eH.intl.format(eH.t.r6Y1Lg, { count: s.items.length }),
                    }),
                    t
                        ? (0, i.jsx)(uI, {
                              showEditingControls: n,
                              socialLayerStorefrontApplicationIds: o,
                              isWishlistPublic: p,
                              handleOpenShop: d,
                              handleOpenGameShop: u,
                              handleAddNitroToWishlist: c,
                              handleToggleWishlistVisibility: v,
                          })
                        : (0, i.jsx)(uA, {
                              socialLayerStorefrontApplicationIds: o,
                              handleOpenShop: d,
                              handleOpenGameShop: u,
                          }),
                ],
            }),
        ],
    });
}
function uy(e) {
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
                r = (0, sp.bq)(),
                s = (0, a.bG)(
                    [ee.A],
                    () => (null != t ? ee.A.getProfileReadStateSectionAckedAt(t, dw.o.WISHLIST) : null),
                    [t],
                ),
                [o, d] = l.useState(void 0);
            (i || void 0 === o || d(void 0), i && null != t && null != r && void 0 === o && d(r.enabled ? s : null));
            let u = (0, a.bG)([sA.A, ee.A], () => null != t && (0, dM.Y)(t, n), [t, n]),
                c = void 0 !== o;
            return (
                l.useEffect(() => {
                    i && c && u && null != t && (0, dM.U)(t);
                }, [i, c, u, t]),
                o
            );
        })({ ownerId: t.id, wishlistId: o }),
        g = a1(t.id),
        { wishlist: m, wasFetched: f, error: h } = (0, V.fw)({ wishlistId: o, userId: t.id }),
        [p, x] = l.useState(!1);
    (f && !p && x(!0), (0, d_.A)(m));
    let A = (function (e) {
            let { wishlist: t, profileOwner: n, currentUser: i } = e,
                r = n.id === i?.id,
                s = l.useMemo(() => (t?.userId != null ? [t.userId] : []), [t]),
                o = (0, a.bG)([dP.A], () => dP.A.getDetectableIdsToApplicationIds()),
                d = l.useMemo(() => {
                    let e = [];
                    for (let n of t?.items ?? [])
                        (0, dk.$)(n) && null != o[n.sku.applicationId] && e.push(n.sku.applicationId);
                    return e;
                }, [t, o]),
                u = (0, dT.w)({ userIds: s }),
                c = (0, dT.mn)({ userIds: s }),
                g = (0, dT.tR)(s),
                m = (0, dT.rY)(),
                f = (0, dT.qx)(),
                h = (0, dT.px)();
            return l.useMemo(
                () => (0, r4.uniq)([...d, ...u, ...c, ...g, ...(r ? [...m, ...f, ...h] : [])].filter(ec.Vq)),
                [d, u, c, g, m, f, h, r],
            );
        })({ wishlist: m, profileOwner: t, currentUser: d }),
        I = (0, dE.A)(() => (0, dj.A)()),
        v = l.useCallback(() => {
            (0, nn.Cz)({ analyticsLocations: u, analyticsSource: j.A.USER_PROFILE_WISHLIST });
        }, [u]),
        y = l.useCallback((e) => {
            (0, dO.G)({ applicationId: e });
        }, []),
        E = l.useCallback((e) => {
            ((0, lu.M)(), (0, dO.default)({ applicationId: e }));
        }, []),
        { handleToggle: S } = (0, oj.c)({
            userId: d?.id,
            skuId: lf.pe.TIER_2,
            nuxGraphic: dN.g,
            onNuxShow: dS.D,
            location: j.A.USER_PROFILE_WISHLIST,
        });
    if (null == d || null != h) return null;
    let N = null == m || 0 === m.items.length;
    return (0, i.jsxs)(sY, {
        scrollerRef: r,
        className: s()({ [ux.XG]: !N }),
        fade: !0,
        children: [
            N
                ? (0, i.jsx)(uj, {
                      showEditingControls: g,
                      socialLayerStorefrontApplicationIds: A,
                      handleOpenShop: v,
                      handleOpenGameShop: E,
                      handleOpenGameShopMouseDown: y,
                  })
                : (0, i.jsxs)(i.Fragment, {
                      children: [
                          (0, i.jsx)(oJ, { scrollerRef: r }),
                          (0, i.jsx)(ub, {
                              isOwner: d?.id === t.id,
                              showEditingControls: g,
                              profileOwner: t,
                              wishlist: m,
                              socialLayerStorefrontApplicationIds: A,
                              handleOpenShop: v,
                              handleOpenGameShop: E,
                              handleAddNitroToWishlist: (0, dL.C3)(m, lf.pe.TIER_2) ? void 0 : S,
                          }),
                          (0, i.jsx)(dZ, {
                              items: m.items,
                              profileOwner: t,
                              guildId: n,
                              showEditingControls: g,
                              ackedAt: c,
                          }),
                      ],
                  }),
            g &&
                (0, i.jsx)(ud, {
                    user: t,
                    guildId: n,
                    wishlist: m,
                    hasFetchedWishlist: p,
                    analyticsLocations: u,
                    impressionSessionId: I,
                    className: N ? ux._E : ux.HZ,
                }),
        ],
    });
}
function uC(e) {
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
    return l === ti.RP.ACTIVITY
        ? (0, i.jsx)(sq, { user: t, currentUser: n, displayProfile: r, guildId: s, channelId: a, onClose: d })
        : l === ti.RP.MUTUAL_FRIENDS
          ? (0, i.jsx)(ab, { user: t, guildId: s, channelId: a, onClose: d })
          : l === ti.RP.MUTUAL_GUILDS
            ? (0, i.jsx)(aT, { user: t, onClose: d })
            : l === ti.RP.WIDGETS
              ? (0, i.jsx)(dv, { user: t, guildId: s, channelId: a, modalKey: o })
              : l === ti.RP.WISHLIST
                ? (0, i.jsx)(uy, { profileOwner: t, guildId: s })
                : l === ti.RP.BOT_COMMANDS
                  ? (0, i.jsx)(s3, { user: t, guildId: s, onClose: d })
                  : l === ti.RP.BOT_DATA_ACCESS
                    ? (0, i.jsx)(at, { user: t })
                    : null;
}
function uE(e) {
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
        { shouldLogExposure: x } = (0, sx.A)(t),
        { primaryColor: A } = (0, sE.E)(),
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
                } = sC({ user: t, currentUser: n, displayProfile: i, guildId: l }),
                c = (0, a.bG)(
                    [ee.A, sA.A],
                    () => {
                        if (null == ee.A.getUserProfile(t.id) || ee.A.isFetchingProfile(t.id, l)) return !0;
                        let e = ee.A.getFirstWishlistId(t.id);
                        if (null == e) return !1;
                        let n = sA.A.getStatus(e);
                        if ("not_loaded" === n || "fetching" === n) return !0;
                        let i = ee.A.getWishlistSettings(t.id, e)?.updated_at;
                        return "success" === n && null != i && sA.A.getUpdatedAt(e) !== i;
                    },
                    [t.id, l],
                );
            return (
                !o &&
                (c || s
                    ? null
                    : !r.some((e) => e.section === ti.RP.WIDGETS) &&
                      r.some((e) => e.section === ti.RP.WISHLIST) &&
                      !d &&
                      !u)
            );
        })({ user: t, currentUser: n, displayProfile: r, guildId: s, items: u }),
        [E, S] = l.useState(!1);
    !E && null != C && (S(!0), null == g && C && y(ti.RP.WISHLIST));
    let N = u.find((e) => e.section === b) ?? u[0];
    return (
        N.section !== b && y(N.section),
        (0, i.jsxs)("div", {
            className: sz.kL,
            children: [
                x && (0, i.jsx)(sp.kM, { location: "UserProfileModalV2Tabs" }),
                (0, i.jsx)(c.Ip, {
                    orientation: "horizontal",
                    className: sz.gU,
                    fade: !0,
                    scrollbarGutter: !1,
                    children: (0, i.jsx)(sf.V, {
                        type: "top",
                        look: "custom",
                        selectedItem: N.section,
                        onItemSelect: function (e) {
                            rz.A.hasUnsavedChanges() && N.section === ti.RP.WIDGETS
                                ? (0, n0.VQ)()
                                : (p({ action: "PRESS_SECTION", section: e }), y(e), S(!0));
                        },
                        children: u.map((e) =>
                            (0, i.jsxs)(
                                sf.V.Item,
                                {
                                    className: sz.YU,
                                    id: e.section,
                                    "aria-label":
                                        !0 === e.showNewContentDot
                                            ? eH.intl.formatToPlainString(eH.t.c4JwHL, { tabName: e.text })
                                            : e.text,
                                    children: [
                                        e.text,
                                        !0 === e.showNewContentDot &&
                                            (0, i.jsx)(sh.N, { variant: I, className: sz.Pf }),
                                    ],
                                },
                                e.section,
                            ),
                        ),
                    }),
                }),
                (0, i.jsx)(sf.V.Panel, {
                    id: N.section,
                    "aria-label": N.text,
                    className: sz.NM,
                    children: (0, i.jsx)(f.F, {
                        component: (0, i.jsx)(m.A, { children: (0, i.jsx)(f.H, { children: N.text }) }),
                        children: (0, i.jsx)(uC, {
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
var uS = n(933832),
    uN = n(972213);
let uk = {
        [ti.jM.WIDGET_ADDED]: {
            message: eH.intl.string(eH.t.fFP1Uy),
            icon: (0, i.jsx)(uS.CheckmarkLargeIcon, { size: "sm", color: p.A.colors.STATUS_POSITIVE.css }),
        },
        [ti.jM.WIDGET_REMOVED]: {
            message: eH.intl.string(eH.t.zzsK7h),
            icon: (0, i.jsx)(uS.CheckmarkLargeIcon, { size: "sm", color: p.A.colors.STATUS_POSITIVE.css }),
        },
        [ti.jM.PROFILE_SAVE_GENERIC_FAILURE]: {
            message: eH.intl.string(eH.t["84MExs"]),
            icon: (0, i.jsx)(uN.XLargeIcon, { size: "sm", color: p.A.colors.ICON_FEEDBACK_CRITICAL }),
            type: "failure",
        },
        [ti.jM.SOMETHING_WENT_WRONG]: {
            message: eH.intl.string(eH.t.F8FvUy),
            icon: (0, i.jsx)(uN.XLargeIcon, { size: "sm", color: p.A.colors.ICON_FEEDBACK_CRITICAL }),
            type: "failure",
        },
    },
    uP = (e) => {
        let { className: t } = e,
            n = (0, r$.fu)(),
            r = (0, a.bG)([tN.Ay], () => tN.Ay.useReducedMotion),
            [s, o] = l.useState(!1),
            [d, c] = l.useState(null);
        l.useEffect(() => {
            null !== n ? (o(!0), c(uk[n]), nX.O.announce(uk[n].message)) : o(!1);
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
            l.useEffect(() => () => (0, r$.XA)(null), []),
            l.useEffect(() => {
                if (s) {
                    let e = setTimeout(() => {
                        (0, r$.XA)(null);
                    }, 2e3);
                    return () => clearTimeout(e);
                }
            }, [s]),
            (0, i.jsx)(i.Fragment, {
                children: g(
                    (e, n) =>
                        n &&
                        null !== d &&
                        (0, i.jsx)(rd.animated.div, { className: t, style: e, children: (0, i.jsx)(sa, { ...d }) }),
                ),
            })
        );
    };
var uT = n(465829),
    uO = n(826673),
    uR = n(73392),
    u_ = n(997394);
function uL(e) {
    return null == e || "" === e ? void 0 : e;
}
function uw(e) {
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
        { canChangeDisplayName: y, permissionsLoaded: E } = (0, a.cf)([e9.A, Y.A], () => {
            if (!I || null == v) return { canChangeDisplayName: !0, permissionsLoaded: !0 };
            let e = Y.A.getGuild(v);
            return null == e
                ? { canChangeDisplayName: !1, permissionsLoaded: !1 }
                : {
                      canChangeDisplayName: e9.A.can(P.xBc.CHANGE_NICKNAME, e) || e9.A.can(P.xBc.MANAGE_NICKNAMES, e),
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
        (f = n ? (uL(r) ?? h.username) : h.username),
        {
            value: m,
            previewValue: uL(g) ?? f,
            fallbackDisplayName: f,
            onCommit: l.useCallback(
                (e) => {
                    n ? (0, tC.p)({ nickname: e.trim(), guildId: t ?? void 0 }) : (0, tC.p)({ globalName: e.trim() });
                },
                [n, t],
            ),
        }),
        R = (0, a.bG)([eb.A], () => eb.A.getErrors(v ?? null)),
        _ = (0, ty.EC)(v ?? null),
        L = I ? R.nick?.[0] : R.global_name?.[0],
        w = _?.nick?.[0],
        M = (0, a.bG)([eb.A], () => eb.A.getPendingChanges(v).pendingDisplayNameStyles),
        D = (0, nH.A)({ userId: h.id, guildId: v, pendingDisplayNameStyles: M }),
        G = (0, uR.a)({ displayNameStyles: D, compensateForSafari: !1 }),
        U = eH.intl.string(I ? eH.t.mq6Cg9 : eH.t.XuZU7A),
        F = I ? eH.intl.string(eH.t.YcDKr8) : h.username,
        B = l.useRef(null),
        W = l.useCallback(
            (e) => {
                (e.stopPropagation(),
                    (0, uO.Dr)(eT.M.DISPLAY_NAME_STYLES_FLYWHEEL_NEW_BADGE_PROFILE_PAGE, {
                        dismissAction: eW.i.INDIRECT_ACTION,
                    }),
                    (0, ic.L)({ analyticsLocations: A, guildId: v, stackingBehavior: "stack", returnRef: B }));
            },
            [A, v],
        ),
        H = {
            icon: nN.PaintbrushThinIcon,
            tooltip: eH.intl.string(eH.t.lqKKI2),
            "aria-label": eH.intl.string(eH.t["Wkg/CF"]),
            "aria-haspopup": "dialog",
            onClick: W,
            buttonRef: B,
        },
        V = S
            ? (0, i.jsx)("span", {
                  className: u_.Cs,
                  children: (0, i.jsx)(tF.LockIcon, { size: "refresh_sm", color: p.A.colors.ICON_SUBTLE }),
              })
            : null;
    return (0, i.jsx)("div", {
        className: tk.kL,
        children: (0, i.jsx)(eJ.E, {
            variant: uT.gU.lg,
            color: "none",
            className: G,
            children: (0, i.jsx)(r9.w, {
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
                    return (0, i.jsx)(uT.c$, {
                        user: h,
                        guildId: v,
                        displayName: n ? (uL(e) ?? T) : k,
                        size: "lg",
                        pendingDisplayNameStyles: M,
                        className: s()(u_.dt, { [u_.jW]: n && "" === e }),
                        displayNameTrailing: V,
                    });
                },
                placeholder: F,
                label: U,
                maxLength: 32,
                textVariant: "inherit",
                trailing: y && j ? H : void 0,
                error: L,
                helperText: S ? eH.intl.string(eH.t.gzjxQi) : w,
                disabled: !y,
            }),
        }),
    });
}
var uM = n(405691);
function uD(e) {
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
                    (0, tC.p)({ pronouns: e, guildId: u?.guildId ?? void 0 });
                },
                [u?.guildId],
            ),
        }),
        f = u?.guildId != null,
        h = null != g && g.length > 0,
        p = eH.intl.string(f ? eH.t.AXiE0i : eH.t["76Aqhl"]);
    return (0, i.jsx)("div", {
        className: s()(tk.kL, tk.oE, uM.k),
        children: (0, i.jsx)(r9.w, {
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
            preview: h ? (0, i.jsx)(uT.n2, { pronouns: g }) : null,
            label: eH.intl.string(eH.t["rniRE+"]),
            placeholder: p,
            maxLength: 40,
            spellCheck: !1,
        }),
    });
}
var uG = n(873200),
    uU = n(305866),
    uF = n(145497),
    uB = n(685073),
    uW = n(2967),
    uH = n(318785),
    uV = n(534400),
    uz = n(152313),
    uY = n(830543),
    uK = n(415916),
    uq = n(743981),
    uX = n(295930),
    uZ = n(594615);
let uJ = "no-server-tag";
function u$(e) {
    let { buttonRef: t, guildId: n, guildTag: l, guildBadge: r, ...a } = e,
        o = null == l || null == n;
    return (0, i.jsx)(ta.D, {
        innerRef: t,
        className: s()(uX.qJ, { [uX.wK]: o }),
        "aria-label": o ? eH.intl.string(eH.t.Pdd1nd) : eH.intl.formatToPlainString(eH.t.R1AXap, { tag: l }),
        "aria-haspopup": "dialog",
        ...a,
        children: (0, i.jsxs)(eJ.E, {
            variant: "body-xs/normal",
            color: o ? "input-placeholder-text-default" : "text-default",
            className: uX.W3,
            tag: "span",
            children: [
                o
                    ? eH.intl.string(eH.t.Pdd1nd)
                    : (0, i.jsxs)(i.Fragment, {
                          children: [
                              (0, i.jsx)(
                                  uV.Z9,
                                  {
                                      src: (0, uB.gC)(n, r, uq.Sl.SIZE_14),
                                      size: uq.Sl.SIZE_14,
                                      className: uX.Ap,
                                      "aria-hidden": !0,
                                  },
                                  (0, uB.gC)(n, r, uq.Sl.SIZE_14) ?? n,
                              ),
                              l,
                          ],
                      }),
                (0, i.jsx)(lL.ChevronSmallDownIcon, { size: "xs", color: "currentColor", className: uX.u4 }),
            ],
        }),
    });
}
function uQ() {
    let e = l.useRef(null),
        t = l.useId(),
        n = (0, uH.b)(),
        { creatableGuilds: r, isUpsellVisible: o } = (0, uW.Z)("UserProfileModalV2GuildTagSelect"),
        d = l.useMemo(() => new Map(n.map((e) => [e.id, e])), [n]),
        u = (0, a.cf)([C.default], () => {
            let e = C.default.getCurrentUser();
            return (0, uB.Zo)(e?.primaryGuild);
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
                e.id === uJ
                    ? (0, i.jsx)("div", {
                          className: uZ.uN,
                          children: (0, i.jsx)(eJ.E, {
                              variant: "body-md/normal",
                              color: "input-placeholder-text-default",
                              className: uX.ve,
                              children: e.label,
                          }),
                      })
                    : (0, i.jsx)(lH.c, { ...e }),
            [],
        ),
        I = l.useMemo(
            () => [
                { id: uJ, label: eH.intl.string(eH.t.VxdWWH), value: uJ },
                ...n.flatMap((e) => {
                    let t = e.profile?.tag;
                    if (null == t) return [];
                    let n = e.profile?.badge ?? void 0;
                    return [
                        {
                            id: e.id,
                            label: e.name,
                            value: e.id,
                            leading: (0, i.jsx)(uF.j, {
                                guildId: e.id,
                                guildName: e.name,
                                guildIcon: e.icon,
                                iconSize: 20,
                                animate: !1,
                            }),
                            trailing: (0, i.jsx)(uV.o9, { guildId: e.id, guildTag: t, guildBadge: n }),
                        },
                    ];
                }),
            ],
            [n],
        ),
        v = 0 === n.length && null == c;
    if (v && !o) return null;
    function b(e) {
        (e(),
            (0, uK.A)(!0, () => {
                ((0, lu.M)(), (0, uY.default)(), (0, uz.A)(r, j.A.USER_PROFILE_MODAL_V2));
            }));
    }
    let y = (0, i.jsx)(uG.a3, {
        label: eH.intl.string(eH.t["5h0QOP"]),
        hideLabel: !0,
        placeholder: eH.intl.string(eH.t["5h0QOP"]),
        autoFocus: !0,
    });
    return (0, i.jsx)(n7.Y, {
        targetElementRef: e,
        position: "bottom",
        renderPopout: (e) => {
            let { closePopout: n } = e;
            return (0, i.jsx)(uU.l, {
                className: s()(uX.yt, { [uX.R4]: o && !v, [uX.Lo]: v }),
                "aria-label": eH.intl.string(eH.t.Fo0g9x),
                "aria-describedby": v ? t : void 0,
                children: v
                    ? (0, i.jsxs)("div", {
                          className: uX.p$,
                          children: [
                              (0, i.jsx)(eJ.E, {
                                  id: t,
                                  variant: "body-sm/normal",
                                  color: "text-muted",
                                  children: eH.intl.string(eH.t["NV+MBV"]),
                              }),
                              (0, i.jsx)(nU.$, {
                                  text: eH.intl.string(eH.t["65zBhE"]),
                                  variant: "secondary",
                                  onClick: () => b(n),
                              }),
                          ],
                      })
                    : (0, i.jsxs)(uG.iS, {
                          selectionMode: "single",
                          options: I,
                          onSelectionChange: (e) => {
                              ((0, tC.p)({ primaryGuildId: e === uJ ? null : e }), n());
                          },
                          children: [
                              o
                                  ? (0, i.jsxs)("div", {
                                        className: uX.wx,
                                        children: [
                                            y,
                                            (0, i.jsx)(nU.$, {
                                                text: eH.intl.string(eH.t.CumH4u),
                                                variant: "secondary",
                                                onClick: () => b(n),
                                            }),
                                        ],
                                    })
                                  : y,
                              (0, i.jsx)(uG.X2, { renderListItem: A }),
                          ],
                      }),
            });
        },
        children: (t) => (0, i.jsx)(u$, { buttonRef: e, guildId: m, guildTag: p, guildBadge: x, ...t }),
    });
}
var u0 = n(956495);
function u1(e) {
    let { displayProfile: t, nickname: n, displayNameStylesOverride: l, ...r } = e;
    return (0, i.jsx)(uT.Ay, {
        ...r,
        guildId: t?.guildId ?? void 0,
        displayName: n,
        displayNameSize: "lg",
        pronouns: t?.pronouns,
        pendingDisplayNameStyles: l,
    });
}
function u6(e) {
    let t = (0, a.bG)([eb.A], () => eb.A.getTryItOutChanges().tryItOutDisplayNameStyles);
    return (0, i.jsx)(u1, { ...e, displayNameStylesOverride: t });
}
function u2(e) {
    let { user: t, displayProfile: n, trailing: l } = e,
        r = t.isProvisional
            ? null
            : (0, i.jsx)(as.A, {
                  user: t,
                  forceUsername: !0,
                  className: u0.a1,
                  usernameClass: u0.eb,
                  discriminatorClass: u0.sw,
                  hideBotTag: !0,
              });
    return (0, i.jsxs)("div", {
        children: [
            (0, i.jsx)(uw, { displayProfile: n, user: t }),
            (0, i.jsxs)("div", {
                className: s()(u0.AK, u0.j6),
                children: [r, (0, i.jsx)(uT.Ce, {}), (0, i.jsx)(uD, { displayProfile: n }), (0, i.jsx)(uQ, {}), l],
            }),
        ],
    });
}
function u4(e) {
    let { editingMode: t, ...n } = e;
    switch (t) {
        case "read-only":
            return (0, i.jsx)(u1, { ...n });
        case "try-it-out":
            return (0, i.jsx)(u6, { ...n });
        case "edit":
            return (0, i.jsx)(u2, { ...n });
        default:
            return (0, ec.xb)(t);
    }
}
var u3 = n(22231),
    u7 = n(601255),
    u8 = n(562819),
    u5 = n(339984),
    u9 = n(329801),
    ce = n(884362);
let ct = ah.Ay.getEnableHardwareAcceleration() ? al.Js : al.eu;
function cn(e) {
    Promise.resolve().then(() => requestAnimationFrame(e));
}
function ci(e) {
    let { onMenuClose: t, items: n, ...l } = e;
    return (0, i.jsx)(uc.W, {
        ...l,
        "data-menu-migrated": !0,
        navId: "avatar-edit-context",
        onClose: t,
        onSelect: t,
        "aria-label": eH.intl.string(eH.t.YAgq3W),
        children: (0, i.jsx)(tJ.rX, { children: n }),
    });
}
function cl(e) {
    let { user: t, guildId: n } = e,
        { avatarProps: r, eventHandlers: o } = (0, eK.V)(e),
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
                E = null != (0, u7.A)(C ? y : j) && (C ? null != y : null != j),
                S = u && null != v,
                N = l.useCallback(() => {
                    (r(),
                        cn(() =>
                            (0, nK.XD)({
                                uploadType: u5.HL.AVATAR,
                                analyticsSource: o,
                                guildId: n ?? void 0,
                                stackingBehavior: "stack",
                                returnRef: s,
                            }),
                        ));
                }, [r, o, n, s]),
                k = l.useCallback(() => {
                    (r(),
                        cn(() =>
                            (0, u8.L)({
                                analyticsLocations: d,
                                guild: I ?? void 0,
                                stackingBehavior: "stack",
                                returnRef: s,
                            }),
                        ));
                }, [r, d, I, s]),
                P = l.useCallback(() => {
                    (r(),
                        (0, nK.rM)(null, m, (e) => (0, tC.p)({ guildId: n ?? void 0, avatar: e })),
                        (0, ev.WU)(h ? "reset" : "remove"));
                }, [r, n, m, h]),
                T = l.useCallback(() => {
                    (r(), (0, tC.p)({ guildId: n ?? void 0, avatarDecoration: null }));
                }, [r, n]);
            return l.useMemo(() => {
                let e = [];
                return (
                    x &&
                        e.push(
                            (0, i.jsx)(
                                tJ.Dr,
                                { id: "change-avatar", label: eH.intl.string(eH.t["4OynCD"]), action: N },
                                "change-avatar",
                            ),
                        ),
                    A &&
                        e.push(
                            (0, i.jsx)(
                                tJ.Dr,
                                { id: "change-decoration", label: eH.intl.string(eH.t.HykynS), action: k },
                                "change-decoration",
                            ),
                        ),
                    x &&
                        f &&
                        e.push(
                            h
                                ? (0, i.jsx)(
                                      tJ.Dr,
                                      {
                                          id: "reset-avatar",
                                          color: "danger",
                                          label: eH.intl.string(eH.t.TDjKDm),
                                          action: P,
                                      },
                                      "reset-avatar",
                                  )
                                : (0, i.jsx)(
                                      tJ.Dr,
                                      {
                                          id: "remove-avatar",
                                          color: "danger",
                                          label: eH.intl.string(eH.t.twB3fz),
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
                                      tJ.Dr,
                                      {
                                          id: "reset-decoration",
                                          color: "danger",
                                          label: eH.intl.string(eH.t["2u5yu0"]),
                                          action: T,
                                      },
                                      "reset-decoration",
                                  )
                                : (0, i.jsx)(
                                      tJ.Dr,
                                      {
                                          id: "remove-decoration",
                                          color: "danger",
                                          label: eH.intl.string(eH.t["9rx5GO"]),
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
        ? (0, i.jsx)(eK.A, { ...e })
        : (0, i.jsxs)("div", {
              ...o,
              className: s()(u9.my, u9.vk, ce.kL, { [ce.MO]: d }),
              onMouseDown: (e) => {
                  c.current?.contains(e.target) || u(!0);
              },
              children: [
                  (0, i.jsx)(ct, { ...r, imageClassName: s()(u9.Lw, ce.HU) }),
                  (0, i.jsx)(n7.Y, {
                      targetElementRef: c,
                      shouldShow: d,
                      animation: n7.Y.Animation.NONE,
                      position: "right",
                      align: "top",
                      onRequestClose: m,
                      renderPopout: (e) => (0, i.jsx)(ci, { ...e, items: f, onMenuClose: m }),
                      children: (e) =>
                          (0, i.jsx)("div", {
                              ref: c,
                              className: ce.r9,
                              children: (0, i.jsx)(nk.K, {
                                  ...e,
                                  buttonRef: g,
                                  variant: "overlay-secondary",
                                  size: "sm",
                                  icon: u3.PencilIcon,
                                  "aria-label": eH.intl.string(eH.t.YAgq3W),
                                  onClick: (e) => {
                                      (e.stopPropagation(), u((e) => !e));
                                  },
                              }),
                          }),
                  }),
              ],
          });
}
var cr = n(514905);
function cs(e) {
    let { onMenuClose: t, items: n, ...l } = e;
    return (0, i.jsx)(uc.W, {
        ...l,
        "data-menu-migrated": !0,
        navId: "banner-edit-context",
        onClose: t,
        onSelect: t,
        "aria-label": eH.intl.string(eH.t.FzU73A),
        children: (0, i.jsx)(tJ.rX, { children: n }),
    });
}
function ca(e) {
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
                        (0, nK.XD)({
                            uploadType: u5.HL.BANNER,
                            analyticsSource: o,
                            guildId: n ?? void 0,
                            stackingBehavior: "stack",
                            returnRef: s,
                        }));
                }, [r, o, n, s]),
                D = l.useCallback(() => {
                    (r(),
                        (0, i_.W)({
                            analyticsLocations: d,
                            guild: null != n ? (Y.A.getGuild(n) ?? void 0) : void 0,
                            initialSelectedEffect: u,
                            stackingBehavior: "stack",
                            returnRef: s,
                        }));
                }, [r, d, n, u, s]),
                G = l.useCallback(() => {
                    (r(), (0, nK.rM)(null, j, (e) => (0, tC.p)({ guildId: n ?? void 0, banner: e })));
                }, [r, n, j]),
                U = l.useCallback(() => {
                    (r(), (0, tC.p)({ guildId: n ?? void 0, profileEffect: null }));
                }, [r, n]),
                F = l.useCallback(() => {
                    (r(),
                        (0, iZ.w)({
                            analyticsLocations: d,
                            guild: null != n ? (Y.A.getGuild(n) ?? void 0) : void 0,
                            initialSelectedProfileFrame: w,
                            stackingBehavior: "stack",
                            returnRef: s,
                        }));
                }, [r, d, n, w, s]),
                B = l.useCallback(() => {
                    (r(), (0, tC.p)({ guildId: n ?? void 0, profileFrame: null }));
                }, [r, n]);
            return l.useMemo(() => {
                let e = [];
                return (
                    m &&
                        e.push(
                            (0, i.jsx)(
                                tJ.Dr,
                                { id: "change-banner", label: eH.intl.string(eH.t.N0bC3P), action: M },
                                "change-banner",
                            ),
                        ),
                    h &&
                        e.push(
                            (0, i.jsx)(
                                tJ.Dr,
                                { id: "change-effect", label: eH.intl.string(eH.t["/6nv6N"]), action: D },
                                "change-effect",
                            ),
                        ),
                    p &&
                        e.push(
                            (0, i.jsx)(
                                tJ.Dr,
                                { id: "change-frame", label: eH.intl.string(eH.t["oTSa/q"]), action: F },
                                "change-frame",
                            ),
                        ),
                    m &&
                        N &&
                        e.push(
                            k
                                ? (0, i.jsx)(
                                      tJ.Dr,
                                      {
                                          id: "reset-banner",
                                          color: "danger",
                                          label: eH.intl.string(eH.t.jHlJNS),
                                          action: G,
                                      },
                                      "reset-banner",
                                  )
                                : (0, i.jsx)(
                                      tJ.Dr,
                                      {
                                          id: "remove-banner",
                                          color: "danger",
                                          label: eH.intl.string(eH.t.tT9n7D),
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
                                      tJ.Dr,
                                      {
                                          id: "reset-effect",
                                          color: "danger",
                                          label: eH.intl.string(eH.t.Lb7lu9),
                                          action: U,
                                      },
                                      "reset-effect",
                                  )
                                : (0, i.jsx)(
                                      tJ.Dr,
                                      {
                                          id: "remove-effect",
                                          color: "danger",
                                          label: eH.intl.string(eH.t.zUOlT6),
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
                                      tJ.Dr,
                                      {
                                          id: "reset-frame",
                                          color: "danger",
                                          label: eH.intl.string(eH.t.A0pzWn),
                                          action: B,
                                      },
                                      "reset-frame",
                                  )
                                : (0, i.jsx)(
                                      tJ.Dr,
                                      {
                                          id: "remove-frame",
                                          color: "danger",
                                          label: eH.intl.string(eH.t["8DfADq"]),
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
        ? (0, i.jsx)(eX.A, { ...e })
        : (0, i.jsxs)("div", {
              className: s()(cr.kL, { [cr.MO]: r }),
              onMouseDown: (e) => {
                  d.current?.contains(e.target) || o(!0);
              },
              children: [
                  (0, i.jsx)(eX.A, { ...e, className: cr.Pr }),
                  (0, i.jsx)(n7.Y, {
                      targetElementRef: d,
                      shouldShow: r,
                      animation: n7.Y.Animation.NONE,
                      position: "right",
                      align: "top",
                      onRequestClose: c,
                      renderPopout: (e) => (0, i.jsx)(cs, { ...e, items: g, onMenuClose: c }),
                      children: (e) =>
                          (0, i.jsx)("div", {
                              ref: d,
                              className: cr.r9,
                              children: (0, i.jsx)(nk.K, {
                                  ...e,
                                  buttonRef: u,
                                  variant: "overlay-secondary",
                                  size: "sm",
                                  icon: u3.PencilIcon,
                                  "aria-label": eH.intl.string(eH.t.FzU73A),
                                  onClick: (e) => {
                                      (e.stopPropagation(), o((e) => !e));
                                  },
                              }),
                          }),
                  }),
              ],
          });
}
var co = n(419341),
    cd = n(776879),
    cu = n(167074),
    cc = n(343129),
    cg = n(837531),
    cm = n(186272),
    cf = n(447538);
let ch = (e) => e * (2 - e),
    cp = { "compact-sm": { avatarOffsetX: 16 }, "compact-xs": { avatarSize: d._3.SIZE_96, avatarOffsetX: 16 } };
function cx(e) {
    let { type: t, anchor: n } = e;
    return "staple" !== t || "bottom" !== n;
}
function cA(e) {
    let { displayProfile: t, pendingBanner: n } = e;
    if ((0, es.Nx)()) return null;
    let l = t?.getPreviewBanner(n, !1, 1024);
    return null == l
        ? null
        : (0, i.jsx)("div", { className: cf.backgroundImage, style: { backgroundImage: `url(${l})` } });
}
function cI(e) {
    let { displayProfile: t, profileEffectOverride: n, isHovering: r } = e,
        s = void 0 !== n ? n : t?.profileEffect,
        a = l.useSyncExternalStore(
            (e) => (iM.add(e), () => iM.delete(e)),
            () => iD,
        );
    return null == s ? null : (0, i.jsx)(O.A, { skuId: s.skuId, isHovering: r, restartKey: a });
}
function cv(e) {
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
    let er = null != $ ? cp[$] : void 0,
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
        ek = D ? ca : eX.A,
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
            (0, tr.A)({ user: u, guildId: eP, alt: A });
        }, [A, eP, u]);
    return (0, i.jsxs)("main", {
        className: s()(cf.profile, null != $ && cf[$]),
        ref: W,
        "aria-busy": L,
        children: [
            (0, i.jsxs)("div", {
                className: cf.profileHeader,
                children: [
                    (0, i.jsx)("div", {
                        className: cf.profileHeaderBannerContainer,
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
                        ? (0, i.jsx)(cl, { ...eT })
                        : (0, i.jsx)(eK.A, {
                              ...eT,
                              onOpenAvatar: "read-only" === _ ? eO : void 0,
                              imageAnimatingClassName: "try-it-out" === _ && null == S ? lE.$T : void 0,
                          }),
                    (0, i.jsx)(e8.A, {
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
                className: cf.profileBody,
                children: [
                    (0, i.jsxs)("div", {
                        children: [
                            (0, i.jsx)(u4, {
                                user: u,
                                displayProfile: x,
                                nickname: A,
                                trailing: (0, i.jsx)(eq.A, {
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
                                        (0, i.jsx)(eY, { targetElementRef: X }),
                                        (0, i.jsx)(eV, { targetElementRef: X }),
                                    ],
                                }),
                        ],
                    }),
                    ef === P.eA$.PENDING_INCOMING &&
                        (0, i.jsx)(e7.A.Overlay, {
                            className: cf.profileOverlay,
                            children: (0, i.jsx)(e0.A, {
                                user: u,
                                applicationId: eh,
                                guildId: x?.guildId ?? void 0,
                                channelId: p,
                                className: cf.profileBanner,
                            }),
                        }),
                    ev.map((e) => {
                        let { applicationId: t } = e;
                        return (0, i.jsx)(
                            e7.A.Overlay,
                            {
                                className: cf.profileOverlay,
                                children: (0, i.jsx)(e0.A, {
                                    user: u,
                                    guildId: x?.guildId ?? void 0,
                                    channelId: p,
                                    isGameRelationship: !0,
                                    applicationId: t,
                                    className: cf.profileBanner,
                                }),
                            },
                            t,
                        );
                    }),
                    u.isProvisional &&
                        (0, i.jsx)(e7.A.Overlay, {
                            className: cf.profileOverlay,
                            children: (0, i.jsx)(tb, {
                                heading: eH.intl.string(eH.t.Iyka0U),
                                headingVariant: "body-md/semibold",
                                headingIcon: { icon: g.CircleErrorIcon, size: "xs" },
                                className: cf.profileBanner,
                                children: (0, i.jsx)(H.T, { userId: u.id, variant: "body-sm/normal" }),
                            }),
                        }),
                    (0, i.jsx)(e3.A, { user: u, className: cf.profileBanner }),
                    x?.private &&
                        (0, i.jsx)(e7.A.Overlay, {
                            className: cf.profileOverlay,
                            children: (0, i.jsx)(e4.A, { username: A }),
                        }),
                    (0, i.jsx)("div", {
                        className: cf.profileButtons,
                        children: (0, i.jsx)(no, {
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
                    M && "try-it-out" !== _ && (0, i.jsx)(eZ.A, { isPremiumUser: (0, Z.ki)(m) }),
                    !eA && (0, i.jsx)(tG, { currentUser: m, displayProfile: x, canEditInPlace: D }),
                    u.bot && !u.isNonUserBot() && (0, i.jsx)(tz, { userId: u.id }),
                    eI.length > 0 &&
                        (0, i.jsx)(tb, {
                            heading: eH.intl.string(eH.t["Uv/eTx"]),
                            children: (0, i.jsx)(eQ.A, { applicationIds: eI }),
                        }),
                    (0, i.jsx)(tb, {
                        heading: eH.intl.string(ep ? eH.t["A//N4k"] : eH.t.a6XYD9),
                        children: (0, i.jsx)(e6.A, { userId: u.id, guildId: x?.guildId, tooltipDelay: 300 }),
                    }),
                    null != ex &&
                        (0, i.jsx)(tb, {
                            heading: eH.intl.string(eH.t.wlTO8v),
                            children: (0, i.jsx)(e$, { friendsSinceDate: ex }),
                        }),
                    x?.guildId != null &&
                        (0, i.jsx)(tl, {
                            userId: u.id,
                            guildId: x.guildId,
                            className: cf.profileRolesSection,
                            headingVariant: "body-xs/medium",
                            headingColor: "text-subtle",
                        }),
                    !eA &&
                        (D || eS) &&
                        (0, i.jsx)(tb, {
                            heading: eH.intl.string(eH.t["3fe7U5"]),
                            scrollTargetId: ti.bk.CONNECTIONS,
                            children: (0, i.jsx)(nS, {
                                applicationIdentities: ej,
                                connections: eb,
                                userId: u.id,
                                allowEditing: D,
                                className: cf.profileAppConnections,
                            }),
                        }),
                    !eA &&
                        eN &&
                        (0, i.jsx)(tb, {
                            heading: eH.intl.string(eH.t.PHjkRE),
                            scrollTargetId: ti.bk.APPS,
                            children: (0, i.jsx)(tx, {
                                applicationRoleConnections: eE,
                                onClose: b,
                                className: cf.profileAppConnections,
                            }),
                        }),
                    !u.isNonUserBot() && (0, i.jsx)(sl, { userId: u.id }),
                ],
            }),
            (0, i.jsx)(cI, { displayProfile: x, profileEffectOverride: T, isHovering: J }),
            null != O && (0, i.jsx)(w.A, { frame: O, filterLayer: cx, fadeIn: R }),
        ],
    });
}
function cj(e) {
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
function cb(e) {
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
        el = l.useCallback(() => (0, uK.A)(ei, K), [ei, K]),
        er = l.useCallback(
            (e) =>
                (0, uK.A)(ei, () => {
                    (K(), e());
                }),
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
    let ef = nL(),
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
            transition: eW,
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
                    config: { duration: 300, easing: ch },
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
        e0 = eA && ec,
        e6 = ea !== es || e0 || null != e$.interactionType,
        e4 = (function (e) {
            let { user: t, currentUser: n } = e,
                { mutualFriendsCount: i, mutualGuilds: l } = (0, ai.A)(t),
                r = l?.length,
                s = (0, cd.A)(t),
                o = (0, a0.A)(t.id),
                d = (0, co.A)(t),
                { hasNewWishlistItems: u } = (0, sx.A)(t),
                c = [],
                g = t.id === n?.id,
                m = a1(t.id),
                f = (0, a.bG)([ee.A, s0.Ay, sQ.A, z.Ay, C.default, e9.A], () => {
                    if (!t.bot) return !1;
                    let e = ee.A.getUserProfile(t.id)?.application?.popularApplicationCommandIds;
                    if (null == e || 0 === e.length) return !1;
                    let n = sQ.A.getChannel(s0.Ay.getChannelId());
                    return null != n && (0, cu.D)(n, z.Ay, C.default, e9.A);
                }),
                h = (0, a.bG)([sv.A], () => t.bot && (0, cc.U)(sv.A.getActivities(t.id)).length > 0);
            if (t.isNonUserBot()) return [];
            if (t.bot)
                return (
                    f && c.push({ text: eH.intl.string(eH.t["0hKkS+"]), section: ti.RP.BOT_COMMANDS }),
                    h && c.push({ text: eH.intl.string(eH.t.chq59f), section: ti.RP.ACTIVITY }),
                    c.push({ text: (0, cm.A)(r), section: ti.RP.MUTUAL_GUILDS }),
                    c.push({ text: eH.intl.string(eH.t.WstFb0), section: ti.RP.BOT_DATA_ACCESS }),
                    c
                );
            let p = o.length > 0;
            return (
                (m || p) && c.push({ text: eH.intl.string(eH.t.laViwx), section: ti.RP.WIDGETS }),
                c.push({ text: eH.intl.string(eH.t.chq59f), section: ti.RP.ACTIVITY }),
                (g || (!g && d)) &&
                    c.push({ text: eH.intl.string(eH.t["7lZ31J"]), section: ti.RP.WISHLIST, showNewContentDot: u }),
                t.id !== n?.id &&
                    s &&
                    (c.push({ text: (0, cg.A)(i), section: ti.RP.MUTUAL_FRIENDS }),
                    c.push({ text: (0, cm.A)(r), section: ti.RP.MUTUAL_GUILDS })),
                c
            );
        })({ user: r, currentUser: d }),
        { analyticsLocations: e3 } = (0, b.Ay)([...Z, j.A.USER_PROFILE_MODAL_V2]),
        e8 = (0, $.pb)({
            layout: "MODAL_V2",
            userId: r.id,
            sourceSessionId: w,
            guildId: es,
            channelId: I,
            messageId: y,
            roleId: O,
        }),
        e5 = l.useCallback(() => {
            ((0, Q.Wn)({ analyticsLocations: e3, ...e8, action: ti.pt.SHOW_STYLES_PANEL }), eV());
        }, [e3, e8, eV]),
        te = l.useCallback(() => {
            ((0, Q.Wn)({ analyticsLocations: e3, ...e8, action: ti.pt.HIDE_STYLES_PANEL }), ez());
        }, [e3, e8, ez]),
        tt = (0, et.Ay)(r.id, es);
    (0, W.A)(e3, tt, ti.R7.MODAL_V2);
    let tn = void 0 !== eU ? eU?.skuId : tt?.profileFrame?.skuId,
        tl = (0, _.A)(tn),
        tr = (0, R.A)(tn),
        { profileFrameStyle: ts, profileFrameClassName: ta } = (0, M.A)(tl);
    (0, L.A)({ skuId: tt?.profileFrame?.skuId, openedAt: H, context: e8, analyticsLocations: e3 });
    let to = (0, a.bG)([C.default], () => J.Ay.canUsePremiumProfileCustomization(C.default.getCurrentUser())),
        td = ef || (ei && null != tt && to),
        tu = X.Ay.useName(tt?.guildId, I, r),
        tc = (0, D.GV)(),
        tg = (0, a.bG)([Y.A], () => (null != es ? Y.A.getGuild(es) : null)),
        tm = ei
            ? null != tg
                ? eH.intl.formatToPlainString(eH.t.M7OhOF, { guildName: tg.name })
                : eH.intl.string(eH.t.egQPgM)
            : eH.intl.format(eH.t.KRe1Fk, { name: tu });
    return (0, i.jsx)(b.f5, {
        value: e3,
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
                        className: s()(lE.zr, { [lE.QF]: tt?.private === !0 }),
                        transitionState: F,
                        "aria-labelledby": tc,
                        parentComponent: "UserProfileModalV2",
                        children: [
                            (0, i.jsx)(sm, {
                                children: (0, i.jsxs)("div", {
                                    className: s()(cf.layoutContainer, ta, {
                                        [cf.editingPanelEnabled]: eA,
                                        [cf.editingPanelExpanded]: eA && eF,
                                        [cf.isAnimating]: eB,
                                    }),
                                    style: ts,
                                    children: [
                                        (0, i.jsxs)(cj, {
                                            user: r,
                                            displayProfile: tt,
                                            pendingThemeColors: e_,
                                            forceShowPremium: td,
                                            children: [
                                                (0, i.jsxs)("div", {
                                                    className: lE.Oo,
                                                    children: [
                                                        (0, i.jsx)(nd.A, { onClose: el }),
                                                        (0, i.jsx)(m.A, {
                                                            children: (0, i.jsx)(f.H, { id: tc, children: tm }),
                                                        }),
                                                        eZ &&
                                                            (0, i.jsx)(rE, {
                                                                buttonRef: eY,
                                                                onClick: e5,
                                                                className: cf.editingPanelExpandButtonCompact,
                                                            }),
                                                    ],
                                                }),
                                                eX &&
                                                    (0, i.jsx)("div", {
                                                        className: cf.editingPanelExpandButtonDefaultContainer,
                                                        children: (0, i.jsx)(rC, {
                                                            innerRef: eK,
                                                            onClick: e5,
                                                            className: cf.editingPanelExpandButtonDefault,
                                                        }),
                                                    }),
                                            ],
                                        }),
                                        (0, i.jsxs)(f.F, {
                                            children: [
                                                eA &&
                                                    eW((e, t) =>
                                                        t
                                                            ? (0, i.jsx)(rS, {
                                                                  className: s()(cf.editingPanel, {
                                                                      [cf.isExpanded]: eF,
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
                                                (0, i.jsxs)(e7.A, {
                                                    className: s()(en, lE.A7, cf.profileContentOuter),
                                                    innerClassName: cf.profileContentInner,
                                                    user: r,
                                                    displayProfile: tt,
                                                    themeType: ey.d.MODAL_V2,
                                                    pendingThemeColors: e_,
                                                    isPrivate: tt?.private === !0,
                                                    forceShowPremium: td,
                                                    children: [
                                                        (0, i.jsx)(cA, { displayProfile: tt, pendingBanner: eM }),
                                                        tt?.private === !0 && (0, i.jsx)(e2.A, {}),
                                                        !eT && (0, i.jsx)(uP, { className: cf.noticeContainer }),
                                                        eQ &&
                                                            (0, i.jsx)("div", {
                                                                className: cf.noticeContainer,
                                                                role: "alert",
                                                                children: (0, i.jsx)(sa, {
                                                                    icon: (0, i.jsx)(h.WarningIcon, {
                                                                        size: "sm",
                                                                        color: p.A.colors.ICON_FEEDBACK_WARNING,
                                                                    }),
                                                                    message: eH.intl.string(eH.t.L9wE7H),
                                                                    actionLabel:
                                                                        null != eu
                                                                            ? eH.intl.string(eH.t["5911Lb"])
                                                                            : void 0,
                                                                    onAction: eu,
                                                                    actionDisabled: !eA && eo,
                                                                    autoFocus: !0,
                                                                }),
                                                            }),
                                                        (0, i.jsx)("div", {
                                                            className: cf.profileCardToastContainer,
                                                            children: (0, i.jsx)(e1.A, {}),
                                                        }),
                                                        (0, i.jsxs)(sc, {
                                                            showScrim: e6,
                                                            showLoadingSpinner: eo,
                                                            className: cf.profileContentColumns,
                                                            children: [
                                                                (0, i.jsx)(cv, {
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
                                                                    (0, i.jsx)(r5, {
                                                                        user: r,
                                                                        className: cf.nonUserBotIllustration,
                                                                    }),
                                                                e4.length > 0 &&
                                                                    (0, i.jsx)(uE, {
                                                                        user: r,
                                                                        currentUser: d,
                                                                        displayProfile: tt,
                                                                        guildId: es,
                                                                        channelId: I,
                                                                        modalKey: eg,
                                                                        items: e4,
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
                            (0, i.jsx)(r2, { userId: r.id, guildId: es, className: cf.pendingChangesToolbar }),
                        ],
                    }),
                }),
            }),
        }),
    });
}
function cy(e) {
    return (0, i.jsx)(n_, { children: (0, i.jsx)(cb, { ...e }) });
}
