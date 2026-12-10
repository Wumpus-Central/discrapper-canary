l.d(n, { A: () => T });
var t = l(477900),
    i = l(582128),
    r = l(503698),
    a = l.n(r),
    s = l(855986),
    u = l(778712),
    o = l(97808),
    d = l(688810),
    c = l(601255),
    g = l(562819),
    v = l(674658),
    f = l(898461),
    p = l(536572),
    h = l(919395),
    b = l(71393),
    m = l(253400),
    A = l(841183),
    I = l(84540),
    y = l(854627),
    C = l(930349),
    k = l(993408),
    x = l(841702),
    j = l(486020),
    N = l(515718),
    P = l(94039);
function E(e) {
    return null != e.asset && "" !== e.asset;
}
var S = l(792996),
    R = l(214097),
    w = l(249360);
let D = u._3.SIZE_72,
    L = m.Ay.getEnableHardwareAcceleration() ? o.Js : o.eu;
function G(e) {
    let {
            user: n,
            guildId: l,
            isEmpty: r,
            isPreviewingMainProfileFallback: s,
            hasPendingChange: u,
            avatarDecorationPreview: o,
            isInteracting: d,
            disabled: c,
            imageDescription: v,
        } = e,
        f = (function (e) {
            let { size: n, enabled: l, isInteracting: t } = e,
                { categories: r, purchases: a } = (0, x.Ay)({ stalePurchasesOK: !0, skipFetch: !l }),
                s = i.useMemo(() => (0, k.ps)(a, r).filter(E), [a, r]),
                u = i.useCallback(
                    (e) => {
                        let l = (0, j.F_)({
                            avatarDecoration: { asset: e.asset, skuId: e.skuId },
                            canAnimate: !0,
                            size: (0, g.Te)(n),
                        });
                        null != l && (0, N.NN)(l).catch(() => {});
                    },
                    [n],
                ),
                o = (0, P.A)({ enabled: l, isInteracting: t, items: s, preload: u });
            return null != o ? { asset: o.asset, skuId: o.skuId } : null;
        })({ size: D, enabled: r && !s && !c, isInteracting: d }),
        p = null != f,
        h = p ? "placeholder" : s ? "fallback" : "default",
        {
            avatarDecorationSrc: b,
            avatarSrc: m,
            avatarPlaceholderSrc: A,
        } = (0, y.A)({
            userId: n.id,
            guildId: l,
            size: D,
            showPending: !0,
            avatarDecorationOverride: p ? f : u ? o : void 0,
            animateOnHover: !d,
        }),
        I = "default" === h && null != b && d;
    return (0, t.jsx)(L, {
        className: a()({ [R.yT]: null == b, [w.O]: "placeholder" === h }),
        src: I ? m : A,
        imageClassName: I ? R.WG : void 0,
        avatarDecoration: b,
        size: D,
        "aria-label": v ?? void 0,
        "aria-hidden": null == v,
    });
}
function T(e) {
    let { user: n, guildId: l, disabled: r, errorMessageId: a } = e,
        u = (0, i.useRef)(null),
        { analyticsLocations: o } = (0, d.Ay)(),
        m = (0, s.bG)([b.A], () => (null != l ? b.A.getGuild(l) : null)),
        y = null != l,
        k = (0, h.a4)({ user: n }),
        x = (0, h.a4)({ user: n, guildId: l ?? void 0 }),
        { pendingAvatarDecoration: j } = (0, h.CP)(l ?? void 0),
        N = void 0 !== j,
        P = null === j || (!N && null == x),
        E = y && null != k,
        R = P && E,
        w = (0, c.A)((0, h.lw)({ userValue: k, guildValue: x, pendingValue: j, guildId: l })),
        { product: D } = (0, v.q)(w?.skuId),
        L = P && !R ? null : (D?.items.find(f.T)?.label ?? null),
        T = N ? null != j : null != x,
        M =
            null != w && T
                ? {
                      onClick: () => (0, I.p)({ guildId: l ?? void 0, avatarDecoration: null }),
                      type: E ? "reset" : "remove",
                      accessibleLabel: S.intl.string(E ? S.t.pJsnPf : S.t["2U4Bga"]),
                  }
                : void 0;
    return (0, t.jsx)(C.A, {
        buttonRef: u,
        affordance: P && !E ? "add" : M,
        variant: "square",
        onClick: function () {
            return (0, g.L)({ analyticsLocations: o, guild: m ?? void 0, stackingBehavior: "stack", returnRef: u });
        },
        fieldA11yLabel: S.intl.string(S.t["7v0T9P"]),
        editButtonA11yLabel: S.intl.string(S.t.HykynS),
        currentValueA11yLabel: (0, A.hH)({
            avatarDecorationPreview: w,
            productName: (0, p.VG)(D),
            hasPendingSelection: null != j,
            isPreviewingMainProfileFallback: R,
        }),
        a11yHint: R ? (0, A.aD)((0, p.VG)(D) ?? S.intl.string(S.t.K77yQe)) : void 0,
        "aria-haspopup": "dialog",
        disabled: r,
        errorMessageId: a,
        renderPreview: (e) =>
            (0, t.jsx)(G, {
                user: n,
                guildId: l,
                isEmpty: P,
                isPreviewingMainProfileFallback: R,
                hasPendingChange: N,
                avatarDecorationPreview: w,
                isInteracting: e,
                disabled: r,
                imageDescription: L,
            }),
    });
}
