a.d(s, { default: () => eN });
var l = a(477900),
    t = a(582128),
    i = a(503698),
    r = a.n(i),
    n = a(858899),
    d = a(834730),
    c = a(234103),
    u = a(534514),
    o = a(404778),
    m = a(143129),
    v = a(43990),
    N = a(815021),
    A = a(350972),
    E = a(644235),
    x = a(143133),
    h = a(871162),
    j = a(16371),
    y = a(262560),
    g = a(855986),
    p = a(778712),
    S = a(97808),
    P = a(432005),
    f = a(963852),
    I = a(763754),
    b = a(20851),
    _ = a(527212),
    L = a(915614),
    C = a(290863),
    T = a(652215),
    B = a(236814),
    k = a(996988),
    M = a(464066),
    O = a(146587),
    D = a(880068);
let G = p._3.SIZE_80;
function U(e) {
    let { user: s, displayNameStyles: a, appIconId: i } = e,
        r = (0, _.Ay)(s.id, null),
        n = (0, g.bG)([C.A], () => C.A.getStatus(s.id)),
        c = s.globalName ?? s.username,
        u = (0, B.gG)(i),
        o = t.useMemo(
            () =>
                (0, P.rh)({
                    ...(0, f.Ay)({ channelId: "1337", content: O.intl.string(M.default["U/irIt"]) }),
                    state: T.cmJ.SENT,
                    id: "0",
                }),
            [],
        ),
        m = t.useMemo(() => ({ ...(0, I.FT)(s, null), nick: c, displayNameStyles: a }), [s, c, a]);
    return (0, l.jsxs)("div", {
        className: D.VH,
        inert: !0,
        children: [
            (0, l.jsxs)("div", {
                className: D.Kq,
                children: [
                    (0, l.jsx)(L.A, { user: s, displayProfile: r, themeType: k.d.POPOUT, className: D.vK }),
                    (0, l.jsx)(S.eu, {
                        className: D.my,
                        src: s.getAvatarURL(void 0, (0, p.FT)(G)),
                        size: G,
                        status: n,
                        "aria-hidden": !0,
                    }),
                    (0, l.jsx)("div", {
                        className: D.vR,
                        children: (0, l.jsx)(d.E, {
                            tag: "div",
                            variant: "heading-xl/semibold",
                            color: "none",
                            children: (0, l.jsx)(j.A, { userName: c, displayNameStyles: a, inProfile: !0 }),
                        }),
                    }),
                ],
            }),
            null != u && (0, l.jsx)("img", { className: D.Z2, src: u.iconSource, alt: "" }),
            (0, l.jsx)("div", {
                className: D.W1,
                children: (0, l.jsx)(b.A, {
                    author: m,
                    message: o,
                    isGroupStart: !0,
                    hideSimpleEmbedContent: !0,
                    hideGuildTag: !0,
                    usernameClassName: D.um,
                }),
            }),
        ],
    });
}
var H = a(455207),
    Y = a(508425),
    w = a(559949),
    F = a(793574),
    z = a(688810),
    J = a(526162),
    K = a(506988),
    R = a(287809),
    W = a(927578),
    X = a(332560),
    Q = a(145359),
    V = a(739776),
    Z = a(967535),
    q = a(535229),
    $ = a(47671),
    ee = a(471865),
    es = a(114862),
    ea = a(397504),
    el = a(773240),
    et = a(211824),
    ei = a(385803);
let er = { fontId: w.x.DEFAULT, effectId: Y.z.SOLID, colors: [] };
function en(e) {
    return (0, Q.N$)(e) === et.S9.SELECTABLE;
}
var ed = a(290782),
    ec = a(617605),
    eu = a(218064);
let eo = { overrideSettings: !0 },
    em = (0, E.FK)(ei.eJ),
    ev = (0, E.FK)({ ...ei.eJ, angle: 127 });
function eN(e) {
    let { transitionState: s, onClose: a, returnRef: i, sourceQuestContent: E, savingRef: p } = e,
        {
            user: S,
            selection: P,
            selectablePerks: f,
            setPerkSelected: I,
            isReentry: b,
            isSaving: _,
            previewDisplayNameStyles: L,
            previewAppIconId: C,
            apply: T,
        } = (function (e) {
            let { sourceQuestContent: s, savingRef: a } = e,
                l = (0, g.bG)([R.default], () => R.default.getCurrentUser()),
                i = (0, g.bG)([J.A], () => J.A.getCurrentDesktopIcon()),
                r = (0, g.bG)([V.A], () => V.A.hasAppliedPerk),
                n = (0, g.bG)([V.A], () => V.A.previousPerkValues),
                { analyticsLocations: d } = (0, z.Ay)(F.A.QUEST_HOME_PAGE),
                c = en(et.vB.CLIENT_THEME),
                u = en(et.vB.DISPLAY_NAME_STYLE),
                o = en(et.vB.APP_ICON),
                m = t.useMemo(
                    () => ({ [et.vB.CLIENT_THEME]: c, [et.vB.DISPLAY_NAME_STYLE]: u, [et.vB.APP_ICON]: o }),
                    [c, u, o],
                ),
                [v] = t.useState(r),
                [N, E] = t.useState({}),
                x = t.useMemo(() => ({ ...m, ...N }), [m, N]),
                [h, j] = t.useState(!1),
                y = t.useCallback((e, s) => {
                    E((a) => ({ ...a, [e]: s }));
                }, []),
                p = l?.displayNameStyles ?? er,
                S = W.Ay.canUsePremiumProfileCustomization(l),
                P = t.useMemo(() => (S ? { ...p, fontId: et.vl } : { ...er, fontId: et.vl }), [S, p]),
                f = (0, Z.Jy)(l?.displayNameStyles)
                    ? ((0, Z.Qv)({
                          currentDisplayNameStyles: l?.displayNameStyles,
                          previousDisplayNameStyles: n.displayNameStyles,
                          canUsePremiumProfileCustomization: S,
                      }) ?? er)
                    : p,
                I = x[et.vB.DISPLAY_NAME_STYLE] ? P : f,
                b = (0, Z.z9)(i) ? (n.appIconId ?? A.LW.DEFAULT) : i,
                _ = x[et.vB.APP_ICON] ? A.aS.HEXAGON : b;
            t.useEffect(() => {
                (0, X.TW)({ content: K.uF.AD_PERK_MODAL, sourceQuestContent: s });
            }, [s]);
            let L = t.useCallback(async () => {
                if (null == l || a.current) return null;
                ((a.current = !0), j(!0));
                let e = !1;
                try {
                    e = await (async function (e) {
                        let { selection: s, displayNameStyles: a, analyticsLocations: l } = e,
                            t = J.A.getCurrentDesktopIcon(),
                            i = {
                                [et.vB.CLIENT_THEME]: (0, Z.oB)($.A.gradientPreset?.id),
                                [et.vB.APP_ICON]: (0, Z.z9)(t),
                                [et.vB.DISPLAY_NAME_STYLE]: (0, Z.Jy)(R.default.getCurrentUser()?.displayNameStyles),
                            },
                            { previousPerkValues: r } = V.A;
                        ((0, ea.P)(), (0, ee.Lo)(t), (0, ee.WT)());
                        let n = Object.values(et.vB).filter((e) => s[e] && !i[e]),
                            d = Object.values(et.vB).filter((e) => !s[e] && i[e]);
                        if (n.length > 0 && !(await (0, ee.Br)(n[0]))) return !1;
                        let c = {
                                [et.vB.CLIENT_THEME]: () => (
                                    (0, ea.e)({ theme: ei.eJ.theme, backgroundGradientPresetId: ei.eJ.id }, l),
                                    Promise.resolve(!0)
                                ),
                                [et.vB.APP_ICON]: () => ((0, q.C)(A.aS.HEXAGON), Promise.resolve(!0)),
                                [et.vB.DISPLAY_NAME_STYLE]: () => (0, es.F)(a),
                            },
                            u = { previousPerkValues: r, analyticsLocations: l };
                        return (
                            await Promise.all([
                                ...n.map(async (e) => {
                                    let s = await c[e]();
                                    return (s && (0, ee.VN)(e), s);
                                }),
                                ...d.map((e) => (0, el.ZG)(e, u)),
                            ])
                        ).every(Boolean);
                    })({ selection: x, displayNameStyles: P, analyticsLocations: d });
                } catch {
                    e = !1;
                }
                return (
                    (a.current = !1),
                    j(!1),
                    e &&
                        (0, X.Cy)({
                            perks: Object.values(et.vB).filter((e) => x[e]),
                            content: K.uF.AD_PERK_MODAL,
                            sourceQuestContent: s,
                        }),
                    e
                );
            }, [l, x, P, d, s, a]);
            return {
                user: l,
                selection: x,
                selectablePerks: m,
                setPerkSelected: y,
                isReentry: v,
                isSaving: h,
                previewDisplayNameStyles: I,
                previewAppIconId: _,
                apply: L,
            };
        })({ sourceQuestContent: E, savingRef: p }),
        k = t.useCallback(async () => {
            let e = await T();
            if (null != e) {
                if (!e) return void (0, n.P0)({ text: O.intl.string(O.t.F8FvUy), variant: "critical" });
                (a(),
                    Object.values(P).some(Boolean) &&
                        (0, n.P0)({ text: O.intl.string(M.default.fX2UkH), variant: "success" }));
            }
        }, [T, a, P]);
    if (null == S) return null;
    let D = O.intl.string(M.default.rZmLDm),
        G = (0, B.gG)(A.aS.HEXAGON),
        Y = [
            {
                perk: et.vB.CLIENT_THEME,
                label: O.intl.string(M.default.TTUKuI),
                icon: (0, l.jsx)("div", { className: ec.aL, style: { backgroundImage: em } }),
            },
            {
                perk: et.vB.DISPLAY_NAME_STYLE,
                label: O.intl.string((0, x.dU)(O.t.NEzEws, ed.default.ErNwOV)),
                icon: (0, l.jsx)("div", {
                    className: r()(ec.aL, ec.Xf),
                    children: (0, l.jsx)(d.E, {
                        variant: "body-md/normal",
                        color: "text-overlay-light",
                        children: (0, l.jsx)(j.A, { userName: "Gg", displayNameStyles: et.AA }),
                    }),
                }),
            },
            {
                perk: et.vB.APP_ICON,
                label: O.intl.string((0, x.dU)(O.t.RPh2ou, ed.default.aCQhih)),
                icon:
                    null != G
                        ? (0, l.jsx)("img", { className: ec.aL, src: G.iconSource, alt: "" })
                        : (0, l.jsx)("div", { className: ec.aL }),
            },
        ];
    return (0, l.jsx)(h.l.Provider, {
        value: eo,
        children: (0, l.jsx)(c.d, {
            transitionState: s,
            onClose: a,
            returnRef: i,
            size: "lg",
            dismissable: !_,
            "aria-label": D,
            children: (0, l.jsxs)("div", {
                className: ec.zr,
                children: [
                    (0, l.jsxs)("div", {
                        className: ec.pz,
                        children: [
                            (0, l.jsx)("div", {
                                className: ec.vK,
                                "aria-hidden": !0,
                                children: (0, l.jsx)("img", {
                                    className: ec._e,
                                    src: "/assets/6b10b43fa13abe64.jpg",
                                    alt: "",
                                }),
                            }),
                            (0, l.jsxs)("div", {
                                className: ec.wx,
                                children: [
                                    (0, l.jsx)("div", { children: (0, l.jsx)(y.A, {}) }),
                                    (0, l.jsx)(u.D, {
                                        variant: "heading-lg/semibold",
                                        color: "text-strong",
                                        children: D,
                                    }),
                                    (0, l.jsx)(H.A, {}),
                                ],
                            }),
                            (0, l.jsx)(o.c, { gap: 24 }),
                            (0, l.jsx)("div", {
                                className: ec.Ge,
                                children: Y.map((e) => {
                                    let { perk: s, label: a, icon: t } = e;
                                    return (0, l.jsxs)(
                                        "div",
                                        {
                                            className: ec.nM,
                                            children: [
                                                t,
                                                (0, l.jsx)("div", {
                                                    className: ec.L6,
                                                    children: (0, l.jsx)(m.d, {
                                                        label: a,
                                                        checked: P[s],
                                                        disabled: _ || !f[s],
                                                        onChange: (e) => I(s, e),
                                                    }),
                                                }),
                                            ],
                                        },
                                        s,
                                    );
                                }),
                            }),
                            (0, l.jsx)("div", {
                                className: ec.qr,
                                children: (0, l.jsx)(v.$, {
                                    variant: "primary",
                                    fullWidth: !0,
                                    text: O.intl.string(b ? O.t["R3BPH+"] : O.t["1Qm822"]),
                                    onClick: k,
                                    loading: _,
                                    disabled: _,
                                }),
                            }),
                        ],
                    }),
                    (0, l.jsxs)("div", {
                        className: ec.EN,
                        children: [
                            P[et.vB.CLIENT_THEME] &&
                                (0, l.jsx)("div", {
                                    className: ec.S6,
                                    style: { backgroundImage: ev },
                                    "aria-hidden": !0,
                                }),
                            (0, l.jsx)("div", { className: ec.Px, "aria-hidden": !0 }),
                            (0, l.jsx)("img", { className: ec.wm, src: eu, alt: "" }),
                            (0, l.jsx)("div", {
                                className: ec.b,
                                children: (0, l.jsx)(N.J, { variant: "overlay-secondary", onClick: a, disabled: _ }),
                            }),
                            (0, l.jsx)(U, { user: S, displayNameStyles: L, appIconId: C }),
                        ],
                    }),
                ],
            }),
        }),
    });
}
