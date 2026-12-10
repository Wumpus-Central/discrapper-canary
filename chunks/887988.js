l.d(n, { A: () => E });
var t = l(477900),
    a = l(582128),
    r = l(503698),
    i = l.n(r),
    s = l(855986),
    u = l(688810),
    o = l(674658),
    d = l(872200),
    c = l(637193),
    g = l(536572),
    v = l(919395),
    f = l(841183),
    h = l(84540),
    p = l(836602),
    b = l(930349),
    m = l(993408),
    A = l(841702),
    I = l(746002),
    y = l(515718),
    C = l(94039);
function k(e) {
    let n = (0, I.getCollectiblesItemAssetUrl)({ skuId: e.skuId, assetFormat: I.CollectiblesItemAssetFormat.STATIC });
    null != n && (0, y.NN)(n).catch(() => {});
}
var x = l(792996),
    N = l(352497),
    j = l(249360);
function P(e) {
    let {
            user: n,
            guildId: l,
            nameplatePreview: r,
            isEmpty: u,
            hasMainProfileFallback: o,
            isInteracting: c,
            disabled: g,
        } = e,
        v = (0, s.bG)([p.A], () => p.A.getPendingChanges(null).pendingGlobalName),
        f = (0, s.bG)([p.A], () => p.A.getPendingChanges(l ?? null).pendingNickname),
        h = (0, s.bG)([p.A], () => p.A.getPendingChanges(l ?? null).pendingDisplayNameStyles),
        b = (0, s.bG)([p.A], () => p.A.getPendingChanges(null).pendingPrimaryGuildId),
        I = (0, s.bG)([p.A], () => p.A.getPendingChanges(l ?? null).pendingAvatar),
        y = (function (e) {
            let { enabled: n, isInteracting: l } = e,
                { categories: t, purchases: r } = (0, A.Ay)({ stalePurchasesOK: !0, skipFetch: !n }),
                i = a.useMemo(() => (0, m.zd)(r, t), [r, t]),
                s = (0, C.A)({ enabled: n, isInteracting: l, items: i, preload: k });
            return null != s ? { skuId: s.skuId, asset: s.asset, label: s.label, palette: s.palette } : null;
        })({ enabled: u && !o && !g, isInteracting: c }),
        x = null != y,
        P = x ? void 0 : r?.label;
    return (0, t.jsx)("div", {
        className: i()(N.M, { [j.O]: x }),
        role: null != P ? "img" : void 0,
        "aria-label": P,
        children: (0, t.jsx)("div", {
            "aria-hidden": !0,
            children: (0, t.jsx)(d.A, {
                user: n,
                guildId: l ?? void 0,
                nameplate: x ? y : r,
                showPlaceholderUser: (u && !o) || !c,
                isHighlighted: c,
                pendingGlobalName: v,
                pendingNickname: f,
                pendingDisplayNameStyles: h,
                pendingPrimaryGuildId: b,
                pendingAvatar: I,
            }),
        }),
    });
}
function E(e) {
    let { user: n, guildId: l, disabled: r, errorMessageId: i } = e,
        s = a.useRef(null),
        { analyticsLocations: d } = (0, u.Ay)(),
        p = null != l,
        { guildNameplate: m, pendingNameplate: A } = (0, v.rv)(n, l ?? void 0),
        I = n.collectibles?.nameplate,
        y = p ? m : I,
        C = void 0 !== A,
        k = null === A || (!C && null == y),
        N = p && null != I,
        j = (0, v.lw)({ pendingValue: A, userValue: I, guildValue: m, guildId: l ?? void 0 }),
        { product: E } = (0, o.q)(j?.skuId),
        w = C ? null != A : null != y,
        R =
            null != j && w
                ? {
                      onClick: () => (0, h.p)({ guildId: l ?? void 0, nameplate: null }),
                      type: N ? "reset" : "remove",
                      accessibleLabel: x.intl.string(N ? x.t.neYqhR : x.t["9zwziY"]),
                  }
                : void 0,
        S = a.useCallback(() => {
            (0, c.p)({ analyticsLocations: d, guildId: l ?? void 0, stackingBehavior: "stack", returnRef: s });
        }, [d, l]);
    return (0, t.jsx)(b.A, {
        buttonRef: s,
        affordance: k && !N ? "add" : R,
        variant: "bar",
        onClick: S,
        fieldA11yLabel: x.intl.string(x.t.x5CoXR),
        editButtonA11yLabel: x.intl.string(x.t.BwdeM1),
        currentValueA11yLabel: (0, f.ll)({
            nameplatePreview: j,
            productName: (0, g.VG)(E),
            hasPendingSelection: null != A,
        }),
        "aria-haspopup": "dialog",
        disabled: r,
        errorMessageId: i,
        renderPreview: (e) =>
            (0, t.jsx)(P, {
                user: n,
                guildId: l,
                nameplatePreview: j,
                isEmpty: k,
                hasMainProfileFallback: N,
                isInteracting: e,
                disabled: r,
            }),
    });
}
