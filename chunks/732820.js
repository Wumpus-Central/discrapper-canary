n.d(t, { A: () => c1 });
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
    M = n(362613),
    G = n(648579),
    U = n(915089),
    F = n(713517),
    W = n(645507),
    B = n(922590),
    H = n(821269),
    V = n(397562),
    z = n(433380),
    Y = n(634110),
    K = n(696451),
    q = n(71393),
    X = n(994500),
    Z = n(351906),
    $ = n(562153),
    J = n(474090),
    Q = n(927578),
    ee = n(183555),
    et = n(741534),
    en = n(851767),
    ei = n(527212),
    el = n(164636),
    er = n(370480),
    es = n(773669),
    ea = n(101928),
    eo = n(837529);
let ed = [];
var eu = n(573648),
    ec = n(429913),
    eg = n(321078),
    em = n(403362),
    ef = n(643068);
let ep = [];
var eh = n(267102),
    ex = n(46653);
function eA(e) {
    let t = (0, a.bG)([ex.default], () => ex.default.getId() === e),
        n = (0, eh.Us)();
    return t && n !== P.BRT.OVERLAY;
}
var eI = n(83931),
    ev = n(991988),
    ej = n(917445),
    eb = n(919395),
    ey = n(101058),
    eC = n(836602),
    eE = n(996988),
    eS = n(207634);
let eN = (0, d.FT)(eS.T[eE.d.MODAL_V2].avatarSize),
    ek = {
        pendingThemeColors: void 0,
        avatarOverride: void 0,
        avatarDecorationOverride: void 0,
        bannerOverride: void 0,
        accentColorOverride: void 0,
        profileEffectOverride: void 0,
        profileFrameOverride: void 0,
    };
var eP = n(716804),
    eT = n(679492),
    eO = n(355942),
    eR = n(554146),
    e_ = n(43105),
    eL = n(844222),
    ew = n(381791),
    eD = n(139523),
    eM = n(327791),
    eG = n(70283),
    eU = n(982240);
function eF() {
    return (0, a.bG)([C.default, eU.Ay], () => {
        let e = C.default.getCurrentUser()?.id;
        return null != e && (eU.Ay.getBadgeById(eG.$.PREMIUM_TENURE, e)?.auto_unhidden ?? !1);
    });
}
var eW = n(262),
    eB = n(263775),
    eH = n(49999),
    eV = n(146587);
function ez(e) {
    let t,
        n,
        r,
        s,
        { targetElementRef: o } = e,
        d = (0, eM.A)(),
        u =
            ((t = (0, a.bG)([C.default], () => C.default.getCurrentUser()?.id)),
            (n = (0, a.bG)(
                [eU.Ay],
                () => (null != t && eU.Ay.hasCatalogFor(t) ? eU.Ay.getBadges(t).some((e) => e.owned) : null),
                [t],
            )),
            (r = (0, ei.Ay)(t)),
            (s = (0, eW.A)(r)),
            n ?? s.length > 0),
        c = (0, a.bG)([C.default], () => C.default.getCurrentUser()?.id),
        g = (0, eD.V)({ currentUserId: c }),
        m = eF(),
        { reducedMotion: f } = l.useContext(eL.C),
        p = (0, y.A)((e) => e.isOpen),
        h = u && !g.isPending && !m,
        [x, A] = (0, eB.kn)(h && !p ? [eR.M.BADGE_CUSTOMIZATION_WEB_COACHMARK] : []),
        I = x === eR.M.BADGE_CUSTOMIZATION_WEB_COACHMARK;
    return (l.useLayoutEffect(() => {
        if (I)
            return () => {
                y.A.getState().isOpen && A(eH.i.TAKE_ACTION);
            };
    }, [I, A]),
    I)
        ? (0, i.jsx)(e_.A, {
              targetElementRef: o,
              position: "right",
              gradientColor: "blue",
              graphic: { type: "rive", rive: ew.U, props: { dataBinding: { on: !0, reducedMotion: f.enabled } } },
              title: eV.intl.string(eV.t["9JoKQb"]),
              body: eV.intl.string(d ? eV.t.p82vky : eV.t.IDh31t),
              onRequestClose: () => A(eH.i.USER_DISMISS),
              actions: [
                  {
                      text: eV.intl.string(eV.t["4P5I8V"]),
                      onClick: function () {
                          y.A.setState({ isOpen: !0 });
                      },
                  },
              ],
          })
        : null;
}
var eY = n(975571);
function eK(e) {
    let { targetElementRef: t } = e,
        n = eF(),
        [l, r] = (0, eB.kn)(n ? [eR.M.NITRO_BADGE_UNHIDDEN_NOTICE] : [], { bypassAutoDismiss: !0 });
    return l !== eR.M.NITRO_BADGE_UNHIDDEN_NOTICE
        ? null
        : (0, i.jsx)(e_.A, {
              targetElementRef: t,
              position: "right",
              title: eV.intl.string(eV.t.ZRLAIy),
              body: eV.intl.string(eV.t.sEGQaJ),
              onRequestClose: () => r(eH.i.USER_DISMISS),
              actions: [
                  {
                      text: eV.intl.string(eV.t.hvVgAZ),
                      onClick: function () {
                          (r(eH.i.TAKE_ACTION),
                              window.open(
                                  eY.A.getArticleURL(P.MVz.PROFILE_BADGES_MANAGEMENT),
                                  "_blank",
                                  "noopener,noreferrer",
                              ));
                      },
                  },
              ],
          });
}
var eq = n(718019),
    eX = n(522411),
    eZ = n(915614),
    e$ = n(24444),
    eJ = n(834730);
function eQ(e) {
    let { friendsSinceDate: t } = e;
    return (0, i.jsx)(eJ.E, { variant: "body-sm/normal", children: t });
}
var e0 = n(361311),
    e1 = n(477534),
    e6 = n(439053),
    e4 = n(743987),
    e3 = n(312381),
    e2 = n(501193),
    e8 = n(383448),
    e7 = n(946356),
    e9 = n(804329),
    e5 = n(317525),
    te = n(576705),
    tt = n(7864),
    tn = n(166005),
    ti = n(900179),
    tl = n(518477);
function tr(e) {
    let { userId: t, guildId: n, ...l } = e,
        { trackUserProfileAction: r } = (0, ee.NJ)(),
        s = (0, a.bG)([q.A], () => q.A.getGuild(n)),
        o = (0, a.bG)([K.Ay], () => K.Ay.getMember(n, t)),
        d = o?.roles,
        u = (0, a.yK)([e5.A], () => e5.A.getManyRoles(n, d ?? []).sort(tt.AT), [d, n]),
        [c] = (0, a.yK)([te.A], () => [te.A.can(P.xBc.MANAGE_ROLES, s), te.A.getGuildVersion(n)]);
    if (null == s) return null;
    let g = c && null != o;
    return 0 !== u.length || g
        ? (0, i.jsx)(ti.A, {
              heading: eV.intl.string(eV.t["LPJmL/"]),
              scrollTargetId: tl.bk.ROLES,
              ...l,
              children: (0, i.jsx)(tn.YR, {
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
var ts = n(305385),
    ta = n(109112),
    to = n(939249),
    td = n(730134),
    tu = n(169869),
    tc = n(837057),
    tg = n(310419),
    tm = n(619019),
    tf = n(967198),
    tp = n(488995),
    th = n(576849);
function tx(e) {
    let { applicationRoleConnection: t, locale: n, onApplicationClicked: l, selectedGuildId: r } = e,
        s = (0, tu.VW)(t, n);
    return (0, i.jsxs)(i.Fragment, {
        children: [
            (0, i.jsx)("div", {
                className: th.k_,
                children:
                    null != t.application.bot
                        ? (0, i.jsx)(td.A, { user: new tm.A(t.application.bot), size: d._3.SIZE_16 })
                        : (0, i.jsx)(ta.UnknownGameIcon, { color: "currentColor", size: "sm" }),
            }),
            (0, i.jsxs)("div", {
                className: th.Hd,
                children: [
                    (0, i.jsxs)(to.D, {
                        className: th.OB,
                        onClick: function () {
                            (l?.(),
                                (0, tc.transitionToGlobalDiscovery)({
                                    tab: tp.GlobalDiscoveryTab.APPS,
                                    applicationId: t.application.id,
                                    newSessionState: {
                                        entrypoint: { name: tg.sW.APPLICATION_DIRECTORY_URL },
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
                                children: eV.intl.format(eV.t.zIT9YA, { applicationHook: () => t.application.name }),
                            }),
                        ],
                    }),
                    null != s && s.length > 0 ? (0, i.jsx)("div", { className: th.yu, children: s }) : null,
                ],
            }),
        ],
    });
}
function tA(e) {
    let { applicationRoleConnections: t, className: n, onClose: l } = e,
        { trackUserProfileAction: r } = (0, ee.NJ)(),
        o = (0, a.bG)([es.default], () => es.default.locale),
        d = (0, a.bG)([tf.A], () => tf.A.getGuildId());
    return 0 === t.length
        ? null
        : (0, i.jsx)("ul", {
              className: s()(th.kL, n),
              children: t.map((e, t) =>
                  (0, i.jsx)(
                      "li",
                      {
                          className: th.FI,
                          children: (0, i.jsx)(tx, {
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
var tI = n(403581),
    tv = n(240248),
    tj = n(501925),
    tb = n(677295);
function ty(e) {
    let { className: t, ...n } = e;
    return (0, i.jsx)(ti.A, {
        className: s()(tb.u, t),
        headingVariant: "body-xs/medium",
        headingColor: "text-subtle",
        ...n,
    });
}
var tC = n(81400),
    tE = n(84540),
    tS = n(290386),
    tN = n(621466);
n(321073);
var tk = n(775602),
    tP = n(404760);
function tT(e) {
    let { id: t, message: n, type: l } = e,
        r = "error" === l,
        s = r ? g.CircleErrorIcon : p.WarningIcon;
    return (0, i.jsxs)(eJ.E, {
        id: t,
        role: r ? "alert" : void 0,
        variant: "body-xs/normal",
        color: r ? "text-feedback-critical" : "text-feedback-warning",
        className: tP.VP,
        children: [(0, i.jsx)(s, { size: "xs", color: "currentColor", className: r ? tP.ik : tP.QW }), n],
    });
}
function tO(e) {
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
        ((0, tN.vq)(e, HTMLElement) && e.blur(), u());
    }
    let P = (0, i.jsxs)("div", {
        ref: x,
        className: s()(tP.LL, { [tP.JD]: j, [tP.xe]: b }),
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
                      className: tP.qf,
                      children: r,
                  })
                : n,
            (0, i.jsx)(to.D, {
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
        className: s()(tP.kL, m),
        onBlur: p,
        onKeyDown: h,
        children: (0, i.jsx)(
            "div",
            {
                children: t
                    ? a
                    : (0, i.jsxs)(i.Fragment, {
                          children: [
                              (0, i.jsx)("div", { className: tP.VH, children: P }),
                              E && (0, i.jsx)(tT, { id: I, message: C, type: y }),
                          ],
                      }),
            },
            t ? "editing" : "preview",
        ),
    });
}
var tR = n(786826);
function t_(e) {
    return e?.querySelector('[aria-expanded="true"][aria-controls]') ?? null;
}
function tL(e) {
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
            (null != I && t.length > I ? eV.intl.formatToPlainString(eV.t.ICT5S6, { maxLength: I }) : void 0) ?? j);
    return (0, i.jsx)(tO, {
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
        input: (0, i.jsx)(tR.f, {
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
let tw = [
    { value: "HAIKU", label: () => eV.intl.string(eV.t["azW8+y"]) },
    { value: "GAME_CHARACTER", label: () => eV.intl.string(eV.t.CXkR1L) },
    { value: "TELL_US", label: () => eV.intl.string(eV.t.eutr4P) },
    { value: "FUN_FACT", label: () => eV.intl.string(eV.t.wA2XhW) },
    { value: "THREE_EMOJI", label: () => eV.intl.string(eV.t["ZPB6+J"]) },
    { value: "LIFE_ONE_SENTENCE", label: () => eV.intl.string(eV.t.qqCBRd) },
    { value: "VILLAIN_ORIGIN", label: () => eV.intl.string(eV.t.lnZQ9J) },
    { value: "BRIEF_INTRO", label: () => eV.intl.string(eV.t.w0Xxhk) },
    { value: "VIBE_CHAOTIC_OR_CALM", label: () => eV.intl.string(eV.t.ul8ANJ) },
    { value: "VIBE_FIVE_WORDS", label: () => eV.intl.string(eV.t.u7WCGI) },
];
var tD = n(307731);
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
        f = Q.Ay.canUsePremiumProfileCustomization(c),
        p = (0, tS.U)({ location: "user_profile_modal_edit" }),
        {
            value: h,
            previewValue: x,
            onCommit: A,
        } = ((t = d?.guildId ?? null),
        (n = d?.guildId != null),
        (r = (0, a.bG)([eC.A], () => eC.A.getPendingChanges(t).pendingBio)),
        (s = n ? d?._guildMemberProfile?.bio : d?.bio),
        (o = d?.getPreviewBio(r) ?? void 0),
        {
            value: r ?? s ?? "",
            previewValue: o,
            onCommit: l.useCallback(
                (e) => {
                    (0, tE.p)({ bio: e.trim(), guildId: d?.guildId ?? void 0 });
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
                        c = (0, a.bG)([tk.Ay], () => tk.Ay.useReducedMotion),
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
                            let n = t_(t),
                                i = n?.getAttribute("aria-controls");
                            return null != i && null != e.closest(`#${i}`);
                        })(e, n.current),
                    [n],
                );
            l.useEffect(() => {
                if (!t) return;
                let e = n.current?.ownerDocument ?? document;
                function l(e) {
                    (0, tN.vq)(e.target) && !s(e.target) && i();
                }
                return (e.addEventListener("mousedown", l), () => e.removeEventListener("mousedown", l));
            }, [t, n, s, i]);
            let o = l.useCallback(
                (e) => {
                    if (!t) return;
                    let l = e.relatedTarget;
                    !(0, tN.vq)(l) || s(l) || (null == t_(n.current) && i());
                },
                [t, s, i, n],
            );
            return { isEditing: t, wrapperRef: n, handleCommit: i, ...r, onBlur: o };
        })({ value: h, onCommit: A }),
        v = !(0, tv.uJ)(x),
        j = (0, a.bG)([eC.A], () => eC.A.getErrors(m)),
        b = (0, tC.EC)(m),
        y = j.bio?.[0],
        E = b?.bio?.[0],
        S = l.useMemo(() => {
            let e;
            return ((e = Math.floor(Math.random() * tw.length)), tw[e]);
        }, []),
        N = g ? eV.intl.string(eV.t.yPJ9xr) : S.label();
    return !g || f
        ? (0, i.jsx)(tL, {
              ...I,
              className: u,
              preview: v ? (0, i.jsx)(tj.A, { userBio: x, setLineClamp: !1 }) : null,
              placeholder: N,
              editButtonAriaLabel: eV.intl.string(eV.t.lO3n7a),
              label: eV.intl.string(eV.t["YWo+Zd"]),
              emojiPickerIntention: tD.EmojiIntention.PROFILE,
              maxLength: p,
              error: y,
              warning: E,
          })
        : v
          ? (0, i.jsx)(tj.A, { userBio: x, setLineClamp: !1, textColor: "text-muted" })
          : null;
}
var tG = n(430626);
function tU(e) {
    let { currentUser: t, displayProfile: n, canEditInPlace: l } = e,
        { context: r } = (0, ee.NJ)(),
        s = n?.bio,
        a = !(0, tv.uJ)(s),
        o = n?.guildId != null,
        d = o && Q.Ay.canUsePremiumProfileCustomization(t),
        u = d ? eV.intl.string(eV.t.jVai8N) : eV.intl.string(eV.t.ZzAR2Y),
        c = (0, Q.TW)(t) ? eV.intl.string(eV.t["5AFxuK"]) : eV.intl.string(eV.t.N6ixy8),
        g = l && d ? { icon: tI.NitroWheelIcon, tooltip: c } : void 0;
    return (l || a) && (!l || !o || a || d)
        ? (0, i.jsx)(ty, {
              heading: u,
              hideHeading: !l,
              headingIcon: g,
              children: l
                  ? (0, i.jsx)(tM, { displayProfile: n, className: tG.u })
                  : (0, i.jsx)(tj.A, { userBio: s, guildId: r?.guildId, setLineClamp: !1 }),
          })
        : null;
}
var tF = n(514042),
    tW = n(194261),
    tB = n(9578),
    tH = n(125369);
function tV(e) {
    let { termsOfServiceUrl: t, privacyPolicyUrl: n, sectionComponent: l = ti.A } = e;
    return null == t && null == n
        ? null
        : (0, i.jsx)(l, {
              heading: eV.intl.string(eV.t.l6DP2n),
              children: (0, i.jsxs)("div", {
                  className: tH.p_,
                  children: [
                      null != t && (0, i.jsx)(tz, { icon: tF.FileIcon, url: t, children: eV.intl.string(eV.t.s7STcY) }),
                      null != n && (0, i.jsx)(tz, { icon: tW.LockIcon, url: n, children: eV.intl.string(eV.t.kH3JR5) }),
                  ],
              }),
          });
}
function tz(e) {
    let { icon: t, url: n, children: l } = e;
    return (0, i.jsxs)(tB.A, {
        href: n,
        className: tH.SF,
        useDefaultUnderlineStyles: !1,
        trusted: !1,
        children: [
            (0, i.jsx)(t, { className: tH.wP, color: "currentColor", width: 20, height: 20, size: "custom" }),
            (0, i.jsx)(eJ.E, { variant: "body-sm/medium", color: "text-default", selectable: !0, children: l }),
        ],
    });
}
function tY(e) {
    let { userId: t } = e,
        n = (0, a.bG)([en.A], () => en.A.getUserProfile(t)?.application);
    return (0, i.jsx)(tV, {
        termsOfServiceUrl: n?.termsOfServiceUrl,
        privacyPolicyUrl: n?.privacyPolicyUrl,
        sectionComponent: ty,
    });
}
var tK = n(136969),
    tq = n(658575),
    tX = n(738676),
    tZ = n(708645),
    t$ = n(771855),
    tJ = n(477782),
    tQ = n(100663),
    t0 = n(570314),
    t1 = n(200035),
    t6 = n(571077),
    t4 = n(603131),
    t3 = n(192308),
    t2 = n(534890),
    t8 = n(308528),
    t7 = n(993401);
function t9(e) {
    let { userId: t, onClose: n } = e,
        i = l.useCallback(() => {
            (t8.default.openPrivateChannel({ recipientIds: t }), n?.(), (0, t3.s7)());
        }, [t, n]);
    return { action: tl.pt.SEND_MESSAGE, icon: t2.ChatIcon, onClick: i, text: eV.intl.string(eV.t.zROXEV) };
}
function t5(e) {
    let { userId: t, onClose: n, variant: l = "primary", ...r } = e,
        s = t9({ userId: t, onClose: n });
    return (0, i.jsx)(t7.FD, { variant: l, ...s, ...r });
}
function ne(e) {
    let { userId: t, onClose: n, variant: l = "primary", ...r } = e,
        { text: s, ...a } = t9({ userId: t, onClose: n });
    return (0, i.jsx)(t7.q3, { tooltipText: s, "aria-label": s, variant: l, ...a, ...r });
}
var nt = n(706482),
    nn = n(34188),
    ni = n(969935);
function nl(e) {
    let { analyticsLocations: t, newestAnalyticsLocation: n } = (0, b.Ay)(),
        r = l.useCallback(() => {
            (0, ni.Cz)({ analyticsLocations: t, analyticsSource: n });
        }, [t, n]);
    return (0, i.jsx)(t7.q3, {
        action: "VISIT_SHOP",
        icon: nn.ShopIcon,
        tooltipText: eV.intl.string(eV.t.b2d0N0),
        onClick: r,
        ...e,
    });
}
var nr = n(508882),
    ns = n(102951);
function na(e) {
    let { user: t, guildId: n, viewProfileItem: l } = e,
        { application: r, isVisible: s } = (0, t$.A)(t),
        a = (0, tq.G)(r?.id ?? ""),
        o = null != r && !s && !a;
    return (0, i.jsxs)(i.Fragment, {
        children: [
            (0, i.jsx)(t0.A, { user: t, variant: a ? "secondary" : "primary" }),
            (0, i.jsx)(t6.A, { user: t, guildId: n }),
            o
                ? (0, i.jsx)(t5, { userId: t.id, onClose: tK.A.popAll, variant: "secondary", autoFocus: !0 })
                : (0, i.jsx)(ne, { userId: t.id, onClose: tK.A.popAll, variant: "secondary" }),
            (0, i.jsx)(tX.kc, { user: t, guildId: n }),
            (0, i.jsx)(t1.A, { user: t, guildId: n, viewProfileItem: l }),
        ],
    });
}
function no(e) {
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
                { context: d, trackUserProfileAction: u } = (0, ee.NJ)(),
                c = (0, ei.Ay)(t.id, n);
            return eA(t.id) || c?.guildId == null
                ? null
                : r?.guildId != null
                  ? (0, i.jsx)(tJ.Dr, {
                        id: "view-main-profile",
                        label: eV.intl.string(eV.t.GISTta),
                        subtext: eV.intl.formatToPlainString(eV.t["mn/nW2"], {
                            displayName: $.Ay.getName(void 0, void 0, t),
                        }),
                        action: () => {
                            (s?.(),
                                (0, tQ.openUserProfileModal)({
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
                          label: eV.intl.string(eV.t.DisZzB),
                          subtext: eV.intl.formatToPlainString(eV.t["mn/nW2"], { displayName: $.Ay.getName(n, l, t) }),
                          action: () => {
                              (s?.(),
                                  (0, tQ.openUserProfileModal)({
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
        } = (0, ns.J)({ userId: t.id }),
        p = g.length > 0 || m || f;
    return t.isNonUserBot()
        ? (0, i.jsx)(t4.l, { user: t, viewProfileItem: c })
        : t.bot
          ? (0, i.jsx)(na, { user: t, guildId: l, viewProfileItem: c })
          : o === P.eA$.BLOCKED
            ? null
            : t.id === n.id
              ? (0, i.jsxs)(i.Fragment, {
                    children: [
                        (0, i.jsx)(t5, { userId: t.id, variant: "primary", disabled: !0 }),
                        (0, i.jsx)(nl, {}),
                        (0, i.jsx)(nt.Zt, { user: t, guildId: l, viewProfileItem: c }),
                    ],
                })
              : o === P.eA$.PENDING_INCOMING
                ? (0, i.jsxs)(i.Fragment, {
                      children: [
                          (0, i.jsx)(t5, { userId: t.id, onClose: tK.A.popAll, autoFocus: !0 }),
                          (0, i.jsx)(tX.kc, { user: t, guildId: l }),
                          (0, i.jsx)(nt.Zt, { user: t, guildId: l }),
                      ],
                  })
                : o === P.eA$.FRIEND || o === P.eA$.PENDING_OUTGOING
                  ? (0, i.jsxs)(i.Fragment, {
                        children: [
                            (0, i.jsx)(t5, { userId: t.id, onClose: tK.A.popAll, autoFocus: !0 }),
                            (0, i.jsx)(nr.Ef, { user: t, relationshipType: o, analyticsLocation: u }),
                            (0, i.jsx)(tX.kc, { user: t, guildId: l }),
                            (0, i.jsx)(nt.Zt, { user: t, guildId: l, viewProfileItem: c }),
                        ],
                    })
                  : o === P.eA$.NONE && p
                    ? (0, i.jsxs)(i.Fragment, {
                          children: [
                              (0, i.jsx)(t5, { userId: t.id, onClose: tK.A.popAll, autoFocus: !0 }),
                              (0, i.jsx)(nr.ES, {
                                  user: t,
                                  analyticsLocation: u,
                                  gameFriends: g,
                                  tooltipPosition: "top",
                                  tooltipAlign: "center",
                                  hasIncomingPendingGameFriends: f,
                                  hasOutgoingPendingGameFriends: m,
                              }),
                              (0, i.jsx)(tX.kc, { user: t, guildId: l }),
                              (0, i.jsx)(nt.Zt, { user: t, guildId: l, viewProfileItem: c }),
                          ],
                      })
                    : (0, i.jsxs)(i.Fragment, {
                          children: [
                              (0, i.jsx)(nr.cO, {
                                  variant: "primary",
                                  userId: t.id,
                                  analyticsLocation: u,
                                  autoFocus: !0,
                              }),
                              (0, i.jsx)(ne, { userId: t.id, onClose: tK.A.popAll, variant: "secondary" }),
                              (0, i.jsx)(tX.kc, { user: t, guildId: l }),
                              (0, i.jsx)(nt.Zt, { user: t, guildId: l, viewProfileItem: c }),
                          ],
                      });
}
function nd(e) {
    return e.user.id === e.currentUser.id || e.relationshipType === P.eA$.BLOCKED
        ? (0, i.jsx)(no, { ...e })
        : (0, i.jsx)(tZ.ZQ, {
              user: e.user,
              guildId: e.guildId,
              location: "FullProfileShopThisLook",
              children: (0, i.jsx)(tX.vy, { user: e.user, guildId: e.guildId, children: (0, i.jsx)(no, { ...e }) }),
          });
}
var nu = n(463156),
    nc = n(866665),
    ng = n(28863),
    nm = n(509434),
    nf = n(307301),
    np = n(149468),
    nh = n(522978),
    nx = n(129230),
    nA = n(486020),
    nI = n(421682),
    nv = n(783419);
let nj = "User Profile Modal V2";
function nb(e) {
    let t = eu.A.get(e);
    ((0, nh.A)({ platformType: t.type, location: nj }),
        nx.default.track(P.HAw.ACCOUNT_LINK_STEP, {
            previous_step: nj,
            current_step: "desktop oauth",
            platform_type: t.type,
        }));
}
function ny() {
    S.h.dispatch({ type: "CONNECTIONS_GRID_MODAL_SHOW", onComplete: nb, stackingBehavior: "stack" });
}
function nC(e) {
    let { account: t, locale: n, userId: l } = e,
        r = t.metadata ?? {},
        s = (0, er.An)(r[nv.pK.CREATED_AT], n),
        a = eu.A.get((0, ef.ML)(t.type));
    return (0, i.jsx)(nS, {
        renderAccountName: function () {
            let e = a?.getPlatformUserUrl?.(t);
            return null == e
                ? (0, i.jsx)(nc.m, {
                      overflowOnly: !0,
                      text: t.name,
                      children: (0, i.jsx)(eJ.E, { variant: "body-sm/normal", className: th.GW, children: t.name }),
                  })
                : (0, i.jsx)(ng.Anchor, {
                      href: e,
                      className: th.Y2,
                      useDefaultUnderlineStyles: !1,
                      "aria-label":
                          a?.name != null
                              ? `${a.name}, ${t.name}, ${eV.intl.string(eV.t.q5jLJB)}`
                              : `${t.name}, ${eV.intl.string(eV.t.q5jLJB)}`,
                      onClick: (n) => {
                          ((0, np.zV)(P.HAw.CONNECTED_ACCOUNT_VIEWED, { platform_type: t.type, other_user_id: l }),
                              (0, nI.h)({ href: e, trusted: a?.type !== P.fg2.DOMAIN }, n));
                      },
                      children: (0, i.jsxs)("div", {
                          className: th.vi,
                          children: [
                              (0, i.jsx)(nc.m, {
                                  overflowOnly: !0,
                                  text: t.name,
                                  children: (0, i.jsx)(eJ.E, {
                                      variant: "body-sm/normal",
                                      className: th.GW,
                                      children: t.name,
                                  }),
                              }),
                              (0, i.jsx)(nm.LinkExternalSmallIcon, {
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
                ? (0, tu.xE)(r)
                : t.type === P.fg2.STEAM
                  ? (0, tu.dy)(r)
                  : t.type === P.fg2.LETTERBOXD
                    ? (0, tu.uq)(r)
                    : t.type === P.fg2.BLUESKY || t.type === P.fg2.MASTODON || t.type === P.fg2.TWITTER
                      ? (0, tu.ED)(r)
                      : t.type === P.fg2.PAYPAL
                        ? (0, tu.gZ)(r)
                        : t.type === P.fg2.EBAY
                          ? (0, tu.ub)(r)
                          : t.type === P.fg2.TIKTOK
                            ? (0, tu.HU)(r)
                            : null;
        },
        platformIcon: a?.icon.lightPNG,
        platformName: a?.name,
        createdAtDate: s,
    });
}
function nE(e) {
    let { identityWithApplication: t } = e,
        { identity: n, application: l } = t;
    if (null == n.profile || null == n.profile.username || null == l) return null;
    let r = nA.Ay.getApplicationIconURL({ id: l.id, icon: l.icon });
    return (0, i.jsx)(nS, {
        renderAccountName: function () {
            return (0, i.jsx)(nc.m, {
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
function nS(e) {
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
            (0, i.jsx)(nc.m, {
                __unsupportedReactNodeAsText: l,
                children: (0, i.jsx)("div", {
                    className: th.k_,
                    children: (0, i.jsx)("img", {
                        alt: eV.intl.formatToPlainString(eV.t.rtm15P, { name: l }),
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
                                    children: eV.intl.format(eV.t["9rfonh"], { date: a }),
                                }),
                        ],
                    }),
                    (0, i.jsx)("div", { className: th.yu, children: n() }),
                ],
            }),
        ],
    });
}
function nN(e) {
    let { connections: t, applicationIdentities: n, userId: l, allowEditing: r, className: o } = e,
        d = (0, a.bG)([es.default], () => es.default.locale);
    if (!r && 0 === t.length && 0 === n.length) return null;
    let u = t.length > 0 || n.length > 0;
    return (0, i.jsxs)("div", {
        className: s()(th.kL, o),
        children: [
            u &&
                (0, i.jsxs)("ul", {
                    className: th.V,
                    children: [
                        t.map((e) => (0, i.jsx)(nC, { account: e, userId: l, locale: d }, `${e.type}:${e.id}`)),
                        n?.map((e) => (0, i.jsx)(nE, { identityWithApplication: e }, e.identity.application_id)),
                    ],
                }),
            r &&
                (0, i.jsxs)(to.D, {
                    className: th.qG,
                    onClick: ny,
                    children: [
                        (0, i.jsx)(nf.PlusSmallIcon, { size: "sm", color: "currentColor" }),
                        (0, i.jsx)(eJ.E, {
                            variant: "body-xs/medium",
                            color: "none",
                            children: eV.intl.string(eV.t.syl6HS),
                        }),
                    ],
                }),
        ],
    });
}
var nk = n(193885),
    nP = n(408278),
    nT = n(23722);
let nO = { id: "default" },
    nR = l.createContext(null),
    n_ = l.createContext(null);
function nL(e) {
    let { children: t } = e,
        [n, r] = l.useState(nO),
        [s, o] = l.useState(null),
        d = (0, nT.A)((e) => {
            r(e);
        }),
        u = l.useCallback(() => {
            r(nO);
        }, []),
        c = (0, a.bG)([C.default], () => Q.Ay.canUsePremiumProfileCustomization(C.default.getCurrentUser())),
        g = c ? nO : n,
        m = !c && s?.id === "premiumTryItOut",
        f = l.useCallback(() => {
            o(g);
        }, [g]),
        p = l.useMemo(
            () => ({ selectedPanel: g, readyPanel: s, handlePanelTransitionComplete: f, navigate: d, goBack: u }),
            [g, s, f, d, u],
        );
    return (0, i.jsx)(n_.Provider, { value: m, children: (0, i.jsx)(nR.Provider, { value: p, children: t }) });
}
function nw() {
    let e = l.useContext(n_);
    if (null == e)
        throw Error(
            "useIsUserProfileModalV2PremiumTryItOut must be used within UserProfileModalV2EditingPanelNavigationProvider",
        );
    return e;
}
function nD() {
    let {
        selectedPanel: e,
        readyPanel: t,
        handlePanelTransitionComplete: n,
        navigate: i,
        goBack: r,
    } = (function () {
        let e = l.useContext(nR);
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
    nG = n(534514),
    nU = n(805251),
    nF = n(43990),
    nW = n(39623),
    nB = n(890377),
    nH = n(517461),
    nV = n(609425),
    nz = n(145359),
    nY = n(804661),
    nK = n(465794),
    nq = n(468450),
    nX = n(462887),
    nZ = n(765178),
    n$ = n(736653),
    nJ = n(461797),
    nQ = n(469054),
    n0 = n(601298),
    n1 = n(207803);
function n6() {
    let e = (0, n$.Ay)(),
        t = (0, nX.q)(e),
        n = l.useCallback(
            (e) => {
                let n = (0, nJ.Wt)(e);
                (0, n1.w5)({
                    banner: (0, n0.X)({
                        assetOrigin: nQ.E.NEW_ASSET,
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
            eC.A.hasTryItOutChanges() || n((0, nJ.B$)());
        }, [n]),
        l.useCallback(() => {
            let e = eC.A.getTryItOutChanges().tryItOutLastPreset,
                t = (0, nJ.B$)(e),
                i = (0, nJ.Wt)(t);
            (nx.default.track(P.HAw.TRY_IT_OUT_PRESET_SHUFFLED, { preset: t }),
                n(t),
                nZ.O.announce(eV.intl.formatToPlainString(eV.t.M2Hj9s, { presetName: i.getName() })));
        }, [n])
    );
}
var n4 = n(487233),
    n3 = n(999618),
    n2 = n(317097),
    n8 = n(602853),
    n7 = n(954040),
    n9 = n(79800),
    n5 = n(654107),
    ie = n(930349);
function it(e) {
    let { user: t, disabled: n = !1 } = e,
        r = l.useRef(null),
        s = (0, n8.r)(h.A.unsafe_rawColors.PRIMARY_530).hex(),
        o = (0, n5.rh)(t.getAvatarURL(null, 80), s, !1),
        { pendingAccentColor: d, savedAccentColor: u } = (0, a.cf)([eC.A, en.A], () => ({
            pendingAccentColor: eC.A.getPendingChanges().pendingAccentColor,
            savedAccentColor: en.A.getUserProfile(t.id)?.accentColor,
        })),
        c = d ?? u ?? (0, n2.LX)(o[0] ?? s),
        g = l.useCallback((e) => (0, tE.p)({ accentColor: e }), []);
    return (0, i.jsx)(n7.Y, {
        targetElementRef: r,
        renderPopout: (e) => (0, i.jsx)(n9.H7, { ...e, value: c, onChange: g, suggestedColors: o, showEyeDropper: !0 }),
        children: (e) =>
            (0, i.jsx)(ie.A, {
                ...e,
                variant: "bar",
                buttonRef: r,
                disabled: n,
                fieldA11yLabel: eV.intl.string(eV.t["/X3fkf"]),
                editButtonA11yLabel: eV.intl.string(eV.t.kRMJ1v),
                currentValueA11yLabel: (0, n2.Hl)(c),
                showOverlayOnHover: !0,
                renderPreview: () =>
                    (0, i.jsx)("div", { style: { width: "100%", height: "100%", backgroundColor: (0, n2.Hl)(c) } }),
            }),
    });
}
var ii = n(841183),
    il = n(450373),
    ir = n(317139);
function is(e) {
    let { backgroundColor: t } = e;
    return (0, i.jsx)("div", { className: ir.o, style: { backgroundColor: t } });
}
function ia(e) {
    let { src: t, imageDescription: n } = e;
    return (0, i.jsx)("img", { src: t, alt: n ?? "", className: ir._ });
}
function io(e) {
    let { displayProfile: t, bannerChange: n, shouldAnimate: l, imageDescription: r } = e,
        s = (0, n8.r)(h.A.unsafe_rawColors.PRIMARY_800).hex(),
        a = t?.primaryColor ?? (0, n2.LX)(s),
        { hex: o } = (0, il.A)(a),
        d = t?.getPreviewBanner(n, l, 296) ?? void 0;
    return null != d ? (0, i.jsx)(ia, { src: d, imageDescription: r }) : (0, i.jsx)(is, { backgroundColor: o });
}
function id(e) {
    let {
        displayProfile: t,
        bannerChange: n,
        fieldA11yLabel: l = eV.intl.string(eV.t.yiRnNO),
        imageDescription: r,
        ...s
    } = e;
    return (0, i.jsx)(ie.A, {
        ...s,
        fieldA11yLabel: l,
        editButtonA11yLabel: eV.intl.string(eV.t["W86r+Q"]),
        showOverlayOnHover: !0,
        renderPreview: (e) =>
            (0, i.jsx)(io, { displayProfile: t, bannerChange: n, shouldAnimate: e, imageDescription: r }),
    });
}
var iu = n(569059);
function ic(e) {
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
            let n = (0, ei.Ay)(e, t),
                {
                    pendingBanner: i,
                    mainProfileBanner: l,
                    currentProfileBanner: r,
                } = (0, el.cf)(
                    [eC.A, C.default, en.A],
                    () => ({
                        pendingBanner: eC.A.getPendingChanges(t ?? void 0).pendingBanner,
                        mainProfileBanner: C.default.getCurrentUser()?.banner,
                        currentProfileBanner:
                            null != t ? en.A.getGuildMemberProfile(e, t)?.banner : en.A.getUserProfile(e)?.banner,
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
                currentValueA11yLabel: (0, ii.ID)(i, r),
                a11yHint: u ? (0, ii.aD)(eV.intl.string(eV.t.keN7ib)) : void 0,
                currentProfileBanner: r,
                hasMainProfileFallback: d,
                imageDescription:
                    null != i
                        ? i.description
                        : null === i
                          ? d
                              ? eV.intl.string(eV.t.keN7ib)
                              : null
                          : null != r || d
                            ? eV.intl.string(eV.t.keN7ib)
                            : null,
            };
        })(t, n),
        h = (0, eb.Ac)(d, m)
            ? {
                  onClick: () => (0, nq.rM)(null, m, (e) => (0, tE.p)({ guildId: n ?? void 0, banner: e })),
                  type: f ? "reset" : "remove",
                  accessibleLabel: eV.intl.string(f ? eV.t.jHlJNS : eV.t.tT9n7D),
              }
            : void 0,
        x = (0, iu.P)({ guildId: n, returnRef: a });
    return (0, i.jsx)(id, {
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
var ig = n(259065),
    im = n(922301),
    ip = n(16371),
    ih = n(523312);
let ix = "heading-xl/semibold";
function iA(e) {
    let { displayName: t, displayNameStyles: n, shouldAnimate: l = !1 } = e;
    return (0, i.jsx)("div", {
        "aria-hidden": !0,
        className: s()(ih.MC, { [ih.Xn]: null != n }),
        children:
            null != n
                ? (0, i.jsx)(eJ.E, {
                      variant: ix,
                      children: (0, i.jsx)(ip.A, {
                          userName: t,
                          displayNameStyles: n,
                          effectDisplayType: l ? im.G.ANIMATED : im.G.STATIC,
                          shouldWrap: !1,
                          inProfile: !0,
                          loop: !0,
                      }),
                  })
                : (0, i.jsx)(eJ.E, { variant: ix, className: ih.kr, children: t }),
    });
}
function iI(e) {
    let {
        displayName: t,
        displayNameStyles: n,
        fieldA11yLabel: l = eV.intl.string(eV.t.vKBV4A),
        shouldAlwaysAnimate: r = !1,
        ...s
    } = e;
    return (0, i.jsx)(ie.A, {
        ...s,
        fieldA11yLabel: l,
        editButtonA11yLabel: eV.intl.string(eV.t.lsjENp),
        renderPreview: (e) => (0, i.jsx)(iA, { displayNameStyles: n, displayName: t, shouldAnimate: r || e }),
    });
}
function iv(e) {
    let { user: t, guildId: n, disabled: r, errorMessageId: s, onOpen: o } = e,
        { analyticsLocations: d } = (0, b.Ay)(),
        u = null != n,
        c = (0, a.bG)([K.Ay], () => (null != n ? (K.Ay.getMember(n, t.id)?.nick ?? null) : null)),
        g = (0, a.bG)([C.default], () => C.default.getCurrentUser()?.globalName ?? null),
        m = (0, a.bG)([eC.A], () => eC.A.getPendingChanges(null).pendingGlobalName),
        f = (0, a.bG)([eC.A], () => eC.A.getPendingChanges(n ?? null).pendingNickname),
        {
            userDisplayNameStyles: p,
            guildDisplayNameStyles: h,
            pendingDisplayNameStyles: x,
        } = (0, eb.B0)(t, n ?? void 0),
        A = u ? h : p,
        I = void 0 !== x,
        v = null === x || (!I && null == A),
        j = u && null != p,
        y = v && j,
        E = (0, eb.lw)({ pendingValue: x, userValue: p, guildValue: h, guildId: n ?? void 0 }),
        S = (0, eb.lw)({ pendingValue: u ? f : m, guildValue: c, userValue: g, guildId: n ?? void 0 }) ?? t.username,
        N = I ? null != x : null != A,
        k =
            null != E && N
                ? {
                      onClick: () => (0, tE.p)({ guildId: n ?? void 0, displayNameStyles: null }),
                      type: j ? "reset" : "remove",
                      accessibleLabel: eV.intl.string(j ? eV.t.en3ogK : eV.t["Wqmi/h"]),
                  }
                : void 0,
        P = l.useCallback(() => {
            (o?.(), (0, ig.L)({ analyticsLocations: d, guildId: n ?? void 0, stackingBehavior: "stack" }));
        }, [d, n, o]);
    return (0, i.jsx)(iI, {
        affordance: v && !j ? "add" : k,
        variant: "bar",
        onClick: P,
        currentValueA11yLabel: (0, ii.I9)(y ? null : E),
        a11yHint: y ? (0, ii.aD)((0, ii.I9)(p)) : void 0,
        "aria-haspopup": "dialog",
        errorMessageId: s,
        displayName: S,
        displayNameStyles: E,
        disabled: r,
    });
}
var ij = n(450232),
    ib = n(89851);
function iy(e) {
    let { heading: t, description: n, children: l, disabled: r = !1, showNitroIcon: a = !1, badge: o } = e;
    return (0, i.jsxs)("div", {
        className: ib.Os,
        children: [
            (0, i.jsxs)("div", {
                className: s()(ib.Pf, { [ib.r9]: r }),
                children: [
                    (0, i.jsx)(nG.D, {
                        className: ib.DV,
                        variant: "body-sm/medium",
                        color: "currentColor",
                        children: t,
                    }),
                    a && (0, i.jsx)(ij.A, { className: ib.IX, size: "xs", color: "inherit", disabled: r }),
                    null != o && (0, i.jsx)("span", { className: ib.ot, children: o }),
                    null != n && (0, i.jsx)(eJ.E, { variant: "body-xs/normal", color: "text-subtle", children: n }),
                ],
            }),
            l,
        ],
    });
}
function iC(e) {
    let { id: t, message: n } = e;
    return null == n
        ? null
        : (0, i.jsxs)("div", {
              className: ib.gJ,
              role: "alert",
              children: [
                  (0, i.jsx)(g.CircleErrorIcon, { size: "xs", color: h.A.colors.TEXT_FEEDBACK_CRITICAL }),
                  (0, i.jsx)(eJ.E, { variant: "body-xs/normal", color: "text-feedback-critical", id: t, children: n }),
              ],
          });
}
var iE = n(897661),
    iS = n(332560),
    iN = n(659373),
    ik = n(506988),
    iP = n(211824);
function iT(e) {
    let { user: t, disabled: r, onOpen: s } = e;
    (0, iS.UF)(ik.uF.DISPLAY_NAME_STYLES_SETTINGS, iS.rl.NON_NITRO_CARD, !0);
    let a = (0, iE.b)(t),
        { isApplied: o, removeCampaignDisplayNameStyle: d } = (0, iN.K)(t),
        u = o ? iP.AA : null,
        c = l.useCallback(() => {
            (s?.(),
                (0, t3.mM)(
                    async () => {
                        let { default: e } = await Promise.all([
                            n.e(249169),
                            n.e(317446),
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
                            n.e(674248),
                            n.e(228263),
                            n.e(924526),
                            n.e(533781),
                            n.e(493888),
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
                            n.e(704434),
                            n.e(900361),
                            n.e(21921),
                            n.e(811310),
                            n.e(763096),
                            n.e(942724),
                            n.e(161275),
                            n.e(761253),
                            n.e(676418),
                            n.e(940258),
                            n.e(858164),
                            n.e(362274),
                            n.e(857467),
                            n.e(331549),
                            n.e(977547),
                            n.e(570849),
                            n.e(45072),
                            n.e(139970),
                            n.e(173764),
                            n.e(430689),
                            n.e(41250),
                            n.e(132737),
                            n.e(166495),
                            n.e(890440),
                            n.e(308555),
                            n.e(885434),
                            n.e(586127),
                            n.e(508371),
                            n.e(854622),
                            n.e(188379),
                            n.e(344502),
                            n.e(836863),
                            n.e(179049),
                            n.e(37977),
                            n.e(606949),
                            n.e(470068),
                            n.e(146070),
                            n.e(867767),
                            n.e(783276),
                            n.e(590365),
                            n.e(647177),
                            n.e(989088),
                            n.e(136149),
                            n.e(688047),
                            n.e(817989),
                            n.e(668802),
                            n.e(177102),
                            n.e(203589),
                            n.e(147626),
                            n.e(613867),
                            n.e(741678),
                            n.e(689393),
                            n.e(727779),
                            n.e(412743),
                            n.e(631358),
                            n.e(717602),
                            n.e(644193),
                            n.e(459414),
                            n.e(891585),
                            n.e(382465),
                            n.e(294857),
                            n.e(474488),
                            n.e(15481),
                            n.e(432209),
                            n.e(632756),
                            n.e(491793),
                            n.e(335395),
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
                            n.e(253220),
                            n.e(695358),
                            n.e(767837),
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
                            n.e(24922),
                            n.e(698547),
                            n.e(649520),
                            n.e(562168),
                            n.e(401518),
                            n.e(24889),
                            n.e(355949),
                            n.e(932606),
                            n.e(593020),
                            n.e(802496),
                            n.e(334119),
                            n.e(923934),
                            n.e(427527),
                            n.e(522261),
                            n.e(39038),
                            n.e(338601),
                            n.e(215920),
                            n.e(901922),
                            n.e(702813),
                            n.e(144989),
                            n.e(9205),
                            n.e(720590),
                            n.e(68532),
                            n.e(428367),
                            n.e(179745),
                            n.e(529570),
                            n.e(940248),
                            n.e(93286),
                            n.e(836150),
                            n.e(472789),
                            n.e(431714),
                            n.e(888782),
                            n.e(803191),
                            n.e(283799),
                            n.e(365074),
                            n.e(294607),
                            n.e(137937),
                            n.e(100126),
                            n.e(91145),
                            n.e(287358),
                            n.e(217876),
                            n.e(111346),
                            n.e(86293),
                            n.e(271217),
                            n.e(277016),
                            n.e(396325),
                            n.e(288688),
                            n.e(339325),
                            n.e(482511),
                            n.e(407327),
                            n.e(489949),
                            n.e(155971),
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
                            n.e(451296),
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
    return (0, i.jsx)(iI, {
        affordance: o ? { onClick: d, type: "remove", accessibleLabel: eV.intl.string(eV.t["Wqmi/h"]) } : void 0,
        variant: "bar",
        onClick: c,
        currentValueA11yLabel: (0, ii.I9)(u),
        "aria-haspopup": "dialog",
        displayName: a,
        displayNameStyles: u,
        disabled: r,
    });
}
var iO = n(887988),
    iR = n(366010),
    i_ = n(674658),
    iL = n(617061),
    iw = n(203632),
    iD = n(536572);
let iM = new Set(),
    iG = 0;
var iU = n(993408),
    iF = n(841702),
    iW = n(515718),
    iB = n(94039);
function iH(e) {
    "" !== e.thumbnailPreviewSrc && (0, iW.NN)(e.thumbnailPreviewSrc).catch(() => {});
}
var iV = n(599752),
    iz = n(249360);
let iY =
        "https://cdn.discordapp.com/assets/content/6ccc97f30d0e11f23e116bb2534831ca573533a9dd726f5859ae527e82cdf37a.png",
    iK =
        "https://cdn.discordapp.com/assets/content/82b9aaf680c9ca85c8e9cdb51056df7d33d865e18e645393934b76c03b944611.png";
function iq(e) {
    let { effect: t, shouldAnimate: n, isEmpty: r, hasMainProfileFallback: a, disabled: o } = e,
        d = (0, n$.Ay)(),
        u = (0, iR.M)(d) ? iY : iK,
        c = (function (e) {
            let { enabled: t, isInteracting: n } = e,
                { categories: i, purchases: r } = (0, iF.Ay)({ stalePurchasesOK: !0, skipFetch: !t }),
                s = l.useMemo(() => (0, iU.wo)(r, i), [r, i]),
                a = (0, iB.A)({ enabled: t, isInteracting: n, items: s, preload: iH });
            return null != a ? { skuId: a.skuId } : null;
        })({ enabled: r && !a && !o, isInteracting: n }),
        g = null != c,
        m = g ? c : t;
    return (
        l.useEffect(() => {
            n && ((iG += 1), iM.forEach((e) => e()));
        }, [n]),
        (0, i.jsxs)("div", {
            className: iV.ti,
            children: [
                (0, i.jsx)("img", { src: u, alt: "", className: iV.QQ }),
                m?.skuId != null &&
                    (0, i.jsx)("div", {
                        className: s()(iV.yY, { [iz.O]: g }),
                        "aria-hidden": g,
                        children: (0, i.jsx)(O.A, {
                            skuId: m.skuId,
                            autoPlay: !1,
                            resetOnHover: !0,
                            restartMethod: iw.HL.FromStart,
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
function iX(e) {
    let { user: t, guildId: n, disabled: r, variant: s = "full-height-bar" } = e,
        o = l.useRef(null),
        { analyticsLocations: d } = (0, b.Ay)(),
        u = null != n,
        c = (0, a.bG)([q.A], () => (null != n ? q.A.getGuild(n) : null)),
        g = (0, eb.N2)({ user: t }),
        m = (0, eb.N2)({ user: t, guildId: n ?? void 0 }),
        { pendingProfileEffect: f } = (0, eb.nZ)(n ?? void 0),
        p = void 0 !== f,
        h = null === f || (!p && null == m),
        x = u && null != g,
        A = h && x,
        I = (0, eb.lw)({ pendingValue: f, userValue: g, guildValue: m, guildId: n ?? void 0 }),
        { product: v } = (0, i_.q)(I?.skuId),
        j = p ? null != f : null != m,
        y =
            null != I && j
                ? {
                      onClick: () => (0, tE.p)({ guildId: n ?? void 0, profileEffect: null }),
                      type: x ? "reset" : "remove",
                      accessibleLabel: eV.intl.string(x ? eV.t["SQy/Po"] : eV.t.uMuafO),
                  }
                : void 0,
        C = l.useCallback(() => {
            (0, iL.W)({ analyticsLocations: d, guild: c ?? void 0, stackingBehavior: "stack", returnRef: o });
        }, [d, c]);
    return (0, i.jsx)(ie.A, {
        buttonRef: o,
        affordance: h && !x ? "add" : y,
        variant: s,
        onClick: C,
        fieldA11yLabel: eV.intl.string(eV.t.wR5wOo),
        editButtonA11yLabel: eV.intl.string(eV.t["/6nv6N"]),
        currentValueA11yLabel: (0, ii.op)({
            profileEffectPreview: I,
            productName: (0, iD.VG)(v),
            hasPendingSelection: null != f,
            isPreviewingMainProfileFallback: A,
        }),
        a11yHint: A ? (0, ii.aD)((0, iD.VG)(v) ?? eV.intl.string(eV.t["+Du7ua"])) : void 0,
        "aria-haspopup": "dialog",
        disabled: r,
        renderPreview: (e) =>
            (0, i.jsx)(iq, { effect: I, shouldAnimate: e, isEmpty: h, hasMainProfileFallback: x, disabled: r }),
    });
}
var iZ = n(163697),
    i$ = n(515727),
    iJ = n(746002);
function iQ(e) {
    e.layers
        .filter((e) => !0 !== e.responsive)
        .forEach((t) => {
            let n = (0, iJ.getCollectiblesItemAssetUrl)({
                skuId: e.skuId,
                assetFormat: iJ.CollectiblesItemAssetFormat.STATIC,
                assetId: t.id,
            });
            null != n && (0, iW.NN)(n).catch(() => {});
        });
}
var i0 = n(715196);
function i1(e) {
    let { responsive: t } = e;
    return !0 !== t;
}
function i6(e) {
    let { profileFramePreview: t, isEmpty: n, hasMainProfileFallback: r, isInteracting: a, disabled: o } = e,
        d = (0, n$.Ay)(),
        u = (0, iR.M)(d) ? iY : iK,
        c = (0, _.A)(t?.skuId),
        g = (function (e) {
            let { enabled: t, isInteracting: n } = e,
                { categories: i, purchases: r } = (0, iF.Ay)({ stalePurchasesOK: !0, skipFetch: !t }),
                s = l.useMemo(() => (0, iU.MG)(r, i), [r, i]);
            return (0, iB.A)({ enabled: t, isInteracting: n, items: s, preload: iQ });
        })({ enabled: n && !r && !o, isInteracting: a }),
        m = null != g,
        f = m ? g : c,
        { profileFrameStyle: p, profileFrameClassName: h } =
            null != f ? (0, iZ.i)(f) : { profileFrameStyle: void 0, profileFrameClassName: void 0 };
    return (0, i.jsxs)(i.Fragment, {
        children: [
            null != f &&
                (0, i.jsx)("div", {
                    className: s()(i0.hm, h, { [iz.O]: m }),
                    style: p,
                    "aria-hidden": m,
                    children: (0, i.jsx)(w.A, { frame: f, filterLayer: i1, isPreview: !0 }),
                }),
            (0, i.jsx)("div", {
                className: s()(i0.ti, { [i0.yT]: null == f }),
                children: (0, i.jsx)("img", { src: u, alt: "", className: i0.QQ, draggable: !1 }),
            }),
        ],
    });
}
function i4(e) {
    let { user: t, guildId: n, disabled: r } = e,
        s = l.useRef(null),
        { analyticsLocations: o } = (0, b.Ay)(),
        d = null != n,
        u = (0, a.bG)([q.A], () => (null != n ? q.A.getGuild(n) : null)),
        c = (0, eb.Xf)({ user: t }),
        g = (0, eb.Xf)({ user: t, guildId: n ?? void 0 }),
        { pendingProfileFrame: m } = (0, eb.Tu)(n ?? void 0),
        f = void 0 !== m,
        p = null === m || (!f && null == g),
        h = d && null != c,
        x = p && h,
        A = (0, eb.lw)({ pendingValue: m, userValue: c, guildValue: g, guildId: n ?? void 0 }),
        { product: I } = (0, i_.q)(A?.skuId),
        v = f ? null != m : null != g,
        j =
            null != A && v
                ? {
                      onClick: () => (0, tE.p)({ guildId: n ?? void 0, profileFrame: null }),
                      type: h ? "reset" : "remove",
                      accessibleLabel: eV.intl.string(h ? eV.t.j6hZyM : eV.t.nQBruk),
                  }
                : void 0,
        y = l.useCallback(() => {
            (0, i$.w)({ analyticsLocations: o, guild: u ?? void 0, stackingBehavior: "stack", returnRef: s });
        }, [o, u]);
    return (0, i.jsx)(ie.A, {
        buttonRef: s,
        affordance: p && !h ? "add" : j,
        variant: "square",
        onClick: y,
        fieldA11yLabel: eV.intl.string(eV.t.GWrZOd),
        editButtonA11yLabel: eV.intl.string(eV.t["oTSa/q"]),
        currentValueA11yLabel: (function (e) {
            let {
                profileFramePreview: t,
                productName: n,
                hasPendingSelection: i,
                isPreviewingMainProfileFallback: l = !1,
            } = e;
            return null == t || l
                ? eV.intl.string(eV.t["3Xph0/"])
                : null != n && "" !== n
                  ? n
                  : eV.intl.string(i ? eV.t.yFeGB5 : eV.t["2kAxKM"]);
        })({
            profileFramePreview: A,
            productName: (0, iD.VG)(I),
            hasPendingSelection: null != m,
            isPreviewingMainProfileFallback: x,
        }),
        a11yHint: x ? (0, ii.aD)((0, iD.VG)(I) ?? eV.intl.string(eV.t["2kAxKM"])) : void 0,
        "aria-haspopup": "dialog",
        disabled: r,
        renderPreview: (e) =>
            (0, i.jsx)(i6, {
                profileFramePreview: A,
                isEmpty: p,
                hasMainProfileFallback: h,
                isInteracting: e,
                disabled: r,
            }),
    });
}
var i3 = n(684732),
    i2 = n(498596),
    i8 = n(871524);
function i7(e) {
    let { primaryColor: t, secondaryColor: n, children: l } = e,
        r = `linear-gradient(to bottom, ${(0, n2.Hl)(t)}, ${(0, n2.Hl)(n)})`;
    return (0, i.jsx)("div", { className: i8.D7, style: { background: r }, children: l });
}
function i9(e) {
    let { color: t } = e,
        n = (0, n2.Hl)(t),
        l = (0, n2.bJ)(t, 0xffffff) < i2.Tr.NonText;
    return (0, i.jsx)("div", {
        className: i8.OS,
        children: (0, i.jsx)("div", { className: s()(i8.Hy, { [i8.rY]: l }), style: { backgroundColor: n } }),
    });
}
function i5(e) {
    let { color: t, disabled: n, onClick: r, buttonRef: s, ...a } = e,
        o = l.useRef(null);
    return (0, i.jsx)(to.D, {
        ...a,
        innerRef: s ?? o,
        className: i8.Dh,
        onClick: n ? void 0 : r,
        "aria-disabled": n,
        tabIndex: n ? -1 : 0,
        children: (0, i.jsx)(i9, { color: t }),
    });
}
function le(e) {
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
        renderPopout: (e) => (0, i.jsx)(n9.H7, { ...e, value: t, onChange: u, suggestedColors: r, showEyeDropper: !0 }),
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
function lt(e) {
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
        A = (0, n2.Hl)(n),
        I = (0, n2.Hl)(r),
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
    return (0, i.jsxs)(ie.Y, {
        fieldA11yLabel: t,
        variant: c,
        disabled: d,
        deleteButton: b,
        children: [
            (0, i.jsx)(m.A, { id: v, children: eV.intl.formatToPlainString(eV.t.v4X2kc, { colorHex: A }) }),
            (0, i.jsx)(m.A, { id: j, children: eV.intl.formatToPlainString(eV.t.I0tmru, { colorHex: I }) }),
            (0, i.jsxs)(i7, {
                primaryColor: n,
                secondaryColor: r,
                children: [
                    (0, i.jsx)(le, {
                        color: n,
                        ariaLabel: eV.intl.string(eV.t["1PvTpO"]),
                        ariaDescribedBy: v,
                        suggestedColors: o,
                        onSelect: s,
                        disabled: d,
                        isOpen: "theme-primary" === f,
                        onRequestOpen: () => p("theme-primary"),
                        onRequestClose: () => p(null),
                        buttonRef: h,
                    }),
                    (0, i.jsx)(le, {
                        color: r,
                        ariaLabel: eV.intl.string(eV.t.stG76C),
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
function ln(e) {
    let { user: t, guildId: n, disabled: r = !1 } = e,
        s = (0, ei.Ay)(t.id, n),
        {
            currentProfileThemeColors: o,
            pendingThemeColors: d,
            pendingAvatar: u,
        } = (0, a.cf)([eC.A, en.A], () => {
            let e = eC.A.getPendingChanges(n ?? void 0),
                i = en.A.getUserProfile(t.id)?.themeColors ?? null;
            return {
                currentProfileThemeColors: null != n ? (en.A.getGuildMemberProfile(t.id, n)?.themeColors ?? null) : i,
                pendingThemeColors: e.pendingThemeColors,
                pendingAvatar: e.pendingAvatar,
            };
        }),
        c = void 0 !== d ? d : o,
        g = (0, ey.V7)({ userId: t.id, image: u }),
        { primaryColor: m, secondaryColor: f } = (0, ea.A)({
            user: t,
            displayProfile: s,
            pendingThemeColors: d,
            pendingAvatarSrc: g ?? void 0,
            isPreview: !0,
        }),
        p = (0, n8.r)(h.A.unsafe_rawColors.PRIMARY_530).hex(),
        x = null != g ? g : t.getAvatarURL(n ?? void 0, 80),
        A = (0, n5.rh)(x, p, !1),
        I = l.useCallback(
            (e) => {
                (0, tE.p)({ guildId: n ?? void 0, themeColors: e });
            },
            [n],
        ),
        v =
            null != n && (0, i3.l)(d, o)
                ? {
                      onClick: () => (0, tE.p)({ guildId: n, themeColors: [null, null] }),
                      type: "reset",
                      accessibleLabel: eV.intl.string(eV.t["L+GmoR"]),
                  }
                : void 0;
    return null == m || null == f
        ? null
        : (0, i.jsx)(lt, {
              fieldA11yLabel: eV.intl.string(eV.t.DMeO2X),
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
var li = n(629985);
function ll(e) {
    let { children: t, hasGradientBackground: n = !1 } = e;
    return (0, i.jsx)(f.F, { children: (0, i.jsx)("div", { className: s()(li.k, { [li.V]: n }), children: t }) });
}
var lr = n(516521),
    ls = n(424290);
function la(e) {
    let { children: t } = e;
    return (0, i.jsx)(lr.zC, { className: ls.X, children: (0, i.jsx)("div", { className: ls.Q, children: t }) });
}
var lo = n(77528),
    ld = n(811611),
    lu = n(976860),
    lc = n(38145);
function lg() {
    return l.useCallback(() => {
        ((0, lu.pX)(P.BVt.NITRO_HOME), (0, lc.M)());
    }, []);
}
var lm = n(423814),
    lf = n(511484),
    lp = n(682901);
function lh(e) {
    let t = (0, a.bG)([C.default], () => Q.Ay.isPremium(C.default.getCurrentUser())),
        n = (0, lm.O)();
    return t
        ? eV.intl.string(eV.t.AfRWI8)
        : (0, lf.U9)(n, lp.pe.TIER_2) && n?.discount.amount != null
          ? eV.intl.formatToPlainString(eV.t.bkQ4bH, { percent: n?.discount.amount })
          : e;
}
var lx = n(155053);
function lA() {
    let e = (0, lo.V)();
    return e?.subscriptionTrial?.skuId === lp.pe.TIER_2 ? e : null;
}
function lI() {
    let e = lh(eV.intl.string(eV.t.pj0XBN));
    return (0, i.jsx)(nK.A, { subscriptionTier: lp.pe.TIER_2, buttonTextOverride: e, size: "sm", fullWidth: !0 });
}
function lv(e) {
    let { trialOffer: t, onSubscribeClick: n, onSubscribeSuccess: l, onSubscribeClose: r } = e,
        s = lg(),
        a = (0, Q.FY)({
            intervalType: t.subscriptionTrial?.interval,
            intervalCount: t.subscriptionTrial?.intervalCount,
        }),
        o = (0, ld.ux)(t.expiresAt?.toISOString());
    return (0, i.jsxs)("div", {
        className: lx.nH,
        children: [
            (0, i.jsxs)("div", {
                className: lx.qf,
                children: [
                    (0, i.jsx)(m.A, { children: (0, i.jsx)(f.H, { children: eV.intl.string(eV.t.IBYG5U) }) }),
                    (0, i.jsx)("div", {
                        "aria-hidden": "true",
                        children: (0, i.jsx)(nU.E, { type: "free_trial", variant: "expressive" }),
                    }),
                ],
            }),
            (0, i.jsx)(eJ.E, {
                variant: "body-sm/medium",
                color: "text-default",
                children: eV.intl.format(eV.t["fF+cgd"], { onClick: s }),
            }),
            (0, i.jsx)(nK.A, {
                subscriptionTier: lp.pe.TIER_2,
                buttonTextOverride: a,
                onClick: n,
                onSubscribeModalClose: (e) => {
                    (e && l?.(), r?.());
                },
                size: "sm",
                fullWidth: !0,
            }),
            null != o &&
                (0, i.jsx)(eJ.E, { variant: "body-xs/normal", color: "text-muted", className: lx.u8, children: o }),
        ],
    });
}
function lj() {
    let e = lA();
    return null == e ? (0, i.jsx)(lI, {}) : (0, i.jsx)(lv, { trialOffer: e });
}
var lb = n(55619),
    ly = n(848717);
function lC() {
    return (0, i.jsxs)("div", {
        className: ly.k,
        children: [
            (0, i.jsx)(eJ.E, {
                variant: "body-sm/medium",
                color: "text-strong",
                children: eV.intl.string(eV.t.JFY17v),
            }),
            (0, i.jsx)(nF.$, {
                fullWidth: !0,
                variant: "secondary",
                size: "md",
                text: eV.intl.string(eV.t.R9GHya),
                onClick: function () {
                    return lb.A.setEnabled(!1);
                },
            }),
        ],
    });
}
var lE = n(342866),
    lS = n(968475);
function lN(e) {
    let { user: t, ...n } = e,
        { pendingAvatar: l, tryItOutAvatar: r } = (0, a.cf)([eC.A], () => ({
            pendingAvatar: eC.A.getPendingChanges().pendingAvatar,
            tryItOutAvatar: eC.A.getTryItOutChanges().tryItOutAvatar,
        })),
        s = void 0 !== r ? r : l;
    return (0, i.jsx)(lE.A, {
        ...n,
        fieldA11yLabel: eV.intl.string(eV.t["nP3V/U"]),
        variant: "full-height-bar",
        userId: t.id,
        avatarChange: s,
        currentValueA11yLabel: (0, ii.Fk)(s, t.avatar),
        imageDescription: (0, lE.$)(s, t.avatar, !1),
        imageInteractingClassName: null == r ? lS.$T : void 0,
    });
}
function lk(e) {
    let { userId: t, ...n } = e,
        l = (0, ei.Ay)(t),
        {
            pendingBanner: r,
            tryItOutBanner: s,
            currentProfileBanner: o,
        } = (0, a.cf)(
            [eC.A, en.A],
            () => ({
                pendingBanner: eC.A.getPendingChanges().pendingBanner,
                tryItOutBanner: eC.A.getTryItOutChanges().tryItOutBanner,
                currentProfileBanner: en.A.getUserProfile(t)?.banner,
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
                      return eV.intl.formatToPlainString(eV.t.OIhEjF, { truncatedText: n });
                  })(u)
                : (0, ii.ID)(d, o);
    return (0, i.jsx)(id, {
        ...n,
        fieldA11yLabel: eV.intl.string(eV.t["1SrATP"]),
        currentValueA11yLabel: c,
        imageDescription: u,
        variant: "full-height-bar",
        displayProfile: l,
        bannerChange: d,
    });
}
function lP(e) {
    let { user: t, ...n } = e,
        {
            pendingDisplayNameStyles: l,
            tryItOutDisplayNameStyles: r,
            pendingGlobalName: s,
        } = (0, a.cf)([eC.A], () => ({
            pendingDisplayNameStyles: eC.A.getPendingChanges().pendingDisplayNameStyles,
            tryItOutDisplayNameStyles: eC.A.getTryItOutChanges().tryItOutDisplayNameStyles,
            pendingGlobalName: eC.A.getPendingChanges(null).pendingGlobalName,
        })),
        o = (0, a.cf)([C.default], () => ({ globalName: C.default.getCurrentUser()?.globalName ?? null })).globalName,
        d = void 0 !== r ? r : l,
        u = (0, eb.lw)({ pendingValue: s, userValue: o }) ?? t.username;
    return (0, i.jsx)(iI, {
        ...n,
        fieldA11yLabel: eV.intl.string(eV.t["3XtTTE"]),
        variant: "bar",
        displayNameStyles: d,
        displayName: u,
        currentValueA11yLabel: (0, ii.I9)(d),
        shouldAlwaysAnimate: null == r,
    });
}
function lT(e) {
    let t = (0, ei.Ay)(e.id),
        {
            tryItOutThemeColors: n,
            tryItOutAvatar: i,
            pendingAvatar: l,
        } = (0, a.cf)([eC.A], () => ({
            tryItOutThemeColors: eC.A.getTryItOutChanges().tryItOutThemeColors,
            tryItOutAvatar: eC.A.getTryItOutChanges().tryItOutAvatar,
            pendingAvatar: eC.A.getPendingChanges().pendingAvatar,
        })),
        r = (0, ey.V7)({ userId: e.id, image: void 0 !== i ? i : l }),
        { primaryColor: s, secondaryColor: o } = (0, ea.A)({
            user: e,
            displayProfile: t,
            pendingThemeColors: n,
            pendingAvatarSrc: r ?? void 0,
            isPreview: !0,
        });
    return { primaryColor: s, secondaryColor: o, pendingAvatarSrc: r, tryItOutThemeColors: n };
}
function lO(e) {
    let { user: t, initialOpenPopout: n } = e,
        { primaryColor: r, secondaryColor: s, pendingAvatarSrc: a, tryItOutThemeColors: o } = lT(t),
        d = (0, n8.r)(h.A.unsafe_rawColors.PRIMARY_530).hex(),
        u = null != a ? a : t.getAvatarURL(void 0, 80),
        c = (0, n5.rh)(u, d, !1),
        g = l.useCallback((e) => {
            (0, n1.a)(e);
        }, []);
    return null == r || null == s
        ? null
        : (0, i.jsx)(lt, {
              fieldA11yLabel: eV.intl.string(eV.t["/WsW/1"]),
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
function lR(e) {
    let { user: t, onClickPrimary: n, onClickSecondary: r } = e,
        { primaryColor: s, secondaryColor: a } = lT(t),
        o = l.useId(),
        d = l.useId();
    if (null == s || null == a) return null;
    let u = (0, n2.Hl)(s),
        c = (0, n2.Hl)(a);
    return (0, i.jsxs)(ie.Y, {
        fieldA11yLabel: eV.intl.string(eV.t["/WsW/1"]),
        variant: "full-height-bar",
        children: [
            (0, i.jsx)(m.A, { id: o, children: eV.intl.formatToPlainString(eV.t.v4X2kc, { colorHex: u }) }),
            (0, i.jsx)(m.A, { id: d, children: eV.intl.formatToPlainString(eV.t.I0tmru, { colorHex: c }) }),
            (0, i.jsxs)(i7, {
                primaryColor: s,
                secondaryColor: a,
                children: [
                    (0, i.jsx)(i5, {
                        color: s,
                        onClick: n,
                        "aria-label": eV.intl.string(eV.t["1PvTpO"]),
                        "aria-describedby": o,
                    }),
                    (0, i.jsx)(i5, {
                        color: a,
                        onClick: r,
                        "aria-label": eV.intl.string(eV.t.stG76C),
                        "aria-describedby": d,
                    }),
                ],
            }),
        ],
    });
}
var l_ = n(847081);
function lL(e) {
    let { user: t, mode: n } = e,
        r = l.useRef(null),
        s = l.useRef(null),
        a = l.useRef(null),
        o = l.useRef(!1),
        { initialTarget: d, navigate: u } = nD(),
        c = (function (e) {
            let { analyticsLocations: t } = (0, b.Ay)();
            return l.useCallback(() => {
                (0, ig.L)({ analyticsLocations: t, isPremiumTryItOut: !0, stackingBehavior: "stack", returnRef: e });
            }, [t, e]);
        })(r),
        g = (0, iu._)({ isPremiumTryItOut: !0, returnRef: s }),
        m = (0, iu.P)({ isPremiumTryItOut: !0, returnRef: a }),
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
            className: l_.T,
            children: [
                (0, i.jsx)(iy, {
                    heading: eV.intl.string(eV.t.NEzEws),
                    children: (0, i.jsx)(lP, {
                        user: t,
                        buttonRef: r,
                        onClick: f ? c : () => u({ id: "premiumTryItOut", initialTarget: "display-name-styles" }),
                        "aria-haspopup": "dialog",
                    }),
                }),
                (0, i.jsx)(iy, {
                    heading: eV.intl.string(eV.t.DMeO2X),
                    children: f
                        ? (0, i.jsx)(lO, {
                              user: t,
                              initialOpenPopout: "theme-primary" === d || "theme-secondary" === d ? d : void 0,
                          })
                        : (0, i.jsx)(lR, {
                              user: t,
                              onClickPrimary: () => u({ id: "premiumTryItOut", initialTarget: "theme-primary" }),
                              onClickSecondary: () => u({ id: "premiumTryItOut", initialTarget: "theme-secondary" }),
                          }),
                }),
                (0, i.jsx)(iy, {
                    heading: eV.intl.string(eV.t.Vgdusv),
                    children: (0, i.jsx)(lk, {
                        userId: t.id,
                        buttonRef: a,
                        onClick: f ? m : () => u({ id: "premiumTryItOut", initialTarget: "banner" }),
                        "aria-haspopup": "dialog",
                    }),
                }),
                (0, i.jsx)(iy, {
                    heading: eV.intl.string(eV.t.Dt3ZUr),
                    children: (0, i.jsx)(lN, {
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
var lw = n(847374),
    lD = n(111159),
    lM = n(143133),
    lG = n(682163),
    lU = n(711014),
    lF = n(941030),
    lW = n(561392),
    lB = n(286615),
    lH = n(15626),
    lV = n(715022),
    lz = n(44482),
    lY = n(470791);
function lK(e) {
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
            let { reducedMotion: e } = l.useContext(eL.C),
                {
                    isOpen: t,
                    setIsOpen: n,
                    refs: i,
                    floatingStyles: r,
                    getReferenceProps: s,
                    getFloatingProps: a,
                    context: o,
                } = (0, lW.u)({ placement: "bottom-start", matchReferenceWidth: !1, transform: e.enabled }),
                { styles: d } = (0, lB.DL)(o, {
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
        C = l.useContext(lH._),
        E = l.useId(),
        S = l.useId(),
        N = l.useId(),
        k = l.useRef(null),
        P = l.useRef(null),
        [T, O] = l.useState(null),
        R = null != T ? (0, lV.ZN)(N, T) : void 0,
        _ = l.useRef(!1),
        L = l.useRef(!1),
        w = l.useMemo(() => t.filter((e) => (0, lV.fI)(e.value, [n])), [n, t]),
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
        { activeIndex: W, handleKeyDown: B } = (0, lF.l)(!0, t),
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
                    className: s()(lY.S_, d),
                    ...j(),
                    style: { ...I, ...b },
                    children: (0, i.jsx)(lF.q, {
                        id: N,
                        tabIndex: -1,
                        items: t,
                        selectionMode: "single",
                        selectedItems: w,
                        onSelectionChange: F,
                        shouldFocusWrap: !1,
                        activeDescendantIndex: T,
                        renderListItem: (e) => (null != f ? f(e) : (0, i.jsx)(lz.c, { ...e })),
                        maxVisibleItems: g,
                        loading: c,
                    }),
                }),
        ],
    });
}
var lq = n(664490),
    lX = n(216384);
let lZ = "MAIN_PROFILE";
function l$(e) {
    let { guild: t } = e;
    return (0, i.jsx)(lG.Ay, { className: lX.$f, guild: t, size: lG.Ay.Sizes.MINI, active: !0, "aria-hidden": !0 });
}
function lJ(e) {
    let { leading: t, label: n, description: l } = e;
    return (0, i.jsxs)("div", {
        className: lX.XE,
        children: [
            null != t && (0, i.jsx)("div", { className: lX.fZ, children: t }),
            (0, i.jsxs)("div", {
                className: lX.qL,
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
function lQ(e) {
    let { leading: t, label: n, disabled: l, buttonRef: r, selectButtonProps: a } = e;
    return (0, i.jsxs)(to.D, {
        innerRef: r,
        className: s()(lX.L5, { [lX.r9]: l }),
        tabIndex: !0 === l ? -1 : 0,
        ...a,
        children: [
            t,
            (0, i.jsx)(eJ.E, {
                variant: "body-md/medium",
                color: !0 === l ? "text-muted" : "text-strong",
                lineClamp: 1,
                className: lX.v9,
                children: n,
            }),
            (0, i.jsx)(lw.ChevronSmallDownIcon, {
                className: lX.u4,
                size: "sm",
                color: !0 === l ? h.A.colors.ICON_MUTED : h.A.colors.ICON_DEFAULT,
            }),
        ],
    });
}
function l0(e) {
    let { selectedGuildId: t, originGuildId: n, onChange: r, loading: s, disabled: o } = e,
        d = (0, a.bG)([lU.Ay], () => lU.Ay.getFlattenedGuildIds()),
        u = (0, a.bG)([q.A], () => q.A.getGuilds()),
        c = (0, a.bG)([tf.A], () => {
            let e = tf.A.getGuildId();
            return null == e || eC._.has(e) ? null : e;
        }),
        g = (0, a.cf)([K.Ay, lU.Ay], () => {
            let e = {};
            for (let t of lU.Ay.getFlattenedGuildIds()) {
                let n = K.Ay.getSelfMember(t)?.nick;
                null != n && (e[t] = n);
            }
            return e;
        }),
        m = l.useMemo(() => {
            let e = {
                    id: lZ,
                    label: eV.intl.string((0, lM.dU)(eV.t["2p07FR"], lq.default["5cAdZ3"])),
                    value: lZ,
                    leading: (0, i.jsx)(lD.ClydeIcon, { size: "refresh_sm", color: h.A.colors.ICON_DEFAULT }),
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
                                  leading: (0, i.jsx)(l$, { guild: n }),
                                  description: g[n.id] ?? void 0,
                              };
                    })
                    .filter(em.Vq),
                r = null != t ? u[t] : null;
            return null == r
                ? [e, ...l]
                : [
                      e,
                      {
                          id: r.id,
                          label: r.name,
                          value: r.id,
                          leading: (0, i.jsx)(l$, { guild: r }),
                          description: g[r.id] ?? void 0,
                      },
                      ...l,
                  ];
        }, [d, u, n, c, g]),
        f = t ?? lZ,
        p = m.find((e) => e.value === f) ?? m[0],
        x = l.useCallback(
            (e) => {
                let n = e === lZ ? null : e;
                n !== t && r(n);
            },
            [r, t],
        );
    return (0, i.jsx)(lK, {
        className: lX.kL,
        label: eV.intl.string(eV.t.rki38K),
        listboxClassName: lX.yt,
        options: m,
        value: f,
        onSelectionChange: x,
        loading: s,
        disabled: o,
        renderListItem: (e) => (0, i.jsx)(lJ, { leading: e.leading, label: e.label, description: e.description }),
        children: (e) =>
            (0, i.jsx)(lQ, { leading: p.value === lZ ? null : p.leading, label: p.label, disabled: o, ...e }),
    });
}
var l1 = n(879390),
    l6 = n(288490);
let l4 = "profile-editing-nameplate-error",
    l3 = "profile-editing-avatar-error",
    l2 = "profile-editing-avatar-decoration-error",
    l8 = "profile-editing-banner-error",
    l7 = "profile-editing-display-name-style-error";
function l9(e) {
    let { className: t } = e;
    return (0, i.jsx)("div", {
        className: s()(l6.D0, t),
        children: (0, i.jsx)("div", { className: l6.ZN, children: (0, i.jsx)(tW.LockIcon, { size: "xs" }) }),
    });
}
function l5() {
    let [e, t] = (0, nH.V)("per-server-profile-editing-notice-dismissed", !1);
    return e
        ? null
        : (0, i.jsxs)("div", {
              className: l6.X6,
              children: [
                  (0, i.jsx)(eJ.E, {
                      variant: "body-sm/normal",
                      color: "text-default",
                      children: eV.intl.string(eV.t["gBIG/N"]),
                  }),
                  (0, i.jsx)(to.D, {
                      "aria-label": eV.intl.string(eV.t.rSe9ra),
                      className: l6.TD,
                      onClick: () => t(!0),
                      children: (0, i.jsx)(nM.XSmallIcon, { size: "refresh_sm", color: "currentColor" }),
                  }),
              ],
          });
}
function re() {
    let e = lg(),
        t = lh(eV.intl.string(eV.t["7IWwak"]));
    return (0, i.jsxs)("div", {
        className: l6.eW,
        children: [
            (0, i.jsxs)("div", {
                className: l6.tm,
                children: [
                    (0, i.jsx)(nG.D, {
                        variant: "body-md/medium",
                        color: "text-default",
                        children: eV.intl.string(eV.t.bO0TOe),
                    }),
                    (0, i.jsx)(eJ.E, {
                        variant: "body-xs/medium",
                        color: "text-default",
                        children: eV.intl.format(eV.t["3PujdE"], { onClick: e }),
                    }),
                ],
            }),
            (0, i.jsx)(nK.A, { subscriptionTier: lp.pe.TIER_2, buttonTextOverride: t, size: "sm", fullWidth: !0 }),
            (0, i.jsx)(l9, { className: l6.nd }),
        ],
    });
}
function rt() {
    return (0, i.jsx)(eJ.E, {
        variant: "body-xs/normal",
        color: "text-subtle",
        className: l6.BJ,
        "aria-hidden": !0,
        children: eV.intl.format(eV.t.kYv9DM, {
            nitroIconHook: () =>
                (0, i.jsx)(tI.NitroWheelIcon, { size: "xxs", color: "currentColor", className: l6.qp }),
        }),
    });
}
function rn(e) {
    let { user: t, guildId: n, disabled: l, errorMessage: r } = e;
    return (0, i.jsxs)(iy, {
        heading: eV.intl.string(eV.t.x5CoXR),
        disabled: l,
        children: [
            (0, i.jsx)(iO.A, { user: t, guildId: n, disabled: l, errorMessageId: null != r ? l4 : void 0 }),
            (0, i.jsx)(iC, { id: l4, message: r }),
        ],
    });
}
function ri(e) {
    let { user: t, guildId: n, disabled: l, avatarErrorMessage: r, avatarDecorationErrorMessage: s } = e;
    return (0, i.jsxs)(iy, {
        heading: eV.intl.string(eV.t["50Nwpc"]),
        disabled: l,
        children: [
            (0, i.jsx)(n4.A, { user: t, guildId: n, disabled: l, errorMessageId: null != r ? l3 : void 0 }),
            (0, i.jsx)(n3.A, { user: t, guildId: n, disabled: l, errorMessageId: null != s ? l2 : void 0 }),
            (0, i.jsx)(iC, { id: l3, message: (0, nq.d3)(r) }),
            (0, i.jsx)(iC, { id: l2, message: s }),
        ],
    });
}
function rl(e) {
    let { user: t, guildId: n, disabled: l, errorMessage: r } = e,
        [s, a] = (0, eB.kn)(l ? [] : [eR.M.DISPLAY_NAME_STYLES_FLYWHEEL_NEW_BADGE_PROFILE_PAGE]),
        o = s === eR.M.DISPLAY_NAME_STYLES_FLYWHEEL_NEW_BADGE_PROFILE_PAGE,
        { pendingDisplayNameStyles: d } = (0, eb.B0)(t, n ?? void 0),
        u = (0, nV.A)({
            userId: t.id,
            guildId: n ?? void 0,
            pendingDisplayNameStyles: d,
            ignoreDisabledStylesSetting: !0,
        }),
        { showCampaignPromo: c, showCampaignNewBadge: g } = (0, nY.hh)({
            location: "UserProfileModalV2EditingPanel",
            displayNameStyles: u,
            disabled: l,
        });
    return (0, i.jsxs)(iy, {
        heading: eV.intl.string(eV.t.NEzEws),
        description: c ? eV.intl.string(l1.default.WyZOg3) : void 0,
        disabled: l,
        showNitroIcon: !0,
        badge:
            o || g
                ? (0, i.jsx)("div", {
                      className: l6.IO,
                      "aria-hidden": !0,
                      children: (0, i.jsx)(nU.E, { type: "new", variant: "primary" }),
                  })
                : void 0,
        children: [
            (0, i.jsx)(iv, {
                user: t,
                guildId: n,
                disabled: l,
                errorMessageId: null != r ? l7 : void 0,
                onOpen: o ? () => a(eH.i.TAKE_ACTION) : void 0,
            }),
            (0, i.jsx)(iC, { id: l7, message: r }),
        ],
    });
}
function rr(e) {
    let { user: t, disabled: n } = e,
        { showCampaignFontBadge: l, dismissCampaignFontBadge: r } = (0, nY.wP)("UserProfileModalV2EditingPanel");
    return (0, i.jsx)(iy, {
        heading: eV.intl.string(eV.t.NEzEws),
        description: eV.intl.string(l1.default.WyZOg3),
        disabled: n,
        badge: l
            ? (0, i.jsx)("div", {
                  className: l6.IO,
                  "aria-hidden": !0,
                  children: (0, i.jsx)(nU.E, { type: "new", variant: "primary" }),
              })
            : void 0,
        children: (0, i.jsx)(iT, { user: t, disabled: n, onOpen: l ? r : void 0 }),
    });
}
function rs(e) {
    let { user: t, guildId: n, disabled: l, canUsePremiumProfileFeatures: r, bannerErrorMessage: s } = e;
    return (0, i.jsxs)(iy, {
        heading: eV.intl.string(eV.t.Zenogr),
        disabled: l,
        showNitroIcon: !0,
        children: [
            (0, i.jsx)(ln, { user: t, guildId: n, disabled: l || !r }),
            (0, i.jsx)(ic, { userId: t.id, guildId: n, disabled: l || !r, errorMessageId: null != s ? l8 : void 0 }),
            (0, i.jsx)(iC, { id: l8, message: (0, nq.d3)(s) }),
        ],
    });
}
function ra(e) {
    let { user: t, disabled: n } = e;
    return (0, i.jsx)(iy, {
        heading: eV.intl.string(eV.t["/X3fkf"]),
        disabled: n,
        children: (0, i.jsx)(it, { user: t, disabled: n }),
    });
}
function ro(e) {
    let { user: t, guildId: n, disabled: l } = e;
    return (0, i.jsxs)(iy, {
        heading: eV.intl.string(eV.t["Vfbar/"]),
        disabled: l,
        children: [
            (0, i.jsx)(iX, { user: t, guildId: n, disabled: l, variant: "square" }),
            (0, i.jsx)(i4, { user: t, guildId: n, disabled: l }),
        ],
    });
}
let rd = "premium-try-it-out-description";
function ru(e) {
    let { user: t } = e,
        n = lg(),
        { navigate: l } = nD();
    return (
        n6(),
        (0, i.jsxs)("div", {
            role: "group",
            "aria-labelledby": rd,
            className: l6.DX,
            children: [
                (0, i.jsx)(l9, { className: l6.x$ }),
                (0, i.jsxs)("div", {
                    className: l6.sb,
                    children: [
                        (0, i.jsx)(eJ.E, {
                            id: rd,
                            variant: "body-md/normal",
                            color: "text-default",
                            children: eV.intl.format(eV.t.TmfgI2, { onClick: n }),
                        }),
                        (0, i.jsx)(nF.$, {
                            variant: "primary",
                            size: "sm",
                            icon: nW.EyeIcon,
                            text: eV.intl.string(eV.t.PxUx8e),
                            onClick: () => l({ id: "premiumTryItOut" }),
                            fullWidth: !0,
                        }),
                    ],
                }),
                (0, i.jsx)(lL, { user: t, mode: "entrypoint" }),
            ],
        })
    );
}
function rc(e) {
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
        g = (0, a.bG)([Z.A], () => Z.A.hidePersonalInformation),
        m = (0, nT.A)(c),
        f = null != l,
        p = Q.Ay.canUsePremiumProfileCustomization(t),
        h = f && !p,
        x = !p && !f,
        A = (0, nz.Lz)(iP.vB.DISPLAY_NAME_STYLE, "UserProfileModalV2EditingPanel"),
        I = x && A === iP.S9.SELECTABLE,
        v = f && !p && !g,
        j = s || o,
        b = (0, a.bG)([eC.A], () => eC.A.getErrors(l)),
        y = b.nameplate?.[0] ?? b.nameplate_sku_id?.[0],
        C = b.avatar?.[0],
        E = b.avatar_decoration_sku_id?.[0],
        S = b.banner?.[0],
        N = b.display_name_font_id?.[0] ?? b.display_name_effect_id?.[0] ?? b.display_name_colors?.[0];
    return (0, i.jsxs)(ll, {
        hasGradientBackground: v,
        children: [
            (0, i.jsxs)("div", {
                className: l6.wx,
                children: [
                    (0, i.jsx)(nc.m, {
                        text: eV.intl.string(eV.t["l/A351"]),
                        ariaHidden: !0,
                        children: (0, i.jsx)(nP.K, {
                            buttonRef: d,
                            "aria-label": eV.intl.string(eV.t["l/A351"]),
                            icon: nB.DoubleChevronSmallRightIcon,
                            onClick: u,
                            "aria-controls": n,
                            "aria-expanded": !0,
                            variant: "icon-only",
                            size: "sm",
                        }),
                    }),
                    (0, i.jsx)(l0, {
                        selectedGuildId: l ?? null,
                        originGuildId: r,
                        onChange: m,
                        loading: s,
                        disabled: g,
                    }),
                ],
            }),
            g
                ? (0, i.jsx)(lC, {})
                : (0, i.jsx)(la, {
                      children: (0, i.jsxs)(i.Fragment, {
                          children: [
                              f && (p ? (0, i.jsx)(l5, {}) : (0, i.jsx)(re, {})),
                              p && (0, i.jsx)(rt, {}),
                              (0, i.jsx)(rn, { user: t, guildId: l, disabled: j || h, errorMessage: y }),
                              (0, i.jsx)(ri, {
                                  user: t,
                                  guildId: l,
                                  disabled: j || h,
                                  avatarErrorMessage: C,
                                  avatarDecorationErrorMessage: E,
                              }),
                              p || f
                                  ? (0, i.jsxs)(i.Fragment, {
                                        children: [
                                            (0, i.jsx)(rl, { user: t, guildId: l, disabled: j || h, errorMessage: N }),
                                            (0, i.jsx)(rs, {
                                                user: t,
                                                guildId: l,
                                                disabled: j || h,
                                                canUsePremiumProfileFeatures: p,
                                                bannerErrorMessage: S,
                                            }),
                                        ],
                                    })
                                  : (0, i.jsx)(ra, { user: t, disabled: j || h }),
                              (0, i.jsx)(ro, { user: t, guildId: l, disabled: j || h }),
                              I && (0, i.jsx)(rr, { user: t, disabled: j }),
                              x &&
                                  (0, i.jsxs)(i.Fragment, {
                                      children: [(0, i.jsx)(ru, { user: t }), (0, i.jsx)(lj, {})],
                                  }),
                          ],
                      }),
                  }),
        ],
    });
}
var rg = n(575675),
    rm = n(110654);
function rf(e) {
    return null;
}
function rp(e) {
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
        className: s()(rm.kL, h && rm.ez),
        children: (0, i.jsx)("div", {
            className: rm.u4,
            children: p((e, t, n) => {
                let { key: l } = n,
                    r = o.get(t);
                return null == r
                    ? null
                    : (0, i.jsx)(
                          rg.animated.div,
                          {
                              className: rm.M6,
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
var rh = n(926321),
    rx = n(477155),
    rA = n(561243),
    rI = n(206697),
    rv = n(280406);
let rj = "shuffle-options-a11y-description";
function rb(e) {
    let { className: t, onShuffle: n } = e;
    return (0, i.jsxs)("div", {
        className: t,
        children: [
            (0, i.jsx)(nF.$, {
                icon: rh.DiceIcon,
                text: eV.intl.string(eV.t.VzqqFC),
                onClick: n,
                variant: "secondary",
                size: "sm",
                "aria-describedby": rj,
                fullWidth: !0,
            }),
            (0, i.jsx)(m.A, { id: rj, children: eV.intl.string(eV.t.bBRdiB) }),
        ],
    });
}
function ry(e) {
    let { user: t, onBack: n, backButtonRef: l } = e,
        r = n6(),
        s = lA();
    return (0, i.jsxs)(ll, {
        children: [
            (0, i.jsxs)("div", {
                className: rv.wx,
                children: [
                    (0, i.jsx)("div", {
                        className: rv.FS,
                        children: (0, i.jsx)(nc.m, {
                            text: eV.intl.string(eV.t["13/7kX"]),
                            ariaHidden: !0,
                            children: (0, i.jsx)(nP.K, {
                                buttonRef: l,
                                "aria-label": eV.intl.string(eV.t["4IYwrw"]),
                                icon: rx.ArrowSmallLeftIcon,
                                onClick: n,
                                variant: "icon-only",
                                size: "sm",
                            }),
                        }),
                    }),
                    (0, i.jsx)(nG.D, {
                        variant: "body-md/medium",
                        color: "text-default",
                        className: rv.R_,
                        children: eV.intl.string(eV.t.PxUx8e),
                    }),
                    (0, i.jsx)(eJ.E, {
                        variant: "body-sm/normal",
                        color: "text-default",
                        className: rv.Ij,
                        children: eV.intl.string(eV.t.X0ir7L),
                    }),
                    (0, i.jsx)(rb, { className: rv.ZZ, onShuffle: r }),
                ],
            }),
            (0, i.jsx)(la, {
                children: (0, i.jsxs)(i.Fragment, {
                    children: [
                        (0, i.jsx)(lL, { user: t, mode: "edit" }),
                        null != s &&
                            (0, i.jsx)(lv, {
                                trialOffer: s,
                                onSubscribeClick: rI.t,
                                onSubscribeSuccess: rI.T,
                                onSubscribeClose: rA.J,
                            }),
                    ],
                }),
            }),
        ],
    });
}
var rC = n(199016);
let rE = "user-profile-editing-panel",
    rS = "profile-modal-editing-panel-heading";
function rN(e) {
    let { onClick: t, className: n, innerRef: l } = e;
    return (0, i.jsx)(nc.m, {
        text: eV.intl.string(eV.t.Qn47Ud),
        delay: 150,
        ariaHidden: !0,
        children: (0, i.jsx)(to.D, {
            innerRef: l,
            "aria-label": eV.intl.string(eV.t.Qn47Ud),
            "aria-expanded": !1,
            "aria-controls": rE,
            className: s()(rC.eg, n),
            onClick: t,
            focusProps: { offset: { right: 6 } },
            children: (0, i.jsx)(nk.PaintbrushThinIcon, { size: "sm", color: "currentColor" }),
        }),
    });
}
function rk(e) {
    let { onClick: t, className: n, buttonRef: l } = e;
    return (0, i.jsx)("div", {
        className: n,
        children: (0, i.jsx)(nc.m, {
            text: eV.intl.string(eV.t.Qn47Ud),
            ariaHidden: !0,
            children: (0, i.jsx)(nP.K, {
                buttonRef: l,
                "aria-label": eV.intl.string(eV.t.Qn47Ud),
                "aria-expanded": !1,
                "aria-controls": rE,
                icon: nk.PaintbrushThinIcon,
                onClick: t,
                variant: "secondary",
                size: "sm",
            }),
        }),
    });
}
function rP(e) {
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
        { selectedPanel: h, readyPanel: x, handlePanelTransitionComplete: A, goBack: I } = nD(),
        v = l.useRef(null);
    return (l.useEffect(() => {
        if (null == x || "premiumTryItOut" !== x.id || null != x.initialTarget) return;
        let e = requestAnimationFrame(() => v.current?.focus());
        return () => cancelAnimationFrame(e);
    }, [x]),
    null == p)
        ? null
        : (0, i.jsx)("aside", {
              id: rE,
              "aria-labelledby": rS,
              className: s()(rC.nd, c),
              "aria-busy": o,
              children: (0, i.jsxs)("div", {
                  className: rC.l$,
                  children: [
                      (0, i.jsx)(m.A, {
                          children: (0, i.jsx)(f.H, { id: rS, children: eV.intl.string(eV.t["L+ch00"]) }),
                      }),
                      (0, i.jsxs)(rp, {
                          activeSlide: h.id,
                          direction: "premiumTryItOut" === h.id ? "forwards" : "backwards",
                          onTransitionComplete: A,
                          children: [
                              (0, i.jsx)(rf, {
                                  id: "default",
                                  children: (0, i.jsx)(rc, {
                                      panelId: rE,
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
                              (0, i.jsx)(rf, {
                                  id: "premiumTryItOut",
                                  children: (0, i.jsx)(ry, { user: p, onBack: I, backButtonRef: v }),
                              }),
                          ],
                      }),
                  ],
              }),
          });
}
var rT = n(425763),
    rO = n(447453),
    rR = n(783420),
    r_ = n(874402);
function rL() {
    let e = nw(),
        { goBack: t } = nD(),
        n = lh(eV.intl.string(eV.t.pj0XBN));
    return (0, i.jsx)(rR.A, {
        subscriptionTier: lp.pe.TIER_2,
        onClick: rI.t,
        onSubscribeModalClose: (e) => {
            (e && (0, rI.T)(), (0, rA.J)());
        },
        children: (l) => {
            let { onClick: r } = l;
            return (0, i.jsx)(r_.$, {
                isVisible: e,
                labelId: "premium-try-it-out-footer-bar-label",
                noticeText: eV.intl.string(eV.t.X0ir7L),
                a11yAnnounceOnShow: eV.intl.string(eV.t.X0ir7L),
                a11yAnnounceOnHide: eV.intl.string(eV.t.ZcyFYa),
                secondaryAction: { text: eV.intl.string(eV.t.V3S9WW), onClick: t },
                primaryAction: { text: n, onClick: r, icon: tI.NitroWheelIcon, variant: "expressive" },
            });
        },
    });
}
var rw = n(517846),
    rD = n(803306),
    rM = n(631670),
    rG = n(682618),
    rU = n(856383),
    rF = n(234e3),
    rW = n(159001),
    rB = n(933725),
    rH = n(967535),
    rV = n(669700),
    rz = n(203982),
    rY = n(435911),
    rK = n(424595),
    rq = n(289173),
    rX = n(958805),
    rZ = n(61881),
    r$ = n(735321),
    rJ = n(624826),
    rQ = n(419490),
    r0 = n(415132),
    r1 = n(132319),
    r6 = n(696016),
    r4 = n(384377);
function r3(e) {
    let { guildId: t } = e,
        { trackUserProfileEditSaved: n } = (0, ee.NJ)(),
        [r, s] = l.useState(!1),
        [o, d] = l.useState(!1),
        {
            widgetsToSave: u,
            changedWidgets: c,
            removedWidgets: g,
            hasUnsavedWidgets: m,
            canSaveWidgets: f,
        } = (function () {
            let e = (0, a.yK)([rZ.A], () => rZ.A.getSaveablePendingWidgets() ?? []),
                t = (0, a.yK)([rZ.A], () => rZ.A.getChangedWidgets()),
                n = (0, a.yK)([rZ.A], () => rZ.A.getRemovedWidgets()),
                { hasUnsavedWidgets: i, canSaveWidgets: l } = (0, a.cf)([rZ.A], () => ({
                    hasUnsavedWidgets: rZ.A.hasUnsavedChanges(),
                    canSaveWidgets: rZ.A.canSaveChanges(),
                }));
            return { widgetsToSave: e, changedWidgets: t, removedWidgets: n, hasUnsavedWidgets: i, canSaveWidgets: l };
        })(),
        {
            hasUnsavedProfileChanges: p,
            canSubmitProfileChanges: h,
            hasBadgeChangesToSave: x,
        } = (0, a.cf)([eC.A], () => ({
            hasUnsavedProfileChanges: eC.A.hasUnsavedChanges(),
            canSubmitProfileChanges: eC.A.canSubmit(),
            hasBadgeChangesToSave: (0, rF.gz)(eC.A.getPendingChanges()),
        })),
        A = m || p || x,
        I = m && !f,
        v = l.useCallback(() => {
            (rX.A.clearPendingWidgets(), (0, n1.XQ)());
        }, []),
        j = l.useCallback(async () => {
            if (!eC.A.canSubmit()) return;
            d(!0);
            let e = !0;
            if (x) {
                let t = eC.A.getPendingChanges(),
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
                            return (rU.A.captureException(e), !1);
                        }
                    })({ displayOrder: t.pendingBadgeDisplayOrder, hiddenBadges: t.pendingBadgeHiddenBadges });
                if (n) {
                    let e = C.default.getCurrentUser()?.id;
                    (null != e && (await (0, rD.eO)(e).catch(() => {})), await (0, rG.RS)(), (0, rF.Jp)());
                }
                e = n;
            }
            if (p)
                try {
                    if (null == t) {
                        let t = eC.A.getPendingChanges(),
                            n = (0, rY.Sk)(t),
                            i = (0, rY.yX)(t),
                            l =
                                (0, rH.Jy)(n.displayNameStyles) &&
                                !(0, rH.Jy)(C.default.getCurrentUser()?.displayNameStyles);
                        if (Object.keys(n).length > 0) {
                            let i = await (0, rM._L)(n);
                            ((e = e && (i?.ok ?? !1)),
                                i?.ok &&
                                    (void 0 !== t.pendingAvatar &&
                                        (0, rJ.t)({
                                            avatarHash: i.body.avatar,
                                            avatarId: n.avatarId,
                                            avatarAssetOrigin: t.pendingAvatar?.assetOrigin,
                                        }),
                                    l &&
                                        (0, iS.Cy)({
                                            perks: [iP.vB.DISPLAY_NAME_STYLE],
                                            content: ik.uF.DISPLAY_NAME_STYLES_SETTINGS,
                                            contentSurface: iS.rl.USER_PROFILE,
                                        }),
                                    (0, rM.pZ)()));
                        }
                        if (Object.keys(i).length > 0) {
                            let { bannerOriginalMd5: t, ...n } = i,
                                l = await (0, n1.gi)(n, void 0, t);
                            ((e = e && (l?.ok ?? !1)), l?.ok && (0, n1.RE)());
                        }
                    } else {
                        let n = eC.A.getPendingChanges(t),
                            i = (0, rY.C5)(n),
                            l = (0, rY.yX)(n, t),
                            r = C.default.getCurrentUser()?.id,
                            s =
                                (0, rH.Jy)(i.displayNameStyles) &&
                                null != r &&
                                !(0, rH.Jy)(K.Ay.getMember(t, r)?.displayNameStyles);
                        if (Object.keys(i).length > 0) {
                            let l = await (0, rW.GL)(t, i);
                            ((e = e && (l?.ok ?? !1)),
                                l?.ok &&
                                    (void 0 !== n.pendingAvatar &&
                                        (0, rJ.t)({
                                            isGuildProfile: !0,
                                            avatarHash: l.body.avatar,
                                            avatarId: i.avatarId,
                                            avatarAssetOrigin: n.pendingAvatar?.assetOrigin,
                                        }),
                                    s &&
                                        (0, iS.Cy)({
                                            perks: [iP.vB.DISPLAY_NAME_STYLE],
                                            content: ik.uF.DISPLAY_NAME_STYLES_SETTINGS,
                                            contentSurface: iS.rl.GUILD_PROFILE,
                                        }),
                                    (0, rM.pZ)()));
                        }
                        if (Object.keys(l).length > 0) {
                            let { bannerOriginalMd5: n, ...i } = l,
                                r = await (0, n1.gi)(i, t, n);
                            ((e = e && (r?.ok ?? !1)), r?.ok && (0, n1.RE)());
                        }
                    }
                    let n = (0, rY.yg)(eC.A.getPendingChanges());
                    if (Object.keys(n).length > 0) {
                        let { primaryGuildId: t } = n;
                        if (void 0 !== t) {
                            let n = await (0, rB.m)(t, null !== t);
                            ((e = e && (n?.ok ?? !1)), n?.ok && (0, rM.fw)());
                        }
                    }
                } catch {
                    e = !1;
                }
            if (m)
                try {
                    let e = (0, r$.BF)();
                    for (let t of (await rX.A.savePendingWidgets(u), c)) {
                        let i = { widgetEdited: t.type, isWidgetRemoved: !1 };
                        if ((0, rq.fu)(t))
                            ((i.gameIds = t.games.map((e) => e.gameId)),
                                (i.tags = t.games.flatMap((e) => e.tags ?? []).map((e) => e.toString())),
                                (i.numCharactersCommentary = t.games.reduce(
                                    (e, t) => e + (t.comment?.length ?? 0),
                                    0,
                                )));
                        else if (t instanceof rK.kM)
                            for (let { localClipId: n, name: l } of ((i.gameIds = t.clips.map((e) => e.gameId)),
                            (function (e, t) {
                                let n = e.find((e) => e instanceof rK.kM),
                                    i = new Map(n?.clips.map((e) => [e.id, e.title])),
                                    l = [];
                                for (let e of t.getUploadedClips()) {
                                    if (null == e.localClipId || ("saved" === e.status && i.get(e.id) === e.title))
                                        continue;
                                    let t = rQ.Ay.getClipById(e.localClipId);
                                    null != t &&
                                        ((null == e.title
                                            ? null == t.name || "" === t.name
                                            : (0, r1.l)(t) === e.title) ||
                                            l.push({ localClipId: e.localClipId, name: e.title }));
                                }
                                return l;
                            })(e, t)))
                                !(async function (e, t) {
                                    try {
                                        await (0, r0.Yy)(e, { name: t });
                                    } catch (e) {
                                        r6.GU.warn(`Failed to sync profile clip title to the library: ${e}`);
                                    }
                                })(n, l);
                        n(i);
                    }
                    for (let e of g) n({ widgetEdited: e.type, isWidgetRemoved: !0 });
                } catch {
                    e = !1;
                }
            (e ? ((0, rM.x8)(), (0, rV.hs)(rw.w.PROFILE_SAVED)) : (0, r4.XA)(tl.jM.PROFILE_SAVE_GENERIC_FAILURE),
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
                rz._.subscribe(P.jej.EMPHASIZE_NOTICE, t),
                () => {
                    (rz._.unsubscribe(P.jej.EMPHASIZE_NOTICE, t), null != e && clearTimeout(e));
                }
            );
        }, []),
        (0, i.jsx)(r_.$, {
            preventsPopoutDismiss: !0,
            isVisible: A,
            labelId: "user-profile-save-reset-toolbar-label",
            noticeText: eV.intl.string(eV.t["/lQiX/"]),
            isEmphasized: r,
            a11yAnnounceOnShow: eV.intl.string(eV.t["0Y/qkL"]),
            secondaryAction: { text: eV.intl.string(eV.t.yBZMsQ), onClick: v, disabled: !A || o },
            primaryAction: { text: eV.intl.string(eV.t["R3BPH+"]), onClick: j, loading: o, disabled: !(!I && h) || !A },
        })
    );
}
var r2 = n(485745),
    r8 = n(893757);
function r7() {
    let e = (0, rT.VU)(),
        t = (0, r2.A)(),
        n = nw();
    return e ? "dnd" : n ? "premium-try-it-out" : t ? "save" : null;
}
function r9(e) {
    let { userId: t, guildId: n, className: r } = e,
        o = (0, a.bG)([ex.default], () => ex.default.getId() === t),
        d = r7(),
        [u, c] = l.useState(d);
    return (null != d && u !== d && c(d), o)
        ? (0, i.jsx)("div", {
              className: s()(r8.k, r),
              children:
                  "dnd" === u
                      ? (0, i.jsx)(rO.S, { className: r8.W })
                      : "premium-try-it-out" === u
                        ? (0, i.jsx)(rL, {})
                        : "save" === u
                          ? (0, i.jsx)(r3, { guildId: n })
                          : null,
          })
        : null;
}
var r5 = n(435558),
    se = n(62617);
function st(e) {
    let { alt: t, ariaLabel: n, ariaHidden: r, role: s, width: a, height: o, className: d, style: u } = e,
        c = l.useMemo(
            () => (0, se.H)({ width: a, height: o, intrinsicWidth: 288, intrinsicHeight: 162, style: u }),
            [a, o, u],
        );
    return (0, i.jsx)("img", {
        style: c,
        src: "https://cdn.discordapp.com/assets/content/7bf2418851510895d3d8fa567e4973945fe1d266164347fbef9fc8d0098cd252.svg",
        className: (0, se.Z)(d),
        alt: t,
        "aria-label": n,
        "aria-hidden": r,
        role: s ?? "img",
    });
}
function sn(e) {
    let { alt: t, ariaLabel: n, ariaHidden: r, role: s, width: a, height: o, className: d, style: u } = e,
        c = l.useMemo(
            () => (0, se.H)({ width: a, height: o, intrinsicWidth: 288, intrinsicHeight: 192, style: u }),
            [a, o, u],
        );
    return (0, i.jsx)("img", {
        style: c,
        src: "https://cdn.discordapp.com/assets/content/5b083923d43714765afd5f4303bee3c0289b35cab964751bb0c3dac38fa940f8.svg",
        className: (0, se.Z)(d),
        alt: t,
        "aria-label": n,
        "aria-hidden": r,
        role: s ?? "img",
    });
}
function si(e) {
    let { alt: t, ariaLabel: n, ariaHidden: r, role: s, width: a, height: o, className: d, style: u } = e,
        c = l.useMemo(
            () => (0, se.H)({ width: a, height: o, intrinsicWidth: 288, intrinsicHeight: 162, style: u }),
            [a, o, u],
        );
    return (0, i.jsx)("img", {
        style: c,
        src: "https://cdn.discordapp.com/assets/content/3398aacb3a4ca0c289936c55d1365947043212923ee4bd09aad18311f14ea93c.svg",
        className: (0, se.Z)(d),
        alt: t,
        "aria-label": n,
        "aria-hidden": r,
        role: s ?? "img",
    });
}
function sl(e) {
    let { alt: t, ariaLabel: n, ariaHidden: r, role: s, width: a, height: o, className: d, style: u } = e,
        c = l.useMemo(
            () => (0, se.H)({ width: a, height: o, intrinsicWidth: 288, intrinsicHeight: 162, style: u }),
            [a, o, u],
        );
    return (0, i.jsx)("img", {
        style: c,
        src: "https://cdn.discordapp.com/assets/content/302e864f51ac83a1bb26d77d44b2de9c48a0f3705f7766d121a2a64380e79519.svg",
        className: (0, se.Z)(d),
        alt: t,
        "aria-label": n,
        "aria-hidden": r,
        role: s ?? "img",
    });
}
((st.asset = { kind: "illustration", width: 288, height: 162 }),
    (sn.asset = { kind: "illustration", width: 288, height: 192 }),
    (si.asset = { kind: "illustration", width: 288, height: 162 }),
    (sl.asset = { kind: "illustration", width: 288, height: 162 }));
let sr = [st, sn],
    ss = [si, sl];
function sa(e) {
    let { user: t, className: n } = e,
        [r] = l.useState(() => {
            let e = t.isSystemUser() ? sr : ss;
            return (0, r5.sample)(e) ?? e[0];
        });
    return (0, i.jsx)("div", { className: n, children: (0, i.jsx)(r, { alt: "", ariaHidden: !0 }) });
}
var so = n(34011),
    sd = n(612630),
    su = n(61426);
function sc(e) {
    let { userId: t, className: n, autoFocus: r = !1, onUpdate: o } = e,
        d = (0, a.bG)([Z.A], () => Z.A.hidePersonalInformation),
        { loading: u, note: c } = (0, sd.A)(t),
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
                        p(eV.intl.string(eV.t.F8FvUy));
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
            ? (0, i.jsx)(eJ.E, { variant: "body-sm/normal", color: "text-default", className: su.t, children: h })
            : null;
    return (0, i.jsx)("div", {
        className: s()(tP.kL, n),
        children: (0, i.jsx)(so.w, {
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
            label: eV.intl.string(eV.t.PbMNh2),
            placeholder: A ? eV.intl.string(eV.t["WLKx/9"]) : eV.intl.string(eV.t.VBhOe2),
            maxLength: 256,
            disabled: A,
            error: f,
        }),
    });
}
var sg = n(793222);
function sm(e) {
    let { userId: t } = e,
        n = (0, eP.g)(),
        { trackUserProfileAction: l } = (0, ee.NJ)();
    return (0, i.jsx)(ty, {
        heading: eV.intl.string(eV.t["mQKv+v"]),
        scrollTargetId: tl.bk.NOTE,
        children: (0, i.jsx)(sc, {
            userId: t,
            className: sg.N,
            autoFocus: n === tl.bk.NOTE,
            onUpdate: () => l({ action: "SET_NOTE" }),
        }),
    });
}
var sf = n(123292),
    sp = n(667242);
function sh(e) {
    let { icon: t, message: n, actionLabel: r, onAction: s, actionDisabled: a, type: o, autoFocus: d } = e,
        u = l.useRef(null);
    return (
        l.useEffect(() => {
            d && u.current?.focus();
        }, [d]),
        (0, i.jsx)("div", {
            className: sp.kL,
            children: (0, i.jsxs)("div", {
                className: sp.Qs,
                "data-type": o,
                children: [
                    (0, i.jsx)("div", { className: sp.Kk, children: t }),
                    (0, i.jsx)(eJ.E, { color: "text-strong", variant: "body-sm/semibold", children: n }),
                    null != r &&
                        null != s &&
                        (0, i.jsx)("div", {
                            className: sp.hP,
                            children: (0, i.jsx)(sf.Q, {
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
var sx = n(346055),
    sA = n(289873),
    sI = n(615019);
function sv(e) {
    let { showScrim: t, showLoadingSpinner: n, className: r, children: a } = e;
    l.useEffect(() => {
        n && nZ.O.announce(eV.intl.string(eV.t["QR+vBP"]));
    }, [n]);
    let o = l.useRef(null);
    return (
        (0, sx.f)(o, t),
        (0, i.jsxs)(i.Fragment, {
            children: [
                (0, i.jsx)("div", {
                    className: s()(sI.f, t && sI.z),
                    children: n && (0, i.jsx)(sA.y, { type: sA.t.SPINNING_CIRCLE_SIMPLE, animated: !0 }),
                }),
                (0, i.jsx)("div", { ref: o, "aria-hidden": t || void 0, className: r, children: a }),
            ],
        })
    );
}
var sj = n(568602);
function sb(e) {
    let { children: t } = e,
        [n, r] = l.useState(!1),
        [s, o] = l.useState(1.4),
        d = l.useRef(null),
        u = l.useRef(1.4),
        c = (0, a.bG)([rZ.A, eC.A], () => rZ.A.hasUnsavedChanges() || eC.A.hasUnsavedChanges());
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
                rz._.subscribe(P.jej.SHAKE_PROFILE_MODAL, e),
                () => {
                    rz._.unsubscribe(P.jej.SHAKE_PROFILE_MODAL, e);
                }
            );
        }, [g]),
        l.useEffect(
            () => () => {
                null != d.current && (clearTimeout(d.current), (d.current = null));
            },
            [],
        ),
        (0, i.jsx)(sj.b, { isShaking: n, intensity: s, children: t })
    );
}
n(46121);
var sy = n(761508),
    sC = n(329921),
    sE = n(280272),
    sS = n(573238),
    sN = n(107563),
    sk = n(517164),
    sP = n(290863),
    sT = n(894768),
    sO = n(146655),
    sR = n(489379);
function s_(e) {
    let { user: t, currentUser: n, displayProfile: i, guildId: l } = e,
        { live: r, recent: s, stream: o } = (0, sO.A)(t.id),
        { voiceChannel: d, voiceActivity: u } = (0, sR.A)({ userId: t.id, guildId: l }),
        c = (0, a.bG)([sk.A], () => sk.A.isFetchingUserOutbox(t.id)),
        g = t.id === n.id,
        m = (0, a.bG)([sT.A, sP.A], () => {
            let e = g ? sT.A.getStatus() : sP.A.getStatus(t.id);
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
var sL = n(939496),
    sw = n(114212),
    sD = n(960549),
    sM = n(637865),
    sG = n(842241),
    sU = n(287746),
    sF = n(780964),
    sW = n(766075),
    sB = n(92795);
let sH = [
        () => eV.intl.string(eV.t.madJdE),
        () => eV.intl.string(eV.t.NYmfoP),
        () => eV.intl.string(eV.t.R2PaCg),
        () => eV.intl.string(eV.t.laSR8h),
        () => eV.intl.string(eV.t.DnsJE8),
    ],
    sV = [
        () => eV.intl.string(eV.t.nFSbeE),
        () => eV.intl.string(eV.t.gTcxOz),
        () => eV.intl.string(eV.t["8T0wYj"]),
        () => eV.intl.string(eV.t.BIHl1g),
        () => eV.intl.string(eV.t["jhBm0+"]),
    ],
    sz = [
        () => eV.intl.string(eV.t.AyMGXA),
        () => eV.intl.string(eV.t.aAFW7V),
        (e) => eV.intl.formatToPlainString(eV.t.h2g0cM, { name: e }),
        () => eV.intl.string(eV.t.rrYh58),
        () => eV.intl.string(eV.t["HX3K+F"]),
        () => eV.intl.string(eV.t["/yW3aY"]),
        () => eV.intl.string(eV.t["PmL/v0"]),
        () => eV.intl.string(eV.t.IALa3h),
        () => eV.intl.string(eV.t.HRcTFL),
        () => eV.intl.string(eV.t.NuCqPt),
        () => eV.intl.string(eV.t["M1tw+4"]),
        () => eV.intl.string(eV.t.UBm1y2),
        () => eV.intl.string(eV.t.Cu95PQ),
        () => eV.intl.string(eV.t["R/wFuh"]),
        () => eV.intl.string(eV.t.HQPAVT),
        () => eV.intl.string(eV.t.YolGh4),
    ],
    sY = [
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
function sK(e) {
    let { heading: t, bodyText: n, children: l } = e;
    return (0, i.jsxs)("div", {
        className: sB.Ie,
        children: [
            (0, i.jsxs)("div", {
                className: sB.FS,
                children: [
                    (0, i.jsx)(nG.D, { variant: "heading-sm/medium", color: "text-strong", children: t }),
                    null != n && (0, i.jsx)(eJ.E, { variant: "body-sm/normal", color: "text-default", children: n }),
                ],
            }),
            l,
        ],
    });
}
function sq() {
    return (0, i.jsx)(sK, { heading: eV.intl.string(eV.t.YSNlV2) });
}
function sX() {
    let e = eV.intl.string(eV.t.RnD2yZ),
        [t] = l.useState(() => ((0, r5.sample)(sH) ?? sH[0])());
    return (0, i.jsx)(sK, { heading: e, bodyText: t });
}
function sZ() {
    let e = eV.intl.string(eV.t.bFgqYJ),
        [t] = l.useState(() => ((0, r5.sample)(sV) ?? sV[0])());
    return (0, i.jsx)(sK, { heading: e, bodyText: t });
}
function s$(e) {
    let { user: t, guildId: n, channelId: r, onClose: s } = e,
        a = $.Ay.getName(n, r, t),
        o = eV.intl.formatToPlainString(eV.t.sjSitP, { name: a }),
        [d] = l.useState(() => ((0, r5.sample)(sz) ?? sz[0])(a)),
        u = l.useCallback(() => {
            (t8.default.openPrivateChannel({ recipientIds: t.id }), s?.());
        }, [t.id, s]);
    return (0, i.jsx)(sK, {
        heading: o,
        bodyText: d,
        children: (0, i.jsx)("div", {
            className: sB.v0,
            children: (0, i.jsx)(t7.FD, { icon: t2.ChatIcon, text: eV.intl.string(eV.t["g33r/P"]), onClick: u }),
        }),
    });
}
function sJ() {
    let e = (0, n$.Ay)();
    return (0, i.jsx)("div", {
        className: sB.HU,
        children: sY.map((t, n) => {
            let l = eu.A.get(t);
            if (null == l) return null;
            let r = (0, iR.M)(e) ? l.icon.darkPNG : l.icon.lightPNG;
            return (0, i.jsx)("img", { src: r, alt: l.name, className: sB.gj }, n);
        }),
    });
}
function sQ(e) {
    let { onClose: t } = e,
        n = l.useCallback(() => {
            (t?.(), (0, sW.openUserSettings)(sF.WebUserSettings.CONNECTIONS_CATEGORY));
        }, [t]),
        r = l.useCallback(() => {
            (t?.(), (0, sW.openUserSettings)(sF.WebUserSettings.CONNECTED_GAMES_CATEGORY));
        }, [t]);
    return (0, i.jsxs)(sK, {
        heading: eV.intl.string(eV.t.VB6LWY),
        bodyText: eV.intl.string(eV.t.KpjsU9),
        children: [
            (0, i.jsx)(sJ, {}),
            (0, i.jsxs)("div", {
                className: sB.v0,
                children: [
                    (0, i.jsx)(t7.FD, { text: eV.intl.string(eV.t["/Hl24U"]), onClick: n }),
                    (0, i.jsx)(t7.FD, { text: eV.intl.string(eV.t.GTCx0p), onClick: r }),
                ],
            }),
        ],
    });
}
var s0 = n(131058);
function s1(e) {
    let { children: t, className: n, scrollerRef: l, ...r } = e;
    return (0, i.jsx)(c.Ip, { ref: l, className: s()(s0.gN, n), fade: !0, ...r, children: t });
}
var s6 = n(587763);
function s4(e) {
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
        } = s_({ user: t, currentUser: n, displayProfile: l, guildId: r });
    return f || p || !g
        ? f || p || g
            ? (0, i.jsxs)(s1, {
                  className: s6.XG,
                  fade: !0,
                  children: [
                      f
                          ? (0, i.jsx)(ty, {
                                heading: eV.intl.string(eV.t.J6STd9),
                                children: (0, i.jsxs)("ul", {
                                    className: s6.kR,
                                    children: [
                                        null != u &&
                                            (0, i.jsx)("li", {
                                                children: (0, i.jsx)(sG.A, {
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
                                                    children: (0, i.jsx)(sD.A, {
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
                                                children: (0, i.jsx)(sU.A, {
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
                          ? (0, i.jsx)(ty, {
                                heading: eV.intl.string(eV.t.jzgEoL),
                                introText: m
                                    ? eV.intl.format(eV.t["4bk9Ak"], {
                                          learnMoreHook: (e, t) =>
                                              (0, i.jsx)(
                                                  ng.Anchor,
                                                  {
                                                      href: eY.A.getArticleURL(P.MVz.ACTIVITY_STATUS_SETTINGS),
                                                      children: e,
                                                  },
                                                  t,
                                              ),
                                      })
                                    : void 0,
                                scrollTargetId: tl.bk.RECENT_ACTIVITY,
                                children: (0, i.jsx)("ul", {
                                    className: s6.kR,
                                    children: d.map((e) =>
                                        (0, i.jsx)(
                                            "li",
                                            { children: (0, i.jsx)(sM.A, { user: t, entry: e, onClose: a }) },
                                            e.id,
                                        ),
                                    ),
                                }),
                            })
                          : null,
                  ],
              })
            : m
              ? (0, i.jsx)(sQ, { onClose: a })
              : (0, i.jsx)(s$, { user: t, guildId: l?.guildId ?? r, channelId: s, onClose: a })
        : (0, i.jsx)("div", {
              className: s6.kR,
              children: Array.from({ length: 8 }).map((e, t) =>
                  (0, i.jsxs)(
                      "div",
                      {
                          className: s6.kr,
                          children: [
                              (0, i.jsx)(sw.F, { width: 60, opacity: 0.08 }),
                              (0, i.jsx)(sw.F, { width: 135, opacity: 0.08 }),
                          ],
                      },
                      t,
                  ),
              ),
          });
}
var s3 = n(890856),
    s2 = n(212613),
    s8 = n(392054),
    s7 = n(990474),
    s9 = n(734057),
    s5 = n(309010),
    ae = n(244295);
n(827669);
var at = n(156559);
function an(e) {
    let { command: t, onClick: n } = e,
        r = l.useId(),
        s = `/${t.displayName}`;
    return (0, i.jsx)(s3.s, {
        className: at.OV,
        "aria-label": s,
        "aria-describedby": r,
        onClick: () => n(t),
        children: (0, i.jsxs)(e7.A.Overlay, {
            className: at.Nr,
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
function ai(e) {
    let { channel: t, applicationId: n, commandIds: l, guildId: r, onClose: s } = e,
        { trackUserProfileAction: a } = (0, ee.NJ)(),
        { commands: o } = (0, ae.A)(t, n, l);
    function d(e) {
        ((0, s7.Ml)(t.id, e.untranslatedName, e.id, s8.Oh.POPULAR_COMMANDS, e.applicationId),
            s(),
            a({ action: "PRESS_APP_COMMAND" }),
            nx.default.track(P.HAw.POPULAR_APPLICATION_COMMAND_CLICKED, {
                application_id: n,
                command_id: e.id,
                guild_id: r,
                ...(0, np.Ou)(t.id),
            }));
    }
    return null == o
        ? (0, i.jsx)(s1, {
              className: at.XG,
              children: l.map((e) =>
                  (0, i.jsxs)(
                      e7.A.Overlay,
                      {
                          className: at.Nr,
                          children: [
                              (0, i.jsx)(sw.F, { width: 120, opacity: 0.08 }),
                              (0, i.jsx)(sw.F, { width: 240, opacity: 0.08 }),
                          ],
                      },
                      e,
                  ),
              ),
          })
        : 0 === o.length
          ? (0, i.jsx)(sq, {})
          : (0, i.jsxs)(s1, {
                className: at.XG,
                children: [
                    o.map((e) => (0, i.jsx)(an, { command: e, onClick: d }, e.id)),
                    (0, i.jsx)("div", {
                        className: at.JO,
                        children: (0, i.jsx)(t7.FD, {
                            action: "PRESS_VIEW_APP_COMMANDS",
                            text: eV.intl.string(eV.t.VEfKyb),
                            onClick: function () {
                                ((0, s2.hg)(n), s());
                            },
                        }),
                    }),
                ],
            });
}
function al(e) {
    let { user: t, guildId: n, onClose: l } = e,
        r = (0, a.bG)([en.A], () => en.A.getUserProfile(t.id)?.application),
        s = (0, a.bG)([s9.A, s5.Ay], () => s9.A.getChannel(s5.Ay.getChannelId()));
    return r?.popularApplicationCommandIds == null || null == s
        ? (0, i.jsx)(sq, {})
        : (0, i.jsx)(ai, {
              channel: s,
              applicationId: r.id,
              commandIds: r.popularApplicationCommandIds,
              guildId: n,
              onClose: l,
          });
}
var ar = n(687966),
    as = n(177953),
    aa = n(152249),
    ao = n(662075);
function ad(e) {
    let { icon: t, title: n, description: l } = e;
    return (0, i.jsxs)("div", {
        className: ao.nM,
        children: [
            (0, i.jsx)("div", {
                className: ao.aL,
                children: (0, i.jsx)(t, { size: "custom", width: 20, height: 20, color: "currentColor" }),
            }),
            (0, i.jsxs)("div", {
                className: ao.qg,
                children: [
                    (0, i.jsx)(nG.D, { variant: "body-xs/semibold", children: n }),
                    (0, i.jsx)(eJ.E, { variant: "body-sm/normal", children: l }),
                ],
            }),
        ],
    });
}
function au(e) {
    let { user: t } = e,
        n = (0, a.bG)([en.A], () => en.A.getUserProfile(t.id)?.application),
        { hasMessageContent: l, hasGuildPresences: r, hasGuildMembers: s } = (0, aa.Z)(n);
    return (0, i.jsxs)(s1, {
        className: ao.XG,
        children: [
            l &&
                (0, i.jsx)(ad, {
                    icon: t2.ChatIcon,
                    title: eV.intl.string(eV.t["7Tmhfu"]),
                    description: eV.intl.string(eV.t.eu5x7z),
                }),
            r &&
                (0, i.jsx)(ad, {
                    icon: ar.GameControllerIcon,
                    title: eV.intl.string(eV.t.awYSsM),
                    description: eV.intl.string(eV.t.TpsXoC),
                }),
            s &&
                (0, i.jsx)(ad, {
                    icon: as.GroupIcon,
                    title: eV.intl.string(eV.t.WuKeSJ),
                    description: eV.intl.string(eV.t.wOBmtV),
                }),
            (0, i.jsx)(eJ.E, {
                variant: "body-xs/normal",
                children: eV.intl.format(eV.t.b6nqk0, {
                    helpCenterUrl: "https://support.discord.com/hc/articles/7933951485975",
                }),
            }),
        ],
    });
}
var ac = n(163126),
    ag = n(913453),
    am = n(97808),
    af = n(442433),
    ap = n(297413),
    ah = n(714114),
    ax = n(755388),
    aA = n(178418),
    aI = n(87664),
    av = n(449582),
    aj = n(88686),
    ab = n(118555),
    ay = n(427262),
    aC = n(253400),
    aE = n(854627),
    aS = n(135650);
let aN = d._3.SIZE_40,
    ak = aC.Ay.getEnableHardwareAcceleration();
function aP(e) {
    let { user: t, status: r, guildId: o, channelId: d, onSelect: u } = e,
        { themeType: c } = (0, sL.E)(),
        g = l.useMemo(() => t.isNonUserBot() || (0, aA.c)(t, d), [t, d]),
        { activities: m, isMobileOnline: f } = (0, a.cf)([sP.A], () => ({
            activities: sP.A.getActivities(t.id),
            isMobileOnline: sP.A.isMobileOnline(t.id),
        })),
        p = (0, aI.A)(t.id),
        { voiceChannel: h } = (0, ah.Ay)({ userId: t.id, guildId: o }),
        [x, A] = l.useState(!1),
        {
            avatarSrc: I,
            avatarDecorationSrc: v,
            eventHandlers: j,
        } = (0, aE.A)({ userId: t.id, guildId: o, size: aN, animateOnHover: !x }),
        b = ak ? am.Js : am.eu,
        y = l.useRef(null),
        C = l.useId(),
        E = (0, av.r)({ user: t, guildId: o }),
        S = (0, ay.tx)(t),
        N = g ? null : (0, ay.MU)(r, { isMobile: f }),
        k =
            null != N
                ? eV.intl.formatToPlainString(eV.t["9Gofqp"], { name: S, presence: N })
                : eV.intl.formatToPlainString(eV.t.fGlxFS, { name: S }),
        T = l.useCallback(() => A(!0), []),
        O = l.useCallback(() => A(!1), []);
    return (0, i.jsxs)(to.D, {
        onMouseEnter: T,
        onMouseLeave: O,
        focusProps: c === eE.d.MODAL_V2 ? { offset: { top: 4, right: 4, left: 4 } } : { offset: { right: 8 } },
        className: s()(aS.nM, { [aS.EY]: null != E }),
        "aria-label": k,
        "aria-describedby": C,
        onClick: u,
        onContextMenu: function (e) {
            (0, af.L3)(e, async () => {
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
            (0, i.jsx)(ab.A, { nameplate: x ? E : null, hovered: x, content: y, placement: aj.u.MUTUAL_FRIENDS_LIST }),
            (0, i.jsxs)("div", {
                ref: y,
                className: aS.Qs,
                children: [
                    (0, i.jsx)(b, {
                        ...j,
                        src: I,
                        avatarDecoration: v,
                        "aria-hidden": !0,
                        size: aN,
                        status: g ? P.clD.UNKNOWN : r,
                        isMobile: f,
                        className: aS.my,
                    }),
                    (0, i.jsxs)("div", {
                        className: aS.zH,
                        children: [
                            (0, i.jsx)(ap.A, {
                                user: t,
                                className: aS.Tc,
                                usernameClass: aS.QC,
                                discriminatorClass: aS.D2,
                                showGuildTag: !0,
                            }),
                            (0, i.jsx)("div", {
                                id: C,
                                children: (0, i.jsx)(ax.A, {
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
var aT = n(393213);
function aO(e) {
    let { user: t, guildId: n, channelId: r, onClose: s } = e,
        { analyticsLocations: a } = (0, b.Ay)(),
        { context: o, trackUserProfileAction: d } = (0, ee.NJ)(),
        { mutualFriends: u, mutualFriendsCount: c } = (0, ag.Ay)(t),
        g = (0, ac.A)();
    return (
        l.useEffect(() => {
            !(function (e, t) {
                if (en.A.isFetchingFriends(e)) return;
                let n = en.A.getMutualFriendsCount(e);
                if (0 === n) return;
                let i = en.A.getMutualFriends(e);
                (null == n || null == i || i.length !== n) && (0, rD.q0)(e, t);
            })(t.id, g);
        }, [t.id, g]),
        (0, i.jsx)(s1, {
            className: aT.XG,
            children:
                null == u
                    ? Array.from({ length: c ?? 10 }).map((e, t) =>
                          (0, i.jsxs)(
                              "div",
                              {
                                  className: aT.D$,
                                  children: [
                                      (0, i.jsx)(sw.F, { width: 40, opacity: 0.08 }),
                                      (0, i.jsx)(sw.F, { width: 135, opacity: 0.08 }),
                                  ],
                              },
                              t,
                          ),
                      )
                    : 0 === u.length
                      ? (0, i.jsx)(sX, {})
                      : u.map((e) => {
                            let { key: t, user: l, status: u } = e;
                            return (0, i.jsx)(
                                aP,
                                {
                                    user: l,
                                    status: u,
                                    guildId: n,
                                    channelId: r,
                                    onSelect: () => {
                                        (s?.(),
                                            d({ action: "PRESS_MUTUAL_FRIEND" }),
                                            (0, tQ.openUserProfileModal)({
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
var aR = n(398590),
    a_ = n(345942),
    aL = n(3026),
    aw = n(664343),
    aD = n(247261);
let aM = (0, d.FT)(d._3.SIZE_16);
function aG(e) {
    let { user: t, guild: r, nick: s, onSelect: a } = e,
        { theme: o, themeType: u } = (0, sL.E)(),
        c = t.hasAvatarForGuild(r.id),
        g = l.useId(),
        m = eV.intl.formatToPlainString(eV.t.Ce2iXp, { guildName: r.name });
    return (0, i.jsxs)(to.D, {
        focusProps: u === eE.d.MODAL_V2 ? { offset: { top: 4, right: 4, left: 4 } } : { offset: { right: 8 } },
        className: aD.nM,
        "aria-label": m,
        "aria-describedby": c || null != s ? g : void 0,
        onClick: a,
        onContextMenu: function (e) {
            (0, af.L3)(e, async () => {
                let { default: e } = await Promise.all([
                    n.e(35316),
                    n.e(232045),
                    n.e(248994),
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
                    n.e(317446),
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
                    n.e(674248),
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
                    n.e(674),
                    n.e(297186),
                    n.e(185661),
                    n.e(57358),
                    n.e(225084),
                    n.e(923068),
                    n.e(886807),
                    n.e(150183),
                    n.e(401992),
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
                    n.e(192243),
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
                    n.e(704434),
                    n.e(900361),
                    n.e(391763),
                    n.e(21921),
                    n.e(811310),
                    n.e(763096),
                    n.e(942724),
                    n.e(161275),
                    n.e(761253),
                    n.e(844780),
                    n.e(676418),
                    n.e(940258),
                    n.e(858164),
                    n.e(362274),
                    n.e(857467),
                    n.e(331549),
                    n.e(977547),
                    n.e(570849),
                    n.e(45072),
                    n.e(139970),
                    n.e(173764),
                    n.e(430689),
                    n.e(41250),
                    n.e(132737),
                    n.e(571210),
                    n.e(166495),
                    n.e(890440),
                    n.e(308555),
                    n.e(885434),
                    n.e(586127),
                    n.e(508371),
                    n.e(854622),
                    n.e(188379),
                    n.e(344502),
                    n.e(836863),
                    n.e(179049),
                    n.e(88342),
                    n.e(37977),
                    n.e(606949),
                    n.e(470068),
                    n.e(146070),
                    n.e(867767),
                    n.e(783276),
                    n.e(590365),
                    n.e(647177),
                    n.e(989088),
                    n.e(136149),
                    n.e(688047),
                    n.e(817989),
                    n.e(311802),
                    n.e(668802),
                    n.e(177102),
                    n.e(203589),
                    n.e(147626),
                    n.e(613867),
                    n.e(741678),
                    n.e(689393),
                    n.e(727779),
                    n.e(412743),
                    n.e(631358),
                    n.e(717602),
                    n.e(644193),
                    n.e(459414),
                    n.e(891585),
                    n.e(382465),
                    n.e(294857),
                    n.e(474488),
                    n.e(15481),
                    n.e(432209),
                    n.e(632756),
                    n.e(491793),
                    n.e(335395),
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
                    n.e(253220),
                    n.e(695358),
                    n.e(767837),
                    n.e(288738),
                    n.e(936614),
                    n.e(996868),
                    n.e(908834),
                    n.e(368062),
                    n.e(667092),
                    n.e(859991),
                    n.e(676156),
                    n.e(709371),
                    n.e(599719),
                    n.e(258398),
                    n.e(858337),
                    n.e(916758),
                    n.e(390213),
                    n.e(356664),
                    n.e(97210),
                    n.e(490010),
                    n.e(329004),
                    n.e(678050),
                    n.e(531741),
                    n.e(652212),
                    n.e(465157),
                    n.e(660249),
                    n.e(939171),
                    n.e(260218),
                    n.e(612287),
                    n.e(720064),
                    n.e(733416),
                    n.e(658216),
                    n.e(60086),
                    n.e(305557),
                    n.e(321640),
                    n.e(86169),
                    n.e(938579),
                    n.e(493014),
                    n.e(36227),
                    n.e(144141),
                    n.e(935948),
                    n.e(226863),
                    n.e(856753),
                    n.e(93907),
                    n.e(24922),
                    n.e(698547),
                    n.e(649520),
                    n.e(562168),
                    n.e(319390),
                    n.e(848625),
                    n.e(92295),
                    n.e(460773),
                    n.e(401518),
                    n.e(24889),
                    n.e(355949),
                    n.e(458273),
                    n.e(208018),
                    n.e(932606),
                    n.e(589916),
                    n.e(593020),
                    n.e(163069),
                    n.e(883952),
                    n.e(159957),
                    n.e(739840),
                    n.e(229666),
                    n.e(802496),
                    n.e(414591),
                    n.e(652111),
                    n.e(334119),
                    n.e(807476),
                    n.e(968763),
                    n.e(309004),
                    n.e(923934),
                    n.e(427527),
                    n.e(522261),
                    n.e(39038),
                    n.e(411353),
                    n.e(338601),
                    n.e(215920),
                    n.e(901922),
                    n.e(702813),
                    n.e(728136),
                    n.e(144989),
                    n.e(495861),
                    n.e(258709),
                    n.e(678195),
                    n.e(201243),
                    n.e(9205),
                    n.e(430997),
                    n.e(720590),
                    n.e(68532),
                    n.e(428367),
                    n.e(179745),
                    n.e(529570),
                    n.e(276297),
                    n.e(365011),
                    n.e(940248),
                    n.e(93286),
                    n.e(836150),
                    n.e(269786),
                    n.e(472789),
                    n.e(431714),
                    n.e(113945),
                    n.e(888782),
                    n.e(803191),
                    n.e(283799),
                    n.e(950535),
                    n.e(365074),
                    n.e(294607),
                    n.e(899202),
                    n.e(137937),
                    n.e(100126),
                    n.e(91145),
                    n.e(287358),
                    n.e(978046),
                    n.e(760989),
                    n.e(217876),
                    n.e(680029),
                    n.e(111346),
                    n.e(86293),
                    n.e(271217),
                    n.e(277016),
                    n.e(396325),
                    n.e(275289),
                    n.e(507775),
                    n.e(288688),
                    n.e(339325),
                    n.e(482511),
                    n.e(774021),
                    n.e(407327),
                    n.e(489949),
                    n.e(155971),
                    n.e(583518),
                    n.e(70008),
                    n.e(74855),
                    n.e(512162),
                    n.e(884601),
                    n.e(866008),
                    n.e(163918),
                    n.e(150200),
                    n.e(285350),
                    n.e(775627),
                    n.e(343116),
                    n.e(829961),
                    n.e(769369),
                    n.e(961531),
                    n.e(610943),
                    n.e(710014),
                    n.e(561622),
                    n.e(635864),
                    n.e(517583),
                    n.e(655602),
                    n.e(175644),
                    n.e(897073),
                    n.e(447864),
                    n.e(369501),
                    n.e(127659),
                    n.e(180149),
                    n.e(16954),
                    n.e(717460),
                    n.e(461437),
                    n.e(143302),
                    n.e(44761),
                    n.e(398254),
                    n.e(794704),
                    n.e(439585),
                    n.e(636002),
                    n.e(428235),
                    n.e(451296),
                    n.e(966016),
                    n.e(643104),
                    n.e(637038),
                    n.e(146149),
                    n.e(396854),
                    n.e(898358),
                    n.e(847158),
                    n.e(561454),
                    n.e(303710),
                    n.e(710727),
                    n.e(736621),
                    n.e(508263),
                    n.e(967874),
                    n.e(473217),
                    n.e(66580),
                    n.e(466147),
                    n.e(462984),
                    n.e(50342),
                    n.e(10622),
                    n.e(911802),
                    n.e(256373),
                    n.e(645830),
                    n.e(660833),
                    n.e(753376),
                    n.e(159617),
                    n.e(954310),
                    n.e(697116),
                    n.e(409391),
                    n.e(501888),
                    n.e(316494),
                    n.e(946051),
                    n.e(9833),
                    n.e(810262),
                    n.e(271203),
                    n.e(479971),
                    n.e(995602),
                    n.e(346313),
                    n.e(836681),
                    n.e(553203),
                    n.e(102657),
                    n.e(695067),
                    n.e(836483),
                    n.e(128781),
                    n.e(632607),
                    n.e(218489),
                    n.e(790516),
                    n.e(343233),
                    n.e(557267),
                    n.e(96200),
                    n.e(569468),
                    n.e(228966),
                    n.e(157513),
                    n.e(474940),
                    n.e(756684),
                    n.e(125964),
                    n.e(419690),
                    n.e(583827),
                    n.e(922297),
                    n.e(85053),
                    n.e(322274),
                    n.e(708364),
                    n.e(165908),
                    n.e(452823),
                    n.e(408268),
                    n.e(786128),
                    n.e(205896),
                    n.e(269178),
                    n.e(331203),
                    n.e(466913),
                    n.e(983947),
                    n.e(944602),
                    n.e(71719),
                    n.e(893767),
                    n.e(213848),
                    n.e(677602),
                    n.e(588307),
                    n.e(462500),
                    n.e(754456),
                    n.e(787478),
                    n.e(781998),
                    n.e(639855),
                    n.e(647011),
                    n.e(842935),
                    n.e(73091),
                    n.e(37786),
                    n.e(214530),
                    n.e(886692),
                    n.e(140019),
                    n.e(675933),
                    n.e(299025),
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
                    n.e(881349),
                    n.e(306410),
                    n.e(606053),
                    n.e(378294),
                    n.e(229030),
                    n.e(700201),
                    n.e(574534),
                    n.e(161309),
                    n.e(694529),
                    n.e(303807),
                    n.e(995210),
                    n.e(880718),
                    n.e(99809),
                    n.e(263724),
                    n.e(945651),
                    n.e(752695),
                    n.e(317699),
                    n.e(426690),
                    n.e(8422),
                    n.e(772238),
                    n.e(671250),
                    n.e(845322),
                    n.e(666326),
                    n.e(114748),
                    n.e(426386),
                    n.e(916434),
                    n.e(898005),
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
            (0, i.jsx)(lG.Ay, {
                "aria-hidden": !0,
                tabIndex: -1,
                guild: r,
                showBadge: !0,
                className: null != r.icon ? aD.Kk : aD.lN,
                badgeStrokeColor: (0, nX.M)(o) ? h.A.unsafe_rawColors.PRIMARY_600.css : h.A.unsafe_rawColors.WHITE.css,
                badgeTooltipColor: aw.oM.PRIMARY,
                badgeTooltipDelay: 300,
                size: lG.Ay.Sizes.MEDIUM,
                active: !0,
            }),
            (0, i.jsxs)("div", {
                className: aD.zH,
                children: [
                    (0, i.jsx)("div", { className: aD.UU, children: r.name }),
                    c &&
                        (0, i.jsxs)("div", {
                            id: g,
                            className: aD.C9,
                            children: [
                                (0, i.jsx)(am.eu, {
                                    src: t.getAvatarURL(r.id, aM),
                                    size: d._3.SIZE_16,
                                    className: aD.my,
                                    "aria-hidden": !0,
                                }),
                                (0, i.jsx)(eJ.E, {
                                    variant: "body-xs/medium",
                                    children: (0, i.jsx)(aL.A, {
                                        delay: 300,
                                        children: s ?? $.Ay.getName(r.id, void 0, t),
                                    }),
                                }),
                            ],
                        }),
                    !c &&
                        null != s &&
                        (0, i.jsx)(eJ.E, {
                            id: g,
                            variant: "body-xs/medium",
                            children: (0, i.jsx)(aL.A, { delay: 300, children: s }),
                        }),
                ],
            }),
        ],
    });
}
function aU(e) {
    let { user: t, onClose: n } = e,
        { trackUserProfileAction: l } = (0, ee.NJ)(),
        { mutualGuilds: r, isFetching: s } = (0, ag.Ay)(t);
    return (0, i.jsx)(s1, {
        className: aT.XG,
        fade: !0,
        children:
            null == r && s
                ? Array.from({ length: 10 }).map((e, t) =>
                      (0, i.jsxs)(
                          "div",
                          {
                              className: aT.Y7,
                              children: [
                                  (0, i.jsx)(sw.F, { width: 40, opacity: 0.08 }),
                                  (0, i.jsx)(sw.F, { width: 135, opacity: 0.08 }),
                              ],
                          },
                          t,
                      ),
                  )
                : (null != r || s) && r?.length !== 0
                  ? r?.map((e) => {
                        let { guild: r, nick: s } = e;
                        return (0, i.jsx)(
                            aG,
                            {
                                user: t,
                                guild: r,
                                nick: s,
                                onSelect: () => {
                                    (l({ action: "PRESS_MUTUAL_GUILD" }), (0, a_.u)(r.id), n(), (0, aR.jH)());
                                },
                            },
                            r.id,
                        );
                    })
                  : (0, i.jsx)(sZ, {}),
    });
}
var aF = n(885574),
    aW = n(669815),
    aB = n(972213),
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
    a9 = n(318176),
    a5 = n(555755),
    oe = n(623790),
    ot = n(215380);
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
    return l.useMemo(() => ({ ...n, isLoading: !1, hasIdentity: !0, showPlaceholders: !0 }), [n]);
}
var oa = n(463930),
    oo = n(967144),
    od = n(767494);
function ou(e) {
    let { creator: t, guildId: n } = e,
        l = (0, a.bG)([K.Ay], () => K.Ay.getMember(n, t.id), [n, t.id]),
        r = (0, oo.gn)(n, t.id, l?.colorStrings ?? null),
        s = l?.nick ?? (0, ay.mG)(t);
    function o() {
        (0, lc.H)(() => (0, tQ.openUserProfileModal)({ userId: t.id, guildId: n }));
    }
    return (0, i.jsx)(eJ.E, {
        variant: "body-sm/normal",
        color: "text-subtle",
        lineClamp: 1,
        children: eV.intl.format(ot.default["9Gdk53"], {
            name: s,
            creatorHook: (e, t) =>
                (0, i.jsx)(
                    ng.Anchor,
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
            (0, i.jsx)(nF.$, {
                variant: "primary",
                size: "sm",
                icon: nf.PlusSmallIcon,
                text: eV.intl.string(ot.default.j6ztO0),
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
        (0, lc.H)(() => (0, a_.u)(t.id));
    }
    return (0, i.jsxs)(aH.B, {
        direction: "horizontal",
        align: "center",
        gap: 12,
        children: [
            null != n &&
                (0, i.jsx)(am.eu, {
                    className: od.avatar,
                    src: n.getAvatarURL(t.id, 64),
                    size: d._3.SIZE_32,
                    "aria-hidden": !0,
                }),
            (0, i.jsxs)("div", {
                className: od.lines,
                children: [
                    null != n && (0, i.jsx)(ou, { creator: n, guildId: t.id }),
                    (0, i.jsx)(eJ.E, {
                        variant: "body-xs/normal",
                        color: "text-subtle",
                        lineClamp: 1,
                        children: eV.intl.format(ot.default.CbSGXO, {
                            guildName: t.name,
                            serverHook: (e, t) =>
                                (0, i.jsx)(ng.Anchor, { className: od.link, onClick: l, children: e }, t),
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
        u = eV.intl.formatToPlainString(ot.default.HQDNpU, { applicationName: r });
    return (0, i.jsx)(az.A, {
        user: n,
        widget: t,
        rendererProps: l,
        allowEditing: !1,
        disableCTA: !0,
        previewHeader: {
            title: s,
            action: (0, i.jsx)(
                nc.m,
                {
                    text: u,
                    ariaHidden: !0,
                    asContainer: !0,
                    children: (0, i.jsx)(to.D, {
                        className: of.X8,
                        "aria-label": u,
                        "aria-disabled": o,
                        onClick: o ? void 0 : a,
                        children: (0, i.jsx)(aB.XLargeIcon, { size: "xs", color: "currentColor", "aria-hidden": !0 }),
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
                l = (0, a.bG)([q.A], () => q.A.getGuild(n)),
                r = (0, ec.h)(i),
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
            children: (0, i.jsx)(eJ.E, {
                variant: "body-xs/normal",
                color: "text-subtle",
                lineClamp: 1,
                children: eV.intl.string(ot.default["7RQEoP"]),
            }),
        }),
    });
}
function ox(e) {
    let { widget: t, currentUser: n } = e,
        l = (function (e, t) {
            let { applicationId: n } = t,
                i = (0, ec.h)(n),
                l = os(e, n);
            function r() {
                (0, a8.D)(n, !1);
            }
            let s = (0, a5.x)(async () => {
                (await (0, a9.Gr)(n)) && r();
            });
            return null == i
                ? null
                : {
                      ...s,
                      applicationName: i.name,
                      rendererProps: l,
                      description: eV.intl.formatToPlainString(ot.default.Kj3y54, { applicationName: i.name }),
                      dismiss: r,
                      dismissDisabled: s.adding,
                  };
        })(n.id, t);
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
                          (0, i.jsx)(nG.D, {
                              variant: "heading-xs/medium",
                              color: "text-default",
                              lineClamp: 1,
                              children: eV.intl.string(ot.default["7VC+3O"]),
                          }),
                          (0, i.jsx)(eJ.E, {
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
                      children: (0, i.jsx)(eJ.E, {
                          variant: "body-xs/normal",
                          color: "text-subtle",
                          lineClamp: 1,
                          children: eV.intl.string(ot.default["7RQEoP"]),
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
                          (0, i.jsx)(nG.D, {
                              variant: "body-md/medium",
                              color: "text-default",
                              children: eV.intl.string(ot.default.oHPXDU),
                          }),
                          (0, i.jsx)(nF.$, {
                              variant: "secondary",
                              size: "sm",
                              text: eV.intl.string(ot.default["6qX6RH"]),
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
    let t = eA(e),
        n = nw();
    return t && !n;
}
var oO = n(527748);
n(270544);
var oR = n(825484),
    o_ = n(175070),
    oL = n(410453);
function ow() {
    let { trackUserProfileEditAction: e } = (0, ee.NJ)(),
        t = (0, aQ.A)(),
        r = l.useCallback(() => {
            (e({ action: "PRESS_ADD_WIDGET" }),
                (0, t3.mM)(
                    async () => {
                        let { default: t } = await Promise.all([
                            n.e(546547),
                            n.e(487697),
                            n.e(763096),
                            n.e(127671),
                            n.e(336324),
                            n.e(714334),
                        ]).then(n.bind(n, 715693));
                        return (n) => (0, i.jsx)(t, { ...n, trackUserProfileEditAction: e });
                    },
                    { stackingBehavior: "stack" },
                ));
        }, [e]);
    return (0, i.jsxs)("div", {
        className: oL.wx,
        children: [
            (0, i.jsx)(nG.D, {
                className: oL.DD,
                variant: "body-md/medium",
                color: "text-default",
                children: eV.intl.string(eV.t.OYlggR),
            }),
            (0, i.jsxs)(oR.e, {
                size: "sm",
                wrap: !1,
                children: [
                    (0, i.jsx)(nF.$, {
                        icon: nf.PlusSmallIcon,
                        text: eV.intl.string(eV.t["lBG2s/"]),
                        variant: "secondary",
                        disabled: t,
                        onClick: r,
                    }),
                    (0, i.jsx)(o_.A, { guildId: null, location: "UserProfileWidgetEditingHeader" }),
                ],
            }),
            t &&
                (0, i.jsx)(eJ.E, {
                    className: oL.p0,
                    variant: "body-xs/normal",
                    color: "text-subtle",
                    tag: "p",
                    role: "status",
                    children: eV.intl.formatToPlainString(eV.t.PnKwcR, { maxWidgets: 10 }),
                }),
        ],
    });
}
var oD = n(192),
    oM = n(704824),
    oG = n(334074),
    oU = n(858899),
    oF = n(171891),
    oW = n(478016);
function oB(e) {
    let { user: t, application: n, onDismiss: r } = e,
        { trackUserProfileEditAction: s } = (0, ee.NJ)(),
        a = l.useMemo(() => new aJ.R({ applicationId: n.id }), [n.id]),
        o = l.useCallback(
            () =>
                (0, r$.Y5)(a)
                    ? (s({ action: "WIDGET_ADDED", ...a.getProfileEditAnalyticsOptions() }),
                      (0, r4.XA)(tl.jM.WIDGET_ADDED),
                      !0)
                    : ((0, r$.eH)() &&
                          (0, oU.P0)({
                              text: eV.intl.formatToPlainString(eV.t.PnKwcR, { maxWidgets: 10 }),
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
            heading: eV.intl.format(eV.t.OIzLCy, { applicationName: n.name }),
            content: eV.intl.format(eV.t.BQySru, { applicationName: n.name }),
            buttons: (0, i.jsxs)(i.Fragment, {
                children: [
                    (0, i.jsx)(nc.m, {
                        text: eV.intl.string(eV.t.WAI6xu),
                        ariaHidden: !0,
                        children: (0, i.jsx)(oF.S, {
                            variant: "secondary",
                            size: "sm",
                            icon: nM.XSmallIcon,
                            "aria-label": eV.intl.string(eV.t.WAI6xu),
                            onClick: () => {
                                r(eH.i.USER_DISMISS);
                            },
                        }),
                    }),
                    (0, i.jsx)(nc.m, {
                        text: eV.intl.string(eV.t["lBG2s/"]),
                        ariaHidden: !0,
                        children: (0, i.jsx)(oF.S, {
                            variant: "primary",
                            size: "sm",
                            icon: oW.CheckmarkSmallIcon,
                            "aria-label": eV.intl.formatToPlainString(eV.t.KfGahB, { applicationName: n.name }),
                            onClick: () => {
                                o() && r(eH.i.TAKE_ACTION);
                            },
                        }),
                    }),
                ],
            }),
        }),
    });
}
function oH() {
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
            n = (0, ec.A)(e),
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
                dismissibleContent: eR.M.APP_WIDGET_V2_PROFILE_UPSELL_SUGGESTED,
                cooldownConfig: oG.SH,
            }),
            g = l.useMemo(() => d.filter((e) => u.includes(e.id)), [d, u]);
        return o
            ? { isLoading: o, currentUser: t }
            : { isLoading: o, currentUser: t, eligibleApplications: g, markAsDismissed: c };
    })();
    if (e || null == t) return null;
    let s = n[0];
    return null == s ? null : (0, i.jsx)(oB, { user: t, application: s, onDismiss: (e) => r([s.id], e) }, s.id);
}
var oV = n(675816),
    oz = n(575593),
    oY = n(44120),
    oK = n(778705),
    oq = n(87719),
    oX = n(317560),
    oZ = n(306984),
    o$ = n(661492);
let oJ = { sentGifts: {} };
function oQ(e, t) {
    return `${e}:${t}`;
}
class o0 extends a.Ay.PersistedStore {
    static displayName = "SentGiftsStore";
    static persistKey = "SentGiftsStore";
    initialize(e) {
        null != e && ((oJ = e), this.cleanupExpiredGifts());
    }
    getState() {
        return oJ;
    }
    hasSentGift(e, t) {
        let n = oQ(e, t),
            i = oJ.sentGifts[n];
        return !(null == i || new Date(i.expiresAt) < new Date());
    }
    getSentGift(e, t) {
        let n = oQ(e, t),
            i = oJ.sentGifts[n];
        return null == i || new Date(i.expiresAt) < new Date() ? null : i;
    }
    cleanupExpiredGifts() {
        let e = new Date();
        for (let [t, n] of Object.entries(oJ.sentGifts)) new Date(n.expiresAt) < e && delete oJ.sentGifts[t];
    }
}
let o1 = new o0(S.h, {
    WISHLIST_GIFT_SENT: function (e) {
        let t = oQ(e.skuId, e.recipientId),
            n = new Date(),
            i = new Date(n.getTime() + 1728e5);
        oJ.sentGifts[t] = {
            skuId: e.skuId,
            recipientId: e.recipientId,
            sentAt: n.toISOString(),
            expiresAt: i.toISOString(),
        };
    },
});
var o6 = n(88940),
    o4 = n(146423),
    o3 = n(590180),
    o2 = n(301198),
    o8 = n(349031),
    o7 = n(124557),
    o9 = n(471505),
    o5 = n(376932);
function de(e) {
    return { top: e.iconInset, insetInlineEnd: e.iconInset };
}
function dt(e) {
    let { spec: t, sku: n, location: l, onError: r, ...s } = e,
        o = (0, a.bG)([ex.default], () => ex.default.getId()),
        {
            isWishlisted: d,
            isBusy: u,
            isFirstTimeWishlister: c,
            handleToggle: g,
        } = (0, o9.G)({ userId: o, sku: n, location: l, onError: r }),
        m = da();
    return (0, i.jsx)("div", {
        className: o5.U,
        style: de(t),
        children: (0, i.jsx)(o2._, {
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
        o = (0, a.bG)([ex.default], () => ex.default.getId()),
        {
            isWishlisted: d,
            isBusy: u,
            isFirstTimeWishlister: c,
            handleToggle: g,
        } = (0, o7.c)({ userId: o, skuId: n.id, location: l, onError: r }),
        m = da();
    return (0, i.jsx)("div", {
        className: o5.U,
        style: de(t),
        children: (0, i.jsx)(o2._, {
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
    let { spec: t, sku: n, location: l, onError: r, ...s } = e,
        o = (0, a.bG)([ex.default], () => ex.default.getId()),
        {
            isWishlisted: d,
            isBusy: u,
            isFirstTimeWishlister: c,
            handleToggle: g,
        } = (0, o7.c)({ userId: o, skuId: n.id, location: l, onError: r }),
        m = da();
    return (0, i.jsx)("div", {
        className: o5.U,
        style: de(t),
        children: (0, i.jsx)(o2._, {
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
function dl(e) {
    let { spec: t, product: n, location: l, onError: r, ...s } = e,
        o = (0, a.bG)([ex.default], () => ex.default.getId()),
        {
            isWishlisted: d,
            isBusy: u,
            isFirstTimeWishlister: c,
            handleToggle: g,
            specificProductOrVariant: m,
            isPurchased: f,
        } = (0, o8.z)({ userId: o, product: n, location: l, onError: r }),
        p = (0, o$.q)(m),
        h = f && !d,
        x = !p || h,
        A = da(p && h ? eV.intl.string(eV.t.nKA6v8) : void 0);
    return (0, i.jsx)("div", {
        className: o5.U,
        style: de(t),
        children: (0, i.jsx)(o2._, {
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
function dr(e) {
    let { sku: t, isCardHovered: n, ...l } = e,
        r = (0, a.bG)([o3.A], () => o3.A.getProduct(t.id));
    switch (t.productLine) {
        case P.EZt.SOCIAL_LAYER_GAME_ITEM:
            return (0, i.jsx)(dt, { sku: t, isVisuallyHidden: !n, ...l });
        case P.EZt.COLLECTIBLES:
            if (null == r) return (0, i.jsx)(dn, { sku: t, isVisuallyHidden: !n, ...l });
            return (0, i.jsx)(dl, { product: r, isVisuallyHidden: !n, ...l });
        case P.EZt.PREMIUM:
            return (0, i.jsx)(di, { sku: t, isVisuallyHidden: !n, ...l });
        default:
            return null;
    }
}
function ds(e) {
    let { location: t, ...n } = e;
    return (0, i.jsx)(dr, { location: t, ...n });
}
function da(e) {
    return l.useMemo(
        () => ({
            firstTimeBody: eV.intl.string(eV.t["5B3F2W"]),
            add: eV.intl.string(eV.t.Hcgz2S),
            remove: eV.intl.string(eV.t["19b82d"]),
            disabled: e,
        }),
        [e],
    );
}
var dd = n(460442),
    du = n(662349),
    dc = n(802290),
    dg = n(479026),
    dm = n(636374),
    df = n(699976),
    dp = n(181554),
    dh = n(880465);
let dx = df.Z.SIZE_133;
function dA(e) {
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
        k = (0, o6.A)(E ? r.shopUnpublishedAt : void 0),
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
    let { trackUserProfileWishlistAction: T } = (0, ee.NJ)(),
        O = l.useCallback(() => {
            (C?.(),
                null != v &&
                    (T({
                        wishlistId: v,
                        action: tl.Mq.WISHLIST_ITEM_CLICKED,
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
                        action: tl.Mq.WISHLIST_ITEM_CLICKED,
                        skuId: r.sku.id,
                        productLines: new Set([r.sku.productLine]),
                    }),
                    I()));
        }, [I, r.sku, v, T, C]),
        _ = l.useCallback(() => {
            ((0, r4.XA)(tl.jM.SOMETHING_WENT_WRONG), nZ.O.announce(eV.intl.string(eV.t.F8FvUy)));
        }, []),
        L = null != g ? (0, i.jsx)("div", { ref: S, className: dp.BU, children: g }) : null,
        {
            onBodyClick: w,
            onOverlayClick: D,
            showOverlayButton: M,
            routesToGift: G,
            label: U,
            icon: F,
        } = (0, dm.P)({ wishlistOwner: a, isOwned: j, onDetailsClick: O, onPurchaseClick: R }),
        W = h && M;
    return (0, i.jsxs)("div", {
        className: dp.kL,
        children: [
            (0, i.jsxs)(o4.A, {
                sku: r.sku,
                user: a,
                guildId: o,
                spec: dx,
                cardStyle: s()(dp.Nr, u),
                skuPreviewStyle: s()(dp.ev, { [dp.go]: j && !h }, m, W ? f : void 0),
                skuAssetClassName: W ? p : void 0,
                disableHoverOrFocus: c,
                onHoverOrFocusChange: x,
                onClick: w,
                "aria-label":
                    ((t = r.sku),
                    (n = G ? (0, o$.T)(t) : eV.intl.formatToPlainString(eV.t.ZBB4Ty, { productName: (0, o$.T)(t) })),
                    !0 === y ? eV.intl.formatToPlainString(eV.t.s9RZ1r, { label: n }) : n),
                "aria-describedby": null != k ? N : void 0,
                topLeftContent: null != k ? (0, i.jsx)(dc.A, { id: N, countdown: k, variant: "profile" }) : void 0,
                children: [
                    !0 === y && (0, i.jsx)(sC.N, { className: dp.Pf }),
                    b,
                    M && (0, i.jsx)(du.A, { spec: dx, onClick: D, isHoveringOrFocusing: h, label: U, icon: F }),
                    j && (0, i.jsx)(dd.gS, { isHoveringOrFocusing: h }),
                    a.id === d.id &&
                        null != v &&
                        (0, i.jsx)(ds, {
                            sku: r.sku,
                            isCardHovered: h,
                            spec: dx,
                            onError: _,
                            location: "UserProfileWishlistItemCardBase",
                        }),
                ],
            }),
            L,
        ],
    });
}
function dI(e) {
    let { item: t, isItemOwned: n, wishlistOwner: r, currentUser: s, analyticsLocations: a, ...o } = e,
        d = l.useCallback(() => {
            (0, oX.R)({
                skuId: t.sku.id,
                applicationId: t.sku.applicationId,
                isStorefront: !1,
                giftRecipient: r,
                giftingOrigin: lp.vQ.USER_PROFILE_WISHLIST,
                analyticsLocations: a,
            });
        }, [t.sku.id, t.sku.applicationId, r, a]),
        u = l.useCallback(() => {
            let e = r.id === s.id;
            (0, oZ.a)(
                t.sku,
                { isGift: !e, giftRecipient: r, giftingOrigin: lp.vQ.USER_PROFILE_WISHLIST },
                { analyticsLocations: [...a, j.A.SLAYER_STOREFRONT_WISHLIST_ITEM_CARD_GIFT_BUTTON] },
            );
        }, [t.sku, r, s.id, a]);
    return (0, i.jsx)(dA, {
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
function dv(e) {
    let {
            item: t,
            wishlistOwner: n,
            isItemOwned: r,
            analyticsLocations: a,
            currentUser: o,
            isHoveringOrFocusing: d,
            ...u
        } = e,
        c = (0, dg.e)({
            sku: t.sku,
            giftRecipient: n,
            giftingOrigin: lp.vQ.USER_PROFILE_WISHLIST,
            analyticsLocations: a,
        }),
        g = l.useMemo(
            () => () => {
                let e = n.id === o.id;
                (0, oY.A)({
                    skuId: t.sku.id,
                    isGift: !e,
                    giftingOrigin: lp.vQ.USER_PROFILE_WISHLIST,
                    analyticsLocations: a ?? [],
                    giftRecipient: n,
                });
            },
            [t.sku, n, o.id, a],
        ),
        m = t.sku.tenantMetadata?.collectibles?.type,
        f = m === oz.R.AVATAR_DECORATION || m === oz.R.PROFILE_FRAME;
    return (0, i.jsx)(dA, {
        item: t,
        wishlistOwner: n,
        isItemOwned: r,
        currentUser: o,
        onDetailsClick: c,
        onPurchaseClick: g,
        isHoveringOrFocusing: d,
        skuPreviewHoverStyle: s()({ [dp.mn]: f }),
        analyticsLocations: a,
        ...u,
    });
}
function dj(e) {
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
            if (n) return void (0, oq.x)(lc.M);
            let e = r.id === s.id,
                i = t.skuId;
            (0, oK.A)({
                isGift: !e,
                giftRecipient: r,
                giftingOrigin: lp.vQ.USER_PROFILE_WISHLIST,
                subscriptionTier: i,
                analyticsLocations: a,
            });
        }, [n, t.skuId, r, s.id, a]);
    return (0, i.jsx)(dA, {
        item: t,
        wishlistOwner: r,
        isItemOwned: n,
        currentUser: s,
        onDetailsClick: u,
        onPurchaseClick: u,
        isHoveringOrFocusing: o,
        skuPreviewStyle: dh.MO,
        skuAssetHoverClassName: dh.iR,
        analyticsLocations: a,
        ...d,
    });
}
function db(e) {
    let { item: t, wishlistOwner: n, wishlistId: r, analyticsLocations: s, ...o } = e,
        { analyticsLocations: d } = (0, b.Ay)(
            ...(s ?? []),
            t.sku?.productLine === P.EZt.SOCIAL_LAYER_GAME_ITEM ? j.A.SLAYER_STOREFRONT_WISHLIST_ITEM_CARD : [],
        ),
        u = (0, a.bG)([C.default], () => C.default.getCurrentUser()),
        [c, g] = l.useState(!1),
        m = (0, a.bG)([o1], () => o1.hasSentGift(t.skuId, n.id), [n, t.skuId]),
        f = l.useMemo(
            () => t.skuProductLine !== P.EZt.PREMIUM && (!0 === t.isOwned || m),
            [t.isOwned, t.skuProductLine, m],
        );
    if (null == t.sku || null == u) return null;
    switch (t.sku.productLine) {
        case P.EZt.SOCIAL_LAYER_GAME_ITEM:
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
        case P.EZt.COLLECTIBLES:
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
        case P.EZt.PREMIUM:
            return (0, i.jsx)(dj, {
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
var dy = n(788593),
    dC = n(958479),
    dE = n(741934),
    dS = n(623291),
    dN = n(998556);
function dk(e) {
    let { scrollerRef: t } = e,
        {
            isDragging: n,
            item: r,
            sourceClientOffset: s,
        } = (0, oV.V)((e) => ({
            isDragging: e.isDragging(),
            item: e.getItem(),
            sourceClientOffset: e.getSourceClientOffset(),
        })),
        o = (0, a.bG)([C.default], () => C.default.getCurrentUser()),
        d = (0, rT.VU)(),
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
                                  className: dN.dt,
                                  style: { width: l },
                                  children: (0, i.jsx)(dS.u, {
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
                                  children: (0, i.jsx)(dy.A, {
                                      className: dN.XJ,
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
                                  className: dN.xB,
                                  style: { width: s },
                                  children: (0, i.jsx)(dC.A, {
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
                                  className: dN.Zo,
                                  style: { width: n },
                                  children: (0, i.jsx)(dE.A, { item: e, ringSize: "sm" }),
                              });
                          }
                          if ("WISHLIST_ITEM" === l && r?.item != null) {
                              let { item: e } = r;
                              return (0, i.jsx)("div", {
                                  className: dN.Xm,
                                  children: (0, i.jsx)(db, {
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
    return (0, i.jsx)("div", { className: dN.kL, style: { transform: `translate3d(${p}px, ${h}px, 0)` }, children: u });
}
var dP = n(638495),
    dT = n(854786),
    dO = n(717421),
    dR = n(367920),
    d_ = n(366209);
let dL = -(0, tv.xI)(h.A.space.PX_24);
function dw(e) {
    let { animate: t, modalKey: n, children: r } = e,
        s = (0, dP.k)(),
        a = (0, t3.Ry)(n, s),
        o = (0, t3.LA)(n, s),
        d = (0, dR.y)(s),
        u = (0, dT.CG)(),
        c = l.useContext(eL.C).reducedMotion.enabled,
        g = u?.transition === x.ip.ENTERING,
        m = null == u || (o && (g || u.transition === x.ip.ENTERED)),
        f = g || u?.isTopModalVisually === !1,
        { opacity: p, offset: h } = (0, dO.z)(
            {
                from: { opacity: 0, offset: dL },
                to: { opacity: 1, offset: 0 },
                pause: t && a && (!m || d),
                delay: t && f ? 100 : 0,
                config: { duration: c ? 100 : 133 },
            },
            t ? "animate-always" : "animate-never",
        );
    return (0, i.jsx)(rg.animated.div, {
        className: d_.HL,
        style: { opacity: p, transform: c ? "none" : h.to((e) => (0 === e ? "none" : `translateY(${e}px)`)) },
        children: r,
    });
}
var dD = n(151869),
    dM = n(540185);
function dG(e) {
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
        l && o(dM.x.CLIPS_GALLERY),
        o(dM.x.FAVORITE_GAMES),
        o(dM.x.PLAYED_GAMES),
        d("1346069614634864772"),
        o(dM.x.CURRENT_GAMES),
        o(dM.x.WANT_TO_PLAY_GAMES),
        d("1323482066758930452"),
        r.slice(0, 6)
    );
}
var dU = n(885988),
    dF = n(661439),
    dW = n(90165);
function dB(e) {
    let t = (0, a.bG)([aZ.A], () => aZ.A.getFeaturedApplicationIds()),
        n = l.useMemo(() => {
            let n = new Set(t);
            return e
                .filter((e) => e instanceof aJ.R)
                .map((e) => e.applicationId)
                .filter((e) => n.has(e));
        }, [t, e]),
        i = (0, ec.A)(n),
        r = l.useMemo(() => n.map((e, t) => i[t]?.parentId ?? e), [n, i]),
        { tokens: s } = (0, oM.j)(r),
        o = n.length > 0;
    l.useEffect(() => {
        o && (0, dF.X)();
    }, [o]);
    let d = l.useMemo(() => i.map((e) => e?.getCanonicalGameId() ?? null), [i]),
        u = (0, a.yK)([dW.A], () => d.map((e) => (null != e ? dW.A.getGameDuration(e) : 0))),
        c = (0, a.yK)([dW.A], () => d.map((e) => (null != e ? dW.A.getLastPlayedDateTime(e) : null)));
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
var dH = n(224360),
    dV = n(942742),
    dz = n(843393);
function dY(e) {
    return e.getUniqueKey();
}
function dK(e) {
    let { children: t } = e,
        n = (0, dU.A)(),
        r = dB(n),
        s = (0, a.bG)([rQ.Ay], () => rQ.Ay.hasClips()),
        o = (0, aQ.A)(),
        d = l.useMemo(() => dG({ addableWidgets: n, applicationAffinityData: r, hasClips: s }), [n, r, s]),
        u = !o && d.length >= 2;
    return (0, i.jsxs)(i.Fragment, { children: [u && (0, i.jsx)(dq, { suggestions: d }), t] });
}
function dq(e) {
    let { suggestions: t } = e,
        { trackUserProfileEditAction: n } = (0, ee.NJ)(),
        { focusAddedWidget: r } = (0, oD.r)(),
        [a, o] = (0, eB.kn)([eR.M.USER_PROFILE_WIDGET_SUGGESTIONS], { bypassAutoDismiss: !0 }),
        d = l.useCallback(
            (e, t) =>
                (0, i.jsx)(dV.A, {
                    widget: e,
                    size: "small",
                    compact: !0,
                    listItemProps: t,
                    onAddWidget: () => r(e.getUniqueKey()),
                    trackUserProfileEditAction: n,
                }),
            [r, n],
        );
    return a !== eR.M.USER_PROFILE_WIDGET_SUGGESTIONS
        ? null
        : (0, i.jsx)(dH.A, {
              className: s()(dz.uW, dz.G1),
              compactHeader: !0,
              onDismiss: () => o(eH.i.USER_DISMISS),
              children: (0, i.jsx)(dD.A, {
                  items: t,
                  getItemKey: dY,
                  renderItem: d,
                  gap: 8,
                  edgeFade: 80,
                  scrollStep: "item",
                  iconButtonSize: "sm",
                  className: dz.Dk,
                  scrollerClassName: dz.jv,
                  itemClassName: dz.Vs,
                  actionsClassName: dz.o1,
                  maintainFocusOnReorder: !0,
                  "aria-label": eV.intl.string(eV.t["+EIBSA"]),
              }),
          });
}
var dX = n(269507);
function dZ(e) {
    let { widgets: t, trackUserProfileEditAction: n } = e;
    return (0, i.jsx)("ul", {
        className: dX.ZW,
        "aria-label": eV.intl.string(eV.t["+EIBSA"]),
        children: t.map((e) =>
            (0, i.jsx)(
                "li",
                { children: (0, i.jsx)(dV.A, { widget: e, size: "small", trackUserProfileEditAction: n }) },
                e.getUniqueKey(),
            ),
        ),
    });
}
function d$(e) {
    let { trackUserProfileEditAction: t } = e,
        r = (0, dU.A)(),
        s = dB(r),
        o = dG({ addableWidgets: r, applicationAffinityData: s, hasClips: (0, a.bG)([rQ.Ay], () => rQ.Ay.hasClips()) }),
        d = l.useCallback(() => {
            (t({ action: "PRESS_ADD_WIDGET" }),
                (0, t3.mM)(
                    async () => {
                        let { default: e } = await Promise.all([
                            n.e(546547),
                            n.e(487697),
                            n.e(763096),
                            n.e(127671),
                            n.e(336324),
                            n.e(714334),
                        ]).then(n.bind(n, 715693));
                        return (n) => (0, i.jsx)(e, { ...n, trackUserProfileEditAction: t });
                    },
                    { stackingBehavior: "stack" },
                ));
        }, [t]);
    return (0, i.jsxs)(i.Fragment, {
        children: [
            (0, i.jsx)(dZ, { widgets: o, trackUserProfileEditAction: t }),
            (0, i.jsx)(nF.$, { text: eV.intl.string(eV.t["/NKLK5"]), size: "sm", variant: "secondary", onClick: d }),
        ],
    });
}
function dJ(e) {
    let { userId: t } = e,
        { trackUserProfileAction: n, trackUserProfileEditAction: r } = (0, ee.NJ)(),
        s = l.useRef(!1),
        o = (0, a.bG)([en.A], () => en.A.getUserProfile(t)?.fetchError != null, [t]);
    return (
        l.useEffect(() => {
            s.current || o || (n({ action: "VIEW_WIDGETS_EMPTY_STATE" }), (s.current = !0));
        }, [o, n]),
        (0, i.jsxs)(i.Fragment, {
            children: [
                (0, i.jsxs)("div", {
                    className: dX.Ie,
                    children: [
                        (0, i.jsxs)("div", {
                            className: dX.FS,
                            children: [
                                (0, i.jsx)(nG.D, {
                                    variant: "heading-sm/medium",
                                    color: "text-strong",
                                    children: eV.intl.string(eV.t["oqalC+"]),
                                }),
                                (0, i.jsx)(eJ.E, {
                                    variant: "body-sm/normal",
                                    color: "text-default",
                                    children: o ? eV.intl.string(eV.t["+W59o5"]) : eV.intl.string(eV.t.O9SQ1c),
                                }),
                            ],
                        }),
                        !o &&
                            (0, i.jsxs)(i.Fragment, {
                                children: [(0, i.jsx)(oA, {}), (0, i.jsx)(d$, { trackUserProfileEditAction: r })],
                            }),
                    ],
                }),
                !o && (0, i.jsx)(ov, {}),
            ],
        })
    );
}
function dQ() {
    return (0, i.jsxs)("div", {
        className: d_.mJ,
        children: [
            (0, i.jsx)(aF.CircleInformationIcon, { size: "xs" }),
            (0, i.jsx)(eJ.E, {
                variant: "body-xs/normal",
                color: "text-muted",
                children: eV.intl.string(eV.t["7blcz6"]),
            }),
        ],
    });
}
function d0(e) {
    let { user: t, guildId: n, channelId: r, modalKey: s } = e,
        o = (0, a0.A)(t.id),
        d = (0, a.bG)([ex.default, rZ.A], () => ex.default.getId() === t.id && null !== rZ.A.getPendingWidgets(), [
            t.id,
        ]),
        [u, c] = (0, a.yK)(
            [en.A],
            () => [
                en.A.isFetchingProfile(t.id) || en.A.isFetchingProfile(t.id, n),
                en.A.getUserProfile(t.id)?.fetchEndedAt,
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
                i = (0, sE.jq)(),
                r = (0, a.bG)(
                    [en.A],
                    () => {
                        let e = en.A.getProfileReadState(t);
                        return null == e ? void 0 : (e[oS.o.WIDGETS] ?? null);
                    },
                    [t],
                ),
                [s, o] = l.useState(void 0);
            null == i || void 0 !== s || (i.enabled && (void 0 === r || n)) || o(i.enabled ? r : null);
            let d = (0, a.bG)(
                    [en.A],
                    () => (0, ok.EL)(en.A.getWidgets(t), en.A.getWidgetUpdatedAt(t), en.A.getProfileReadState(t)),
                    [t],
                ),
                u = void 0 !== s;
            l.useEffect(() => {
                u && d && !n && (0, oN.G_)(t);
            }, [u, d, n, t]);
            let c = i?.enabled === !0;
            return (0, a.yK)(
                [en.A],
                () =>
                    c
                        ? (0, ok.QR)(en.A.getWidgets(t), s)
                              .map((e) => {
                                  let { id: t } = e;
                                  return t;
                              })
                              .filter(em.Vq)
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
                    null == e && null == t && n && (0, aW.xe)();
                }, [e, t, n]),
                "GB" === e && n
            );
        })(),
        x = 0 === o.length && p,
        A = l.useMemo(() => o.filter(rq.fu), [o]),
        I = l.useMemo(() => o.filter((e) => e instanceof aJ.R), [o]);
    function v() {
        let e = o.map((e, l) => {
            let a = e.getUniqueKey(),
                o = (0, i.jsx)(dS.u, { widget: e, user: t, guildId: n, channelId: r, allowEditing: p, index: l }, a);
            return m.has(a) ? (0, i.jsx)(dw, { modalKey: s, animate: g.has(a), children: o }, a) : o;
        });
        return p
            ? (0, i.jsxs)(i.Fragment, {
                  children: [
                      (0, i.jsx)(ow, {}),
                      h && (0, i.jsx)(dQ, {}),
                      (0, i.jsx)(oH, {}),
                      (0, i.jsx)(oA, {}),
                      (0, i.jsx)(dK, { children: e }),
                      (0, i.jsx)(ov, {}),
                  ],
              })
            : e;
    }
    return ((0, oC.Y)(p, A),
    !(function (e, t) {
        let n = l.useMemo(() => t.map((e) => e.applicationId), [t]);
        (0, ec.A)(n);
        let { data: i, refetch: r } = (0, ob.P)(e),
            s = l.useRef(null !== i);
        l.useEffect(() => {
            s.current && ((s.current = !1), r());
        }, [r]);
    })(t.id, I),
    x)
        ? (0, i.jsx)(dJ, { userId: t.id })
        : p
          ? (0, i.jsx)(oD.D, { children: v() })
          : (0, i.jsx)(oO.D, { value: f, children: v() });
}
function d1(e) {
    var t;
    let n,
        r,
        { user: o, ...d } = e,
        u = l.useRef(null);
    (0, oE.i)({ containerRef: u });
    let c = ((t = o.id), (n = (0, a.bG)([ex.default], () => ex.default.getId() === t)), (r = r7()), n && null != r);
    return (0, i.jsxs)(s1, {
        "data-scroller": !0,
        scrollerRef: u,
        className: s()(d_.XG, { [d_.az]: c }),
        fade: !0,
        children: [(0, i.jsx)(dk, { scrollerRef: u }), (0, i.jsx)(d0, { user: o, ...d })],
    });
}
var d6 = n(115560),
    d4 = n(777480),
    d3 = n(952270),
    d2 = n(444927),
    d8 = n(895360),
    d7 = n(521440),
    d9 = n(721932),
    d5 = n(832163),
    ue = n(501838),
    ut = n(44724),
    un = n(808247),
    ui = n(673843),
    ul = n(855052),
    ur = n(535089),
    us = n(698253),
    ua = n(174947),
    uo = n(840411),
    ud = n(387325),
    uu = n(416415),
    uc = n(451395),
    ug = n(823016),
    um = n(100741);
function uf(e) {
    let { item: t, index: n, wishlistId: l, onReorder: r, children: s } = e,
        { manageFocusOnReorder: a } = (0, ug.r)();
    return (0, i.jsx)(uc.mG, {
        index: n,
        itemId: String(t.skuId),
        listType: String(l),
        itemType: "WISHLIST_ITEM",
        itemPreviewProps: { item: t },
        "aria-label": eV.intl.formatToPlainString(eV.t["7SnyMA"], { positionNumber: n + 1 }),
        onReorder: r,
        onEnd: () => a(String(t.skuId)),
        className: um.C,
        dropBeforeClassName: um.A,
        dropAfterClassName: um.Ze,
        draggingClassName: um.Id,
        children: (0, i.jsx)("div", { className: um.An, children: s }),
    });
}
let up = l.memo(function (e) {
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
        { registerDragHandleRef: f } = (0, ug.r)(),
        p = l.useCallback(() => {
            g(t.skuId);
        }, [g, t.skuId]),
        h = l.useMemo(
            () =>
                a
                    ? (0, i.jsx)(uc.jV, {
                          buttonRef: f(String(t.skuId)),
                          className: um.BU,
                          onFocus: (e) => e.stopPropagation(),
                      })
                    : void 0,
            [a, f, t.skuId],
        ),
        x = l.useMemo(
            () =>
                (0, i.jsx)(db, {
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
              children: (0, i.jsx)(uf, { item: t, index: n, wishlistId: o, onReorder: u, children: x }),
          })
        : (0, i.jsx)("li", { children: x });
});
function uh(e) {
    let { items: t, profileOwner: n, guildId: r, showEditingControls: s, ackedAt: o } = e,
        d = C.default.getCurrentUser(),
        { labelsEnabled: u, reorderEnabled: c } = (0, ud.Zf)("UserProfileModalV2WishlistGrid"),
        g = l.useMemo(() => t.filter(ua.xZ).map((e) => e.shopUnpublishedAt), [t]),
        m = (0, o6.N)(g),
        { defaultWishlistId: f } = (0, a.cf)([en.A], () => ({ defaultWishlistId: en.A.getFirstWishlistId(n.id) })),
        p = (0, uu.Ay)(t, c && null != d && d.id !== n.id),
        { isDragging: h } = (0, oV.V)((e) => ({ isDragging: e.isDragging() })),
        [x, A] = l.useState([]),
        I = l.useCallback((e) => {
            A((t) => (t.includes(e) ? t : [...t, e]));
        }, []),
        v = l.useCallback(
            (e, t) => {
                if (e === t || null == f || 0 === p.length || e < 0 || e >= p.length || t < 0 || t >= p.length) return;
                let n = sN.A.getWishlist(f);
                if (null == n) return;
                let i = p[e],
                    { newWishlistData: l, previousSkuId: r, nextSkuId: s } = (0, uo.Ap)(n, p, e, t);
                un.A.reorderWishlistItem(f, i.skuId, { previousSkuId: r, nextSkuId: s, newWishlistData: l });
            },
            [f, p],
        );
    if (null == d || null == f) return null;
    let j = (0, i.jsxs)(i.Fragment, {
        children: [
            m && (0, i.jsx)(ud.m4, { location: "UserProfileModalV2WishlistGrid" }),
            (0, i.jsx)("ul", {
                className: um.Vg,
                children: p.map((e, t) =>
                    (0, i.jsx)(
                        up,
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
    return s ? (0, i.jsx)(ug.B, { emptyListFallbackRef: null, children: j }) : j;
}
function ux(e) {
    let t = C.default.getCurrentUser()?.id,
        n = null != t && t !== e.profileOwner.id;
    return (0, i.jsx)(us.P, { isGifting: n, children: (0, i.jsx)(uh, { ...e }) });
}
var uA = n(815021),
    uI = n(299679),
    uv = n(820847);
n(667532);
var uj = n(802494),
    ub = n(172218),
    uy = n(2157),
    uC = n(95817),
    uE = n(74135),
    uS = n(964164);
let uN = df.Z.SIZE_90;
function uk(e) {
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
        { trackUserProfileWishlistAction: f } = (0, ee.NJ)(),
        p = (0, uI.Ar)(),
        h = (0, d2.A)(() => (0, d6.A)()),
        { handleVisibilityChange: x } = (0, uC.G)(h),
        A = (0, ub.K)(x, 0.5, p?.surface != null),
        I = l.useCallback(() => {
            (f({
                wishlistId: g,
                action: tl.Mq.WISHLIST_ITEM_CLICKED,
                skuId: t.id,
                productLines: new Set([t.productLine]),
            }),
                p?.surface != null &&
                    nx.default.track(P.HAw.WISHLIST_ITEM_CLICKED, {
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
        children: (0, i.jsx)(o4.A, {
            sku: t,
            user: n,
            guildId: r,
            spec: uN,
            cardStyle: s()(uS.Nr, a),
            skuPreviewStyle: s()(uS.ev, o),
            onHoverOrFocusChange: d,
            onClick: I,
            "aria-label": c,
            children: m,
        }),
    });
}
function uP(e) {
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
                    (await un.A.addSkuToWishlist(t.id, n), u?.(), a?.({ tabSection: tl.RP.WISHLIST }));
                } catch (e) {
                    ((0, oU.P0)({ text: eV.intl.string(eV.t.F8FvUy), variant: "critical" }),
                        nZ.O.announce(eV.intl.string(eV.t.F8FvUy)));
                } finally {
                    f(!1);
                }
            }
        }, [t, n, m, a, u]),
        h = l.useMemo(() => s()({ [uS.zW]: r || m }, o), [r, m, o]);
    return (0, i.jsxs)(uk, {
        "aria-label": eV.intl.formatToPlainString(eV.t.xRjJBe, { productName: (0, o$.T)(t) }),
        sku: t,
        wishlistOwner: d,
        skuPreviewStyle: h,
        onClick: p,
        isHoveringOrFocusing: r,
        ...g,
        children: [(0, i.jsx)(dd.oU, { isHoveringOrFocusing: r, loading: m }), !r && !m && c],
    });
}
function uT(e) {
    let { sku: t, analyticsLocations: n, ...l } = e,
        { analyticsLocations: r } = (0, b.Ay)(...(n ?? []), j.A.SLAYER_STOREFRONT_WISHLIST_ITEM_CARD),
        s = (0, uy.D)({ surface: "sku_purchase_badge", applicationId: t.applicationId, skuId: t.id });
    return (0, i.jsx)(uP, {
        sku: t,
        analyticsLocations: r,
        promotion: null != s ? (0, i.jsx)(uE.s, { spec: uN, icon: s.Icon, tooltipText: s.tooltip }) : null,
        ...l,
    });
}
function uO(e) {
    let { sku: t, ...n } = e,
        r = l.useMemo(() => {
            switch (t?.tenantMetadata?.collectibles?.type) {
                case oz.R.PROFILE_EFFECT:
                case oz.R.NAMEPLATE:
                case oz.R.BUNDLE:
                case oz.R.PROFILE_FRAME:
                    return;
                case oz.R.AVATAR_DECORATION:
                    return uS.ML;
                default:
                    return s()(uS.ML, uS.ZY);
            }
        }, [t?.tenantMetadata?.collectibles?.type]);
    return (0, i.jsx)(uP, { sku: t, skuPreviewStyle: r, ...n });
}
function uR(e) {
    let { sku: t, ...n } = e;
    return (0, i.jsx)(uP, { sku: t, skuPreviewStyle: dh.MO, ...n });
}
function u_(e) {
    let { sku: t, ...n } = e,
        [r, s] = l.useState(!1);
    switch (t.productLine) {
        case P.EZt.SOCIAL_LAYER_GAME_ITEM:
            return (0, i.jsx)(uT, { sku: t, isHoveringOrFocusing: r, setIsHoveringOrFocusing: s, ...n });
        case P.EZt.COLLECTIBLES:
            return (0, i.jsx)(uO, { sku: t, isHoveringOrFocusing: r, setIsHoveringOrFocusing: s, ...n });
        case P.EZt.PREMIUM:
            return (0, i.jsx)(uR, { sku: t, isHoveringOrFocusing: r, setIsHoveringOrFocusing: s, ...n });
        default:
            return null;
    }
}
var uL = n(609965);
function uw(e) {
    let { wishlist: t, guildId: n, handleOpenUserProfileModal: l, analyticsLocations: r, className: o, items: d } = e,
        u = (0, a.bG)([C.default], () => C.default.getUser(t?.userId));
    return (0, i.jsx)("ul", {
        className: s()(uL.Vg, o),
        children: d.map((e, s) => {
            let { sku: a, itemSource: o } = e;
            return (0, i.jsx)(
                uI.dB,
                {
                    newValue: { positionInSection: s, skuId: a.id, itemSource: o, productLine: a.productLine },
                    children: (0, i.jsx)(u_, {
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
var uD = n(927813);
let uM = 90 * uD.A.Millis.DAY,
    uG = 90 * uD.A.Millis.DAY;
var uU = n(469364);
function uF(e) {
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
                    [en.A],
                    () => (null != n ? new Date(en.A.getWishlistSettings(t, n.id)?.updated_at ?? 0).valueOf() : 0),
                    [n, t],
                ),
                [u, c] = (0, eB.Wl)(
                    eR.M.USER_PROFILE_WISHLIST_RECOMMENDATIONS,
                    { showAfterTimestamp: d + uG, cooldownDurationMs: uM },
                    void 0,
                    !0,
                ),
                g = u === eR.M.USER_PROFILE_WISHLIST_RECOMMENDATIONS;
            return {
                isVisible: i && (g || s || !r),
                isDismissible: r,
                markAsDismissed: l.useCallback(() => {
                    (o(!1), c(eH.i.USER_DISMISS));
                }, [c]),
            };
        })({ userId: t.id, wishlist: r, hasFetchedWishlist: s });
    return c
        ? (0, i.jsx)(uW, {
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
function uW(e) {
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
                { recommendations: a, status: o } = (0, uj.Ul)({ userId: t, numItems: i, source: s }),
                d = l.useMemo(() => new Set(n?.items.map((e) => e.skuId) ?? []), [n]),
                u = "success" === o && !d.has(lp.pe.TIER_2);
            return {
                items: l.useMemo(() => {
                    let e = a.filter((e) => !d.has(e.id)).map((e) => ({ sku: e, itemSource: "recommendation" }));
                    return (u && e.unshift({ sku: (0, uo.rI)(), itemSource: "takeover" }), e.slice(0, r));
                }, [a, d, u, r]),
                status: o,
            };
        })({
            userId: t.id,
            wishlist: r,
            numWishlistItemsToRecommend: 15,
            maxWishlistItemsToShow: 8,
            source: uv.B.USER_PROFILE,
        });
    return 0 === g.length
        ? null
        : (0, i.jsxs)("div", {
              className: s()(uU.kL, d),
              children: [
                  (0, i.jsxs)("div", {
                      className: uU.wx,
                      children: [
                          (0, i.jsx)(eJ.E, {
                              variant: "body-xs/normal",
                              color: "text-subtle",
                              children: eV.intl.string(eV.t["+GB8Kt"]),
                          }),
                          u &&
                              (0, i.jsx)("div", {
                                  className: uU.b,
                                  children: (0, i.jsx)(uA.J, { size: "xs", onClick: c }),
                              }),
                      ],
                  }),
                  (0, i.jsx)(uI.dB, {
                      newValue: {
                          impressionSessionId: o,
                          surface: "user_profile_wishlist_suggestions_grid",
                          wishlistOwnerId: t.id,
                          wishlistId: r?.id,
                          analyticsLocations: a,
                      },
                      children: (0, i.jsx)(uw, {
                          items: g,
                          guildId: n,
                          wishlist: r,
                          className: s()(uU.Vg, uU.e6),
                          analyticsLocations: a,
                      }),
                  }),
              ],
          });
}
var uB = n(165862),
    uH = n(431194);
function uV(e) {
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
                    t.filter(em.Vq).map((e) => {
                        let t = nA.Ay.getApplicationIconURL({ id: e.id, icon: e.icon, size: 20 });
                        return {
                            id: `browse-social-layer-storefront-${e.id}`,
                            label: eV.intl.formatToPlainString(eV.t["HDT/rg"], { applicationName: e.name }),
                            iconLeft:
                                null != t ? () => (0, i.jsx)("img", { className: uH.I, src: t, alt: "" }) : nn.ShopIcon,
                            leadingAccessory:
                                null != t ? { type: "image", src: t } : { type: "icon", icon: nn.ShopIcon },
                            action: () => n?.(e.id),
                        };
                    }),
                [t, n],
            );
        })({ applications: (0, ec.A)(o), handleOpenGameShop: s }),
        m = l.useMemo(
            () =>
                (0, i.jsxs)(tJ.rX, {
                    children: [
                        null != r &&
                            (0, i.jsx)(tJ.Dr, {
                                id: "browse-collectibles-shop",
                                label: eV.intl.string(eV.t["5upuqx"]),
                                iconLeft: nn.ShopIcon,
                                leadingAccessory: { type: "icon", icon: nn.ShopIcon },
                                action: r,
                            }),
                        null != a &&
                            (0, i.jsx)(tJ.Dr, {
                                id: "add-nitro-to-wishlist",
                                label: eV.intl.string(eV.t.lG6a5x),
                                iconLeft: tI.NitroWheelIcon,
                                leadingAccessory: { type: "icon", icon: tI.NitroWheelIcon },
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
            return (0, i.jsx)(uB.W, {
                "data-menu-migrated": !0,
                navId: "wishlist-overflow-menu",
                onSelect: void 0,
                onClose: t,
                "aria-label": eV.intl.string(eV.t.GdNkvG),
                children: m,
            });
        },
        children: (e) =>
            (0, i.jsx)(nF.$, {
                buttonRef: d,
                variant: n,
                size: "sm",
                icon: u ? nM.XSmallIcon : lw.ChevronSmallDownIcon,
                iconPosition: "end",
                text: t,
                ...e,
            }),
    });
}
var uz = n(365199);
let uY = eY.A.getArticleURL(P.MVz.CUSTOM_PROFILES_WISHLIST);
function uK(e) {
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
                                  label: eV.intl.string(eV.t.b2nFyA),
                                  subtext: eV.intl.string(eV.t.dw58pE),
                                  checked: n,
                                  action: r,
                              }),
                              (0, i.jsx)(tJ.bX, {}),
                              (0, i.jsx)(tJ.Dr, {
                                  id: "wishlist-privacy-setting2",
                                  label: eV.intl.string(eV.t.hvVgAZ),
                                  icon: nm.LinkExternalSmallIcon,
                                  trailingIndicator: { type: "icon", icon: nm.LinkExternalSmallIcon },
                                  action: () => window.open(uY),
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
                      return (0, i.jsx)(uB.W, {
                          "data-menu-migrated": !0,
                          navId: "wishlist-overflow-menu",
                          onSelect: void 0,
                          onClose: t,
                          "aria-label": eV.intl.string(eV.t.GdNkvG),
                          children: o,
                      });
                  },
                  children: (e) =>
                      (0, i.jsx)(t7.q3, {
                          buttonRef: s,
                          icon: uz.MoreHorizontalIcon,
                          tooltipText: eV.intl.string(eV.t["UKOtz+"]),
                          action: "PRESS_OPTIONS",
                          ...e,
                      }),
              }),
          });
}
var uq = n(526725);
function uX(e) {
    let { socialLayerStorefrontApplicationIds: t, handleOpenShop: n, handleOpenGameShop: l } = e;
    return t.length > 0
        ? (0, i.jsx)(uV, {
              title: eV.intl.string(eV.t["i/yzHs"]),
              handleOpenCollectiblesShop: n,
              handleOpenGameShop: l,
              socialLayerStorefrontApplicationIds: t,
          })
        : (0, i.jsx)(nF.$, {
              variant: "secondary",
              size: "sm",
              icon: nn.ShopIcon,
              text: eV.intl.string(eV.t["i/yzHs"]),
              onClick: n,
          });
}
function uZ(e) {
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
        className: uq.$s,
        children: [
            t &&
                (n.length > 0 || null != a
                    ? (0, i.jsx)(uV, {
                          title: eV.intl.string(eV.t.SDUwM0),
                          handleOpenCollectiblesShop: r,
                          handleOpenGameShop: n.length > 0 ? s : void 0,
                          handleAddNitroToWishlist: a,
                          socialLayerStorefrontApplicationIds: n,
                      })
                    : (0, i.jsx)(nF.$, {
                          variant: "secondary",
                          size: "sm",
                          icon: nf.PlusSmallIcon,
                          text: eV.intl.string(eV.t.SDUwM0),
                          onClick: r,
                      })),
            (0, i.jsx)(uK, { isOwner: !0, isWishlistPublic: l, onToggleVisibility: o }),
        ],
    });
}
function u$(e) {
    let { application: t, handleOpenGameShop: n, handleOpenGameShopMouseDown: r } = e,
        s = l.useCallback(() => {
            n(t.id);
        }, [t, n]),
        a = l.useCallback(() => {
            r(t.id);
        }, [t, r]);
    return (0, i.jsx)(nF.$, {
        variant: "primary",
        size: "sm",
        icon: nn.ShopIcon,
        text: eV.intl.formatToPlainString(eV.t["HDT/rg"], { applicationName: t.name }),
        onClick: s,
        onMouseDown: a,
    });
}
function uJ(e) {
    let {
            showEditingControls: t,
            socialLayerStorefrontApplicationIds: n,
            handleOpenShop: r,
            handleOpenGameShop: s,
            handleOpenGameShopMouseDown: a,
        } = e,
        o = (0, eh.Us)() === P.BRT.OVERLAY,
        d = (0, ec.A)(n),
        u = l.useMemo(() => {
            if (o || 0 === n.length) return null;
            let e = d.reduce((e, t) => (null == t || (e[t.id] = t), e), {});
            if (1 === n.length) {
                let t = e[n[0]];
                return null == t
                    ? null
                    : (0, i.jsx)(u$, { application: t, handleOpenGameShop: s, handleOpenGameShopMouseDown: a });
            }
            return (0, i.jsx)(uV, {
                title: eV.intl.string(eV.t.FkjcWY),
                variant: "primary",
                handleOpenGameShop: s,
                socialLayerStorefrontApplicationIds: n,
            });
        }, [o, n, s, d, a]);
    return (0, i.jsxs)("div", {
        className: uq.y7,
        children: [
            (0, i.jsxs)("div", {
                className: uq.q6,
                children: [
                    (0, i.jsx)(nG.D, {
                        variant: "heading-sm/medium",
                        color: "text-strong",
                        children: eV.intl.string(eV.t.HGnLLT),
                    }),
                    (0, i.jsx)(eJ.E, {
                        variant: "body-sm/normal",
                        color: "text-default",
                        children: eV.intl.string(eV.t["/X1ny6"]),
                    }),
                ],
            }),
            (t || null != u) &&
                (0, i.jsxs)(oR.e, {
                    size: "sm",
                    children: [
                        t &&
                            (0, i.jsx)(nF.$, {
                                variant: "primary",
                                size: "sm",
                                icon: nn.ShopIcon,
                                text: eV.intl.string(eV.t.ZbS4QB),
                                onClick: r,
                            }),
                        u,
                    ],
                }),
        ],
    });
}
function uQ(e) {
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
        m = (0, a.bG)([en.A], () => en.A.getWishlistSettings(r.id, g)),
        { trackUserProfileWishlistAction: f } = (0, ee.NJ)(),
        p = !1 === r.nsfwAllowed,
        [h, x] = l.useState(!0);
    l.useEffect(() => {
        m?.visibility != null && x(m.visibility === d4.a.PUBLIC);
    }, [m?.visibility]);
    let A = l.useCallback(
            (e) => {
                let { wishlistId: t, action: n, productLines: i } = e;
                null != t && f({ wishlistId: t, action: n, productLines: i });
            },
            [f],
        ),
        I = (0, ur.A)({ wishlistId: g, onAction: A, productLines: null != s ? (0, ul.y9)(s) : null }),
        v = l.useCallback(() => {
            if (null == g) return;
            let e = h ? d4.a.PRIVATE : d4.a.PUBLIC;
            (x(!h),
                un.A.updateWishlistVisibility(g, e),
                f({
                    wishlistId: g,
                    action: h ? tl.Mq.WISHLIST_TOGGLE_PRIVATE : tl.Mq.WISHLIST_TOGGLE_PUBLIC,
                    productLines: null != s ? (0, ul.y9)(s) : void 0,
                }));
        }, [g, h, f, s]);
    return (0, i.jsxs)(i.Fragment, {
        children: [
            !h &&
                (0, i.jsxs)("div", {
                    className: uq.lm,
                    children: [
                        (0, i.jsx)(d3.EyeSlashIcon, { size: "custom", width: 16, height: 16 }),
                        (0, i.jsx)(eJ.E, {
                            variant: "body-xs/normal",
                            color: "text-subtle",
                            children: eV.intl.string(eV.t.RX7D9h),
                        }),
                    ],
                }),
            h &&
                p &&
                (0, i.jsxs)("div", {
                    className: uq.lm,
                    children: [
                        (0, i.jsx)(aF.CircleInformationIcon, { size: "custom", width: 16, height: 16 }),
                        (0, i.jsx)(eJ.E, {
                            variant: "body-xs/normal",
                            color: "text-subtle",
                            children: eV.intl.string(eV.t.d78ChW),
                        }),
                    ],
                }),
            (0, i.jsxs)("div", {
                ref: I,
                className: uq.U1,
                children: [
                    (0, i.jsx)(eJ.E, {
                        variant: "body-xs/semibold",
                        color: "text-subtle",
                        children: eV.intl.format(eV.t.r6Y1Lg, { count: s.items.length }),
                    }),
                    t
                        ? (0, i.jsx)(uZ, {
                              showEditingControls: n,
                              socialLayerStorefrontApplicationIds: o,
                              isWishlistPublic: h,
                              handleOpenShop: d,
                              handleOpenGameShop: u,
                              handleAddNitroToWishlist: c,
                              handleToggleWishlistVisibility: v,
                          })
                        : (0, i.jsx)(uX, {
                              socialLayerStorefrontApplicationIds: o,
                              handleOpenShop: d,
                              handleOpenGameShop: u,
                          }),
                ],
            }),
        ],
    });
}
function u0(e) {
    let { profileOwner: t, guildId: n } = e,
        r = l.useRef(null);
    (0, oE.i)({ containerRef: r, itemType: "WISHLIST_ITEM" });
    let { wishlistId: o, currentUser: d } = (0, a.cf)([en.A, C.default], () => ({
            wishlistId: en.A.getFirstWishlistId(t.id),
            currentUser: C.default.getCurrentUser(),
        })),
        { analyticsLocations: u } = (0, b.Ay)(),
        c = (function (e) {
            let { ownerId: t, wishlistId: n, isVisible: i = !0 } = e,
                r = (0, a.bG)(
                    [en.A],
                    () => (null != t ? en.A.getProfileReadStateSectionAckedAt(t, oS.o.WISHLIST) : null),
                    [t],
                ),
                [s, o] = l.useState(void 0);
            (i || void 0 === s || o(void 0), i && null != t && void 0 === s && o(r));
            let d = (0, a.bG)([sN.A, en.A], () => null != t && (0, oN.Yf)(t, n), [t, n]),
                u = void 0 !== s;
            return (
                l.useEffect(() => {
                    i && u && d && null != t && (0, oN.UR)(t);
                }, [i, u, d, t]),
                s
            );
        })({ ownerId: t.id, wishlistId: o }),
        g = oT(t.id),
        { wishlist: m, wasFetched: f, error: p } = (0, Y.fw)({ wishlistId: o, userId: t.id }),
        [h, x] = l.useState(!1);
    (f && !h && x(!0), (0, ui.A)(m));
    let A = (function (e) {
            let { wishlist: t, profileOwner: n, currentUser: i } = e,
                r = n.id === i?.id,
                s = l.useMemo(() => (t?.userId != null ? [t.userId] : []), [t]),
                o = (0, a.bG)([d5.A], () => d5.A.getDetectableIdsToApplicationIds()),
                d = l.useMemo(() => {
                    let e = [];
                    for (let n of t?.items ?? [])
                        (0, d9.$)(n) && null != o[n.sku.applicationId] && e.push(n.sku.applicationId);
                    return e;
                }, [t, o]),
                u = (0, ue.w)({ userIds: s }),
                c = (0, ue.mn)({ userIds: s }),
                g = (0, ue.tR)(s),
                m = (0, ue.rY)(),
                f = (0, ue.qx)(),
                p = (0, ue.px)();
            return l.useMemo(
                () => (0, r5.uniq)([...d, ...u, ...c, ...g, ...(r ? [...m, ...f, ...p] : [])].filter(em.Vq)),
                [d, u, c, g, m, f, p, r],
            );
        })({ wishlist: m, profileOwner: t, currentUser: d }),
        I = (0, d2.A)(() => (0, d6.A)()),
        v = l.useCallback(() => {
            (0, ni.Cz)({ analyticsLocations: u, analyticsSource: j.A.USER_PROFILE_WISHLIST });
        }, [u]),
        y = l.useCallback((e) => {
            (0, ut.G)({ applicationId: e });
        }, []),
        E = l.useCallback((e) => {
            ((0, lc.M)(), (0, ut.default)({ applicationId: e }));
        }, []),
        { handleToggle: S } = (0, o7.c)({
            userId: d?.id,
            skuId: lp.pe.TIER_2,
            nuxGraphic: d7.g,
            onNuxShow: d8.D,
            location: j.A.USER_PROFILE_WISHLIST,
        });
    if (null == d || null != p) return null;
    let N = null == m || 0 === m.items.length;
    return (0, i.jsxs)(s1, {
        scrollerRef: r,
        className: s()({ [uq.XG]: !N }),
        fade: !0,
        children: [
            N
                ? (0, i.jsx)(uJ, {
                      showEditingControls: g,
                      socialLayerStorefrontApplicationIds: A,
                      handleOpenShop: v,
                      handleOpenGameShop: E,
                      handleOpenGameShopMouseDown: y,
                  })
                : (0, i.jsxs)(i.Fragment, {
                      children: [
                          (0, i.jsx)(dk, { scrollerRef: r }),
                          (0, i.jsx)(uQ, {
                              isOwner: d?.id === t.id,
                              showEditingControls: g,
                              profileOwner: t,
                              wishlist: m,
                              socialLayerStorefrontApplicationIds: A,
                              handleOpenShop: v,
                              handleOpenGameShop: E,
                              handleAddNitroToWishlist: (0, ul.C3)(m, lp.pe.TIER_2) ? void 0 : S,
                          }),
                          (0, i.jsx)(ux, {
                              items: m.items,
                              profileOwner: t,
                              guildId: n,
                              showEditingControls: g,
                              ackedAt: c,
                          }),
                      ],
                  }),
            g &&
                (0, i.jsx)(uF, {
                    user: t,
                    guildId: n,
                    wishlist: m,
                    hasFetchedWishlist: h,
                    analyticsLocations: u,
                    impressionSessionId: I,
                    className: N ? uq._E : uq.HZ,
                }),
        ],
    });
}
function u1(e) {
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
    return l === tl.RP.ACTIVITY
        ? (0, i.jsx)(s4, { user: t, currentUser: n, displayProfile: r, guildId: s, channelId: a, onClose: d })
        : l === tl.RP.MUTUAL_FRIENDS
          ? (0, i.jsx)(aO, { user: t, guildId: s, channelId: a, onClose: d })
          : l === tl.RP.MUTUAL_GUILDS
            ? (0, i.jsx)(aU, { user: t, onClose: d })
            : l === tl.RP.WIDGETS
              ? (0, i.jsx)(d1, { user: t, guildId: s, channelId: a, modalKey: o })
              : l === tl.RP.WISHLIST
                ? (0, i.jsx)(u0, { profileOwner: t, guildId: s })
                : l === tl.RP.BOT_COMMANDS
                  ? (0, i.jsx)(al, { user: t, guildId: s, onClose: d })
                  : l === tl.RP.BOT_DATA_ACCESS
                    ? (0, i.jsx)(au, { user: t })
                    : null;
}
function u6(e) {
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
        { trackUserProfileAction: h } = (0, ee.NJ)(),
        { shouldLogWidgetExposure: x } = (0, sS.A)(t),
        { primaryColor: A } = (0, sL.E)(),
        I = null != A ? "neutral" : "primary",
        [v, j] = l.useState(() => (u.find((e) => e.section === g) ?? u[0]).section),
        b = (function (e) {
            let { user: t, currentUser: n, displayProfile: i, guildId: l, items: r } = e,
                {
                    isFetching: s,
                    isCurrentUser: o,
                    hasCurrentActivity: d,
                    hasRecentActivity: u,
                } = s_({ user: t, currentUser: n, displayProfile: i, guildId: l }),
                c = (0, a.bG)(
                    [en.A, sN.A],
                    () => {
                        if (null == en.A.getUserProfile(t.id) || en.A.isFetchingProfile(t.id, l)) return !0;
                        let e = en.A.getFirstWishlistId(t.id);
                        if (null == e) return !1;
                        let n = sN.A.getStatus(e);
                        if ("not_loaded" === n || "fetching" === n) return !0;
                        let i = en.A.getWishlistSettings(t.id, e)?.updated_at;
                        return "success" === n && null != i && sN.A.getUpdatedAt(e) !== i;
                    },
                    [t.id, l],
                );
            return (
                !o &&
                (c || s
                    ? null
                    : !r.some((e) => e.section === tl.RP.WIDGETS) &&
                      r.some((e) => e.section === tl.RP.WISHLIST) &&
                      !d &&
                      !u)
            );
        })({ user: t, currentUser: n, displayProfile: r, guildId: s, items: u }),
        [y, C] = l.useState(!1);
    !y && null != b && (C(!0), null == g && b && j(tl.RP.WISHLIST));
    let E = u.find((e) => e.section === v) ?? u[0];
    E.section !== v && j(E.section);
    let S = u.filter((e) => !0 === e.showNewContentDot && e.section !== E.section).map((e) => e.section),
        N = S.length > 0,
        k = l.useRef(!1);
    return (
        l.useEffect(() => {
            N && !k.current && ((k.current = !0), h({ action: "VIEW_NEW_CONTENT_TAB_BADGE" }));
        }, [N, h]),
        (0, i.jsxs)("div", {
            className: s0.kL,
            children: [
                x && (0, i.jsx)(sE.EY, { location: "UserProfileModalV2Tabs" }),
                (0, i.jsx)(c.Ip, {
                    orientation: "horizontal",
                    className: s0.gU,
                    fade: !0,
                    scrollbarGutter: !1,
                    children: (0, i.jsx)(sy.V, {
                        type: "top",
                        look: "custom",
                        selectedItem: E.section,
                        onItemSelect: function (e) {
                            rZ.A.hasUnsavedChanges() && E.section === tl.RP.WIDGETS
                                ? (0, n1.VQ)()
                                : (h({ action: "PRESS_SECTION", section: e }), j(e), C(!0));
                        },
                        children: u.map((e) => {
                            let t = S.includes(e.section);
                            return (0, i.jsxs)(
                                sy.V.Item,
                                {
                                    className: s0.YU,
                                    id: e.section,
                                    "aria-label": t
                                        ? eV.intl.formatToPlainString(eV.t.c4JwHL, { tabName: e.text })
                                        : e.text,
                                    children: [e.text, t && (0, i.jsx)(sC.N, { variant: I, className: s0.Pf })],
                                },
                                e.section,
                            );
                        }),
                    }),
                }),
                (0, i.jsx)(sy.V.Panel, {
                    id: E.section,
                    "aria-label": E.text,
                    className: s0.NM,
                    children: (0, i.jsx)(f.F, {
                        component: (0, i.jsx)(m.A, { children: (0, i.jsx)(f.H, { children: E.text }) }),
                        children: (0, i.jsx)(u1, {
                            user: t,
                            currentUser: n,
                            displayProfile: r,
                            guildId: s,
                            channelId: o,
                            modalKey: d,
                            section: E.section,
                            onClose: p,
                        }),
                    }),
                }),
            ],
        })
    );
}
var u4 = n(933832);
let u3 = {
        [tl.jM.WIDGET_ADDED]: {
            message: eV.intl.string(eV.t.fFP1Uy),
            icon: (0, i.jsx)(u4.CheckmarkLargeIcon, { size: "sm", color: h.A.colors.STATUS_POSITIVE.css }),
        },
        [tl.jM.WIDGET_REMOVED]: {
            message: eV.intl.string(eV.t.zzsK7h),
            icon: (0, i.jsx)(u4.CheckmarkLargeIcon, { size: "sm", color: h.A.colors.STATUS_POSITIVE.css }),
        },
        [tl.jM.PROFILE_SAVE_GENERIC_FAILURE]: {
            message: eV.intl.string(eV.t["84MExs"]),
            icon: (0, i.jsx)(aB.XLargeIcon, { size: "sm", color: h.A.colors.ICON_FEEDBACK_CRITICAL }),
            type: "failure",
        },
        [tl.jM.SOMETHING_WENT_WRONG]: {
            message: eV.intl.string(eV.t.F8FvUy),
            icon: (0, i.jsx)(aB.XLargeIcon, { size: "sm", color: h.A.colors.ICON_FEEDBACK_CRITICAL }),
            type: "failure",
        },
    },
    u2 = (e) => {
        let { className: t } = e,
            n = (0, r4.fu)(),
            r = (0, a.bG)([tk.Ay], () => tk.Ay.useReducedMotion),
            [s, o] = l.useState(!1),
            [d, c] = l.useState(null);
        l.useEffect(() => {
            null !== n ? (o(!0), c(u3[n]), nZ.O.announce(u3[n].message)) : o(!1);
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
            l.useEffect(() => () => (0, r4.XA)(null), []),
            l.useEffect(() => {
                if (s) {
                    let e = setTimeout(() => {
                        (0, r4.XA)(null);
                    }, 2e3);
                    return () => clearTimeout(e);
                }
            }, [s]),
            (0, i.jsx)(i.Fragment, {
                children: g(
                    (e, n) =>
                        n &&
                        null !== d &&
                        (0, i.jsx)(rg.animated.div, { className: t, style: e, children: (0, i.jsx)(sh, { ...d }) }),
                ),
            })
        );
    };
var u8 = n(465829),
    u7 = n(826673),
    u9 = n(73392),
    u5 = n(997394);
function ce(e) {
    return null == e || "" === e ? void 0 : e;
}
function ct(e) {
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
        j = Q.Ay.canUsePremiumProfileCustomization(p),
        { canChangeDisplayName: y, permissionsLoaded: E } = (0, a.cf)([te.A, q.A], () => {
            if (!I || null == v) return { canChangeDisplayName: !0, permissionsLoaded: !0 };
            let e = q.A.getGuild(v);
            return null == e
                ? { canChangeDisplayName: !1, permissionsLoaded: !1 }
                : {
                      canChangeDisplayName: te.A.can(P.xBc.CHANGE_NICKNAME, e) || te.A.can(P.xBc.MANAGE_NICKNAMES, e),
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
        (o = (0, a.bG)([K.Ay], () => (null != t ? (K.Ay.getMember(t, p.id)?.nick ?? null) : null))),
        (d = (0, a.bG)([eC.A], () => eC.A.getPendingChanges(null).pendingGlobalName)),
        (u = (0, a.bG)([eC.A], () => eC.A.getPendingChanges(t).pendingNickname)),
        (m = (g = void 0 !== (c = n ? u : d) ? c : n ? o : r) ?? ""),
        (f = n ? (ce(r) ?? p.username) : p.username),
        {
            value: m,
            previewValue: ce(g) ?? f,
            fallbackDisplayName: f,
            onCommit: l.useCallback(
                (e) => {
                    n ? (0, tE.p)({ nickname: e.trim(), guildId: t ?? void 0 }) : (0, tE.p)({ globalName: e.trim() });
                },
                [n, t],
            ),
        }),
        R = (0, a.bG)([eC.A], () => eC.A.getErrors(v ?? null)),
        _ = (0, tC.EC)(v ?? null),
        L = I ? R.nick?.[0] : R.global_name?.[0],
        w = _?.nick?.[0],
        D = (0, a.bG)([eC.A], () => eC.A.getPendingChanges(v).pendingDisplayNameStyles),
        M = (0, nV.A)({ userId: p.id, guildId: v, pendingDisplayNameStyles: D }),
        G = (0, u9.a)({ displayNameStyles: M, compensateForSafari: !1 }),
        U = eV.intl.string(I ? eV.t.mq6Cg9 : eV.t.XuZU7A),
        F = I ? eV.intl.string(eV.t.YcDKr8) : p.username,
        W = l.useRef(null),
        B = l.useCallback(
            (e) => {
                (e.stopPropagation(),
                    (0, u7.Dr)(eR.M.DISPLAY_NAME_STYLES_FLYWHEEL_NEW_BADGE_PROFILE_PAGE, {
                        dismissAction: eH.i.INDIRECT_ACTION,
                    }),
                    (0, ig.L)({ analyticsLocations: A, guildId: v, stackingBehavior: "stack", returnRef: W }));
            },
            [A, v],
        ),
        H = {
            icon: nk.PaintbrushThinIcon,
            tooltip: eV.intl.string(eV.t.lqKKI2),
            "aria-label": eV.intl.string(eV.t["Wkg/CF"]),
            "aria-haspopup": "dialog",
            onClick: B,
            buttonRef: W,
        },
        V = S
            ? (0, i.jsx)("span", {
                  className: u5.Cs,
                  children: (0, i.jsx)(tW.LockIcon, { size: "refresh_sm", color: h.A.colors.ICON_SUBTLE }),
              })
            : null;
    return (0, i.jsx)("div", {
        className: tP.kL,
        children: (0, i.jsx)(eJ.E, {
            variant: u8.gU.lg,
            color: "none",
            className: G,
            children: (0, i.jsx)(so.w, {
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
                    return (0, i.jsx)(u8.c$, {
                        user: p,
                        guildId: v,
                        displayName: n ? (ce(e) ?? T) : k,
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
                helperText: S ? eV.intl.string(eV.t.gzjxQi) : w,
                disabled: !y,
            }),
        }),
    });
}
var cn = n(405691);
function ci(e) {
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
        (r = (0, a.bG)([eC.A], () => eC.A.getPendingChanges(t).pendingPronouns)),
        (o = n ? u?._guildMemberProfile?.pronouns : u?.pronouns),
        (d = u?.getPreviewPronouns(r) ?? void 0),
        {
            value: r ?? o ?? "",
            previewValue: d,
            onCommit: l.useCallback(
                (e) => {
                    (0, tE.p)({ pronouns: e, guildId: u?.guildId ?? void 0 });
                },
                [u?.guildId],
            ),
        }),
        f = u?.guildId != null,
        p = null != g && g.length > 0,
        h = eV.intl.string(f ? eV.t.AXiE0i : eV.t["76Aqhl"]);
    return (0, i.jsx)("div", {
        className: s()(tP.kL, tP.oE, cn.k),
        children: (0, i.jsx)(so.w, {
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
            preview: p ? (0, i.jsx)(u8.n2, { pronouns: g }) : null,
            label: eV.intl.string(eV.t["rniRE+"]),
            placeholder: h,
            maxLength: 40,
            spellCheck: !1,
        }),
    });
}
var cl = n(873200),
    cr = n(305866),
    cs = n(145497),
    ca = n(572034),
    co = n(685073),
    cd = n(2967),
    cu = n(318785),
    cc = n(534400),
    cg = n(152313),
    cm = n(830543),
    cf = n(415916),
    cp = n(743981),
    ch = n(295930),
    cx = n(594615);
let cA = "no-server-tag";
function cI(e) {
    let { buttonRef: t, guildId: n, guildTag: l, guildBadge: r, ...a } = e,
        o = null == l || null == n;
    return (0, i.jsx)(to.D, {
        innerRef: t,
        className: s()(ch.qJ, { [ch.wK]: o }),
        "aria-label": o ? eV.intl.string(eV.t.Pdd1nd) : eV.intl.formatToPlainString(eV.t.R1AXap, { tag: l }),
        "aria-haspopup": "dialog",
        ...a,
        children: (0, i.jsxs)(eJ.E, {
            variant: "body-xs/normal",
            color: o ? "input-placeholder-text-default" : "text-default",
            className: ch.W3,
            tag: "span",
            children: [
                o
                    ? eV.intl.string(eV.t.Pdd1nd)
                    : (0, i.jsxs)(i.Fragment, {
                          children: [
                              (0, i.jsx)(
                                  cc.Z9,
                                  {
                                      src: (0, co.gC)(n, r, cp.Sl.SIZE_14),
                                      size: cp.Sl.SIZE_14,
                                      className: ch.Ap,
                                      "aria-hidden": !0,
                                  },
                                  (0, co.gC)(n, r, cp.Sl.SIZE_14) ?? n,
                              ),
                              l,
                          ],
                      }),
                (0, i.jsx)(lw.ChevronSmallDownIcon, { size: "xs", color: "currentColor", className: ch.u4 }),
            ],
        }),
    });
}
let cv = "UserProfileModalV2GuildTagSelect";
function cj() {
    let e = l.useRef(null),
        t = l.useId(),
        n = (0, cu.b)(),
        { creatableGuilds: r, isUpsellVisible: o } = (0, cd.Z)(cv),
        d = l.useMemo(() => new Map(n.map((e) => [e.id, e])), [n]),
        u = (0, a.cf)([C.default], () => {
            let e = C.default.getCurrentUser();
            return (0, co.Zo)(e?.primaryGuild);
        }),
        c = u.guildId ?? null,
        g = (0, a.bG)([eC.A], () => eC.A.getPendingChanges(null).pendingPrimaryGuildId),
        m = void 0 !== g ? g : c,
        f = null != m ? (d.get(m) ?? null) : null,
        p = null == f && m === c,
        h = f?.profile?.tag ?? (p ? (u.tag ?? null) : null),
        x = f?.profile?.badge ?? (p ? u.badge : void 0),
        A = l.useCallback(
            (e) =>
                e.id === cA
                    ? (0, i.jsx)("div", {
                          className: cx.uN,
                          children: (0, i.jsx)(eJ.E, {
                              variant: "body-md/normal",
                              color: "input-placeholder-text-default",
                              className: ch.ve,
                              children: e.label,
                          }),
                      })
                    : (0, i.jsx)(lz.c, { ...e }),
            [],
        ),
        I = l.useMemo(
            () => [
                { id: cA, label: eV.intl.string(eV.t.VxdWWH), value: cA },
                ...n.flatMap((e) => {
                    let t = e.profile?.tag;
                    if (null == t) return [];
                    let n = e.profile?.badge ?? void 0;
                    return [
                        {
                            id: e.id,
                            label: e.name,
                            value: e.id,
                            leading: (0, i.jsx)(cs.j, {
                                guildId: e.id,
                                guildName: e.name,
                                guildIcon: e.icon,
                                iconSize: 20,
                                animate: !1,
                            }),
                            trailing: (0, i.jsx)(cc.o9, { guildId: e.id, guildTag: t, guildBadge: n }),
                        },
                    ];
                }),
            ],
            [n],
        ),
        v = 0 === n.length && null == c;
    if (v && !o) return null;
    function b(e) {
        ((0, ca.K)(cv, (0, cf.df)(!0)),
            e(),
            (0, cf.Ay)(!0, () => {
                ((0, lc.M)(), (0, cm.default)(), (0, cg.A)(r, j.A.USER_PROFILE_GUILD_TAG_CREATE_UPSELL));
            }));
    }
    let y = (0, i.jsx)(cl.a3, {
        label: eV.intl.string(eV.t["5h0QOP"]),
        hideLabel: !0,
        placeholder: eV.intl.string(eV.t["5h0QOP"]),
        autoFocus: !0,
    });
    return (0, i.jsx)(n7.Y, {
        targetElementRef: e,
        position: "bottom",
        renderPopout: (e) => {
            let { closePopout: n } = e;
            return (0, i.jsx)(cr.l, {
                className: s()(ch.yt, { [ch.R4]: o && !v, [ch.Lo]: v }),
                "aria-label": eV.intl.string(eV.t.Fo0g9x),
                "aria-describedby": v ? t : void 0,
                children: v
                    ? (0, i.jsxs)("div", {
                          className: ch.p$,
                          children: [
                              (0, i.jsx)(eJ.E, {
                                  id: t,
                                  variant: "body-sm/normal",
                                  color: "text-muted",
                                  children: eV.intl.string(eV.t["NV+MBV"]),
                              }),
                              (0, i.jsx)(nF.$, {
                                  text: eV.intl.string(eV.t["65zBhE"]),
                                  variant: "secondary",
                                  onClick: () => b(n),
                              }),
                          ],
                      })
                    : (0, i.jsxs)(cl.iS, {
                          selectionMode: "single",
                          options: I,
                          onSelectionChange: (e) => {
                              ((0, tE.p)({ primaryGuildId: e === cA ? null : e }), n());
                          },
                          children: [
                              o
                                  ? (0, i.jsxs)("div", {
                                        className: ch.wx,
                                        children: [
                                            y,
                                            (0, i.jsx)(nF.$, {
                                                text: eV.intl.string(eV.t.CumH4u),
                                                variant: "secondary",
                                                onClick: () => b(n),
                                            }),
                                        ],
                                    })
                                  : y,
                              (0, i.jsx)(cl.X2, { renderListItem: A }),
                          ],
                      }),
            });
        },
        children: (t) => (0, i.jsx)(cI, { buttonRef: e, guildId: m, guildTag: h, guildBadge: x, ...t }),
    });
}
var cb = n(956495);
function cy(e) {
    let { displayProfile: t, nickname: n, displayNameStylesOverride: l, ...r } = e;
    return (0, i.jsx)(u8.Ay, {
        ...r,
        guildId: t?.guildId ?? void 0,
        displayName: n,
        displayNameSize: "lg",
        pronouns: t?.pronouns,
        pendingDisplayNameStyles: l,
    });
}
function cC(e) {
    let t = (0, a.bG)([eC.A], () => eC.A.getTryItOutChanges().tryItOutDisplayNameStyles);
    return (0, i.jsx)(cy, { ...e, displayNameStylesOverride: t });
}
function cE(e) {
    let { user: t, displayProfile: n, trailing: l } = e,
        r = t.isProvisional
            ? null
            : (0, i.jsx)(ap.A, {
                  user: t,
                  forceUsername: !0,
                  className: cb.a1,
                  usernameClass: cb.eb,
                  discriminatorClass: cb.sw,
                  hideBotTag: !0,
              });
    return (0, i.jsxs)("div", {
        children: [
            (0, i.jsx)(ct, { displayProfile: n, user: t }),
            (0, i.jsxs)("div", {
                className: s()(cb.AK, cb.j6),
                children: [r, (0, i.jsx)(u8.Ce, {}), (0, i.jsx)(ci, { displayProfile: n }), (0, i.jsx)(cj, {}), l],
            }),
        ],
    });
}
function cS(e) {
    let { editingMode: t, ...n } = e;
    switch (t) {
        case "read-only":
            return (0, i.jsx)(cy, { ...n });
        case "try-it-out":
            return (0, i.jsx)(cC, { ...n });
        case "edit":
            return (0, i.jsx)(cE, { ...n });
        default:
            return (0, em.xb)(t);
    }
}
var cN = n(22231),
    ck = n(601255),
    cP = n(562819),
    cT = n(339984),
    cO = n(329801),
    cR = n(884362);
let c_ = aC.Ay.getEnableHardwareAcceleration() ? am.Js : am.eu;
function cL(e) {
    Promise.resolve().then(() => requestAnimationFrame(e));
}
function cw(e) {
    let { onMenuClose: t, items: n, ...l } = e;
    return (0, i.jsx)(uB.W, {
        ...l,
        "data-menu-migrated": !0,
        navId: "avatar-edit-context",
        onClose: t,
        onSelect: t,
        "aria-label": eV.intl.string(eV.t.YAgq3W),
        children: (0, i.jsx)(tJ.rX, { children: n }),
    });
}
function cD(e) {
    let { user: t, guildId: n } = e,
        { avatarProps: r, eventHandlers: o } = (0, eq.V)(e),
        [d, u] = l.useState(!1),
        c = l.useRef(null),
        g = l.useRef(null),
        m = l.useCallback(() => u(!1), []),
        f = (function (e) {
            let { user: t, guildId: n, onClose: r, returnRef: s } = e,
                { newestAnalyticsLocation: o, analyticsLocations: d } = (0, b.Ay)(),
                u = null != n,
                c = (0, a.bG)([K.Ay], () => (null != n ? K.Ay.getMember(n, t.id) : null)),
                g = (0, a.bG)([eC.A], () => eC.A.getPendingChanges(n ?? void 0).pendingAvatar),
                m = u ? c?.avatar : t.avatar,
                f = (0, eb.z5)(g, m),
                p = u && null != t.avatar,
                h = Q.Ay.canUsePremiumProfileCustomization(t),
                x = h || null == n,
                A = h || null == n,
                I = (0, a.bG)([q.A], () => (null != n ? q.A.getGuild(n) : null)),
                v = (0, eb.a4)({ user: t }),
                j = (0, eb.a4)({ user: t, guildId: n ?? void 0 }),
                { pendingAvatarDecoration: y } = (0, eb.CP)(n ?? void 0),
                C = void 0 !== y,
                E = null != (0, ck.A)(C ? y : j) && (C ? null != y : null != j),
                S = u && null != v,
                N = l.useCallback(() => {
                    (r(),
                        cL(() =>
                            (0, nq.XD)({
                                uploadType: cT.HL.AVATAR,
                                analyticsSource: o,
                                guildId: n ?? void 0,
                                stackingBehavior: "stack",
                                returnRef: s,
                            }),
                        ));
                }, [r, o, n, s]),
                k = l.useCallback(() => {
                    (r(),
                        cL(() =>
                            (0, cP.L)({
                                analyticsLocations: d,
                                guild: I ?? void 0,
                                stackingBehavior: "stack",
                                returnRef: s,
                            }),
                        ));
                }, [r, d, I, s]),
                P = l.useCallback(() => {
                    (r(),
                        (0, nq.rM)(null, m, (e) => (0, tE.p)({ guildId: n ?? void 0, avatar: e })),
                        (0, eb.WU)(p ? "reset" : "remove"));
                }, [r, n, m, p]),
                T = l.useCallback(() => {
                    (r(), (0, tE.p)({ guildId: n ?? void 0, avatarDecoration: null }));
                }, [r, n]);
            return l.useMemo(() => {
                let e = [];
                return (
                    x &&
                        e.push(
                            (0, i.jsx)(
                                tJ.Dr,
                                { id: "change-avatar", label: eV.intl.string(eV.t["4OynCD"]), action: N },
                                "change-avatar",
                            ),
                        ),
                    A &&
                        e.push(
                            (0, i.jsx)(
                                tJ.Dr,
                                { id: "change-decoration", label: eV.intl.string(eV.t.HykynS), action: k },
                                "change-decoration",
                            ),
                        ),
                    x &&
                        f &&
                        e.push(
                            p
                                ? (0, i.jsx)(
                                      tJ.Dr,
                                      {
                                          id: "reset-avatar",
                                          color: "danger",
                                          label: eV.intl.string(eV.t.TDjKDm),
                                          action: P,
                                      },
                                      "reset-avatar",
                                  )
                                : (0, i.jsx)(
                                      tJ.Dr,
                                      {
                                          id: "remove-avatar",
                                          color: "danger",
                                          label: eV.intl.string(eV.t.twB3fz),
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
                                          label: eV.intl.string(eV.t["2u5yu0"]),
                                          action: T,
                                      },
                                      "reset-decoration",
                                  )
                                : (0, i.jsx)(
                                      tJ.Dr,
                                      {
                                          id: "remove-decoration",
                                          color: "danger",
                                          label: eV.intl.string(eV.t["9rx5GO"]),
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
        ? (0, i.jsx)(eq.A, { ...e })
        : (0, i.jsxs)("div", {
              ...o,
              className: s()(cO.my, cO.vk, cR.kL, { [cR.MO]: d }),
              onMouseDown: (e) => {
                  c.current?.contains(e.target) || u(!0);
              },
              children: [
                  (0, i.jsx)(c_, { ...r, imageClassName: s()(cO.Lw, cR.HU) }),
                  (0, i.jsx)(n7.Y, {
                      targetElementRef: c,
                      shouldShow: d,
                      animation: n7.Y.Animation.NONE,
                      position: "right",
                      align: "top",
                      onRequestClose: m,
                      renderPopout: (e) => (0, i.jsx)(cw, { ...e, items: f, onMenuClose: m }),
                      children: (e) =>
                          (0, i.jsx)("div", {
                              ref: c,
                              className: cR.r9,
                              children: (0, i.jsx)(nP.K, {
                                  ...e,
                                  buttonRef: g,
                                  variant: "overlay-secondary",
                                  size: "sm",
                                  icon: cN.PencilIcon,
                                  "aria-label": eV.intl.string(eV.t.YAgq3W),
                                  onClick: (e) => {
                                      (e.stopPropagation(), u((e) => !e));
                                  },
                              }),
                          }),
                  }),
              ],
          });
}
var cM = n(514905);
function cG(e) {
    let { onMenuClose: t, items: n, ...l } = e;
    return (0, i.jsx)(uB.W, {
        ...l,
        "data-menu-migrated": !0,
        navId: "banner-edit-context",
        onClose: t,
        onSelect: t,
        "aria-label": eV.intl.string(eV.t.FzU73A),
        children: (0, i.jsx)(tJ.rX, { children: n }),
    });
}
function cU(e) {
    let { user: t, guildId: n } = e,
        [r, o] = l.useState(!1),
        d = l.useRef(null),
        u = l.useRef(null),
        c = l.useCallback(() => o(!1), []),
        g = (function (e) {
            let { user: t, guildId: n, onClose: r, returnRef: s } = e,
                { newestAnalyticsLocation: o, analyticsLocations: d } = (0, b.Ay)(),
                u = (0, eb.N2)({ user: t, guildId: n ?? void 0 }),
                c = (0, eb.Xf)({ user: t, guildId: n ?? void 0 }),
                g = (0, eb.Xf)({ user: t, guildId: void 0 }),
                m = Q.Ay.canUsePremiumProfileCustomization(t),
                f = null == n,
                p = f || m,
                h = f || m,
                x = null != n,
                {
                    pendingBanner: A,
                    pendingProfileEffect: I,
                    pendingProfileFrame: v,
                } = (0, a.bG)([eC.A], () => eC.A.getPendingChanges(n ?? void 0)),
                j = (0, a.bG)([en.A], () =>
                    null != n ? en.A.getGuildMemberProfile(t.id, n)?.banner : en.A.getUserProfile(t.id)?.banner,
                ),
                y = (0, a.bG)([C.default], () => C.default.getCurrentUser()?.banner != null),
                E = (0, a.bG)([en.A], () => en.A.getUserProfile(t.id)?.profileEffect != null),
                S = (0, a.bG)([en.A], () => en.A.getUserProfile(t.id)?.profileFrame != null),
                N = (0, eb.Ac)(A, j),
                k = x && y,
                P = x && E,
                T = x && S,
                O = void 0 === I ? null != u : null != I,
                R = void 0 === v ? null != c : null != v,
                L = (0, eb.lw)({
                    pendingValue: v,
                    userValue: g,
                    guildValue: null != n ? c : void 0,
                    guildId: n ?? void 0,
                }),
                w = (0, _.A)(L?.skuId),
                D = l.useCallback(() => {
                    (r(),
                        (0, nq.XD)({
                            uploadType: cT.HL.BANNER,
                            analyticsSource: o,
                            guildId: n ?? void 0,
                            stackingBehavior: "stack",
                            returnRef: s,
                        }));
                }, [r, o, n, s]),
                M = l.useCallback(() => {
                    (r(),
                        (0, iL.W)({
                            analyticsLocations: d,
                            guild: null != n ? (q.A.getGuild(n) ?? void 0) : void 0,
                            initialSelectedEffect: u,
                            stackingBehavior: "stack",
                            returnRef: s,
                        }));
                }, [r, d, n, u, s]),
                G = l.useCallback(() => {
                    (r(), (0, nq.rM)(null, j, (e) => (0, tE.p)({ guildId: n ?? void 0, banner: e })));
                }, [r, n, j]),
                U = l.useCallback(() => {
                    (r(), (0, tE.p)({ guildId: n ?? void 0, profileEffect: null }));
                }, [r, n]),
                F = l.useCallback(() => {
                    (r(),
                        (0, i$.w)({
                            analyticsLocations: d,
                            guild: null != n ? (q.A.getGuild(n) ?? void 0) : void 0,
                            initialSelectedProfileFrame: w,
                            stackingBehavior: "stack",
                            returnRef: s,
                        }));
                }, [r, d, n, w, s]),
                W = l.useCallback(() => {
                    (r(), (0, tE.p)({ guildId: n ?? void 0, profileFrame: null }));
                }, [r, n]);
            return l.useMemo(() => {
                let e = [];
                return (
                    m &&
                        e.push(
                            (0, i.jsx)(
                                tJ.Dr,
                                { id: "change-banner", label: eV.intl.string(eV.t.N0bC3P), action: D },
                                "change-banner",
                            ),
                        ),
                    p &&
                        e.push(
                            (0, i.jsx)(
                                tJ.Dr,
                                { id: "change-effect", label: eV.intl.string(eV.t["/6nv6N"]), action: M },
                                "change-effect",
                            ),
                        ),
                    h &&
                        e.push(
                            (0, i.jsx)(
                                tJ.Dr,
                                { id: "change-frame", label: eV.intl.string(eV.t["oTSa/q"]), action: F },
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
                                          label: eV.intl.string(eV.t.jHlJNS),
                                          action: G,
                                      },
                                      "reset-banner",
                                  )
                                : (0, i.jsx)(
                                      tJ.Dr,
                                      {
                                          id: "remove-banner",
                                          color: "danger",
                                          label: eV.intl.string(eV.t.tT9n7D),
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
                                      tJ.Dr,
                                      {
                                          id: "reset-effect",
                                          color: "danger",
                                          label: eV.intl.string(eV.t.Lb7lu9),
                                          action: U,
                                      },
                                      "reset-effect",
                                  )
                                : (0, i.jsx)(
                                      tJ.Dr,
                                      {
                                          id: "remove-effect",
                                          color: "danger",
                                          label: eV.intl.string(eV.t.zUOlT6),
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
                                      tJ.Dr,
                                      {
                                          id: "reset-frame",
                                          color: "danger",
                                          label: eV.intl.string(eV.t.A0pzWn),
                                          action: W,
                                      },
                                      "reset-frame",
                                  )
                                : (0, i.jsx)(
                                      tJ.Dr,
                                      {
                                          id: "remove-frame",
                                          color: "danger",
                                          label: eV.intl.string(eV.t["8DfADq"]),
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
        ? (0, i.jsx)(eZ.A, { ...e })
        : (0, i.jsxs)("div", {
              className: s()(cM.kL, { [cM.MO]: r }),
              onMouseDown: (e) => {
                  d.current?.contains(e.target) || o(!0);
              },
              children: [
                  (0, i.jsx)(eZ.A, { ...e, className: cM.Pr }),
                  (0, i.jsx)(n7.Y, {
                      targetElementRef: d,
                      shouldShow: r,
                      animation: n7.Y.Animation.NONE,
                      position: "right",
                      align: "top",
                      onRequestClose: c,
                      renderPopout: (e) => (0, i.jsx)(cG, { ...e, items: g, onMenuClose: c }),
                      children: (e) =>
                          (0, i.jsx)("div", {
                              ref: d,
                              className: cM.r9,
                              children: (0, i.jsx)(nP.K, {
                                  ...e,
                                  buttonRef: u,
                                  variant: "overlay-secondary",
                                  size: "sm",
                                  icon: cN.PencilIcon,
                                  "aria-label": eV.intl.string(eV.t.FzU73A),
                                  onClick: (e) => {
                                      (e.stopPropagation(), o((e) => !e));
                                  },
                              }),
                          }),
                  }),
              ],
          });
}
var cF = n(419341),
    cW = n(776879),
    cB = n(167074),
    cH = n(343129),
    cV = n(837531),
    cz = n(186272),
    cY = n(447538);
let cK = (e) => e * (2 - e),
    cq = { "compact-sm": { avatarOffsetX: 16 }, "compact-xs": { avatarSize: d._3.SIZE_96, avatarOffsetX: 16 } };
function cX(e) {
    let { type: t, anchor: n } = e;
    return "staple" !== t || "bottom" !== n;
}
function cZ(e) {
    let { displayProfile: t, pendingBanner: n } = e;
    if ((0, eo.Nx)()) return null;
    let l = t?.getPreviewBanner(n, !1, 1024);
    return null == l
        ? null
        : (0, i.jsx)("div", { className: cY.backgroundImage, style: { backgroundImage: `url(${l})` } });
}
function c$(e) {
    let { displayProfile: t, profileEffectOverride: n, isHovering: r } = e,
        s = void 0 !== n ? n : t?.profileEffect,
        a = l.useSyncExternalStore(
            (e) => (iM.add(e), () => iM.delete(e)),
            () => iG,
        );
    return null == s ? null : (0, i.jsx)(O.A, { skuId: s.skuId, isHovering: r, restartKey: a });
}
function cJ(e) {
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
        U = "edit" === _,
        V = u.bot && !u.isNonUserBot(),
        Y = l.useRef(null),
        $ = l.useRef(null),
        Q = l.useRef(null);
    l.useEffect(() => {
        if (D) return () => y.A.setState({ isOpen: !1 });
    }, [D]);
    let { isHoveringOrFocusing: ee } = (0, F.A)(Y),
        [et, ei] = l.useState(),
        ea = l.useCallback((e) => {
            let t = e.contentRect.width;
            t <= 350 ? ei("compact-xs") : t <= 380 ? ei("compact-sm") : ei(void 0);
        }, []);
    (0, I.g)(Y, ea, [], { fireOnMount: !0 });
    let eo = null != et ? cq[et] : void 0,
        eh = l.useMemo(() => j ?? (0, W.A)(), [j]),
        { relationshipType: ex, originApplicationId: eA } = (0, a.cf)([X.A], () => ({
            relationshipType: X.A.getRelationshipType(u.id),
            originApplicationId: X.A.getOriginApplicationId(u.id),
        })),
        eI = (0, a.bG)([q.A, K.Ay], () => {
            if (!u.bot) return !1;
            let e = x?.guildId;
            return null == e || null == q.A.getGuild(e) || null == K.Ay.getMember(e, u.id);
        }),
        ev =
            ((t = u.id),
            (r = (0, el.bG)([es.default], () => es.default.locale)),
            (o = (0, el.bG)([X.A], () => (X.A.getRelationshipType(t) === P.eA$.FRIEND ? X.A.getSince(t) : null), [t])),
            (0, er.An)(o, r)),
        ej = (0, a.bG)([Z.A], () => Z.A.hidePersonalInformation),
        eb = (0, H.q)({ userId: u.id }),
        ey = (0, B.fi)(u.id),
        { appIdentities: eC, connections: eN } = (function (e) {
            let t,
                n,
                { filteredAppIdentities: i } = (0, eg.A)(e),
                r =
                    ((t = (0, ef.dq)({ forUserProfile: !0 })),
                    (n = (0, a.bG)([en.A], () => en.A.getUserProfile(e))),
                    (0, l.useMemo)(
                        () =>
                            n?.connectedAccounts == null
                                ? ep
                                : n.connectedAccounts.filter((e) => {
                                      let { type: n } = e,
                                          i = eu.A.get(n);
                                      return null != i && eu.A.isSupported(n) && t(i);
                                  }),
                        [n?.connectedAccounts, t],
                    )),
                s = l.useMemo(() => new Set(i?.map((e) => e.application_id) ?? []), [i]),
                o = (0, ec.A)([...s]).filter(em.Vq);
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
                            let t = eu.A.get(e.type);
                            return t?.migrationData == null || !s.has(t.migrationData.replacedBy);
                        }),
                    [r, s],
                ),
            };
        })(u.id),
        ek =
            ((n = u.id),
            (d = (0, a.bG)([en.A], () => en.A.getUserProfile(n))),
            (0, l.useMemo)(
                () => (d?.applicationRoleConnections == null ? ed : d.applicationRoleConnections),
                [d?.applicationRoleConnections],
            )),
        eP = eN.length > 0 || eC.length > 0,
        eT = ek.length > 0,
        eO = U ? cU : eZ.A,
        eR = x?.guildId ?? f,
        e_ = {
            user: u,
            displayProfile: x,
            guildId: f,
            channelId: h,
            avatarSize: eo?.avatarSize ?? eS.T[eE.d.MODAL_V2].avatarSize,
            avatarDecorationOverride: E,
            avatarOverride: S,
        },
        eL = l.useCallback(() => {
            (0, ts.A)({ user: u, guildId: eR, alt: A });
        }, [A, eR, u]);
    return (0, i.jsxs)("main", {
        className: s()(cY.profile, null != et && cY[et], V && M.f4),
        ref: Y,
        "aria-busy": L,
        children: [
            (0, i.jsxs)("div", {
                className: cY.profileHeader,
                children: [
                    (0, i.jsx)("div", {
                        className: cY.profileHeaderBannerContainer,
                        children: (0, i.jsx)(eO, {
                            user: u,
                            displayProfile: x,
                            guildId: f,
                            themeType: eE.d.MODAL_V2,
                            specOverrides: eo,
                            pendingBanner: N,
                            pendingAccentColor: k,
                        }),
                    }),
                    U
                        ? (0, i.jsx)(cD, { ...e_ })
                        : (0, i.jsx)(eq.A, {
                              ...e_,
                              onOpenAvatar: "read-only" === _ ? eL : void 0,
                              imageAnimatingClassName: "try-it-out" === _ && null == S ? lS.$T : void 0,
                          }),
                    (0, i.jsx)(e9.A, {
                        user: u,
                        guildId: f,
                        channelId: h,
                        themeType: eE.d.MODAL_V2,
                        hasEntered: v,
                        prompt: D ? eh : null,
                    }),
                ],
            }),
            (0, i.jsxs)(c.Ip, {
                fade: !0,
                className: cY.profileBody,
                children: [
                    (0, i.jsxs)("div", {
                        children: [
                            (0, i.jsx)(cS, {
                                user: u,
                                displayProfile: x,
                                nickname: A,
                                trailing: (0, i.jsx)(eX.A, {
                                    displayProfile: x,
                                    themeType: eE.d.MODAL_V2,
                                    onClose: b,
                                    showPendingBadgeEdits: D,
                                    popoutAnchorRef: v ? $ : void 0,
                                    containerRef: Q,
                                }),
                                onClose: b,
                                onCreateTag: C,
                                editingMode: _,
                            }),
                            (0, i.jsx)("div", { ref: $ }),
                            D &&
                                v &&
                                (0, i.jsxs)(i.Fragment, {
                                    children: [
                                        (0, i.jsx)(eK, { targetElementRef: Q }),
                                        (0, i.jsx)(ez, { targetElementRef: Q }),
                                    ],
                                }),
                        ],
                    }),
                    ex === P.eA$.PENDING_INCOMING &&
                        (0, i.jsx)(e7.A.Overlay, {
                            className: cY.profileOverlay,
                            children: (0, i.jsx)(e1.A, {
                                user: u,
                                applicationId: eA,
                                guildId: x?.guildId ?? void 0,
                                channelId: h,
                                className: cY.profileBanner,
                            }),
                        }),
                    ey.map((e) => {
                        let { applicationId: t } = e;
                        return (0, i.jsx)(
                            e7.A.Overlay,
                            {
                                className: cY.profileOverlay,
                                children: (0, i.jsx)(e1.A, {
                                    user: u,
                                    guildId: x?.guildId ?? void 0,
                                    channelId: h,
                                    isGameRelationship: !0,
                                    applicationId: t,
                                    className: cY.profileBanner,
                                }),
                            },
                            t,
                        );
                    }),
                    u.isProvisional &&
                        (0, i.jsx)(e7.A.Overlay, {
                            className: cY.profileOverlay,
                            children: (0, i.jsx)(ty, {
                                heading: eV.intl.string(eV.t.Iyka0U),
                                headingVariant: "body-md/semibold",
                                headingIcon: { icon: g.CircleErrorIcon, size: "xs" },
                                className: cY.profileBanner,
                                children: (0, i.jsx)(z.T, { userId: u.id, variant: "body-sm/normal" }),
                            }),
                        }),
                    (0, i.jsx)(e8.A, { user: u, className: cY.profileBanner }),
                    x?.private &&
                        (0, i.jsx)(e7.A.Overlay, {
                            className: cY.profileOverlay,
                            children: (0, i.jsx)(e2.A, { username: A }),
                        }),
                    (0, i.jsx)("div", {
                        className: cY.profileButtons,
                        children: (0, i.jsx)(nd, {
                            user: u,
                            currentUser: m,
                            guildId: f,
                            originGuildId: p,
                            channelId: h,
                            displayProfile: x,
                            relationshipType: ex,
                            onClose: b,
                        }),
                    }),
                    D && "try-it-out" !== _ && (0, i.jsx)(e$.A, { isPremiumUser: (0, J.ki)(m) }),
                    !ej && (0, i.jsx)(tU, { currentUser: m, displayProfile: x, canEditInPlace: U }),
                    V && (0, i.jsx)(G.A, { user: u, guildId: f }),
                    V && (0, i.jsx)(tY, { userId: u.id }),
                    eb.length > 0 &&
                        (0, i.jsx)(ty, {
                            heading: eV.intl.string(eV.t["Uv/eTx"]),
                            children: (0, i.jsx)(e0.A, { applicationIds: eb }),
                        }),
                    (0, i.jsx)(ty, {
                        heading: eV.intl.string(eI ? eV.t["A//N4k"] : eV.t.a6XYD9),
                        children: (0, i.jsx)(e4.A, { userId: u.id, guildId: x?.guildId, tooltipDelay: 300 }),
                    }),
                    null != ev &&
                        (0, i.jsx)(ty, {
                            heading: eV.intl.string(eV.t.wlTO8v),
                            children: (0, i.jsx)(eQ, { friendsSinceDate: ev }),
                        }),
                    x?.guildId != null &&
                        (0, i.jsx)(tr, {
                            userId: u.id,
                            guildId: x.guildId,
                            className: cY.profileRolesSection,
                            headingVariant: "body-xs/medium",
                            headingColor: "text-subtle",
                        }),
                    !ej &&
                        (U || eP) &&
                        (0, i.jsx)(ty, {
                            heading: eV.intl.string(eV.t["3fe7U5"]),
                            scrollTargetId: tl.bk.CONNECTIONS,
                            children: (0, i.jsx)(nN, {
                                applicationIdentities: eC,
                                connections: eN,
                                userId: u.id,
                                allowEditing: U,
                                className: cY.profileAppConnections,
                            }),
                        }),
                    !ej &&
                        eT &&
                        (0, i.jsx)(ty, {
                            heading: eV.intl.string(eV.t.PHjkRE),
                            scrollTargetId: tl.bk.APPS,
                            children: (0, i.jsx)(tA, {
                                applicationRoleConnections: ek,
                                onClose: b,
                                className: cY.profileAppConnections,
                            }),
                        }),
                    !u.isNonUserBot() && (0, i.jsx)(sm, { userId: u.id }),
                ],
            }),
            V && (0, i.jsx)(M.Ay, { user: u, guildId: f, onClose: b }),
            (0, i.jsx)(c$, { displayProfile: x, profileEffectOverride: T, isHovering: ee }),
            null != O && (0, i.jsx)(w.A, { frame: O, filterLayer: cX, fadeIn: R }),
        ],
    });
}
function cQ(e) {
    let { user: t, displayProfile: n, pendingThemeColors: l, forceShowPremium: r, children: s } = e,
        {
            theme: a,
            primaryColor: o,
            secondaryColor: d,
        } = (0, ea.A)({ user: t, displayProfile: n, pendingThemeColors: l, isPreview: r }),
        { profileThemeStyle: u, profileThemeClassName: c } = (0, ev.A)({
            theme: a,
            themeType: null,
            primaryColor: o,
            secondaryColor: d,
        });
    return (0, i.jsx)("div", { className: c, style: u, children: s });
}
function c0(e) {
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
            initialTabSection: M,
            initialScrollTarget: G,
            transitionState: F,
            customStatusPrompt: W,
            openedAt: B,
            onClose: H,
            sourceAnalyticsLocations: z = [],
            themeContainerClassName: X,
        } = e,
        J = r.id === d.id,
        el = l.useCallback(() => (0, cf.Ay)(J, H), [J, H]),
        er = l.useCallback(
            (e, t) => {
                (t((0, cf.df)(J)),
                    (0, cf.Ay)(J, () => {
                        (H(), e());
                    }));
            },
            [J, H],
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
                m = (0, a.bG)([en.A], () => en.A.getUserProfile(t)?.fetchError?.status ?? null, [t]),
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
                        (0, ej.A)(t, void 0, {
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
        eg = (0, eO.n)(r.id, c),
        em = l.useMemo(() => (null != es ? { [es]: [r.id] } : {}), [es, r.id]);
    (0, v.Eq)(em, "UserProfileModalV2");
    let ef = nw(),
        ep = (0, a.bG)([Z.A], () => Z.A.hidePersonalInformation),
        eh = eA(r.id),
        ex = (0, eI.W)(r.id),
        ev = ec && !ex,
        eS = eh && !ep && !ec && !ef,
        eR = ef ? "try-it-out" : eS ? "edit" : "read-only",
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
                [eC.A, C.default, K.Ay, en.A],
                () => {
                    if ("read-only" === i) return ek;
                    let e = C.default.getUser(t);
                    if (null == e) return ek;
                    let l = eC.A.getTryItOutChanges(),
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
                                : eC.A.getPendingChanges(n),
                        s = null != n ? K.Ay.getMember(n, t) : null,
                        a = en.A.getUserProfile(t),
                        o = null != n ? en.A.getGuildMemberProfile(t, n) : null;
                    return {
                        pendingThemeColors: r.pendingThemeColors,
                        avatarDecorationOverride: (0, eb.us)({
                            userValue: e.avatarDecoration,
                            guildValue: s?.avatarDecoration,
                            pendingValue: r.pendingAvatarDecoration,
                            guildId: n,
                        }),
                        avatarOverride: (0, ey.V7)({ userId: t, image: r.pendingAvatar, size: eN }),
                        bannerOverride: r.pendingBanner,
                        accentColorOverride: r.pendingAccentColor,
                        profileEffectOverride: (0, eb.us)({
                            userValue: a?.profileEffect,
                            guildValue: o?.profileEffect,
                            pendingValue: r.pendingProfileEffect,
                            guildId: n,
                        }),
                        profileFrameOverride: (0, eb.us)({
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
            transition: eB,
            handleExpand: eH,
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
                    config: { duration: 300, easing: cK },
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
        eX = eh && !eF,
        eZ = eh && (!eF || eW),
        { defaultWishlistId: e$ } = (0, a.cf)([en.A], () => ({ defaultWishlistId: en.A.getFirstWishlistId(r.id) }));
    ((0, Y.fw)({ wishlistId: e$, userId: r.id }),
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
    let eJ = (0, eT.fC)(),
        eQ = ev && (!eh || !eo),
        e0 = eh && ec,
        e1 = ea !== es || e0 || null != eJ.interactionType,
        e4 = (function (e) {
            let { user: t, currentUser: n } = e,
                { mutualFriendsCount: i, mutualGuilds: l } = (0, ag.Ay)(t),
                r = l?.length,
                s = (0, cW.A)(t),
                o = (0, a0.A)(t.id),
                d = (0, cF.A)(t),
                { hasNewWishlistItems: u, hasNewWidgets: c } = (0, sS.A)(t),
                g = [],
                m = t.id === n?.id,
                f = oT(t.id),
                p = (0, a.bG)([en.A, s5.Ay, s9.A, K.Ay, C.default, te.A], () => {
                    if (!t.bot) return !1;
                    let e = en.A.getUserProfile(t.id)?.application?.popularApplicationCommandIds;
                    if (null == e || 0 === e.length) return !1;
                    let n = s9.A.getChannel(s5.Ay.getChannelId());
                    return null != n && (0, cB.D)(n, K.Ay, C.default, te.A);
                }),
                h = (0, a.bG)([sP.A], () => t.bot && (0, cH.U)(sP.A.getActivities(t.id)).length > 0);
            if (t.isNonUserBot()) return [];
            if (t.bot)
                return (
                    p && g.push({ text: eV.intl.string(eV.t["0hKkS+"]), section: tl.RP.BOT_COMMANDS }),
                    h && g.push({ text: eV.intl.string(eV.t.chq59f), section: tl.RP.ACTIVITY }),
                    g.push({ text: (0, cz.A)(r), section: tl.RP.MUTUAL_GUILDS }),
                    g.push({ text: eV.intl.string(eV.t.WstFb0), section: tl.RP.BOT_DATA_ACCESS }),
                    g
                );
            let x = o.length > 0;
            return (
                (f || x) && g.push({ text: eV.intl.string(eV.t.laViwx), section: tl.RP.WIDGETS, showNewContentDot: c }),
                g.push({ text: eV.intl.string(eV.t.chq59f), section: tl.RP.ACTIVITY }),
                (m || (!m && d)) &&
                    g.push({ text: eV.intl.string(eV.t["7lZ31J"]), section: tl.RP.WISHLIST, showNewContentDot: u }),
                t.id !== n?.id &&
                    s &&
                    (g.push({ text: (0, cV.A)(i), section: tl.RP.MUTUAL_FRIENDS }),
                    g.push({ text: (0, cz.A)(r), section: tl.RP.MUTUAL_GUILDS })),
                g
            );
        })({ user: r, currentUser: d }),
        { analyticsLocations: e2 } = (0, b.Ay)([...z, j.A.USER_PROFILE_MODAL_V2]),
        e8 = (0, ee.pb)({
            layout: "MODAL_V2",
            userId: r.id,
            sourceSessionId: w,
            guildId: es,
            channelId: I,
            messageId: y,
            roleId: O,
        }),
        e9 = l.useCallback(() => {
            ((0, et.Wn)({ analyticsLocations: e2, ...e8, action: tl.pt.SHOW_STYLES_PANEL }), eH());
        }, [e2, e8, eH]),
        e5 = l.useCallback(() => {
            ((0, et.Wn)({ analyticsLocations: e2, ...e8, action: tl.pt.HIDE_STYLES_PANEL }), ez());
        }, [e2, e8, ez]),
        tt = (0, ei.Ay)(r.id, es);
    (0, V.A)(e2, tt, tl.R7.MODAL_V2);
    let tn = void 0 !== eU ? eU?.skuId : tt?.profileFrame?.skuId,
        ti = (0, _.A)(tn),
        tr = (0, R.A)(tn),
        { profileFrameStyle: ts, profileFrameClassName: ta } = (0, D.A)(ti);
    (0, L.A)({ skuId: tt?.profileFrame?.skuId, openedAt: B, context: e8, analyticsLocations: e2 });
    let to = (0, a.bG)([C.default], () => Q.Ay.canUsePremiumProfileCustomization(C.default.getCurrentUser())),
        td = ef || (J && null != tt && to),
        tu = $.Ay.useName(tt?.guildId, I, r),
        tc = (0, U.GV)(),
        tg = (0, a.bG)([q.A], () => (null != es ? q.A.getGuild(es) : null)),
        tm = J
            ? null != tg
                ? eV.intl.formatToPlainString(eV.t.M7OhOF, { guildName: tg.name })
                : eV.intl.string(eV.t.egQPgM)
            : eV.intl.format(eV.t.KRe1Fk, { name: tu });
    return (0, i.jsx)(b.f5, {
        value: e2,
        children: (0, i.jsx)(ee.of, {
            value: e8,
            openedAt: B,
            fetchStartedAt: tt?.fetchStartedAt,
            fetchEndedAt: tt?.fetchEndedAt,
            isLoaded: tt?.isLoaded,
            children: (0, i.jsx)(eT.Hl, {
                value: eJ,
                children: (0, i.jsx)(eP.N, {
                    value: G,
                    children: (0, i.jsxs)(o.EO, {
                        "data-migration-pending": !0,
                        hideShadow: !0,
                        className: s()(lS.zr, { [lS.QF]: tt?.private === !0 }),
                        transitionState: F,
                        "aria-labelledby": tc,
                        parentComponent: "UserProfileModalV2",
                        children: [
                            (0, i.jsx)(sb, {
                                children: (0, i.jsxs)("div", {
                                    className: s()(cY.layoutContainer, ta, {
                                        [cY.editingPanelEnabled]: eh,
                                        [cY.editingPanelExpanded]: eh && eF,
                                        [cY.isAnimating]: eW,
                                    }),
                                    style: ts,
                                    children: [
                                        (0, i.jsxs)(cQ, {
                                            user: r,
                                            displayProfile: tt,
                                            pendingThemeColors: e_,
                                            forceShowPremium: td,
                                            children: [
                                                (0, i.jsxs)("div", {
                                                    className: lS.Oo,
                                                    children: [
                                                        (0, i.jsx)(nu.A, { onClose: el }),
                                                        (0, i.jsx)(m.A, {
                                                            children: (0, i.jsx)(f.H, { id: tc, children: tm }),
                                                        }),
                                                        eZ &&
                                                            (0, i.jsx)(rk, {
                                                                buttonRef: eY,
                                                                onClick: e9,
                                                                className: cY.editingPanelExpandButtonCompact,
                                                            }),
                                                    ],
                                                }),
                                                eX &&
                                                    (0, i.jsx)("div", {
                                                        className: cY.editingPanelExpandButtonDefaultContainer,
                                                        children: (0, i.jsx)(rN, {
                                                            innerRef: eK,
                                                            onClick: e9,
                                                            className: cY.editingPanelExpandButtonDefault,
                                                        }),
                                                    }),
                                            ],
                                        }),
                                        (0, i.jsxs)(f.F, {
                                            children: [
                                                eh &&
                                                    eB((e, t) =>
                                                        t
                                                            ? (0, i.jsx)(rP, {
                                                                  className: s()(cY.editingPanel, {
                                                                      [cY.isExpanded]: eF,
                                                                  }),
                                                                  selectedGuildId: ea,
                                                                  originGuildId: g,
                                                                  onSelectGuildId: ed,
                                                                  onClose: e5,
                                                                  collapseButtonRef: eq,
                                                                  isLoading: eo,
                                                                  isEditingDisabled: ec,
                                                              })
                                                            : null,
                                                    ),
                                                (0, i.jsxs)(e7.A, {
                                                    className: s()(X, lS.A7, cY.profileContentOuter),
                                                    innerClassName: cY.profileContentInner,
                                                    user: r,
                                                    displayProfile: tt,
                                                    themeType: eE.d.MODAL_V2,
                                                    pendingThemeColors: e_,
                                                    isPrivate: tt?.private === !0,
                                                    forceShowPremium: td,
                                                    children: [
                                                        (0, i.jsx)(cZ, { displayProfile: tt, pendingBanner: eD }),
                                                        tt?.private === !0 && (0, i.jsx)(e3.A, {}),
                                                        !ev && (0, i.jsx)(u2, { className: cY.noticeContainer }),
                                                        eQ &&
                                                            (0, i.jsx)("div", {
                                                                className: cY.noticeContainer,
                                                                role: "alert",
                                                                children: (0, i.jsx)(sh, {
                                                                    icon: (0, i.jsx)(p.WarningIcon, {
                                                                        size: "sm",
                                                                        color: h.A.colors.ICON_FEEDBACK_WARNING,
                                                                    }),
                                                                    message: eV.intl.string(eV.t.L9wE7H),
                                                                    actionLabel:
                                                                        null != eu
                                                                            ? eV.intl.string(eV.t["5911Lb"])
                                                                            : void 0,
                                                                    onAction: eu,
                                                                    actionDisabled: !eh && eo,
                                                                    autoFocus: !0,
                                                                }),
                                                            }),
                                                        (0, i.jsx)("div", {
                                                            className: cY.profileCardToastContainer,
                                                            children: (0, i.jsx)(e6.A, {}),
                                                        }),
                                                        (0, i.jsxs)(sv, {
                                                            showScrim: e1,
                                                            showLoadingSpinner: eo,
                                                            className: cY.profileContentColumns,
                                                            children: [
                                                                (0, i.jsx)(cJ, {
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
                                                                    profileFrame: ti,
                                                                    fadeInProfileFrame: tr,
                                                                    editingMode: eR,
                                                                    isLoading: eo,
                                                                }),
                                                                r.isNonUserBot() &&
                                                                    (0, i.jsx)(sa, {
                                                                        user: r,
                                                                        className: cY.nonUserBotIllustration,
                                                                    }),
                                                                e4.length > 0 &&
                                                                    (0, i.jsx)(u6, {
                                                                        user: r,
                                                                        currentUser: d,
                                                                        displayProfile: tt,
                                                                        guildId: es,
                                                                        channelId: I,
                                                                        modalKey: eg,
                                                                        items: e4,
                                                                        initialSection: M,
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
                            (0, i.jsx)(r9, { userId: r.id, guildId: es, className: cY.pendingChangesToolbar }),
                        ],
                    }),
                }),
            }),
        }),
    });
}
function c1(e) {
    return (0, i.jsx)(nL, { children: (0, i.jsx)(c0, { ...e }) });
}
