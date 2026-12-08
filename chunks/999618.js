l.d(n, { A: () => T });
var t = l(477900),
    a = l(582128),
    r = l(503698),
    i = l.n(r),
    s = l(855986),
    u = l(778712),
    o = l(97808),
    d = l(688810),
    c = l(601255),
    g = l(562819),
    v = l(674658),
    f = l(898461),
    h = l(536572),
    p = l(919395),
    b = l(71393),
    m = l(253400),
    A = l(841183),
    I = l(84540),
    y = l(854627),
    C = l(930349),
    k = l(993408),
    x = l(841702),
    N = l(486020),
    j = l(515718),
    P = l(94039);
function E(e) {
    return null != e.asset && "" !== e.asset;
}
var w = l(792996),
    R = l(214097),
    S = l(249360);
let D = u._3.SIZE_72,
    L = m.Ay.getEnableHardwareAcceleration() ? o.Js : o.eu;
function M(e) {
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
                { categories: r, purchases: i } = (0, x.Ay)({ stalePurchasesOK: !0, skipFetch: !l }),
                s = a.useMemo(() => (0, k.ps)(i, r).filter(E), [i, r]),
                u = a.useCallback(
                    (e) => {
                        let l = (0, N.F_)({
                            avatarDecoration: { asset: e.asset, skuId: e.skuId },
                            canAnimate: !0,
                            size: (0, g.Te)(n),
                        });
                        null != l && (0, j.NN)(l).catch(() => {});
                    },
                    [n],
                ),
                o = (0, P.A)({ enabled: l, isInteracting: t, items: s, preload: u });
            return null != o ? { asset: o.asset, skuId: o.skuId } : null;
        })({ size: D, enabled: r && !s && !c, isInteracting: d }),
        h = null != f,
        p = h ? "placeholder" : s ? "fallback" : "default",
        {
            avatarDecorationSrc: b,
            avatarSrc: m,
            avatarPlaceholderSrc: A,
        } = (0, y.A)({
            userId: n.id,
            guildId: l,
            size: D,
            showPending: !0,
            avatarDecorationOverride: h ? f : u ? o : void 0,
            animateOnHover: !d,
        }),
        I = "default" === p && null != b && d;
    return (0, t.jsx)(L, {
        className: i()({ [R.yT]: null == b, [S.O]: "placeholder" === p }),
        src: I ? m : A,
        imageClassName: I ? R.WG : void 0,
        avatarDecoration: b,
        size: D,
        "aria-label": v ?? void 0,
        "aria-hidden": null == v,
    });
}
function T(e) {
    let { user: n, guildId: l, disabled: r, errorMessageId: i } = e,
        u = (0, a.useRef)(null),
        { analyticsLocations: o } = (0, d.Ay)(),
        m = (0, s.bG)([b.A], () => (null != l ? b.A.getGuild(l) : null)),
        y = null != l,
        k = (0, p.a4)({ user: n }),
        x = (0, p.a4)({ user: n, guildId: l ?? void 0 }),
        { pendingAvatarDecoration: N } = (0, p.CP)(l ?? void 0),
        j = void 0 !== N,
        P = null === N || (!j && null == x),
        E = y && null != k,
        R = P && E,
        S = (0, c.A)((0, p.lw)({ userValue: k, guildValue: x, pendingValue: N, guildId: l })),
        { product: D } = (0, v.q)(S?.skuId),
        L = P ? null : D?.items.find(f.T)?.label,
        T = j ? null != N : null != x,
        G =
            null != S && T
                ? {
                      onClick: () => (0, I.p)({ guildId: l ?? void 0, avatarDecoration: null }),
                      type: E ? "reset" : "remove",
                      accessibleLabel: w.intl.string(E ? w.t.pJsnPf : w.t["2U4Bga"]),
                  }
                : void 0;
    return (0, t.jsx)(C.A, {
        buttonRef: u,
        affordance: P && !E ? "add" : G,
        variant: "square",
        onClick: function () {
            return (0, g.L)({ analyticsLocations: o, guild: m ?? void 0, stackingBehavior: "stack", returnRef: u });
        },
        fieldA11yLabel: w.intl.string(w.t["7v0T9P"]),
        editButtonA11yLabel: w.intl.string(w.t.HykynS),
        currentValueA11yLabel: (0, A.hH)({
            avatarDecorationPreview: S,
            productName: (0, h.VG)(D),
            hasPendingSelection: null != N,
        }),
        "aria-haspopup": "dialog",
        disabled: r,
        errorMessageId: i,
        renderPreview: (e) =>
            (0, t.jsx)(M, {
                user: n,
                guildId: l,
                isEmpty: P,
                isPreviewingMainProfileFallback: R,
                hasPendingChange: j,
                avatarDecorationPreview: S,
                isInteracting: e,
                disabled: r,
                imageDescription: L,
            }),
    });
}
