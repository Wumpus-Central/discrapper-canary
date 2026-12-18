(n.d(e, { default: () => td }), n(321073));
var l,
    i = n(477900),
    s = n(582128),
    a = n(32880),
    r = n(673705),
    o = n(157559),
    c = n(574332),
    d = n(492366),
    u = n(631670),
    g = n(627784),
    p = n(130565),
    b = n(626584),
    m = n(837057),
    E = n(894778),
    h = n(207803),
    x = n(287809),
    C = n(53505),
    j = n(4274),
    N = n(723702),
    f = n(834730),
    v = n(975571),
    S = n(652215),
    y = n(146587);
function A() {
    let t = v.A.getArticleURL(S.MVz.GUILD_GETTING_STARTED);
    return (0, i.jsxs)(i.Fragment, {
        children: [
            (0, i.jsx)(f.E, { variant: "body-md/normal", children: y.intl.string(y.t.crKvu5) }),
            (0, i.jsx)(f.E, {
                variant: "body-sm/normal",
                color: "text-subtle",
                style: { marginTop: 8 },
                children: y.intl.format(y.t.OtQkd2, { url: t }),
            }),
        ],
    });
}
var D = n(873298),
    O = n(331322),
    P = n(534514),
    R = n(332132),
    T = n(253932),
    w = n(188514);
function k() {
    let t = (function (t) {
            switch (t) {
                case D.NS.COMPACT:
                    return "compact";
                case D.NS.COZY:
                    return "spacious";
                default:
                    return "default";
            }
        })(T.Xi.useSetting()),
        e = s.useMemo(
            () => [
                { value: "compact", label: y.intl.string(y.t["1JNcPS"]), proto: D.NS.COMPACT },
                { value: "default", label: y.intl.string(y.t.Jqj4cZ), proto: D.NS.DEFAULT },
                { value: "spacious", label: y.intl.string(y.t["4cuYHx"]), proto: D.NS.COZY },
            ],
            [],
        ),
        n = s.useCallback(
            (t) => {
                let n = e.find((e) => e.value === t);
                null != n && T.Xi.updateSetting(n.proto);
            },
            [e],
        );
    return (0, i.jsxs)(O.B, {
        gap: 20,
        children: [
            (0, i.jsxs)("div", {
                children: [
                    (0, i.jsx)(P.D, { variant: "heading-sm/semibold", children: y.intl.string(y.t.Ksh3ik) }),
                    (0, i.jsx)(f.E, {
                        variant: "body-sm/normal",
                        color: "text-subtle",
                        children: y.intl.string(y.t["mz+/o+"]),
                    }),
                    (0, i.jsx)(R.Ay, {
                        type: R.v0.SETTINGS,
                        children: (0, i.jsx)(O.B, {
                            direction: "horizontal",
                            wrap: !0,
                            gap: 8,
                            style: { marginTop: 12 },
                            children: (0, i.jsx)(R.t6, { systemSelectorFirst: !1 }),
                        }),
                    }),
                ],
            }),
            (0, i.jsxs)("div", {
                children: [
                    (0, i.jsx)(P.D, { variant: "heading-sm/semibold", children: y.intl.string(y.t["C/5V0A"]) }),
                    (0, i.jsx)(f.E, {
                        variant: "body-sm/normal",
                        color: "text-subtle",
                        children: y.intl.string(y.t.sBENmo),
                    }),
                    (0, i.jsx)(O.B, {
                        direction: "horizontal",
                        gap: 8,
                        style: { marginTop: 12 },
                        children: e.map((e) =>
                            (0, i.jsx)(
                                "button",
                                {
                                    className: w.mj,
                                    "data-selected": t === e.value || void 0,
                                    onClick: () => n(e.value),
                                    "aria-pressed": t === e.value,
                                    type: "button",
                                    children: e.label,
                                },
                                e.value,
                            ),
                        ),
                    }),
                ],
            }),
        ],
    });
}
var I = n(855986),
    K = n(559106),
    _ = n(939249),
    L = n(332461),
    U = n(452027),
    F = n(95477),
    M = n(103557),
    B = n(143133),
    z = n(468450),
    W = n(290386),
    G = n(486020),
    X = n(339984),
    V = n(290782);
function J(t) {
    let { pendingGlobalName: e, onGlobalNameChange: n, pendingBio: l, onBioChange: a } = t,
        r = (0, I.bG)([x.default], () => x.default.getCurrentUser()),
        o = null != r ? G.Ay.getUserAvatarURL(r, !0, 80) : void 0,
        c = (0, W.U)({ location: "onboarding_profile_slide" }),
        d = s.useCallback(() => {
            (0, z.XD)({ uploadType: X.HL.AVATAR });
        }, []);
    return (0, i.jsxs)("div", {
        className: w.eE,
        children: [
            (0, i.jsx)("div", {
                className: w.Zk,
                children: (0, i.jsx)(K.vN, {
                    children: (0, i.jsxs)(_.D, {
                        className: w.nz,
                        onClick: d,
                        role: "button",
                        "aria-label": y.intl.string(y.t["70lEQe"]),
                        children: [
                            null != o
                                ? (0, i.jsx)("img", { src: o, alt: "", className: w.uV })
                                : (0, i.jsx)("div", {
                                      className: w.GT,
                                      children: (0, i.jsx)(L.CameraIcon, { size: "md", color: "currentColor" }),
                                  }),
                            (0, i.jsx)("div", {
                                className: w.Nd,
                                children: (0, i.jsx)(L.CameraIcon, { size: "sm", color: "currentColor" }),
                            }),
                        ],
                    }),
                }),
            }),
            (0, i.jsx)(U.D, {
                label: y.intl.string((0, B.dU)(y.t["9AjdkD"], V.default.rbfW2g)),
                children: (0, i.jsx)(F.k, { value: e, onChange: n, placeholder: r?.username, maxLength: 32 }),
            }),
            (0, i.jsx)(M.f, {
                label: y.intl.string(y.t["61W33d"]),
                value: l,
                onChange: a,
                maxLength: c,
                showCharacterCount: !0,
                rows: 3,
            }),
        ],
    });
}
var q = n(998445),
    Z = n(836480),
    Y = n(283973),
    Q = n(664121),
    H =
        (((l = {}).WELCOME = "welcome"),
        (l.APPEARANCE = "appearance"),
        (l.DOWNLOAD_DESKTOP = "download-desktop"),
        (l.PROFILE = "profile"),
        (l.NEXT_STEPS = "next-steps"),
        (l.JOIN_SERVER = "join-server"),
        (l.ADD_FRIEND = "add-friend"),
        l),
    $ = n(906471);
function tt(t) {
    let { icon: e, title: n, description: l, onClick: s } = t;
    return (0, i.jsx)(K.vN, {
        children: (0, i.jsxs)("button", {
            className: w.we,
            onClick: s,
            children: [
                (0, i.jsx)("div", { className: w.XM, children: (0, i.jsx)(e, { size: "md", color: "currentColor" }) }),
                (0, i.jsxs)("div", {
                    className: w.ht,
                    children: [
                        (0, i.jsx)(f.E, { variant: "body-md/semibold", children: n }),
                        (0, i.jsx)(f.E, { variant: "body-sm/normal", color: "text-subtle", children: l }),
                    ],
                }),
                (0, i.jsx)("img", { className: w.$O, alt: "", src: $ }),
            ],
        }),
    });
}
function te(t) {
    let { onSelectOption: e, onExplore: n, onCreateServer: l } = t;
    return (0, i.jsxs)(i.Fragment, {
        children: [
            (0, i.jsx)(tt, {
                icon: q.GlobeEarthIcon,
                title: y.intl.string((0, B.dU)(y.t.riOUtB, V.default.ozrn9F)),
                description: y.intl.string(y.t["5u0zvP"]),
                onClick: () => e(H.JOIN_SERVER),
            }),
            (0, i.jsx)(tt, {
                icon: Z.CompassIcon,
                title: y.intl.string(y.t.gHNiza),
                description: y.intl.string(y.t.v7xiEA),
                onClick: n,
            }),
            (0, i.jsx)(tt, {
                icon: Y.UserPlusIcon,
                title: y.intl.string((0, B.dU)(y.t.w5uwoI, V.default.nKz3Pf)),
                description: y.intl.string(y.t.bgoxKS),
                onClick: () => e(H.ADD_FRIEND),
            }),
            (0, i.jsx)(tt, {
                icon: Q.ServerIcon,
                title: y.intl.string(y.t.ZLfEo8),
                description: y.intl.string(y.t.z7OAvN),
                onClick: l,
            }),
        ],
    });
}
function tn(t) {
    let { inviteLink: e, onInviteLinkChange: n } = t;
    return (0, i.jsx)(U.D, {
        label: y.intl.string((0, B.dU)(y.t.riOUtB, V.default.ozrn9F)),
        children: (0, i.jsx)(F.k, { value: e, onChange: n, placeholder: y.intl.string(y.t["+9XKWu"]), autoFocus: !0 }),
    });
}
function tl(t) {
    let { friendUsername: e, onFriendUsernameChange: n } = t;
    return (0, i.jsx)(U.D, {
        label: y.intl.string((0, B.dU)(y.t.w5uwoI, V.default.nKz3Pf)),
        children: (0, i.jsx)(F.k, { value: e, onChange: n, placeholder: y.intl.string(y.t.qRaqel), autoFocus: !0 }),
    });
}
var ti = n(488995),
    ts = n(324580),
    ta = n(315290);
let tr = new b.A("NewUserOnboarding"),
    to = {
        [H.WELCOME]: ta.jK.WELCOME,
        [H.APPEARANCE]: ta.jK.APPEARANCE,
        [H.DOWNLOAD_DESKTOP]: ta.jK.DOWNLOAD_DESKTOP,
        [H.PROFILE]: ta.jK.PROFILE,
        [H.NEXT_STEPS]: ta.jK.NEXT_STEPS,
        [H.JOIN_SERVER]: ta.jK.JOIN_SERVER,
        [H.ADD_FRIEND]: ta.jK.ADD_FRIEND,
    };
function tc(t) {
    E.A.flowStep(ta.do.ANY, t);
}
function td(t) {
    let { onClose: e, ...n } = t,
        [l, b] = s.useState(H.WELCOME),
        [E, f] = s.useState(null),
        v = x.default.getCurrentUser()?.isClaimed() === !0,
        [S, D] = s.useState(() => x.default.getCurrentUser()?.globalName ?? ""),
        [O, P] = s.useState(""),
        [R, T] = s.useState(""),
        [w, I] = s.useState("");
    s.useEffect(() => {
        tc(ta.jK.WELCOME);
    }, []);
    let K = s.useCallback((t) => {
            (tc(to[t]), f(t), b(t));
        }, []),
        _ = s.useCallback(
            (t, e) => {
                t === H.NEXT_STEPS && null != E && f(null);
                let n = to[t];
                (null != n && tc(n), b(t));
            },
            [E],
        ),
        L = s.useCallback(async () => {
            let t = x.default.getCurrentUser(),
                e = S.trim(),
                n = t?.globalName ?? "";
            if (t?.isClaimed() === !0 && e.length > 0 && e !== n)
                try {
                    await (0, u._L)({ globalName: e });
                } catch (t) {
                    tr.warn("failed to save globalName", t);
                }
            if (O.trim().length > 0)
                try {
                    await (0, h.gi)({ bio: O.trim() });
                } catch (t) {
                    tr.warn("failed to save bio", t);
                }
        }, [S, O]),
        U = s.useCallback(async () => {
            (l === H.NEXT_STEPS && tc(ta.jK.DISMISSED), await L());
        }, [l, L]),
        F = s.useCallback(async () => {
            let t = R.replace(/^\s*(https?:\/\/)?([\w-]+\.)?(discord\.gg|discord(?:app)?\.com\/invite)\//i, "").trim();
            if (0 === t.length) return !1;
            try {
                return (
                    await c.Ay.acceptInviteAndTransitionToInviteChannel({
                        inviteKey: t,
                        context: { location: "New User Onboarding" },
                    }),
                    !0
                );
            } catch (e) {
                let t = e instanceof g.Wl || e instanceof g.LG ? e.code : void 0;
                return (o.A.show({ title: y.intl.string(y.t.R0RpRX), body: (0, j.sp)(t) }), !1);
            }
        }, [R]),
        M = s.useCallback(async () => {
            (tc(ta.jK.EXPLORE),
                await L(),
                await e(),
                (0, m.transitionToGlobalDiscovery)({ tab: ti.GlobalDiscoveryTab.SERVERS, entrypoint: ts.J8.UNKNOWN }));
        }, [L, e]),
        B = s.useCallback(async () => {
            let t = w.trim();
            if (0 === t.length) return !1;
            try {
                return (await d.A.sendRequest({ discordTag: t, context: { location: "New User Onboarding" } }), !0);
            } catch {
                return !1;
            }
        }, [w]),
        z = s.useCallback(async () => {
            (tc(ta.jK.CREATE_SERVER),
                await L(),
                await e(),
                (0, p.openCreateGuildModal)({ location: "New User Onboarding" }));
        }, [L, e]),
        W = s.useCallback(() => {
            window.open((0, C.SU)());
        }, []),
        G = s.useMemo(() => {
            let t = [
                {
                    stepKey: H.WELCOME,
                    modalProps: {
                        graphic: {
                            type: "image",
                            src: "https://cdn.discordapp.com/assets/content/8cee6ac1e59daf603468edf05ecc97beeeeebdba44b55f9cb6bd589a44d7a08f.svg",
                        },
                        gradientColor: "purple",
                        title: y.intl.string(y.t.A1Q7a8),
                        subtitle: y.intl.string(y.t.jJZohU),
                    },
                    body: (0, i.jsx)(A, {}),
                    nextButtonProps: { text: y.intl.string(y.t.LhlgY9) },
                },
                {
                    stepKey: H.APPEARANCE,
                    modalProps: { title: y.intl.string(y.t.mTkQFn), subtitle: y.intl.string(y.t["2b+0N6"]) },
                    hideBackButton: !0,
                    body: (0, i.jsx)(k, {}),
                },
            ];
            return (
                N.isPlatformEmbedded ||
                    t.push({
                        stepKey: H.DOWNLOAD_DESKTOP,
                        modalProps: {
                            graphic: {
                                type: "image",
                                src: "https://cdn.discordapp.com/assets/content/4c20dd37f47dc0ad5926db81fc09233750332e94a0fe76ee49455a24c4240a95.svg",
                            },
                            gradientColor: "purple",
                            title: y.intl.string(y.t.qDbCbw),
                            subtitle: y.intl.string(y.t["5Di7f2"]),
                        },
                        secondaryActionButtonProps: {
                            text: y.intl.format(y.t.JoS1i3, { platform: (0, C.Vf)() }),
                            icon: a.DownloadIcon,
                            onClick: W,
                        },
                        nextButtonProps: { text: y.intl.string(y.t.L5eIZ2) },
                    }),
                v &&
                    t.push({
                        stepKey: H.PROFILE,
                        modalProps: { title: y.intl.string(y.t["6A8F1a"]), subtitle: y.intl.string(y.t.sqjmbr) },
                        body: (0, i.jsx)(J, {
                            pendingGlobalName: S,
                            onGlobalNameChange: D,
                            pendingBio: O,
                            onBioChange: P,
                        }),
                    }),
                t.push({
                    stepKey: H.NEXT_STEPS,
                    modalProps: {
                        graphic: {
                            type: "image",
                            src: "https://cdn.discordapp.com/assets/content/e080b25a204330f6009430ab2cb53737b9c204f09112729be927bdc06b7609dc.svg",
                        },
                        gradientColor: "blue",
                        title: y.intl.string(y.t["++F+ha"]),
                        subtitle: y.intl.string(y.t.yMX0GO),
                    },
                    body: (0, i.jsx)(te, { onSelectOption: K, onExplore: M, onCreateServer: z }),
                    nextButtonProps: { text: y.intl.string(y.t.zcmBTS) },
                }),
                t
            );
        }, [v, S, O, K, M, z, W]),
        X = s.useMemo(() => G.map((t) => t.stepKey), [G]),
        V = s.useMemo(
            () => ({
                [H.JOIN_SERVER]: {
                    stepKey: H.JOIN_SERVER,
                    modalProps: { title: y.intl.string(y.t.riOUtB), subtitle: y.intl.string(y.t.cs48bs) },
                    body: (0, i.jsx)(tn, { inviteLink: R, onInviteLinkChange: T }),
                    nextButtonProps: { text: y.intl.string(y.t["Ts/9Ac"]) },
                    nextEnabled: R.trim().length > 0,
                    onNext: F,
                },
                [H.ADD_FRIEND]: {
                    stepKey: H.ADD_FRIEND,
                    modalProps: { title: y.intl.string(y.t.w5uwoI), subtitle: y.intl.string(y.t.jy1kln) },
                    body: (0, i.jsx)(tl, { friendUsername: w, onFriendUsernameChange: I }),
                    nextButtonProps: { text: y.intl.string(y.t["PMsq/b"]) },
                    nextEnabled: w.trim().length > 0,
                    onNext: B,
                },
            }),
            [R, w, F, B],
        ),
        q = s.useMemo(() => (null != E && null != V[E] ? [...G, V[E]] : G), [G, E, V]);
    return (0, i.jsx)(r.t, {
        ...n,
        onClose: e,
        steps: q,
        numberedSteps: X,
        currentStepKey: l,
        onStepChange: _,
        onComplete: U,
    });
}
