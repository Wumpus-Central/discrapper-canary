l.d(n, { A: () => E });
var t = l(477900),
    i = l(582128),
    r = l(503698),
    a = l.n(r),
    s = l(855986),
    u = l(688810),
    o = l(674658),
    d = l(872200),
    c = l(637193),
    g = l(536572),
    v = l(919395),
    f = l(841183),
    p = l(84540),
    h = l(836602),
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
var x = l(146587),
    j = l(352497),
    N = l(249360);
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
        v = (0, s.bG)([h.A], () => h.A.getPendingChanges(null).pendingGlobalName),
        f = (0, s.bG)([h.A], () => h.A.getPendingChanges(l ?? null).pendingNickname),
        p = (0, s.bG)([h.A], () => h.A.getPendingChanges(l ?? null).pendingDisplayNameStyles),
        b = (0, s.bG)([h.A], () => h.A.getPendingChanges(null).pendingPrimaryGuildId),
        I = (0, s.bG)([h.A], () => h.A.getPendingChanges(l ?? null).pendingAvatar),
        y = (function (e) {
            let { enabled: n, isInteracting: l } = e,
                { categories: t, purchases: r } = (0, A.Ay)({ stalePurchasesOK: !0, skipFetch: !n }),
                a = i.useMemo(() => (0, m.zd)(r, t), [r, t]),
                s = (0, C.A)({ enabled: n, isInteracting: l, items: a, preload: k });
            return null != s ? { skuId: s.skuId, asset: s.asset, label: s.label, palette: s.palette } : null;
        })({ enabled: u && !o && !g, isInteracting: c }),
        x = null != y,
        P = x ? void 0 : r?.label;
    return (0, t.jsx)("div", {
        className: a()(j.M, { [N.O]: x }),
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
                pendingDisplayNameStyles: p,
                pendingPrimaryGuildId: b,
                pendingAvatar: I,
            }),
        }),
    });
}
function E(e) {
    let { user: n, guildId: l, disabled: r, errorMessageId: a } = e,
        s = i.useRef(null),
        { analyticsLocations: d } = (0, u.Ay)(),
        h = null != l,
        { guildNameplate: m, pendingNameplate: A } = (0, v.rv)(n, l ?? void 0),
        I = n.collectibles?.nameplate,
        y = h ? m : I,
        C = void 0 !== A,
        k = null === A || (!C && null == y),
        j = h && null != I,
        N = k && j,
        E = (0, v.lw)({ pendingValue: A, userValue: I, guildValue: m, guildId: l ?? void 0 }),
        { product: S } = (0, o.q)(E?.skuId),
        w = C ? null != A : null != y,
        D =
            null != E && w
                ? {
                      onClick: () => (0, p.p)({ guildId: l ?? void 0, nameplate: null }),
                      type: j ? "reset" : "remove",
                      accessibleLabel: x.intl.string(j ? x.t.neYqhR : x.t["9zwziY"]),
                  }
                : void 0,
        R = i.useCallback(() => {
            (0, c.p)({ analyticsLocations: d, guildId: l ?? void 0, stackingBehavior: "stack", returnRef: s });
        }, [d, l]);
    return (0, t.jsx)(b.A, {
        buttonRef: s,
        affordance: k && !j ? "add" : D,
        variant: "bar",
        onClick: R,
        fieldA11yLabel: x.intl.string(x.t.x5CoXR),
        editButtonA11yLabel: x.intl.string(x.t.BwdeM1),
        currentValueA11yLabel: (0, f.ll)({
            nameplatePreview: E,
            productName: (0, g.VG)(S),
            hasPendingSelection: null != A,
            isPreviewingMainProfileFallback: N,
        }),
        a11yHint: N ? (0, f.aD)((0, g.VG)(S) ?? x.intl.string(x.t.s9kNKK)) : void 0,
        "aria-haspopup": "dialog",
        disabled: r,
        errorMessageId: a,
        renderPreview: (e) =>
            (0, t.jsx)(P, {
                user: n,
                guildId: l,
                nameplatePreview: E,
                isEmpty: k,
                hasMainProfileFallback: j,
                isInteracting: e,
                disabled: r,
            }),
    });
}
