t.d(n, { default: () => td });
var i,
    s = t(477900),
    r = t(582128),
    l = t(284009),
    a = t.n(l),
    c = t(613412),
    d = t(334279),
    o = t(164636),
    u = t(778712),
    m = t(231723),
    p = t(234103),
    f = t(793574),
    g = t(688810),
    E = t(139286),
    h = t(468450),
    x = t(101058),
    v = t(836602),
    I = t(917445),
    N = t(652165),
    A = t(287809),
    j = t(129230),
    y = t(969935),
    R = t(857512),
    k = t(298072),
    C = t(993408),
    _ = t(503089),
    T = t(966619),
    O = t(442372),
    L = t(623373),
    P = t(536572),
    b = t(177366),
    S = t(575593);
function D(e, n) {
    return e.type === S.R.VARIANTS_GROUP ? (null != n ? e.variants?.[n] : void 0) : e;
}
var w = t(212407),
    B = t(935094),
    F = t(503698),
    M = t.n(F),
    G = t(834730),
    U = t(939249),
    H = t(534514),
    z = t(195684),
    V = t(818296),
    W = t(288106),
    X = t(604913);
t(321073);
var q = t(792996);
function $(e) {
    let n = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
    if (n) return q.intl.formatToPlainString(q.t["/0Yndu"], { num: e.bundledProducts?.length });
    let t = e.bundledProducts ?? [],
        i = [],
        s = !1;
    for (let e of t)
        switch (e.type) {
            case S.R.AVATAR_DECORATION:
                i.push(q.intl.formatToPlainString(q.t.Ntv9Jt, { itemName: e.name }));
                break;
            case S.R.PROFILE_EFFECT:
                i.push(q.intl.formatToPlainString(q.t["3Y8q7a"], { itemName: e.name }));
                break;
            case S.R.NAMEPLATE:
                (i.push(q.intl.formatToPlainString(q.t["2keXky"], { itemName: e.name })), (s = !0));
        }
    if (s) {
        let e = i.join(", ").replace(/, ([^,]*)$/, " & $1");
        return q.intl.formatToPlainString(q.t.Ofrqj6, { joinedItems: e });
    }
    let r = i.join(" & ");
    return q.intl.formatToPlainString(q.t.Ofrqj6, { joinedItems: r });
}
var Y = t(306396);
function K(e) {
    return (0, C.aw)(e)
        ? q.intl.formatToPlainString(q.t["1tUCAO"], { count: e.items.length })
        : (function (e) {
              let n = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
              if (null != e && null != e.summary && "" !== e.summary) {
                  if (e.type === S.R.BUNDLE && e.summary.includes("{joinedItems}")) {
                      let t = $(e, n);
                      return e.summary.replace("{joinedItems}", t);
                  }
                  return e.summary;
              }
              switch (e?.type) {
                  case S.R.AVATAR_DECORATION:
                      return q.intl.string(q.t["3lv7q2"]);
                  case S.R.PROFILE_EFFECT:
                      return q.intl.string(q.t.VhJL72);
                  case S.R.NAMEPLATE:
                      return q.intl.string(q.t.ik37EZ);
                  case S.R.PROFILE_FRAME:
                      return q.intl.string(q.t.fWzWPp);
                  case S.R.BUNDLE:
                      return $(e, n);
                  default:
                      return "";
              }
          })(e);
}
function Z(e) {
    let n = (0, V.g)(e);
    if (null != n) {
        let t = K(e);
        switch (n.tenantMetadata?.collectibles?.type) {
            case X.hE.COLLECT_AND_CLAIM:
                if (n.rewardStatus !== W.GM.IN_PROGRESS) return t;
                if ((0, C.aw)(e))
                    return q.intl.formatToPlainString(q.t["vI+3Ok"], {
                        itemCount: (0, Y.oO)(e, n.tenantMetadata.collectibles.collectionId),
                    });
                return q.intl.formatToPlainString(q.t.wBhFsO, { itemDescription: t.replace(/\.$/, "") });
            case X.hE.TARGETED_OFFER:
            default:
                return t;
        }
    }
    return K(e);
}
var J = t(758836),
    Q = t(690901);
function ee(e) {
    let { name: n, typeLabel: t } = e;
    return (0, s.jsxs)(G.E, {
        variant: "body-sm/medium",
        className: Q.mC,
        "aria-live": "polite",
        children: [
            (0, s.jsx)("span", { className: Q.kx, children: n }),
            null != t && (0, s.jsx)("span", { className: Q.FP, children: t }),
        ],
    });
}
let en = { [S.R.AVATAR_DECORATION]: !0, [S.R.PROFILE_FRAME]: !0 };
function et(e) {
    let { item: n, index: t, isSelected: i, setSelected: l, label: a, trackedSkuId: c, onTrackClick: d } = e,
        o = r.useMemo(() => ({ skuId: n.skuId, type: n.type, items: [n] }), [n]),
        u = r.useCallback(() => {
            (d(J.sH.BUNDLE_VIEW_PRODUCT, c), l(t));
        }, [d, c, l, t]),
        m = !0 === en[n.type];
    return (0, s.jsx)(U.D, {
        tag: "div",
        role: "radio",
        "aria-checked": i,
        tabIndex: i ? 0 : -1,
        className: M()(Q.xn, { [Q.Y4]: i, [Q.u8]: m }),
        onClick: u,
        "aria-label": a,
        children: (0, s.jsx)("div", { className: Q.Yf, children: (0, s.jsx)(z.O, { product: o }) }),
    });
}
var ei = t(442759),
    es = t(872200),
    er = t(139136),
    el = t(395744),
    ea = t(929283),
    ec = t(650228);
function ed(e) {
    let {
        item: n,
        user: t,
        bundleFirstAvatarDecoration: i,
        isBundle: r,
        pendingAvatarSrc: l,
        pendingAvatarDecoration: a,
        pendingDisplayNameStyles: c,
        pendingGlobalName: d,
    } = e;
    switch (n.type) {
        case S.R.AVATAR_DECORATION:
            return (0, s.jsx)("div", {
                className: ec.h1,
                children: (0, s.jsx)(ea.i, { user: t, item: n, avatarSrcOverride: l, isHighlighted: !0 }),
            });
        case S.R.PROFILE_EFFECT:
            return (0, s.jsx)("div", {
                className: r ? ec.sm : ec.VY,
                children: (0, s.jsx)(er.A, {
                    skuId: n.skuId,
                    removeSetHeight: !0,
                    isHighlighted: !0,
                    delayProfileEffectIntro: !0,
                }),
            });
        case S.R.PROFILE_FRAME:
            return (0, s.jsx)("div", { className: r ? ec.ob : ec.fE, children: (0, s.jsx)(el.A, { frame: n }) });
        case S.R.NAMEPLATE:
            return (0, s.jsx)("div", {
                className: ec.Dz,
                children: (0, s.jsx)(es.A, {
                    className: ec.M4,
                    nameplate: n,
                    user: t,
                    nameplatePreviewSize: "large",
                    pendingAvatarDecoration: i ?? a,
                    pendingDisplayNameStyles: c,
                    pendingGlobalName: d,
                    isHighlighted: !0,
                    hideDecorators: !0,
                }),
            });
        default:
            return null;
    }
}
function eo(e) {
    let { user: n, selectedProduct: t, previewingProduct: i, selectedBundleSlide: r, pendingProfile: l } = e,
        a = i ?? t,
        { firstAvatarDecoration: c } = (0, ei.f5)(a),
        { pendingChanges: d, pendingAvatarSrc: o } = l,
        u = a.items[r] ?? a.items[0];
    return null == u
        ? null
        : (0, s.jsx)(ed, {
              item: u,
              user: n,
              bundleFirstAvatarDecoration: c,
              isBundle: (0, C.aw)(a),
              pendingAvatarSrc: o,
              pendingAvatarDecoration: d.pendingAvatarDecoration,
              pendingDisplayNameStyles: d.pendingDisplayNameStyles,
              pendingGlobalName: d.pendingGlobalName,
          });
}
var eu = t(846957);
function em(e) {
    let { selectedProduct: n, previewingProduct: t } = e;
    return (0, s.jsx)(eu.B, { product: t ?? n });
}
var ep = t(975571),
    ef = t(740076),
    eg = t(784054),
    eE = t(652215),
    eh = t(422460);
function ex(e) {
    let { skuId: n } = e;
    return (0, J.EZ)(n)
        ? (0, s.jsx)(G.E, {
              variant: "body-sm/normal",
              className: eh.CU,
              children: q.intl.format(q.t.Q1scdE, {
                  helpdeskArticle: ep.A.getArticleURL(eE.MVz.FRACTIONAL_PREMIUM_ABOUT),
              }),
          })
        : null;
}
function ev(e) {
    let { productRecord: n, productName: t, selectedProduct: i, previewingVariantIndexProps: l } = e,
        { previewingVariantIndex: a, handleEntering: c, handleLeaving: d } = l,
        o = D(n, a) ?? i,
        u = Z(o),
        { disabledReason: m } = (0, ef.I)(i.skuId),
        p = (0, k.Q)(n),
        f = (0, L.B1)(n),
        g = f ? n.variants[a ?? p] : null,
        E = r.useRef(null);
    return (
        r.useLayoutEffect(() => {
            null != E.current && ((E.current.tabIndex = -1), E.current.focus());
        }, [n.skuId]),
        (0, s.jsxs)(s.Fragment, {
            children: [
                (0, s.jsxs)("div", {
                    className: eh.sn,
                    children: [
                        (0, s.jsx)(H.D, { ref: E, variant: "heading-xl/semibold", className: eh.R_, children: t }),
                        (0, s.jsx)(G.E, { variant: "body-sm/normal", children: u }),
                        (0, s.jsx)(ex, { skuId: o.skuId }),
                        null !== m && (0, s.jsx)(G.E, { variant: "body-xs/normal", className: eh.H$, children: m }),
                    ],
                }),
                f &&
                    (0, s.jsxs)(s.Fragment, {
                        children: [
                            null != g &&
                                (0, s.jsx)(G.E, {
                                    variant: "body-xs/medium",
                                    color: "text-subtle",
                                    className: eh.a9,
                                    lineClamp: 1,
                                    children: q.intl.format(q.t.EcaRWt, {
                                        value: (0, s.jsx)("span", { className: eh.I8, children: g.variantLabel }),
                                    }),
                                }),
                            (0, s.jsx)("div", {
                                className: eh._x,
                                children: (0, s.jsx)(eg.A, {
                                    skuId: n.skuId,
                                    onVariantEnter: c,
                                    onVariantExit: d,
                                    wrap: !0,
                                }),
                            }),
                        ],
                    }),
            ],
        })
    );
}
var eI =
        (((i = {}).COLLECTIBLE = "COLLECTIBLE"),
        (i.BUNDLE = "BUNDLE"),
        (i.EXTERNAL_ORB_BADGE = "EXTERNAL_ORB_BADGE"),
        (i.EXTERNAL_FRACTIONAL_NITRO = "EXTERNAL_FRACTIONAL_NITRO"),
        (i.EXTERNAL_GENERIC = "EXTERNAL_GENERIC"),
        i),
    eN = t(97808),
    eA = t(346055),
    ej = t(993077),
    ey = t(245604),
    eR = t(460905),
    ek = t(262295),
    eC = t(685073),
    e_ = t(432005),
    eT = t(963852),
    eO = t(763754),
    eL = t(20851),
    eP = t(641318),
    eb = t(448645),
    eS = t(780898),
    eD = t(158008);
function ew(e) {
    let { user: n, innerClassName: t } = e;
    return (0, s.jsx)("div", {
        className: eD.mV,
        children: (0, s.jsx)(ek.A, {
            avatar: (0, s.jsx)(eN.eu, {
                src: n.avatarSrc,
                size: u._3.SIZE_32,
                "aria-label": n.name,
                status: eE.clD.ONLINE,
            }),
            name: n.name,
            innerClassName: M()(eD.$L, t),
        }),
    });
}
function eB(e) {
    let { user: n, nameplate: t, avatarDecoration: i, pendingDisplayNameStyles: r, pendingGlobalName: l } = e,
        a = (0, eS.Ov)();
    return (0, s.jsx)("div", {
        className: eD.nJ,
        role: "img",
        "aria-label": q.intl.formatToPlainString(q.t["95pCSf"], { a11y_text: t.label }),
        children: (0, s.jsxs)(eA.M, {
            children: [
                (0, s.jsx)(ew, { user: a.mallow, innerClassName: eD.ab }),
                (0, s.jsxs)(G.E, {
                    variant: "body-sm/semibold",
                    className: eD.OS,
                    children: [q.intl.string(q.t["yzW/fZ"]), " - 3"],
                }),
                (0, s.jsx)(ew, { user: a.phibi, innerClassName: eD.e9 }),
                (0, s.jsx)("div", {
                    className: eD.mV,
                    children: (0, s.jsx)(es.A, {
                        className: eD.M4,
                        innerClassName: eD.e9,
                        user: n,
                        nameplate: t,
                        showStatus: !0,
                        isHighlighted: !0,
                        skipEffectDisplayName: !0,
                        pendingAvatarDecoration: i,
                        pendingDisplayNameStyles: r,
                        pendingGlobalName: l,
                        hideDecorators: !0,
                    }),
                }),
                (0, s.jsx)(ew, { user: a.locke, innerClassName: eD.e9 }),
                (0, s.jsxs)(G.E, {
                    variant: "body-sm/semibold",
                    className: eD.OS,
                    children: [q.intl.string(q.t["NG43/6"]), " - 12"],
                }),
                (0, s.jsx)(ew, { user: a.boom, innerClassName: eD.bD }),
                (0, s.jsx)(ew, { user: a.cherry, innerClassName: eD.bD }),
            ],
        }),
    });
}
function eF(e) {
    let {
            user: n,
            avatarDecoration: t,
            pendingAvatarSrc: i,
            pendingPrimaryGuildId: r,
            pendingDisplayNameStyles: l,
            pendingGlobalName: a,
        } = e,
        c = (function (e) {
            let { author: n } = e;
            return (0, e_.rh)({
                ...(0, eT.Ay)({ author: n, channelId: "1337", content: q.intl.string(q.t.d5YwK5) }),
                state: eE.cmJ.SENT,
                id: "0",
            });
        })({ author: n }),
        d = (0, eC.gS)(r),
        o = (0, eO.p_)(c),
        u = {
            ...o,
            nick:
                void 0 !== a
                    ? (0, h.eh)({ pendingNickname: void 0, pendingGlobalName: a, user: n, guildMember: null })
                    : o.nick,
            primaryGuild: void 0 !== r ? d : o.primaryGuild,
            displayNameStyles: void 0 !== l ? l : o.displayNameStyles,
        };
    return (0, s.jsx)("div", {
        role: "img",
        "aria-label": q.intl.string(q.t["TN+ZvB"]),
        children: (0, s.jsx)(eA.M, {
            children: (0, s.jsxs)(ej.Z, {
                className: eD.f7,
                outline: !0,
                "aria-hidden": !0,
                children: [
                    (0, s.jsx)(
                        eL.A,
                        {
                            className: eD.G5,
                            author: u,
                            message: c,
                            avatarDecorationOverride: t ?? null,
                            avatarOverride: i,
                        },
                        c.id,
                    ),
                    (0, s.jsxs)("div", {
                        className: eD.lG,
                        children: [
                            (0, s.jsx)(ey.CirclePlusIcon, { size: "md", color: "currentColor", className: eD.hq }),
                            (0, s.jsx)(eR.ReactionIcon, { size: "md", color: "currentColor", className: eD.hq }),
                        ],
                    }),
                ],
            }),
        }),
    });
}
function eM(e) {
    let { product: n, user: t, pendingProfile: i, activeBundleSlide: r } = e,
        l = eb.Ay.canUsePremiumProfileCustomization(t),
        { pendingAvatar: a, ...c } = i.pendingChanges,
        d = i.pendingAvatarSrc,
        o = n.type === S.R.BUNDLE ? n.items[r ?? 0] : void 0,
        u = o?.type ?? n.type,
        m = u === S.R.AVATAR_DECORATION,
        p = u === S.R.PROFILE_EFFECT || u === S.R.PROFILE_FRAME,
        { firstAvatarDecoration: f, firstProfileEffect: g, firstNameplate: E, firstProfileFrame: h } = (0, ei.f5)(n),
        x = o?.type === S.R.AVATAR_DECORATION ? o : f,
        v = o?.type === S.R.PROFILE_EFFECT ? o : g,
        I = o?.type === S.R.PROFILE_FRAME ? o : h,
        N = o?.type === S.R.NAMEPLATE ? o : E;
    if (u === S.R.NAMEPLATE && null != N)
        return (0, s.jsx)("div", {
            className: eD.Zj,
            children: (0, s.jsx)(eB, {
                user: t,
                nameplate: N,
                avatarDecoration: x ?? c.pendingAvatarDecoration,
                pendingDisplayNameStyles: c.pendingDisplayNameStyles,
                pendingGlobalName: c.pendingGlobalName,
            }),
        });
    return (0, s.jsx)("div", {
        className: m ? eD.RA : eD.hZ,
        children: (0, s.jsxs)(s.Fragment, {
            children: [
                (0, s.jsx)(eP.A, {
                    ...c,
                    pendingAvatar: d,
                    user: t,
                    canUsePremiumCustomization: l,
                    pendingAvatarDecoration: x ?? c.pendingAvatarDecoration,
                    pendingProfileEffect: v ?? c.pendingProfileEffect,
                    profileEffectRestartKey: r,
                    pendingProfileFrame: I ?? c.pendingProfileFrame,
                    disabledInputs: !0,
                    hideMessageInput: !p,
                    hideCustomStatus: !0,
                    hideBioSection: m,
                    hideExampleButton: !0,
                    interactive: !1,
                    className: m ? eD.oB : void 0,
                }),
                m &&
                    (0, s.jsx)(eF, {
                        user: t,
                        avatarDecoration: x,
                        pendingAvatarSrc: d,
                        pendingPrimaryGuildId: c.pendingPrimaryGuildId,
                        pendingDisplayNameStyles: c.pendingDisplayNameStyles,
                        pendingGlobalName: c.pendingGlobalName,
                    }),
            ],
        }),
    });
}
function eG(e) {
    let { user: n, pendingProfile: t, selectedProduct: i, previewingProduct: r, selectedBundleSlide: l } = e;
    return (0, s.jsx)(eM, { user: n, pendingProfile: t, product: r ?? i, activeBundleSlide: l });
}
var eU = t(478016),
    eH = t(646514),
    ez = t(219882),
    eV = t(224016),
    eW = t(682901),
    eX = t(549848);
function eq() {
    let e = [
        q.intl.string(q.t.E1NP2x),
        q.intl.string(q.t.kpMomJ),
        (0, ez.M6)({
            legacyCopy: q.intl.string(q.t.xT1Vfn),
            rolloutCopy: q.intl.formatToPlainString(q.t.IDAfOy, {
                maxFileSize: (0, eb.EJ)(eW.PremiumTypes.TIER_2, { useSpace: !1 }),
            }),
        }),
        q.intl.string(q.t.myyAEr),
        q.intl.string(q.t.zTk8Ul),
    ];
    return (0, s.jsxs)("div", {
        className: eX.kL,
        children: [
            (0, s.jsx)("img", {
                src: "https://cdn.discordapp.com/assets/content/81644099db353c3ea7cefa334f8d298d06b768a68a349de663d2151fd01eddc7.png",
                alt: "",
                className: eX.ym,
            }),
            (0, s.jsx)(eV.A, { color: "white" }),
            (0, s.jsx)("div", {
                className: eX.PX,
                children: e.map((e, n) =>
                    (0, s.jsxs)(
                        "div",
                        {
                            className: eX.UJ,
                            children: [
                                (0, s.jsx)(eU.CheckmarkSmallIcon, { color: eH.A.colors.WHITE }),
                                (0, s.jsx)(G.E, {
                                    variant: "body-sm/medium",
                                    color: "text-overlay-light",
                                    children: e,
                                }),
                            ],
                        },
                        n,
                    ),
                ),
            }),
        ],
    });
}
var e$ = t(855986),
    eY = t(466797),
    eK = t(35929);
function eZ(e) {
    let { user: n } = e,
        t = eb.Ay.canUsePremiumProfileCustomization(n),
        { pendingAvatar: i, ...r } = (0, e$.cf)([v.A], () => v.A.getPendingChanges()),
        l = (0, x.V7)({ userId: n.id, image: i });
    return (0, s.jsx)("div", {
        className: eK.k,
        children: (0, s.jsx)(eP.A, {
            ...r,
            pendingAvatar: l,
            user: n,
            pendingBadges: [(0, eY._)()],
            canUsePremiumCustomization: t,
            disabledInputs: !0,
            hideExampleButton: !0,
        }),
    });
}
var eJ = t(165416);
function eQ(e) {
    let { user: n, productRecord: t, isClosing: i, isOrbCheckoutModalOpen: r } = e;
    return t.skuId === J.Dp.ORB_PROFILE_BADGE
        ? i || r
            ? null
            : (0, s.jsx)(eZ, { user: n })
        : (0, J.EZ)(t.skuId)
          ? (0, s.jsx)(eq, {})
          : (0, s.jsx)(eu.B, { product: t, className: eJ.M });
}
let e0 = {
    [eI.COLLECTIBLE]: { LeftPreview: eo, Info: ev, RightPreview: eG },
    [eI.BUNDLE]: {
        LeftPreview: eo,
        Info: function (e) {
            let {
                    productRecord: n,
                    productName: t,
                    selectedBundleSlide: i,
                    setSelectedBundleSlide: l,
                    onTrackClick: a,
                } = e,
                c = n.items,
                d = n.bundledProducts,
                o = d?.[i]?.name,
                u = c[i]?.type,
                m = null != u ? (0, C.Dm)(u) : null,
                p = q.intl.string(q.t.cTbdgu),
                f = Z(n),
                g = r.useRef(null),
                E = r.useCallback(
                    (e) => {
                        c.length <= 1 ||
                            ("ArrowLeft" === e.key || "ArrowUp" === e.key
                                ? (e.preventDefault(), l((e) => (e - 1 + c.length) % c.length))
                                : "ArrowRight" === e.key || "ArrowDown" === e.key
                                  ? (e.preventDefault(), l((e) => (e + 1) % c.length))
                                  : "Home" === e.key
                                    ? (e.preventDefault(), l(0))
                                    : "End" === e.key && (e.preventDefault(), l(c.length - 1)));
                    },
                    [c.length, l],
                );
            r.useEffect(() => {
                let e = g.current;
                if (null == e || !e.contains(document.activeElement)) return;
                let n = e.querySelectorAll('[role="radio"]');
                n[i]?.focus();
            }, [i]);
            let h = r.useRef(null);
            return (
                r.useLayoutEffect(() => {
                    null != h.current && ((h.current.tabIndex = -1), h.current.focus());
                }, [n.skuId]),
                (0, s.jsxs)("div", {
                    className: Q.Qf,
                    children: [
                        (0, s.jsx)(H.D, {
                            ref: h,
                            variant: "heading-xl/semibold",
                            className: Q.R_,
                            title: t,
                            children: t,
                        }),
                        (0, s.jsx)(G.E, { variant: "body-sm/medium", color: "text-default", children: f }),
                        (0, s.jsxs)("div", {
                            className: Q.hZ,
                            children: [
                                (0, s.jsx)("div", {
                                    className: Q.vg,
                                    children: (0, s.jsx)("div", {
                                        ref: g,
                                        className: Q.hK,
                                        role: "radiogroup",
                                        "aria-label": p,
                                        tabIndex: -1,
                                        onKeyDown: E,
                                        children: c.map((e, n) => {
                                            let t = d?.[n]?.name ?? e.skuId,
                                                r = d?.[n]?.skuId ?? e.skuId;
                                            return (0, s.jsx)(
                                                et,
                                                {
                                                    item: e,
                                                    index: n,
                                                    isSelected: n === i,
                                                    setSelected: l,
                                                    label: t,
                                                    trackedSkuId: r,
                                                    onTrackClick: a,
                                                },
                                                e.skuId,
                                            );
                                        }),
                                    }),
                                }),
                                null != o && (0, s.jsx)(ee, { name: o, typeLabel: m }),
                            ],
                        }),
                    ],
                })
            );
        },
        RightPreview: eG,
    },
    [eI.EXTERNAL_ORB_BADGE]: { LeftPreview: em, Info: ev, RightPreview: eQ },
    [eI.EXTERNAL_FRACTIONAL_NITRO]: { LeftPreview: em, Info: ev, RightPreview: eQ },
    [eI.EXTERNAL_GENERIC]: { LeftPreview: em, Info: ev, RightPreview: eQ },
};
function e1(e) {
    var n;
    return e0[
        ((n = e),
        (0, J.pQ)(n.skuId)
            ? n.skuId === J.Dp.ORB_PROFILE_BADGE
                ? "EXTERNAL_ORB_BADGE"
                : (0, J.EZ)(n.skuId)
                  ? "EXTERNAL_FRACTIONAL_NITRO"
                  : "EXTERNAL_GENERIC"
            : (0, C.aw)(n)
              ? "BUNDLE"
              : "COLLECTIBLE")
    ];
}
var e6 = t(347478),
    e8 = t(664749),
    e2 = t(844477),
    e4 = t(268959),
    e5 = t(252125);
function e3(e) {
    let n,
        { productRecord: t, selectedProduct: i, selectedBundleSlide: r } = e,
        l = (0, V.g)(i),
        a = (0, e6.$)(l),
        c = (0, e8.fP)(l) ? J.Hi.FIAT : void 0,
        d = t.type === S.R.BUNDLE ? (t.items[r] ?? t.items[0]) : void 0;
    return (
        (n =
            null != d &&
            !t.hideBadge &&
            null == t.badgeOverride &&
            (0, L.JQ)({ skuId: d.skuId, type: d.type, items: [d] })
                ? (0, s.jsx)(e4.s, {})
                : (0, s.jsx)(e4.A, { skuId: t.skuId, prioritizedCurrency: c })),
        (0, s.jsxs)("div", {
            className: e5.N,
            children: [n, null != l && a && (0, s.jsx)(e2.A, { badge: { type: J.Le.PROMOTION, promotion: l } })],
        })
    );
}
var e9 = t(462887),
    e7 = t(866665),
    ne = t(43990),
    nn = t(318254),
    nt = t(825484),
    ni = t(331322),
    ns = t(736653),
    nr = t(44120),
    nl = t(465794),
    na = t(757036),
    nc = t(672619),
    nd = t(580630),
    no = t(4227),
    nu = t(466459),
    nm = t(314458),
    np = t(885574),
    nf = t(495900);
function ng(e) {
    let { className: n, isPartiallyPurchased: t } = e;
    return t
        ? (0, s.jsx)(e7.m, {
              position: "top",
              align: "left",
              text: q.intl.string(q.t.y1VWkZ),
              children: (0, s.jsxs)("div", {
                  className: M()(nf.GX, n),
                  children: [
                      (0, s.jsx)("span", {
                          className: nf.P0,
                          children: (0, s.jsx)(np.CircleInformationIcon, {
                              size: "md",
                              color: "currentColor",
                              className: nf.G,
                          }),
                      }),
                      (0, s.jsx)(G.E, { variant: "body-md/semibold", children: q.intl.string(q.t.BEjTij) }),
                  ],
              }),
          })
        : (0, s.jsx)(G.E, { variant: "body-md/semibold", className: n, children: q.intl.string(q.t["6cfuDj"]) });
}
var nE = t(878112),
    nh = t(572595),
    nx = t(722258),
    nv = t(206835),
    nI = t(450481);
let nN = function (e) {
    let { product: n, onSuccess: t, onTrackClick: i } = e,
        { handleUseNow: r, isApplying: l, canUseNow: a } = (0, nI.p)({ product: n, onSuccess: t }),
        c = (0, nv.A)();
    return a
        ? (0, s.jsx)(ne.$, {
              variant: "primary",
              onClick: () => {
                  (i?.(J.sH.USE_NOW), r());
              },
              loading: l,
              text: q.intl.string(q.t.MAS7uK),
              fullWidth: !0,
          })
        : (0, s.jsx)(ne.$, {
              variant: "primary",
              onClick: () => {
                  (i?.(J.sH.EDIT_PROFILE), c(), t?.());
              },
              text: q.intl.string(q.t["2p2aYz"]),
              fullWidth: !0,
          });
};
var nA = t(506742),
    nj = t(219103),
    ny = t(282968);
function nR(e) {
    let {
            product: n,
            promoPrice: t,
            hasShopDiscount: i,
            discountSource: r,
            discount: l,
            className: a,
            hideStrikethroughPrice: c = !1,
            discountIconDisplayMode: d,
            discountIconSize: o = "md",
        } = e,
        u = (0, C.WD)(n, { hasShopDiscount: i, discount: l });
    if (null == u) return null;
    let { defaultPrice: m, showDefaultPriceOnly: p } = u;
    if (p)
        return (0, s.jsx)("div", {
            className: M()(ny.kG, a),
            children: (0, s.jsx)(nj.x, { priceAmount: m.amount, priceCurrency: m.currency }),
        });
    let { showDiscountPrice: f, originalPrice: g, finalPrice: E } = u,
        h = f && null != d ? { displayMode: d, source: r ?? C.D0.NITRO, size: o } : void 0;
    return null != t
        ? (0, s.jsxs)("div", {
              className: M()(ny.kG, a),
              children: [
                  (0, s.jsx)(nA.a, { price: E, className: ny.q9 }),
                  (0, s.jsx)(nj.x, {
                      priceAmount: t.amount,
                      priceCurrency: t.currency,
                      className: ny.q9,
                      discountIconConfig: h,
                  }),
              ],
          })
        : (0, s.jsxs)("div", {
              className: M()(ny.kG, a),
              children: [
                  c ? null : (0, s.jsx)(nA.a, { price: g, className: ny.q9 }),
                  (0, s.jsx)(nj.x, {
                      priceAmount: E.amount,
                      priceCurrency: E.currency,
                      discount: l,
                      className: ny.q9,
                      discountIconConfig: h,
                  }),
              ],
          });
}
var nk = t(403581),
    nC = t(181170),
    n_ = t(778705),
    nT = t(843625);
function nO(e) {
    let { text: n, onTrackClick: t } = e,
        { analyticsLocations: i } = (0, g.Ay)(),
        l = r.useRef(null);
    return (0, s.jsx)(U.D, {
        className: nT.F,
        innerRef: l,
        onClick: () => {
            (t?.(J.sH.SUBSCRIBE_NOW),
                (0, n_.A)({ subscriptionTier: eW.pe.TIER_2, analyticsLocations: i, returnRef: l }));
        },
        children: n,
    });
}
var nL = t(329986);
function nP(e) {
    let { product: n, onTrackClick: t } = e,
        i = (0, nC.vF)(n.skuId, "collectibles_shop_nitro_price_upsell"),
        r = (0, C.yt)(n, eE.lid.PREMIUM_TIER_2);
    if (null == r) return null;
    let l = (0, nC.f3)({ storefrontPrices: i, premiumPrice: r }) ?? r,
        a = (0, nd.RS)(l.amount, l.currency);
    return (0, s.jsxs)("div", {
        className: nL.k,
        children: [
            (0, s.jsx)(e7.m, {
                text: q.intl.string(q.t.MPFyJ5),
                "aria-label": q.intl.string(q.t.X3Ekj8),
                children: (0, s.jsx)(nk.NitroWheelIcon, { size: "md", color: "currentColor", className: nL.o }),
            }),
            (0, s.jsx)(G.E, {
                variant: "body-xs/medium",
                children: q.intl.format(q.t.Sv8iic, {
                    price: a,
                    subscribeNowHook: (e) => (0, s.jsx)(nO, { text: e, onTrackClick: t }),
                }),
            }),
        ],
    });
}
var nb = t(818348),
    nS = t(426919);
function nD(e) {
    let { orbPrice: n, isProductDisabled: t, hasSufficientOrbs: i, discount: r } = e,
        l = t ? q.intl.string(q.t.wu4gyV) : q.intl.string(q.t.eFNRzU),
        a = t || !i;
    return (0, s.jsxs)("div", {
        className: nS.eg,
        children: [
            (0, s.jsx)("div", {
                className: nS.zR,
                children: (0, s.jsx)(G.E, { variant: "body-xs/normal", className: a ? nS.r9 : void 0, children: l }),
            }),
            (0, s.jsx)(nj.x, {
                priceAmount: n.amount,
                priceCurrency: n.currency,
                discount: r,
                className: a ? nS.r9 : void 0,
            }),
        ],
    });
}
function nw(e) {
    let {
        prices: n,
        formerPrices: t,
        hasShopDiscount: i,
        discountSource: r,
        discount: l,
        product: a,
        hasSufficientOrbs: c,
        onTrackClick: d,
        isProductDisabled: o,
    } = e;
    return 0 === n.length
        ? null
        : n[0].currency === nb.Yr.DISCORD_ORB
          ? (0, s.jsx)(nD, { orbPrice: n[0], isProductDisabled: o, hasSufficientOrbs: c, discount: l })
          : (0, s.jsxs)("div", {
                className: nS.eg,
                children: [
                    (0, s.jsxs)("div", {
                        className: nS.pw,
                        children: [
                            (0, s.jsx)(nR, {
                                product: a,
                                promoPrice: null != t[0] ? n[0] : null,
                                discount: l,
                                hasShopDiscount: i,
                                discountSource: r,
                                hideStrikethroughPrice: !i,
                                discountIconDisplayMode: "tooltip",
                                discountIconSize: "xs",
                            }),
                            i ? null : (0, s.jsx)(nP, { product: a, onTrackClick: d }),
                        ],
                    }),
                    n.length > 1 &&
                        n[1].currency === nb.Yr.DISCORD_ORB &&
                        (0, s.jsx)(nj.x, {
                            priceAmount: n[1].amount,
                            priceCurrency: n[1].currency,
                            className: o || !c ? nS.r9 : void 0,
                        }),
                ],
            });
}
var nB = t(347722),
    nF = t(57020),
    nM = t(61750),
    nG = t(773669),
    nU = t(478168),
    nH = t(497901),
    nz = t(651365),
    nV = t(305037),
    nW = t(248180),
    nX = t(669470),
    nq = t(22007),
    n$ = t(865830),
    nY = t(543080);
function nK(e) {
    var n;
    let t,
        i,
        {
            user: l,
            productRecord: a,
            selectedProduct: c,
            tab: d,
            giftRecipient: u,
            giftingOrigin: m,
            analyticsLocations: p,
            returnRef: f,
            onClose: g,
            onTrackClick: E,
        } = e,
        { cardId: h, sessionId: x, tilePosition: v } = (0, R.uM)() ?? {},
        I = (0, na.L)(eW.PremiumTypes.TIER_2),
        A = (0, C.xM)(l),
        j = eb.Ay.canUseShopDiscounts(l),
        k = (0, V.g)(c),
        _ = (0, nm.K)(c),
        T = (0, e8.fP)(k),
        O = (0, nu.h)(a),
        { isPurchased: L, isPartiallyOwnedBundle: P } = (0, nu.h)(c),
        { isDisabled: b } = (0, ef.I)(c.skuId),
        S = (0, C.Zu)({ product: c, isPartiallyOwnedBundle: P, isPurchased: L }),
        D = (0, o.bG)([no.A], () => no.A.isClaiming === c?.skuId),
        w = (0, ns.Ay)(),
        B = (0, e9.M)(w),
        F = (0, C.G0)(c),
        U = (0, C.yt)(c, eE.lid.DEFAULT),
        H = U?.amount === 0,
        z = (0, nB.X)(c),
        $ = T ? J.Hi.FIAT : void 0,
        {
            checkoutEligiblePrices: Y,
            checkoutEligibleFormerPrices: K,
            hasSufficientOrbs: Z,
        } = (0, nF.F)({ product: c, hasShopDiscount: j, prioritizedCurrency: $ }),
        Q =
            ((n = c.skuId),
            (t = (0, nH.A)(k?.endsAt)),
            (i = (0, nU.w)(k, n)),
            (function (e) {
                let { promotion: n, daysRemaining: t, sequencedOfferValues: i = null } = e;
                if (null == n) return null;
                let s = null != t && t > 0 ? q.intl.formatToPlainString(q.t.w4GEvw, { days: t }) : null;
                switch (n.tenantMetadata?.collectibles?.type) {
                    case X.hE.COLLECTION_SALE:
                        let r, l;
                        return (
                            (r = (0, nW.G)(n)),
                            (l = n.displayName),
                            null == r || null == l
                                ? null
                                : {
                                      label: q.intl.formatToPlainString(q.t.nebE6s, {
                                          promotionName: l,
                                          percentage: r,
                                      }),
                                      countdown: s,
                                  }
                        );
                    case X.hE.COLLECT_AND_CLAIM:
                        let a;
                        if (n.rewardStatus !== W.GM.IN_PROGRESS) return null;
                        return null == (a = n.progress)
                            ? null
                            : {
                                  label: q.intl.formatToPlainString(q.t["8XhAe3"], {
                                      current: a.current,
                                      target: a.target,
                                  }),
                                  countdown: s,
                              };
                    case X.hE.COLLECTION_SEQUENCED_OFFER:
                        return null != i
                            ? (function (e, n) {
                                  let { orbsBack: t, locale: i, isPurchased: s, now: r } = n,
                                      l = e.tenantMetadata?.collectibles?.blocks?.[nz.D.PDP_PRICING_TAG];
                                  if (null == l || s || !(0, nX.IT)(e)) return null;
                                  let a = (0, nV.o)({ block: l, promotion: e, locale: i, orbsBack: t, now: r });
                                  return null == a
                                      ? null
                                      : {
                                            label: a.label,
                                            countdown: a.countdown,
                                            style: l.style,
                                            Icon: (0, nq.s)(l.icon),
                                        };
                              })(n, i)
                            : null;
                    case X.hE.TARGETED_OFFER:
                    default:
                        return null;
                }
            })({
                promotion: k,
                daysRemaining: t,
                sequencedOfferValues: {
                    orbsBack: i,
                    locale: (0, e$.bG)([nG.default], () => nG.default.locale),
                    isPurchased: L,
                },
            })),
        ee = r.useMemo(() => (0, C.fT)(c, j, Y[0]?.currency), [c, j, Y]),
        en = r.useMemo(() => Y.some((e) => e.currency === nb.Yr.DISCORD_ORB), [Y]);
    (0, nc.W0)({ disableFetch: !en });
    let et = r.useCallback(() => {
        (E(J.sH.BUY_WITH_FIAT),
            (0, nr.A)({
                skuId: c.skuId,
                analyticsLocations: p,
                discoverySessionId: x,
                onClose: (e) => (e ? g() : (0, nb.tE)()),
            }));
    }, [p, g, c.skuId, E, x]);
    return (0, s.jsxs)("div", {
        className: nY.iw,
        children: [
            O.isPurchased || O.isPartiallyOwnedBundle
                ? (0, s.jsx)(ng, { className: nY.On, isPartiallyPurchased: P })
                : F
                  ? (0, s.jsxs)("div", {
                        className: nY.pq,
                        children: [
                            (0, s.jsx)(G.E, { variant: "body-md/semibold", children: q.intl.string(q.t.rt69oo) }),
                            !L &&
                                (0, s.jsx)(G.E, {
                                    className: M()(nY.ed, !B && nY.un),
                                    variant: "footnote/normal",
                                    children: q.intl.string(q.t.nKdAlO),
                                }),
                        ],
                    })
                  : (0, s.jsx)(nw, {
                        prices: Y,
                        formerPrices: K,
                        product: c,
                        hasShopDiscount: j,
                        discountSource: A,
                        discount: ee,
                        hasSufficientOrbs: Z,
                        isProductDisabled: b,
                        onTrackClick: E,
                    }),
            null != Q && (0, s.jsx)(n$.Q, { ...Q }),
            (0, s.jsx)(ni.B, {
                direction: "vertical",
                gap: 8,
                children: (function () {
                    if (F && !I && !H) {
                        var e;
                        return (
                            (e = q.intl.string(q.t.sEAnVH)),
                            (0, s.jsx)(nl.A, {
                                subscriptionTier: eW.pe.TIER_2,
                                fullWidth: !0,
                                buttonTextOverride: e,
                                onClick: () => {
                                    (E(J.sH.UNLOCK_WITH_NITRO), (0, nh.M)());
                                },
                                onSubscribeModalClose: () => {
                                    (0, nx.B)({
                                        skuId: a.skuId,
                                        initialVariantSkuId: c.skuId,
                                        returnRef: f,
                                        analyticsLocations: p,
                                        tab: d,
                                        giftRecipient: u,
                                        giftingOrigin: m,
                                        cardId: h,
                                        sessionId: x,
                                        tilePosition: v,
                                    });
                                },
                            })
                        );
                    }
                    return S
                        ? L
                            ? z
                                ? (0, s.jsxs)(nt.e, {
                                      wrap: !1,
                                      fullWidth: !0,
                                      children: [
                                          (0, s.jsx)(nN, { product: c, onSuccess: g, onTrackClick: E }),
                                          (0, s.jsx)(nE.A, {
                                              primary: !0,
                                              product: c,
                                              onSuccess: g,
                                              giftRecipient: u,
                                              giftingOrigin: m,
                                              onTrackClick: E,
                                          }),
                                      ],
                                  })
                                : (0, s.jsx)(nN, { product: c, onSuccess: g, onTrackClick: E })
                            : F
                              ? (0, s.jsx)(ne.$, {
                                    loading: D,
                                    loadingStartedLabel: q.intl.string(q.t["TYw+9s"]),
                                    loadingFinishedLabel: q.intl.string(q.t.Pg1UP5),
                                    onClick: async () => {
                                        (E(J.sH.ADD_TO_COLLECTION),
                                            await (0, y.iJ)(c.skuId),
                                            g(),
                                            (0, nM.A)({
                                                product: c,
                                                analyticsLocations: p,
                                                purchaseType: J.gs.PREMIUM_PURCHASE,
                                            }));
                                    },
                                    text: q.intl.string(q.t.zp6caO),
                                    fullWidth: !0,
                                })
                              : (0, s.jsx)(s.Fragment, {
                                    children: Y.map((e, n) => {
                                        let t,
                                            i,
                                            l,
                                            a,
                                            d,
                                            o = 0 === n,
                                            f =
                                                e.currency === nb.Yr.DISCORD_ORB
                                                    ? ((t = b ? q.intl.string(q.t.cTdr3x) : q.intl.string(q.t.zqh7ZM)),
                                                      (i = !Z || b),
                                                      (l = q.intl.formatToPlainString(q.t.yi41qQ, {
                                                          orbPrice: e.amount,
                                                      })),
                                                      (a = i ? `${l}, ${t}` : l),
                                                      (0, s.jsx)(e7.m, {
                                                          position: "top",
                                                          text: t,
                                                          shouldShow: i,
                                                          "aria-label": !1,
                                                          children: (0, s.jsx)(ne.$, {
                                                              variant: o ? "primary" : "secondary",
                                                              onClick: function () {
                                                                  (E(J.sH.BUY_WITH_ORBS),
                                                                      (0, N.B4)({
                                                                          skuId: c.skuId,
                                                                          onComplete: (e) => {
                                                                              ((0, y.gB)(),
                                                                                  g(),
                                                                                  (0, nM.A)({
                                                                                      product: c,
                                                                                      analyticsLocations: p,
                                                                                      itemConsumed:
                                                                                          e?.entitlements?.[0]
                                                                                              ?.consumed,
                                                                                      purchaseType: J.gs.ORB,
                                                                                  }));
                                                                          },
                                                                          analyticsLocations: p,
                                                                          discoverySessionId: x,
                                                                      }));
                                                              },
                                                              disabled: i,
                                                              "aria-label": a,
                                                              text: q.intl.format(q.t.JC15qj, {
                                                                  orbPrice: e.amount,
                                                                  orbIconHook: () =>
                                                                      (0, s.jsx)(nn.OrbsIcon, {
                                                                          className: nY.fN,
                                                                          size: "sm",
                                                                          color: "currentColor",
                                                                      }),
                                                              }),
                                                              fullWidth: !0,
                                                          }),
                                                      }))
                                                    : ((d =
                                                          _ ??
                                                          q.intl.formatToPlainString(q.t["cNSL/j"], {
                                                              price: (0, nd.$g)(e.amount, e.currency),
                                                          })),
                                                      (0, s.jsxs)(nt.e, {
                                                          wrap: !1,
                                                          fullWidth: !0,
                                                          children: [
                                                              (0, s.jsx)(ne.$, {
                                                                  variant: o ? "primary" : "secondary",
                                                                  onClick: et,
                                                                  text: d,
                                                                  fullWidth: !0,
                                                              }),
                                                              z &&
                                                                  (0, s.jsx)(nE.A, {
                                                                      primary: o,
                                                                      product: c,
                                                                      onSuccess: g,
                                                                      giftRecipient: u,
                                                                      giftingOrigin: m,
                                                                      onTrackClick: E,
                                                                  }),
                                                          ],
                                                      }));
                                        return (0, s.jsx)(r.Fragment, { children: f }, e.currency);
                                    }),
                                })
                        : z
                          ? (0, s.jsx)(nE.A, {
                                primary: !0,
                                product: c,
                                onSuccess: g,
                                fullWidth: !0,
                                giftRecipient: u,
                                giftingOrigin: m,
                                onTrackClick: E,
                            })
                          : null;
                })(),
            }),
        ],
    });
}
var nZ = t(634656);
function nJ(e) {
    let { leftPanelFooter: n, ...t } = e,
        {
            productRecord: i,
            selectedProduct: r,
            previewingProduct: l,
            user: a,
            selectedBundleSlide: c,
            pendingProfile: d,
        } = t,
        o = e1(i);
    return (0, s.jsxs)("div", {
        className: M()(nZ.wd, { [nZ.E7]: null != o.LeftPreview }),
        children: [
            (0, s.jsx)("div", {
                className: nZ.dL,
                children: (0, s.jsx)(e3, { productRecord: i, selectedProduct: r, selectedBundleSlide: c }),
            }),
            null != o.LeftPreview &&
                (0, s.jsx)("div", {
                    className: nZ._E,
                    children: (0, s.jsx)(o.LeftPreview, {
                        user: a,
                        selectedProduct: r,
                        previewingProduct: l,
                        productRecord: i,
                        selectedBundleSlide: c,
                        pendingProfile: d,
                    }),
                }),
            (0, s.jsx)("div", { className: nZ.F_, children: (0, s.jsx)(o.Info, { ...t }) }),
            (0, s.jsx)(nK, { ...t }),
            n,
        ],
    });
}
var nQ = t(529756),
    n0 = t(408278),
    n1 = t(972213),
    n6 = t(60831),
    n8 = t(301198),
    n2 = t(60465),
    n4 = t(976860),
    n5 = t(38145),
    n3 = t(365491),
    n9 = t(668953),
    n7 = t(881636),
    te = t(807562);
function tn(e) {
    let { goPrev: n, goNext: t } = e;
    return (0, s.jsxs)(s.Fragment, {
        children: [
            (0, s.jsx)("div", {
                className: te.Y,
                children: (0, s.jsx)(n0.K, {
                    "aria-label": q.intl.string(q.t["3NdvMK"]),
                    onClick: n,
                    icon: n9.ChevronLargeLeftIcon,
                    variant: "overlay-secondary",
                    size: "sm",
                }),
            }),
            (0, s.jsx)("div", {
                className: te.K,
                children: (0, s.jsx)(n0.K, {
                    "aria-label": q.intl.string(q.t.RYIeOX),
                    onClick: t,
                    icon: n7.ChevronLargeRightIcon,
                    variant: "overlay-secondary",
                    size: "sm",
                }),
            }),
        ],
    });
}
var tt = t(844222),
    ti = t(48062);
function ts(e) {
    return null != e ? { backgroundImage: `url(${e})` } : void 0;
}
let tr = (e) => {
    let { src: n } = e,
        { reducedMotion: t } = r.useContext(tt.C),
        [i, l] = r.useState({ src: n, id: 0 }),
        [a, c] = r.useState(null);
    r.useEffect(() => {
        if (n === i.src) return;
        let e = () => {
            (c(t.enabled ? null : i), l({ src: n, id: i.id + 1 }));
        };
        if (null == n) return void e();
        let s = !1,
            r = new Image(),
            a = () => {
                s || e();
            };
        return (
            (r.onload = a),
            (r.onerror = a),
            (r.src = n),
            () => {
                ((s = !0), (r.onload = null), (r.onerror = null));
            }
        );
    }, [n, i, t.enabled]);
    let d = r.useCallback(() => {
        c(null);
    }, []);
    return (0, s.jsxs)(s.Fragment, {
        children: [
            null != a && (0, s.jsx)("div", { className: M()(ti.Tp, ti.Mh), style: ts(a.src), "aria-hidden": !0 }, a.id),
            (0, s.jsx)(
                "div",
                { className: M()(ti.Tp, null != a && ti.ln), style: ts(i.src), onAnimationEnd: d, "aria-hidden": !0 },
                i.id,
            ),
        ],
    });
};
function tl(e) {
    let {
            user: n,
            pendingProfile: t,
            productRecord: i,
            previewingProduct: l,
            selectedProduct: a,
            selectedVariantIndex: c,
            selectedBundleSlide: d,
            setSelectedBundleSlide: o,
            isClosing: u,
            isOrbCheckoutModalOpen: m,
            pdpBackground: p,
            category: f,
            tab: g,
            onClose: E,
            onTrackClick: h,
        } = e,
        x = e1(i),
        v = (0, C.aw)(a),
        I = v ? a.items.length : 0,
        N = (function () {
            let { sessionId: e } = (0, R.uM)() ?? {},
                n = (0, n3.vs)((e) => e.reset);
            return r.useCallback(
                (t, i) => {
                    if (
                        (j.default.track(eE.HAw.COLLECTIBLES_SHOP_ELEMENT_CLICKED, {
                            collectibles_shop_session_id: e,
                            sku_id: t.skuId,
                            cta_name: i,
                        }),
                        (0, n5.M)(),
                        (0, n2.p)(),
                        !0 !== t.isOrbsExclusive)
                    )
                        return void (0, n4.pX)(eE.BVt.COLLECTIBLES_SHOP_COLLECTION_DETAIL(t.skuId));
                    n();
                    let s = eE.BVt.COLLECTIBLES_SHOP_WITH_TAB(J.G2.ORBS);
                    (0, n4.pX)(`${s}&${J.P1}=${t.skuId}`);
                },
                [e, n],
            );
        })(),
        A = r.useCallback(() => {
            (h(J.sH.GO_TO_COLLECTION), E(), N(f, "go_to_collection_button"));
        }, [f, E, h, N]),
        y = r.useCallback(() => {
            I <= 1 || o((e) => (e - 1 + I) % I);
        }, [I, o]),
        k = r.useCallback(() => {
            I <= 1 || o((e) => (e + 1) % I);
        }, [I, o]),
        _ = r.useCallback(
            (e) => {
                if (I <= 1) return;
                let n = e.target;
                "INPUT" === n.tagName ||
                    "TEXTAREA" === n.tagName ||
                    n.isContentEditable ||
                    ("ArrowLeft" === e.key
                        ? (e.preventDefault(), y())
                        : "ArrowRight" === e.key && (e.preventDefault(), k()));
            },
            [I, y, k],
        ),
        T = r.useCallback(() => {
            (h(J.sH.CLOSE_DETAIL), E());
        }, [h, E]),
        O = r.useRef(null),
        L = r.useRef(!0);
    return (
        r.useLayoutEffect(() => {
            if (L.current) {
                L.current = !1;
                return;
            }
            let e = O.current;
            null != e && ((e.style.animation = "none"), e.offsetHeight, (e.style.animation = ""));
        }, [d]),
        (0, s.jsxs)("div", {
            className: M()(ti.i1, (0, J.EZ)(a.skuId) ? ti.bF : a.type === S.R.AVATAR_DECORATION ? ti.Jq : ti.eF),
            onKeyDown: _,
            children: [
                (0, s.jsx)(tr, { src: p }),
                (0, s.jsx)("div", {
                    className: ti.GV,
                    children: (0, s.jsx)(e7.m, {
                        text: q.intl.string(q.t["Hr/q/6"]),
                        children: (0, s.jsx)(ne.$, {
                            variant: "overlay-secondary",
                            size: "sm",
                            icon: nQ.CollectionIcon,
                            text: f.name,
                            onClick: A,
                        }),
                    }),
                }),
                (0, s.jsx)("div", {
                    className: ti.KR,
                    ref: O,
                    children: (0, s.jsx)(x.RightPreview, {
                        user: n,
                        pendingProfile: t,
                        productRecord: i,
                        selectedProduct: a,
                        previewingProduct: l,
                        selectedBundleSlide: d,
                        isClosing: u,
                        isOrbCheckoutModalOpen: m,
                    }),
                }),
                v && I > 1 && (0, s.jsx)(tn, { goPrev: y, goNext: k }),
                (0, s.jsxs)("div", {
                    className: ti.VG,
                    children: [
                        (0, s.jsx)(n8.R, {
                            product: i,
                            selectedVariantIndex: c,
                            variant: "overlay-secondary",
                            size: "sm",
                            onTrackClick: h,
                        }),
                        (0, s.jsx)(n6.H, {
                            skuId: a.skuId,
                            product: a,
                            productName: (0, P.VG)(a),
                            tab: g,
                            onTrackClick: h,
                        }),
                        (0, s.jsx)(n0.K, {
                            "aria-label": q.intl.string(q.t.cpT0Cq),
                            onClick: T,
                            icon: n1.XLargeIcon,
                            variant: "overlay-secondary",
                            size: "sm",
                        }),
                    ],
                }),
            ],
        })
    );
}
var ta = t(80801);
let tc = (0, u.FT)(u._3.SIZE_152),
    td = function (e) {
        let {
                transitionState: n,
                onClose: t,
                product: i,
                category: l,
                returnRef: u,
                analyticsSource: S,
                analyticsLocations: F,
                tab: M,
                giftRecipient: G,
                giftingOrigin: U,
                leftPanelFooter: H,
                footer: z,
                isSwapping: V = !1,
            } = e,
            W = (0, o.bG)([A.default], () => A.default.getCurrentUser()),
            X = (0, o.cf)([v.A], () => v.A.getPendingChanges()),
            q = (0, B.f)(i),
            { previewingVariantIndex: $ } = q,
            Y = (0, k.Q)(i),
            K = D(i, $),
            Z = (0, L.rb)(i, Y);
        a()(null != Z, "Selected product should not be null");
        let { analyticsLocations: J } = (0, g.Ay)([...F, f.A.COLLECTIBLES_SHOP_DETAILS_MODAL]);
        (0, b.Yr)(Z.skuId);
        let Q = (0, w.U1)(l),
            [ee] = r.useState(Math.random),
            [en, et] = r.useState({ skuId: i.skuId, index: 0 }),
            ei = en.skuId === i.skuId ? en.index : 0,
            es = r.useCallback(
                (e) =>
                    et((n) => {
                        let t = n.skuId === i.skuId ? n.index : 0;
                        return { skuId: i.skuId, index: "function" == typeof e ? e(t) : e };
                    }),
                [i.skuId],
            );
        r.useEffect(() => {
            null != W && (0, I.A)(W.id, W.getAvatarURL(void 0, 80));
        }, [W]);
        let er = r.useMemo(() => (0, C.V6)(i.type, i.skuId), [i.type, i.skuId]);
        r.useEffect(() => {
            (j.default.track(eE.HAw.OPEN_MODAL, {
                type: eE.JJy.COLLECTIBLES_SHOP_DETAILS_MODAL,
                source: S,
                location_stack: J,
                sku_id: Z.skuId,
                product_type: er,
            }),
                (0, y.RD)(Z.skuId));
        }, [S, J, Z.skuId, er]);
        let { cardId: el, sessionId: ea, tilePosition: ec } = (0, R.uM)() ?? {},
            ed = r.useMemo(() => (0, L.v8)(i), [i]),
            eo = (0, T.R)({ skuId: Z.skuId, productSkuIds: ed, analyticsLocations: J });
        (0, E.A)({
            type: c.ImpressionTypes.MODAL,
            name: c.ImpressionNames.SHOP_PRODUCT_DETAIL,
            properties: {
                sku_id: Z.skuId,
                card_id: el,
                shop_session_id: ea,
                position_in_section: ec,
                product_sku_ids: ed,
                location_stack: J,
            },
        });
        let eu = (0, N.o6)(),
            em = n === m.ip.EXITING,
            ep = (0, _.c)("product_details_modal");
        if (null == W || (i.skuId === d.j.PREMIUM_TIER_2_1_DAY && !ep)) return null;
        let ef = {
                pendingChanges: X,
                pendingAvatarSrc:
                    void 0 !== X.pendingAvatar
                        ? (0, h.sv)((0, x.V7)({ userId: W.id, image: X.pendingAvatar, size: tc }), null, W, {
                              size: tc,
                          })
                        : void 0,
            },
            eg = (0, P.VG)(i),
            eh = {
                user: W,
                pendingProfile: ef,
                productRecord: i,
                productName: eg,
                selectedProduct: Z,
                previewingProduct: K ?? null,
                category: l,
                selectedVariantIndex: Y,
                previewingVariantIndexProps: q,
                selectedBundleSlide: ei,
                setSelectedBundleSlide: es,
                tab: M,
                giftRecipient: G?.id !== W.id ? G : void 0,
                giftingOrigin: G?.id !== W.id ? U : void 0,
                analyticsLocations: J,
                returnRef: u,
                onClose: t,
                onTrackClick: eo,
            };
        return (0, s.jsx)(g.f5, {
            value: J,
            children: (0, s.jsx)(p.d, {
                returnRef: u,
                transitionState: n,
                onClose: t,
                size: "xl",
                paddingSize: "sm",
                "aria-label": eg,
                children: (0, s.jsxs)("div", {
                    className: ta.C,
                    "data-testid": "collectibles-shop-product-details-modal",
                    "data-has-footer": null != z,
                    children: [
                        (0, s.jsx)("div", {
                            className: ta.j,
                            "data-swapping": V,
                            "aria-busy": V,
                            children: (0, s.jsxs)(O.A.Provider, {
                                value: ee,
                                children: [
                                    (0, s.jsx)(nJ, { ...eh, leftPanelFooter: H }),
                                    (0, s.jsx)(tl, {
                                        ...eh,
                                        isClosing: em,
                                        isOrbCheckoutModalOpen: eu,
                                        pdpBackground: Q,
                                    }),
                                ],
                            }),
                        }),
                        z,
                    ],
                }),
            }),
        });
    };
