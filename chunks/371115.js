n.d(t, { default: () => V, d: () => H });
var l = n(477900),
    i = n(582128),
    s = n(404938),
    a = n(192308),
    r = n(452027),
    o = n(866665),
    c = n(143129),
    d = n(793574),
    u = n(355622),
    m = n(408018),
    h = n(152678),
    g = n(376310),
    x = n(230397),
    f = n(747926),
    j = n(55294),
    v = n(807632),
    p = n(855986),
    C = n(454292),
    b = n(960850),
    A = n(985253),
    N = n(971389),
    y = n(491009),
    E = n(894768),
    S = n(101392),
    I = n(652215),
    T = n(746080),
    k = n(834730),
    M = n(123292),
    R = n(688810),
    _ = n(359800),
    w = n(660298),
    P = n(769015),
    L = n(307687),
    D = n(146587),
    O = n(425256);
function G(e) {
    let t,
        { application: n, size: i = "md", analyticsLocation: s = d.A.GAME_INVITE_CHANNEL_ACCOUNT_LINK_BANNER } = e,
        { analyticsLocations: a } = (0, R.Ay)(s),
        { canStartAuthorization: r, hasAlreadyLinked: o, startAuthorization: c, fetched: u } = (0, w.RD)(n),
        m = (0, _.z)(c, o);
    if (!u || !r || o) return null;
    let h = !1;
    return (
        "sm" === i
            ? (t = D.intl.format(L.default.vznMVa, { onClick: () => m({ analyticsLocations: a }) }))
            : ((t = D.intl.string(L.default.UHF2Zn)), (h = !0)),
        (0, l.jsxs)("div", {
            className: O._,
            children: [
                (0, l.jsx)(P.A, { game: n, size: P.M.MEDIUM }),
                (0, l.jsx)(k.E, { variant: "body-sm/medium", color: "text-default", className: O.d, children: t }),
                h
                    ? (0, l.jsx)(M.Q, {
                          variant: "primary",
                          size: "sm",
                          text: D.intl.string(L.default.EBSaL4),
                          onClick: () => m({ analyticsLocations: a }),
                      })
                    : null,
            ],
        })
    );
}
n(253913);
var F = n(548759);
let U = u.oU.CREATE_GAME_INVITE_POST_DESCRIPTION,
    z = "create-game-invite-post";
function H(e) {
    (0, a.mM)(
        async () => {
            let { default: t } = await Promise.resolve().then(n.bind(n, 371115));
            return (n) => (0, l.jsx)(t, { ...n, parentChannel: e });
        },
        { modalKey: z },
    );
}
let B = () => Promise.resolve({ shouldClear: !1, shouldRefocus: !1 });
function V(e) {
    let { parentChannel: t, transitionState: n, onClose: a } = e,
        u = i.useMemo(() => t.availableTags ?? [], [t.availableTags]),
        [{ textValue: k, richValue: M }, R] = i.useState(() => (0, m.N3)()),
        [_, w] = i.useState(!1),
        [P, O] = i.useState(() => new Set()),
        H = (0, v.t4)(P),
        {
            application: V,
            noMicTag: W,
            voiceChatEnabled: q,
            voiceToggleDisabled: $,
            isTagRequired: K,
            hasTagRequiredError: Y,
            isSlowmodeEnabled: Q,
            rateLimitPerUser: X,
            slowmodeCooldownGuess: J,
            isBypassSlowmode: Z,
            submitting: ee,
            canSubmit: et,
            submit: en,
        } = (function (e) {
            let { parentChannel: t, description: n, appliedTagIds: l, upload: s, onThreadCreated: a } = e,
                { application: r } = (0, v._k)(t.id),
                o = (0, A.T)(t.gameId),
                c = (0, p.bG)(
                    [y.A, E.A],
                    () => {
                        for (let e of o) {
                            let t = (0, C.A)(y.A, E.A, e);
                            if (null != t && (0, v.Ij)(t)) return t;
                        }
                        return null;
                    },
                    [o],
                ),
                { noMicTag: d, voiceChatEnabled: u, voiceToggleDisabled: m } = (0, v.Qq)(t.availableTags ?? [], l),
                h = i.useMemo(() => {
                    if (null != c && (0, v.Ij)(c)) return { type: I.xL.JOIN, activity: c };
                }, [c]),
                g = (0, N.w0)({
                    parentChannel: t,
                    name: (0, v.Zu)(n),
                    appliedTags: l,
                    activityAction: h,
                    applicationId: r?.id,
                    voiceChatEnabled: u,
                    upload: s,
                    onThreadCreated: a,
                }),
                x = t.hasFlag(T.lx.REQUIRE_TAG),
                f = x && 0 === l.size,
                { rateLimitPerUser: j } = t,
                k = j > 0,
                M = (0, p.bG)([S.A], () => S.A.getSlowmodeCooldownGuess(t.id, S.R.CreateThread)),
                R = (0, b._i)(t),
                [_, w] = i.useState(!1),
                [P, L] = i.useState(!1),
                D = !_ && n.trim().length > 0 && n.length <= 120 && !(k && !R && M > 0),
                O = i.useCallback(async () => {
                    if (D) {
                        if (f) return void L(!0);
                        w(!0);
                        try {
                            await g(n);
                        } catch {
                            w(!1);
                        }
                    }
                }, [D, f, g, n]);
            return {
                application: r,
                noMicTag: d,
                voiceChatEnabled: u,
                voiceToggleDisabled: m,
                isTagRequired: x,
                hasTagRequiredError: P && f,
                isSlowmodeEnabled: k,
                rateLimitPerUser: j,
                slowmodeCooldownGuess: M,
                isBypassSlowmode: R,
                submitting: _,
                canSubmit: D,
                submit: O,
            };
        })({
            parentChannel: t,
            description: k,
            appliedTagIds: P,
            upload: j.Se,
            onThreadCreated: (e) => {
                ((0, f.GS)(e), a());
            },
        }),
        el = i.useCallback((e, t, n) => {
            R({ textValue: t, richValue: n });
        }, []),
        ei = i.useCallback((e) => {
            O((t) => {
                let n = new Set(t);
                return (n.has(e) ? n.delete(e) : n.add(e), n);
            });
        }, []),
        es = i.useCallback(
            (e) => {
                null != W &&
                    O((t) => {
                        let n = new Set(t);
                        return (e ? n.delete(W.id) : n.add(W.id), n);
                    });
            },
            [W],
        );
    return (0, l.jsx)(s.a, {
        title: D.intl.string(L.default.tOsHsu),
        transitionState: n,
        onClose: a,
        actions: [
            { variant: "secondary", text: D.intl.string(D.t["ETE/oC"]), onClick: a, disabled: ee },
            { variant: "primary", text: D.intl.string(D.t.CumH4u), onClick: en, disabled: !et, loading: ee },
        ],
        children: (0, l.jsxs)("div", {
            className: F.rf,
            children: [
                (0, l.jsx)(r.D, {
                    required: !0,
                    label: D.intl.string(L.default["/mEbGf"]),
                    children: (0, l.jsx)(h.Ay, {
                        type: U,
                        channel: t,
                        placeholder: D.intl.string(L.default["SU/IAE"]),
                        textValue: k,
                        richValue: M,
                        focused: _,
                        onChange: el,
                        onFocus: () => w(!0),
                        onBlur: () => w(!1),
                        onSubmit: B,
                        parentModalKey: z,
                        disableThemedBackground: !0,
                        maxCharacterCount: 120,
                        showRemainingCharsAfterCount: 120,
                        editorClassName: F.s7,
                    }),
                }),
                u.length > 0
                    ? (0, l.jsx)(r.D, {
                          label: D.intl.string(D.t.KM6lRG),
                          required: K,
                          errorMessage: Y ? D.intl.string(D.t.xPfNQi) : void 0,
                          description: D.intl.formatToPlainString(L.default["yoIAe/"], { tagsMax: 5 }),
                          children: (0, l.jsx)("div", {
                              className: F.GA,
                              children: u.map((e) =>
                                  (0, l.jsx)(
                                      g.Ay,
                                      {
                                          tag: e,
                                          size: g.Ay.Sizes.SMALL,
                                          selected: P.has(e.id),
                                          onClick: !H || P.has(e.id) ? () => ei(e.id) : void 0,
                                          disabled: !P.has(e.id) && H,
                                      },
                                      e.id,
                                  ),
                              ),
                          }),
                      })
                    : null,
                (0, l.jsx)(r.D, {
                    layout: "horizontal",
                    label: D.intl.string(L.default.Xd2NFi),
                    description: D.intl.string(L.default.G91SYQ),
                    children: (0, l.jsx)(o.m, {
                        text: D.intl.formatToPlainString(L.default["0s2ICk"], { noMicTagName: "No Mic" }),
                        shouldShow: null == W,
                        asContainer: !0,
                        children: (0, l.jsx)(c.d, { checked: q, onChange: es, disabled: $ }),
                    }),
                }),
                null != V &&
                    (0, l.jsx)(G, {
                        application: V,
                        size: "md",
                        analyticsLocation: d.A.GAME_INVITE_CHANNEL_POST_CREATION,
                    }),
                Q
                    ? (0, l.jsx)("div", {
                          className: F.Vw,
                          children: (0, l.jsx)(x.A, {
                              rateLimitPerUser: X,
                              slowmodeCooldownGuess: J,
                              isBypassSlowmode: Z,
                              leadingIcon: !0,
                          }),
                      })
                    : null,
            ],
        }),
    });
}
