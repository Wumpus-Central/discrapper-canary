t.d(n, { default: () => td });
var i,
    r = t(477900),
    s = t(582128),
    l = t(284009),
    a = t.n(l),
    c = t(613412),
    u = t(334279),
    d = t(164636),
    o = t(778712),
    m = t(231723),
    p = t(234103),
    f = t(793574),
    h = t(688810),
    E = t(139286),
    g = t(468450),
    I = t(101058),
    x = t(836602),
    v = t(917445),
    N = t(652165),
    A = t(287809),
    y = t(129230),
    j = t(969935),
    R = t(857512),
    C = t(298072),
    k = t(993408),
    _ = t(503089),
    T = t(966619),
    O = t(442372),
    L = t(623373),
    b = t(536572),
    P = t(177366),
    S = t(575593);
function D(e, n) {
    return e.type === S.R.VARIANTS_GROUP ? (null != n ? e.variants?.[n] : void 0) : e;
}
var B = t(212407),
    M = t(935094),
    w = t(503698),
    F = t.n(w),
    G = t(834730),
    U = t(939249),
    H = t(534514),
    V = t(195684),
    z = t(818296),
    W = t(288106),
    X = t(604913);
t(321073);
var q = t(792996);
function Y(e) {
    let n = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
    if (n) return q.intl.formatToPlainString(q.t["/0Yndu"], { num: e.bundledProducts?.length });
    let t = e.bundledProducts ?? [],
        i = [],
        r = !1;
    for (let e of t)
        switch (e.type) {
            case S.R.AVATAR_DECORATION:
                i.push(q.intl.formatToPlainString(q.t.Ntv9Jt, { itemName: e.name }));
                break;
            case S.R.PROFILE_EFFECT:
                i.push(q.intl.formatToPlainString(q.t["3Y8q7a"], { itemName: e.name }));
                break;
            case S.R.NAMEPLATE:
                (i.push(q.intl.formatToPlainString(q.t["2keXky"], { itemName: e.name })), (r = !0));
        }
    if (r) {
        let e = i.join(", ").replace(/, ([^,]*)$/, " & $1");
        return q.intl.formatToPlainString(q.t.Ofrqj6, { joinedItems: e });
    }
    let s = i.join(" & ");
    return q.intl.formatToPlainString(q.t.Ofrqj6, { joinedItems: s });
}
var $ = t(306396);
function K(e) {
    return (0, k.aw)(e)
        ? q.intl.formatToPlainString(q.t["1tUCAO"], { count: e.items.length })
        : (function (e) {
              let n = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
              if (null != e && null != e.summary && "" !== e.summary) {
                  if (e.type === S.R.BUNDLE && e.summary.includes("{joinedItems}")) {
                      let t = Y(e, n);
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
                      return Y(e, n);
                  default:
                      return "";
              }
          })(e);
}
function Z(e) {
    let n = (0, z.g)(e);
    if (null != n) {
        let t = K(e);
        switch (n.tenantMetadata?.collectibles?.type) {
            case X.hE.COLLECT_AND_CLAIM:
                if (n.rewardStatus !== W.GM.IN_PROGRESS) return t;
                if ((0, k.aw)(e))
                    return q.intl.formatToPlainString(q.t["vI+3Ok"], {
                        itemCount: (0, $.oO)(e, n.tenantMetadata.collectibles.collectionId),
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
    return (0, r.jsxs)(G.E, {
        variant: "body-sm/medium",
        className: Q.mC,
        "aria-live": "polite",
        children: [
            (0, r.jsx)("span", { className: Q.kx, children: n }),
            null != t && (0, r.jsx)("span", { className: Q.FP, children: t }),
        ],
    });
}
let en = { [S.R.AVATAR_DECORATION]: !0, [S.R.PROFILE_FRAME]: !0 };
function et(e) {
    let { item: n, index: t, isSelected: i, setSelected: l, label: a, trackedSkuId: c, onTrackClick: u } = e,
        d = s.useMemo(() => ({ skuId: n.skuId, type: n.type, items: [n] }), [n]),
        o = s.useCallback(() => {
            (u(J.sH.BUNDLE_VIEW_PRODUCT, c), l(t));
        }, [u, c, l, t]),
        m = !0 === en[n.type];
    return (0, r.jsx)(U.D, {
        tag: "div",
        role: "radio",
        "aria-checked": i,
        tabIndex: i ? 0 : -1,
        className: F()(Q.xn, { [Q.Y4]: i, [Q.u8]: m }),
        onClick: o,
        "aria-label": a,
        children: (0, r.jsx)("div", { className: Q.Yf, children: (0, r.jsx)(V.O, { product: d }) }),
    });
}
var ei = t(442759),
    er = t(872200),
    es = t(139136),
    el = t(395744),
    ea = t(929283),
    ec = t(650228);
function eu(e) {
    let {
        item: n,
        user: t,
        bundleFirstAvatarDecoration: i,
        isBundle: s,
        pendingAvatarSrc: l,
        pendingAvatarDecoration: a,
        pendingDisplayNameStyles: c,
        pendingGlobalName: u,
    } = e;
    switch (n.type) {
        case S.R.AVATAR_DECORATION:
            return (0, r.jsx)("div", {
                className: ec.h1,
                children: (0, r.jsx)(ea.i, { user: t, item: n, avatarSrcOverride: l, isHighlighted: !0 }),
            });
        case S.R.PROFILE_EFFECT:
            return (0, r.jsx)("div", {
                className: s ? ec.sm : ec.VY,
                children: (0, r.jsx)(es.A, {
                    skuId: n.skuId,
                    removeSetHeight: !0,
                    isHighlighted: !0,
                    delayProfileEffectIntro: !0,
                }),
            });
        case S.R.PROFILE_FRAME:
            return (0, r.jsx)("div", { className: s ? ec.ob : ec.fE, children: (0, r.jsx)(el.A, { frame: n }) });
        case S.R.NAMEPLATE:
            return (0, r.jsx)("div", {
                className: ec.Dz,
                children: (0, r.jsx)(er.A, {
                    className: ec.M4,
                    nameplate: n,
                    user: t,
                    nameplatePreviewSize: "large",
                    pendingAvatarDecoration: i ?? a,
                    pendingDisplayNameStyles: c,
                    pendingGlobalName: u,
                    isHighlighted: !0,
                    hideDecorators: !0,
                }),
            });
        default:
            return null;
    }
}
function ed(e) {
    let { user: n, selectedProduct: t, previewingProduct: i, selectedBundleSlide: s, pendingProfile: l } = e,
        a = i ?? t,
        { firstAvatarDecoration: c } = (0, ei.f5)(a),
        { pendingChanges: u, pendingAvatarSrc: d } = l,
        o = a.items[s] ?? a.items[0];
    return null == o
        ? null
        : (0, r.jsx)(eu, {
              item: o,
              user: n,
              bundleFirstAvatarDecoration: c,
              isBundle: (0, k.aw)(a),
              pendingAvatarSrc: d,
              pendingAvatarDecoration: u.pendingAvatarDecoration,
              pendingDisplayNameStyles: u.pendingDisplayNameStyles,
              pendingGlobalName: u.pendingGlobalName,
          });
}
var eo = t(846957);
function em(e) {
    let { selectedProduct: n, previewingProduct: t } = e;
    return (0, r.jsx)(eo.B, { product: t ?? n });
}
var ep = t(975571),
    ef = t(740076),
    eh = t(784054),
    eE = t(652215),
    eg = t(422460);
function eI(e) {
    let { skuId: n } = e;
    return (0, J.EZ)(n)
        ? (0, r.jsx)(G.E, {
              variant: "body-sm/normal",
              className: eg.CU,
              children: q.intl.format(q.t.Q1scdE, {
                  helpdeskArticle: ep.A.getArticleURL(eE.MVz.FRACTIONAL_PREMIUM_ABOUT),
              }),
          })
        : null;
}
function ex(e) {
    let { productRecord: n, productName: t, selectedProduct: i, previewingVariantIndexProps: l } = e,
        { previewingVariantIndex: a, handleEntering: c, handleLeaving: u } = l,
        d = D(n, a) ?? i,
        o = Z(d),
        { disabledReason: m } = (0, ef.I)(i.skuId),
        p = (0, C.Q)(n),
        f = (0, L.B1)(n),
        h = f ? n.variants[a ?? p] : null,
        E = s.useRef(null);
    return (
        s.useLayoutEffect(() => {
            null != E.current && ((E.current.tabIndex = -1), E.current.focus());
        }, [n.skuId]),
        (0, r.jsxs)(r.Fragment, {
            children: [
                (0, r.jsxs)("div", {
                    className: eg.sn,
                    children: [
                        (0, r.jsx)(H.D, { ref: E, variant: "heading-xl/semibold", className: eg.R_, children: t }),
                        (0, r.jsx)(G.E, { variant: "body-sm/normal", children: o }),
                        (0, r.jsx)(eI, { skuId: d.skuId }),
                        null !== m && (0, r.jsx)(G.E, { variant: "body-xs/normal", className: eg.H$, children: m }),
                    ],
                }),
                f &&
                    (0, r.jsxs)(r.Fragment, {
                        children: [
                            null != h &&
                                (0, r.jsx)(G.E, {
                                    variant: "body-xs/medium",
                                    color: "text-subtle",
                                    className: eg.a9,
                                    lineClamp: 1,
                                    children: q.intl.format(q.t.EcaRWt, {
                                        value: (0, r.jsx)("span", { className: eg.I8, children: h.variantLabel }),
                                    }),
                                }),
                            (0, r.jsx)("div", {
                                className: eg._x,
                                children: (0, r.jsx)(eh.A, {
                                    skuId: n.skuId,
                                    onVariantEnter: c,
                                    onVariantExit: u,
                                    wrap: !0,
                                }),
                            }),
                        ],
                    }),
            ],
        })
    );
}
var ev =
        (((i = {}).COLLECTIBLE = "COLLECTIBLE"),
        (i.BUNDLE = "BUNDLE"),
        (i.EXTERNAL_ORB_BADGE = "EXTERNAL_ORB_BADGE"),
        (i.EXTERNAL_FRACTIONAL_NITRO = "EXTERNAL_FRACTIONAL_NITRO"),
        (i.EXTERNAL_GENERIC = "EXTERNAL_GENERIC"),
        i),
    eN = t(97808),
    eA = t(346055),
    ey = t(993077),
    ej = t(245604),
    eR = t(460905),
    eC = t(262295),
    ek = t(685073),
    e_ = t(432005),
    eT = t(963852),
    eO = t(763754),
    eL = t(20851),
    eb = t(641318),
    eP = t(927578),
    eS = t(780898),
    eD = t(158008);
function eB(e) {
    let { user: n, innerClassName: t } = e;
    return (0, r.jsx)("div", {
        className: eD.mV,
        children: (0, r.jsx)(eC.A, {
            avatar: (0, r.jsx)(eN.eu, {
                src: n.avatarSrc,
                size: o._3.SIZE_32,
                "aria-label": n.name,
                status: eE.clD.ONLINE,
            }),
            name: n.name,
            innerClassName: F()(eD.$L, t),
        }),
    });
}
function eM(e) {
    let { user: n, nameplate: t, avatarDecoration: i, pendingDisplayNameStyles: s, pendingGlobalName: l } = e,
        a = (0, eS.Ov)();
    return (0, r.jsx)("div", {
        className: eD.nJ,
        role: "img",
        "aria-label": q.intl.formatToPlainString(q.t["95pCSf"], { a11y_text: t.label }),
        children: (0, r.jsxs)(eA.M, {
            children: [
                (0, r.jsx)(eB, { user: a.mallow, innerClassName: eD.ab }),
                (0, r.jsxs)(G.E, {
                    variant: "body-sm/semibold",
                    className: eD.OS,
                    children: [q.intl.string(q.t["yzW/fZ"]), " - 3"],
                }),
                (0, r.jsx)(eB, { user: a.phibi, innerClassName: eD.e9 }),
                (0, r.jsx)("div", {
                    className: eD.mV,
                    children: (0, r.jsx)(er.A, {
                        className: eD.M4,
                        innerClassName: eD.e9,
                        user: n,
                        nameplate: t,
                        showStatus: !0,
                        isHighlighted: !0,
                        skipEffectDisplayName: !0,
                        pendingAvatarDecoration: i,
                        pendingDisplayNameStyles: s,
                        pendingGlobalName: l,
                        hideDecorators: !0,
                    }),
                }),
                (0, r.jsx)(eB, { user: a.locke, innerClassName: eD.e9 }),
                (0, r.jsxs)(G.E, {
                    variant: "body-sm/semibold",
                    className: eD.OS,
                    children: [q.intl.string(q.t["NG43/6"]), " - 12"],
                }),
                (0, r.jsx)(eB, { user: a.boom, innerClassName: eD.bD }),
                (0, r.jsx)(eB, { user: a.cherry, innerClassName: eD.bD }),
            ],
        }),
    });
}
function ew(e) {
    let {
            user: n,
            avatarDecoration: t,
            pendingAvatarSrc: i,
            pendingPrimaryGuildId: s,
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
        u = (0, ek.gS)(s),
        d = (0, eO.p_)(c),
        o = {
            ...d,
            nick:
                void 0 !== a
                    ? (0, g.eh)({ pendingNickname: void 0, pendingGlobalName: a, user: n, guildMember: null })
                    : d.nick,
            primaryGuild: void 0 !== s ? u : d.primaryGuild,
            displayNameStyles: void 0 !== l ? l : d.displayNameStyles,
        };
    return (0, r.jsx)("div", {
        role: "img",
        "aria-label": q.intl.string(q.t["TN+ZvB"]),
        children: (0, r.jsx)(eA.M, {
            children: (0, r.jsxs)(ey.Z, {
                className: eD.f7,
                outline: !0,
                "aria-hidden": !0,
                children: [
                    (0, r.jsx)(
                        eL.A,
                        {
                            className: eD.G5,
                            author: o,
                            message: c,
                            avatarDecorationOverride: t ?? null,
                            avatarOverride: i,
                        },
                        c.id,
                    ),
                    (0, r.jsxs)("div", {
                        className: eD.lG,
                        children: [
                            (0, r.jsx)(ej.CirclePlusIcon, { size: "md", color: "currentColor", className: eD.hq }),
                            (0, r.jsx)(eR.ReactionIcon, { size: "md", color: "currentColor", className: eD.hq }),
                        ],
                    }),
                ],
            }),
        }),
    });
}
function eF(e) {
    let { product: n, user: t, pendingProfile: i, activeBundleSlide: s } = e,
        l = eP.Ay.canUsePremiumProfileCustomization(t),
        { pendingAvatar: a, ...c } = i.pendingChanges,
        u = i.pendingAvatarSrc,
        d = n.type === S.R.BUNDLE ? n.items[s ?? 0] : void 0,
        o = d?.type ?? n.type,
        m = o === S.R.AVATAR_DECORATION,
        p = o === S.R.PROFILE_EFFECT || o === S.R.PROFILE_FRAME,
        { firstAvatarDecoration: f, firstProfileEffect: h, firstNameplate: E, firstProfileFrame: g } = (0, ei.f5)(n),
        I = d?.type === S.R.AVATAR_DECORATION ? d : f,
        x = d?.type === S.R.PROFILE_EFFECT ? d : h,
        v = d?.type === S.R.PROFILE_FRAME ? d : g,
        N = d?.type === S.R.NAMEPLATE ? d : E;
    if (o === S.R.NAMEPLATE && null != N)
        return (0, r.jsx)("div", {
            className: eD.Zj,
            children: (0, r.jsx)(eM, {
                user: t,
                nameplate: N,
                avatarDecoration: I ?? c.pendingAvatarDecoration,
                pendingDisplayNameStyles: c.pendingDisplayNameStyles,
                pendingGlobalName: c.pendingGlobalName,
            }),
        });
    return (0, r.jsx)("div", {
        className: m ? eD.RA : eD.hZ,
        children: (0, r.jsxs)(r.Fragment, {
            children: [
                (0, r.jsx)(eb.A, {
                    ...c,
                    pendingAvatar: u,
                    user: t,
                    canUsePremiumCustomization: l,
                    pendingAvatarDecoration: I ?? c.pendingAvatarDecoration,
                    pendingProfileEffect: x ?? c.pendingProfileEffect,
                    profileEffectRestartKey: s,
                    pendingProfileFrame: v ?? c.pendingProfileFrame,
                    disabledInputs: !0,
                    hideMessageInput: !p,
                    hideCustomStatus: !0,
                    hideBioSection: m,
                    hideExampleButton: !0,
                    interactive: !1,
                    className: m ? eD.oB : void 0,
                }),
                m &&
                    (0, r.jsx)(ew, {
                        user: t,
                        avatarDecoration: I,
                        pendingAvatarSrc: u,
                        pendingPrimaryGuildId: c.pendingPrimaryGuildId,
                        pendingDisplayNameStyles: c.pendingDisplayNameStyles,
                        pendingGlobalName: c.pendingGlobalName,
                    }),
            ],
        }),
    });
}
function eG(e) {
    let { user: n, pendingProfile: t, selectedProduct: i, previewingProduct: s, selectedBundleSlide: l } = e;
    return (0, r.jsx)(eF, { user: n, pendingProfile: t, product: s ?? i, activeBundleSlide: l });
}
var eU = t(478016),
    eH = t(646514),
    eV = t(219882),
    ez = t(224016),
    eW = t(682901),
    eX = t(549848);
function eq() {
    let e = [
        q.intl.string(q.t.E1NP2x),
        q.intl.string(q.t.kpMomJ),
        (0, eV.M6)({
            legacyCopy: q.intl.string(q.t.xT1Vfn),
            rolloutCopy: q.intl.formatToPlainString(q.t.IDAfOy, {
                maxFileSize: (0, eP.EJ)(eW.PremiumTypes.TIER_2, { useSpace: !1 }),
            }),
        }),
        q.intl.string(q.t.myyAEr),
        q.intl.string(q.t.zTk8Ul),
    ];
    return (0, r.jsxs)("div", {
        className: eX.kL,
        children: [
            (0, r.jsx)("img", {
                src: "https://cdn.discordapp.com/assets/content/81644099db353c3ea7cefa334f8d298d06b768a68a349de663d2151fd01eddc7.png",
                alt: "",
                className: eX.ym,
            }),
            (0, r.jsx)(ez.A, { color: "white" }),
            (0, r.jsx)("div", {
                className: eX.PX,
                children: e.map((e, n) =>
                    (0, r.jsxs)(
                        "div",
                        {
                            className: eX.UJ,
                            children: [
                                (0, r.jsx)(eU.CheckmarkSmallIcon, { color: eH.A.colors.WHITE }),
                                (0, r.jsx)(G.E, {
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
var eY = t(855986),
    e$ = t(466797),
    eK = t(35929);
function eZ(e) {
    let { user: n } = e,
        t = eP.Ay.canUsePremiumProfileCustomization(n),
        { pendingAvatar: i, ...s } = (0, eY.cf)([x.A], () => x.A.getPendingChanges()),
        l = (0, I.V7)({ userId: n.id, image: i });
    return (0, r.jsx)("div", {
        className: eK.k,
        children: (0, r.jsx)(eb.A, {
            ...s,
            pendingAvatar: l,
            user: n,
            pendingBadges: [(0, e$._)()],
            canUsePremiumCustomization: t,
            disabledInputs: !0,
            hideExampleButton: !0,
        }),
    });
}
var eJ = t(165416);
function eQ(e) {
    let { user: n, productRecord: t, isClosing: i, isOrbCheckoutModalOpen: s } = e;
    return t.skuId === J.Dp.ORB_PROFILE_BADGE
        ? i || s
            ? null
            : (0, r.jsx)(eZ, { user: n })
        : (0, J.EZ)(t.skuId)
          ? (0, r.jsx)(eq, {})
          : (0, r.jsx)(eo.B, { product: t, className: eJ.M });
}
let e0 = {
    [ev.COLLECTIBLE]: { LeftPreview: ed, Info: ex, RightPreview: eG },
    [ev.BUNDLE]: {
        LeftPreview: ed,
        Info: function (e) {
            let {
                    productRecord: n,
                    productName: t,
                    selectedBundleSlide: i,
                    setSelectedBundleSlide: l,
                    onTrackClick: a,
                } = e,
                c = n.items,
                u = n.bundledProducts,
                d = u?.[i]?.name,
                o = c[i]?.type,
                m = null != o ? (0, k.Dm)(o) : null,
                p = q.intl.string(q.t.cTbdgu),
                f = Z(n),
                h = s.useRef(null),
                E = s.useCallback(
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
            s.useEffect(() => {
                let e = h.current;
                if (null == e || !e.contains(document.activeElement)) return;
                let n = e.querySelectorAll('[role="radio"]');
                n[i]?.focus();
            }, [i]);
            let g = s.useRef(null);
            return (
                s.useLayoutEffect(() => {
                    null != g.current && ((g.current.tabIndex = -1), g.current.focus());
                }, [n.skuId]),
                (0, r.jsxs)("div", {
                    className: Q.Qf,
                    children: [
                        (0, r.jsx)(H.D, {
                            ref: g,
                            variant: "heading-xl/semibold",
                            className: Q.R_,
                            title: t,
                            children: t,
                        }),
                        (0, r.jsx)(G.E, { variant: "body-sm/medium", color: "text-default", children: f }),
                        (0, r.jsxs)("div", {
                            className: Q.hZ,
                            children: [
                                (0, r.jsx)("div", {
                                    className: Q.vg,
                                    children: (0, r.jsx)("div", {
                                        ref: h,
                                        className: Q.hK,
                                        role: "radiogroup",
                                        "aria-label": p,
                                        tabIndex: -1,
                                        onKeyDown: E,
                                        children: c.map((e, n) => {
                                            let t = u?.[n]?.name ?? e.skuId,
                                                s = u?.[n]?.skuId ?? e.skuId;
                                            return (0, r.jsx)(
                                                et,
                                                {
                                                    item: e,
                                                    index: n,
                                                    isSelected: n === i,
                                                    setSelected: l,
                                                    label: t,
                                                    trackedSkuId: s,
                                                    onTrackClick: a,
                                                },
                                                e.skuId,
                                            );
                                        }),
                                    }),
                                }),
                                null != d && (0, r.jsx)(ee, { name: d, typeLabel: m }),
                            ],
                        }),
                    ],
                })
            );
        },
        RightPreview: eG,
    },
    [ev.EXTERNAL_ORB_BADGE]: { LeftPreview: em, Info: ex, RightPreview: eQ },
    [ev.EXTERNAL_FRACTIONAL_NITRO]: { LeftPreview: em, Info: ex, RightPreview: eQ },
    [ev.EXTERNAL_GENERIC]: { LeftPreview: em, Info: ex, RightPreview: eQ },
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
            : (0, k.aw)(n)
              ? "BUNDLE"
              : "COLLECTIBLE")
    ];
}
var e8 = t(664749),
    e6 = t(844477),
    e2 = t(590180),
    e5 = t(478168),
    e9 = t(347478),
    e3 = t(248180),
    e4 = t(518865),
    e7 = t(57020),
    ne = t(252125);
function nn(e) {
    let { productRecord: n, selectedProduct: t, selectedBundleSlide: i } = e,
        s = (0, z.g)(t),
        l = n.type === S.R.BUNDLE ? (n.items[i] ?? n.items[0]) : void 0,
        a = null != l && (0, L.JQ)({ skuId: l.skuId, type: l.type, items: [l] }),
        c = (function (e) {
            let {
                    productRecord: n,
                    selectedProduct: t,
                    prioritizedCurrency: i,
                    isDrilledBundleItemDynamic: r = !1,
                    skipGenericPromoBadge: s,
                } = e,
                l = (0, eY.bG)([e2.A], () => e2.A.getCategoryForProduct(t.skuId)),
                a = (0, eY.bG)([A.default], () => A.default.getCurrentUser()),
                c = eP.Ay.canUseShopDiscounts(a),
                { isOrbExclusive: u, shouldCheckoutWithOrbs: d } = (0, e7.F)({
                    product: t,
                    hasShopDiscount: c,
                    prioritizedCurrency: i,
                }),
                o = (0, z.g)(t),
                m = (0, e5.w)(o, t.skuId);
            if (
                (function (e) {
                    let { hideBadge: n, badgeOverride: t } = e;
                    return !0 === n || "" === t;
                })(n)
            )
                return [];
            let p = [];
            return (
                null != n.badgeOverride && p.push({ type: J.Le.BADGE_OVERRIDE, text: n.badgeOverride }),
                p.push(
                    ...(function (e) {
                        let { promotion: n, orbsBack: t, shouldCheckoutWithOrbs: i, skipGenericPromoBadge: r = !1 } = e;
                        if (null == n) return [];
                        let s = [],
                            l = (0, e3.G)(n);
                        return (
                            i || null == l || (0, e4.Dj)(n) || s.push({ type: J.Le.PROMO_DISCOUNT, percentOff: l }),
                            i || null == t || s.push({ type: J.Le.PROMO_ORBS_BACK, orbCount: t }),
                            !r && 0 === s.length && (0, e9.$)(n) && s.push({ type: J.Le.PROMOTION, promotion: n }),
                            s
                        );
                    })({ promotion: o, orbsBack: m, shouldCheckoutWithOrbs: d, skipGenericPromoBadge: s }),
                ),
                p.push(
                    ...(function (e) {
                        let { unpublishedAt: n, isPremium: t, isOrbExclusive: i, isDynamic: r } = e,
                            s = [];
                        return (
                            (0, k.HF)(n) && s.push({ type: J.Le.LIMITED_TIME, unpublishedAt: n }),
                            t && s.push({ type: J.Le.NITRO_EXCLUSIVE }),
                            i && s.push({ type: J.Le.ORBS_EXCLUSIVE }),
                            r && s.push({ type: J.Le.DYNAMIC }),
                            s
                        );
                    })({
                        unpublishedAt: t.categoryWillUnpublishAt ?? l?.unpublishedAt,
                        isPremium: (0, k.G0)(t),
                        isOrbExclusive: u,
                        isDynamic: r || (0, L.JQ)(t),
                    }),
                ),
                p
            );
        })({
            productRecord: n,
            selectedProduct: t,
            prioritizedCurrency: (0, e8.fP)(s) ? J.Hi.FIAT : void 0,
            isDrilledBundleItemDynamic: a,
        });
    return (0, r.jsx)("div", { className: ne.N, children: c.map((e) => (0, r.jsx)(e6.A, { badge: e }, e.type)) });
}
var nt = t(462887),
    ni = t(866665),
    nr = t(43990),
    ns = t(318254),
    nl = t(825484),
    na = t(331322),
    nc = t(736653),
    nu = t(44120),
    nd = t(465794),
    no = t(757036),
    nm = t(672619),
    np = t(580630),
    nf = t(4227),
    nh = t(466459),
    nE = t(314458),
    ng = t(885574),
    nI = t(495900);
function nx(e) {
    let { className: n, isPartiallyPurchased: t } = e;
    return t
        ? (0, r.jsx)(ni.m, {
              position: "top",
              align: "left",
              text: q.intl.string(q.t.y1VWkZ),
              children: (0, r.jsxs)("div", {
                  className: F()(nI.GX, n),
                  children: [
                      (0, r.jsx)("span", {
                          className: nI.P0,
                          children: (0, r.jsx)(ng.CircleInformationIcon, {
                              size: "md",
                              color: "currentColor",
                              className: nI.G,
                          }),
                      }),
                      (0, r.jsx)(G.E, { variant: "body-md/semibold", children: q.intl.string(q.t.BEjTij) }),
                  ],
              }),
          })
        : (0, r.jsx)(G.E, { variant: "body-md/semibold", className: n, children: q.intl.string(q.t["6cfuDj"]) });
}
var nv = t(878112),
    nN = t(572595),
    nA = t(722258),
    ny = t(206835),
    nj = t(450481);
let nR = function (e) {
    let { product: n, onSuccess: t, onTrackClick: i } = e,
        { handleUseNow: s, isApplying: l, canUseNow: a } = (0, nj.p)({ product: n, onSuccess: t }),
        c = (0, ny.A)();
    return a
        ? (0, r.jsx)(nr.$, {
              variant: "primary",
              onClick: () => {
                  (i?.(J.sH.USE_NOW), s());
              },
              loading: l,
              text: q.intl.string(q.t.MAS7uK),
              fullWidth: !0,
          })
        : (0, r.jsx)(nr.$, {
              variant: "primary",
              onClick: () => {
                  (i?.(J.sH.EDIT_PROFILE), c(), t?.());
              },
              text: q.intl.string(q.t["2p2aYz"]),
              fullWidth: !0,
          });
};
var nC = t(506742),
    nk = t(219103),
    n_ = t(282968);
function nT(e) {
    let {
            product: n,
            promoPrice: t,
            hasShopDiscount: i,
            discountSource: s,
            discount: l,
            className: a,
            hideStrikethroughPrice: c = !1,
            discountIconDisplayMode: u,
            discountIconSize: d = "md",
        } = e,
        o = (0, k.WD)(n, { hasShopDiscount: i, discount: l });
    if (null == o) return null;
    let { defaultPrice: m, showDefaultPriceOnly: p } = o;
    if (p)
        return (0, r.jsx)("div", {
            className: F()(n_.kG, a),
            children: (0, r.jsx)(nk.x, { priceAmount: m.amount, priceCurrency: m.currency }),
        });
    let { showDiscountPrice: f, originalPrice: h, finalPrice: E } = o,
        g = f && null != u ? { displayMode: u, source: s ?? k.D0.NITRO, size: d } : void 0;
    return null != t
        ? (0, r.jsxs)("div", {
              className: F()(n_.kG, a),
              children: [
                  (0, r.jsx)(nC.a, { price: E, className: n_.q9 }),
                  (0, r.jsx)(nk.x, {
                      priceAmount: t.amount,
                      priceCurrency: t.currency,
                      className: n_.q9,
                      discountIconConfig: g,
                  }),
              ],
          })
        : (0, r.jsxs)("div", {
              className: F()(n_.kG, a),
              children: [
                  c ? null : (0, r.jsx)(nC.a, { price: h, className: n_.q9 }),
                  (0, r.jsx)(nk.x, {
                      priceAmount: E.amount,
                      priceCurrency: E.currency,
                      discount: l,
                      className: n_.q9,
                      discountIconConfig: g,
                  }),
              ],
          });
}
var nO = t(403581),
    nL = t(181170),
    nb = t(778705),
    nP = t(843625);
function nS(e) {
    let { text: n, onTrackClick: t } = e,
        { analyticsLocations: i } = (0, h.Ay)(),
        l = s.useRef(null);
    return (0, r.jsx)(U.D, {
        className: nP.F,
        innerRef: l,
        onClick: () => {
            (t?.(J.sH.SUBSCRIBE_NOW),
                (0, nb.A)({ subscriptionTier: eW.pe.TIER_2, analyticsLocations: i, returnRef: l }));
        },
        children: n,
    });
}
var nD = t(329986);
function nB(e) {
    let { product: n, onTrackClick: t } = e,
        i = (0, nL.vF)(n.skuId, "collectibles_shop_nitro_price_upsell"),
        s = (0, k.yt)(n, eE.lid.PREMIUM_TIER_2);
    if (null == s) return null;
    let l = (0, nL.f3)({ storefrontPrices: i, premiumPrice: s }) ?? s,
        a = (0, np.RS)(l.amount, l.currency);
    return (0, r.jsxs)("div", {
        className: nD.k,
        children: [
            (0, r.jsx)(ni.m, {
                text: q.intl.string(q.t.MPFyJ5),
                "aria-label": q.intl.string(q.t.X3Ekj8),
                children: (0, r.jsx)(nO.NitroWheelIcon, { size: "md", color: "currentColor", className: nD.o }),
            }),
            (0, r.jsx)(G.E, {
                variant: "body-xs/medium",
                children: q.intl.format(q.t.Sv8iic, {
                    price: a,
                    subscribeNowHook: (e) => (0, r.jsx)(nS, { text: e, onTrackClick: t }),
                }),
            }),
        ],
    });
}
var nM = t(818348),
    nw = t(426919);
function nF(e) {
    let { orbPrice: n, isProductDisabled: t, hasSufficientOrbs: i, discount: s } = e,
        l = t ? q.intl.string(q.t.wu4gyV) : q.intl.string(q.t.eFNRzU),
        a = t || !i;
    return (0, r.jsxs)("div", {
        className: nw.eg,
        children: [
            (0, r.jsx)("div", {
                className: nw.zR,
                children: (0, r.jsx)(G.E, { variant: "body-xs/normal", className: a ? nw.r9 : void 0, children: l }),
            }),
            (0, r.jsx)(nk.x, {
                priceAmount: n.amount,
                priceCurrency: n.currency,
                discount: s,
                className: a ? nw.r9 : void 0,
            }),
        ],
    });
}
function nG(e) {
    let {
        prices: n,
        formerPrices: t,
        hasShopDiscount: i,
        discountSource: s,
        discount: l,
        product: a,
        hasSufficientOrbs: c,
        onTrackClick: u,
        isProductDisabled: d,
    } = e;
    return 0 === n.length
        ? null
        : n[0].currency === nM.Yr.DISCORD_ORB
          ? (0, r.jsx)(nF, { orbPrice: n[0], isProductDisabled: d, hasSufficientOrbs: c, discount: l })
          : (0, r.jsxs)("div", {
                className: nw.eg,
                children: [
                    (0, r.jsxs)("div", {
                        className: nw.pw,
                        children: [
                            (0, r.jsx)(nT, {
                                product: a,
                                promoPrice: null != t[0] ? n[0] : null,
                                discount: l,
                                hasShopDiscount: i,
                                discountSource: s,
                                hideStrikethroughPrice: !i,
                                discountIconDisplayMode: "tooltip",
                                discountIconSize: "xs",
                            }),
                            i ? null : (0, r.jsx)(nB, { product: a, onTrackClick: u }),
                        ],
                    }),
                    n.length > 1 &&
                        n[1].currency === nM.Yr.DISCORD_ORB &&
                        (0, r.jsx)(nk.x, {
                            priceAmount: n[1].amount,
                            priceCurrency: n[1].currency,
                            className: d || !c ? nw.r9 : void 0,
                        }),
                ],
            });
}
var nU = t(347722),
    nH = t(61750),
    nV = t(773669),
    nz = t(497901),
    nW = t(651365),
    nX = t(305037),
    nq = t(669470),
    nY = t(22007),
    n$ = t(865830),
    nK = t(543080);
function nZ(e) {
    var n;
    let t,
        i,
        {
            user: l,
            productRecord: a,
            selectedProduct: c,
            tab: u,
            giftRecipient: o,
            giftingOrigin: m,
            analyticsLocations: p,
            returnRef: f,
            onClose: h,
            onTrackClick: E,
        } = e,
        { cardId: g, sessionId: I, tilePosition: x } = (0, R.uM)() ?? {},
        v = (0, no.L)(eW.PremiumTypes.TIER_2),
        A = (0, k.xM)(l),
        y = eP.Ay.canUseShopDiscounts(l),
        C = (0, z.g)(c),
        _ = (0, nE.K)(c),
        T = (0, e8.fP)(C),
        O = (0, nh.h)(a),
        { isPurchased: L, isPartiallyOwnedBundle: b } = (0, nh.h)(c),
        { isDisabled: P } = (0, ef.I)(c.skuId),
        S = (0, k.Zu)({ product: c, isPartiallyOwnedBundle: b, isPurchased: L }),
        D = (0, d.bG)([nf.A], () => nf.A.isClaiming === c?.skuId),
        B = (0, nc.Ay)(),
        M = (0, nt.M)(B),
        w = (0, k.G0)(c),
        U = (0, k.yt)(c, eE.lid.DEFAULT),
        H = U?.amount === 0,
        V = (0, nU.X)(c),
        Y = T ? J.Hi.FIAT : void 0,
        {
            checkoutEligiblePrices: $,
            checkoutEligibleFormerPrices: K,
            hasSufficientOrbs: Z,
        } = (0, e7.F)({ product: c, hasShopDiscount: y, prioritizedCurrency: Y }),
        Q =
            ((n = c.skuId),
            (t = (0, nz.A)(C?.endsAt)),
            (i = (0, e5.w)(C, n)),
            (function (e) {
                let { promotion: n, daysRemaining: t, sequencedOfferValues: i = null } = e;
                if (null == n) return null;
                let r = null != t && t > 0 ? q.intl.formatToPlainString(q.t.w4GEvw, { days: t }) : null;
                switch (n.tenantMetadata?.collectibles?.type) {
                    case X.hE.COLLECTION_SALE:
                        let s, l;
                        return (
                            (s = (0, e3.G)(n)),
                            (l = n.displayName),
                            null == s || null == l
                                ? null
                                : {
                                      label: q.intl.formatToPlainString(q.t.nebE6s, {
                                          promotionName: l,
                                          percentage: s,
                                      }),
                                      countdown: r,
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
                                  countdown: r,
                              };
                    case X.hE.COLLECTION_SEQUENCED_OFFER:
                        return null != i
                            ? (function (e, n) {
                                  let { orbsBack: t, locale: i, isPurchased: r, now: s } = n,
                                      l = e.tenantMetadata?.collectibles?.blocks?.[nW.D.PDP_PRICING_TAG];
                                  if (null == l || r || !(0, nq.IT)(e)) return null;
                                  let a = (0, nX.o)({ block: l, promotion: e, locale: i, orbsBack: t, now: s });
                                  return null == a
                                      ? null
                                      : {
                                            label: a.label,
                                            countdown: a.countdown,
                                            style: l.style,
                                            Icon: (0, nY.s)(l.icon),
                                        };
                              })(n, i)
                            : null;
                    case X.hE.TARGETED_OFFER:
                    default:
                        return null;
                }
            })({
                promotion: C,
                daysRemaining: t,
                sequencedOfferValues: {
                    orbsBack: i,
                    locale: (0, eY.bG)([nV.default], () => nV.default.locale),
                    isPurchased: L,
                },
            })),
        ee = s.useMemo(() => (0, k.fT)(c, y, $[0]?.currency), [c, y, $]),
        en = s.useMemo(() => $.some((e) => e.currency === nM.Yr.DISCORD_ORB), [$]);
    (0, nm.W0)({ disableFetch: !en });
    let et = s.useCallback(() => {
        (E(J.sH.BUY_WITH_FIAT),
            (0, nu.A)({
                skuId: c.skuId,
                analyticsLocations: p,
                discoverySessionId: I,
                onClose: (e) => (e ? h() : (0, nM.tE)()),
            }));
    }, [p, h, c.skuId, E, I]);
    return (0, r.jsxs)("div", {
        className: nK.iw,
        children: [
            O.isPurchased || O.isPartiallyOwnedBundle
                ? (0, r.jsx)(nx, { className: nK.On, isPartiallyPurchased: b })
                : w
                  ? (0, r.jsxs)("div", {
                        className: nK.pq,
                        children: [
                            (0, r.jsx)(G.E, { variant: "body-md/semibold", children: q.intl.string(q.t.rt69oo) }),
                            !L &&
                                (0, r.jsx)(G.E, {
                                    className: F()(nK.ed, !M && nK.un),
                                    variant: "footnote/normal",
                                    children: q.intl.string(q.t.nKdAlO),
                                }),
                        ],
                    })
                  : (0, r.jsx)(nG, {
                        prices: $,
                        formerPrices: K,
                        product: c,
                        hasShopDiscount: y,
                        discountSource: A,
                        discount: ee,
                        hasSufficientOrbs: Z,
                        isProductDisabled: P,
                        onTrackClick: E,
                    }),
            null != Q && (0, r.jsx)(n$.Q, { ...Q }),
            (0, r.jsx)(na.B, {
                direction: "vertical",
                gap: 8,
                children: (function () {
                    if (w && !v && !H) {
                        var e;
                        return (
                            (e = q.intl.string(q.t.sEAnVH)),
                            (0, r.jsx)(nd.A, {
                                subscriptionTier: eW.pe.TIER_2,
                                fullWidth: !0,
                                buttonTextOverride: e,
                                onClick: () => {
                                    (E(J.sH.UNLOCK_WITH_NITRO), (0, nN.M)());
                                },
                                onSubscribeModalClose: () => {
                                    (0, nA.B)({
                                        skuId: a.skuId,
                                        initialVariantSkuId: c.skuId,
                                        returnRef: f,
                                        analyticsLocations: p,
                                        tab: u,
                                        giftRecipient: o,
                                        giftingOrigin: m,
                                        cardId: g,
                                        sessionId: I,
                                        tilePosition: x,
                                    });
                                },
                            })
                        );
                    }
                    return S
                        ? L
                            ? V
                                ? (0, r.jsxs)(nl.e, {
                                      wrap: !1,
                                      fullWidth: !0,
                                      children: [
                                          (0, r.jsx)(nR, { product: c, onSuccess: h, onTrackClick: E }),
                                          (0, r.jsx)(nv.A, {
                                              primary: !0,
                                              product: c,
                                              onSuccess: h,
                                              giftRecipient: o,
                                              giftingOrigin: m,
                                              onTrackClick: E,
                                          }),
                                      ],
                                  })
                                : (0, r.jsx)(nR, { product: c, onSuccess: h, onTrackClick: E })
                            : w
                              ? (0, r.jsx)(nr.$, {
                                    loading: D,
                                    loadingStartedLabel: q.intl.string(q.t["TYw+9s"]),
                                    loadingFinishedLabel: q.intl.string(q.t.Pg1UP5),
                                    onClick: async () => {
                                        (E(J.sH.ADD_TO_COLLECTION),
                                            await (0, j.iJ)(c.skuId),
                                            h(),
                                            (0, nH.A)({
                                                product: c,
                                                analyticsLocations: p,
                                                purchaseType: J.gs.PREMIUM_PURCHASE,
                                            }));
                                    },
                                    text: q.intl.string(q.t.zp6caO),
                                    fullWidth: !0,
                                })
                              : (0, r.jsx)(r.Fragment, {
                                    children: $.map((e, n) => {
                                        let t,
                                            i,
                                            l,
                                            a,
                                            u,
                                            d = 0 === n,
                                            f =
                                                e.currency === nM.Yr.DISCORD_ORB
                                                    ? ((t = P ? q.intl.string(q.t.cTdr3x) : q.intl.string(q.t.zqh7ZM)),
                                                      (i = !Z || P),
                                                      (l = q.intl.formatToPlainString(q.t.yi41qQ, {
                                                          orbPrice: e.amount,
                                                      })),
                                                      (a = i ? `${l}, ${t}` : l),
                                                      (0, r.jsx)(ni.m, {
                                                          position: "top",
                                                          text: t,
                                                          shouldShow: i,
                                                          "aria-label": !1,
                                                          children: (0, r.jsx)(nr.$, {
                                                              variant: d ? "primary" : "secondary",
                                                              onClick: function () {
                                                                  (E(J.sH.BUY_WITH_ORBS),
                                                                      (0, N.B4)({
                                                                          skuId: c.skuId,
                                                                          onComplete: (e) => {
                                                                              ((0, j.gB)(),
                                                                                  h(),
                                                                                  (0, nH.A)({
                                                                                      product: c,
                                                                                      analyticsLocations: p,
                                                                                      itemConsumed:
                                                                                          e?.entitlements?.[0]
                                                                                              ?.consumed,
                                                                                      purchaseType: J.gs.ORB,
                                                                                  }));
                                                                          },
                                                                          analyticsLocations: p,
                                                                          discoverySessionId: I,
                                                                      }));
                                                              },
                                                              disabled: i,
                                                              "aria-label": a,
                                                              text: q.intl.format(q.t.JC15qj, {
                                                                  orbPrice: e.amount,
                                                                  orbIconHook: () =>
                                                                      (0, r.jsx)(ns.OrbsIcon, {
                                                                          className: nK.fN,
                                                                          size: "sm",
                                                                          color: "currentColor",
                                                                      }),
                                                              }),
                                                              fullWidth: !0,
                                                          }),
                                                      }))
                                                    : ((u =
                                                          _ ??
                                                          q.intl.formatToPlainString(q.t["cNSL/j"], {
                                                              price: (0, np.$g)(e.amount, e.currency),
                                                          })),
                                                      (0, r.jsxs)(nl.e, {
                                                          wrap: !1,
                                                          fullWidth: !0,
                                                          children: [
                                                              (0, r.jsx)(nr.$, {
                                                                  variant: d ? "primary" : "secondary",
                                                                  onClick: et,
                                                                  text: u,
                                                                  fullWidth: !0,
                                                              }),
                                                              V &&
                                                                  (0, r.jsx)(nv.A, {
                                                                      primary: d,
                                                                      product: c,
                                                                      onSuccess: h,
                                                                      giftRecipient: o,
                                                                      giftingOrigin: m,
                                                                      onTrackClick: E,
                                                                  }),
                                                          ],
                                                      }));
                                        return (0, r.jsx)(s.Fragment, { children: f }, e.currency);
                                    }),
                                })
                        : V
                          ? (0, r.jsx)(nv.A, {
                                primary: !0,
                                product: c,
                                onSuccess: h,
                                fullWidth: !0,
                                giftRecipient: o,
                                giftingOrigin: m,
                                onTrackClick: E,
                            })
                          : null;
                })(),
            }),
        ],
    });
}
var nJ = t(634656);
function nQ(e) {
    let { leftPanelFooter: n, ...t } = e,
        {
            productRecord: i,
            selectedProduct: s,
            previewingProduct: l,
            user: a,
            selectedBundleSlide: c,
            pendingProfile: u,
        } = t,
        d = e1(i);
    return (0, r.jsxs)("div", {
        className: F()(nJ.wd, { [nJ.E7]: null != d.LeftPreview }),
        children: [
            (0, r.jsx)("div", {
                className: nJ.dL,
                children: (0, r.jsx)(nn, { productRecord: i, selectedProduct: s, selectedBundleSlide: c }),
            }),
            null != d.LeftPreview &&
                (0, r.jsx)("div", {
                    className: nJ._E,
                    children: (0, r.jsx)(d.LeftPreview, {
                        user: a,
                        selectedProduct: s,
                        previewingProduct: l,
                        productRecord: i,
                        selectedBundleSlide: c,
                        pendingProfile: u,
                    }),
                }),
            (0, r.jsx)("div", { className: nJ.F_, children: (0, r.jsx)(d.Info, { ...t }) }),
            (0, r.jsx)(nZ, { ...t }),
            n,
        ],
    });
}
var n0 = t(529756),
    n1 = t(408278),
    n8 = t(972213),
    n6 = t(60831),
    n2 = t(301198),
    n5 = t(60465),
    n9 = t(976860),
    n3 = t(38145),
    n4 = t(365491),
    n7 = t(668953),
    te = t(881636),
    tn = t(807562);
function tt(e) {
    let { goPrev: n, goNext: t } = e;
    return (0, r.jsxs)(r.Fragment, {
        children: [
            (0, r.jsx)("div", {
                className: tn.Y,
                children: (0, r.jsx)(n1.K, {
                    "aria-label": q.intl.string(q.t["3NdvMK"]),
                    onClick: n,
                    icon: n7.ChevronLargeLeftIcon,
                    variant: "overlay-secondary",
                    size: "sm",
                }),
            }),
            (0, r.jsx)("div", {
                className: tn.K,
                children: (0, r.jsx)(n1.K, {
                    "aria-label": q.intl.string(q.t.RYIeOX),
                    onClick: t,
                    icon: te.ChevronLargeRightIcon,
                    variant: "overlay-secondary",
                    size: "sm",
                }),
            }),
        ],
    });
}
var ti = t(844222),
    tr = t(48062);
function ts(e) {
    return null != e ? { backgroundImage: `url(${e})` } : void 0;
}
let tl = (e) => {
    let { src: n } = e,
        { reducedMotion: t } = s.useContext(ti.C),
        [i, l] = s.useState({ src: n, id: 0 }),
        [a, c] = s.useState(null);
    s.useEffect(() => {
        if (n === i.src) return;
        let e = () => {
            (c(t.enabled ? null : i), l({ src: n, id: i.id + 1 }));
        };
        if (null == n) return void e();
        let r = !1,
            s = new Image(),
            a = () => {
                r || e();
            };
        return (
            (s.onload = a),
            (s.onerror = a),
            (s.src = n),
            () => {
                ((r = !0), (s.onload = null), (s.onerror = null));
            }
        );
    }, [n, i, t.enabled]);
    let u = s.useCallback(() => {
        c(null);
    }, []);
    return (0, r.jsxs)(r.Fragment, {
        children: [
            null != a && (0, r.jsx)("div", { className: F()(tr.Tp, tr.Mh), style: ts(a.src), "aria-hidden": !0 }, a.id),
            (0, r.jsx)(
                "div",
                { className: F()(tr.Tp, null != a && tr.ln), style: ts(i.src), onAnimationEnd: u, "aria-hidden": !0 },
                i.id,
            ),
        ],
    });
};
function ta(e) {
    let {
            user: n,
            pendingProfile: t,
            productRecord: i,
            previewingProduct: l,
            selectedProduct: a,
            selectedVariantIndex: c,
            selectedBundleSlide: u,
            setSelectedBundleSlide: d,
            isClosing: o,
            isOrbCheckoutModalOpen: m,
            pdpBackground: p,
            category: f,
            tab: h,
            onClose: E,
            onTrackClick: g,
        } = e,
        I = e1(i),
        x = (0, k.aw)(a),
        v = x ? a.items.length : 0,
        N = (function () {
            let { sessionId: e } = (0, R.uM)() ?? {},
                n = (0, n4.vs)((e) => e.reset);
            return s.useCallback(
                (t, i) => {
                    if (
                        (y.default.track(eE.HAw.COLLECTIBLES_SHOP_ELEMENT_CLICKED, {
                            collectibles_shop_session_id: e,
                            sku_id: t.skuId,
                            cta_name: i,
                        }),
                        (0, n3.M)(),
                        (0, n5.p)(),
                        !0 !== t.isOrbsExclusive)
                    )
                        return void (0, n9.pX)(eE.BVt.COLLECTIBLES_SHOP_COLLECTION_DETAIL(t.skuId));
                    n();
                    let r = eE.BVt.COLLECTIBLES_SHOP_WITH_TAB(J.G2.ORBS);
                    (0, n9.pX)(`${r}&${J.P1}=${t.skuId}`);
                },
                [e, n],
            );
        })(),
        A = s.useCallback(() => {
            (g(J.sH.GO_TO_COLLECTION), E(), N(f, "go_to_collection_button"));
        }, [f, E, g, N]),
        j = s.useCallback(() => {
            v <= 1 || d((e) => (e - 1 + v) % v);
        }, [v, d]),
        C = s.useCallback(() => {
            v <= 1 || d((e) => (e + 1) % v);
        }, [v, d]),
        _ = s.useCallback(
            (e) => {
                if (v <= 1) return;
                let n = e.target;
                "INPUT" === n.tagName ||
                    "TEXTAREA" === n.tagName ||
                    n.isContentEditable ||
                    ("ArrowLeft" === e.key
                        ? (e.preventDefault(), j())
                        : "ArrowRight" === e.key && (e.preventDefault(), C()));
            },
            [v, j, C],
        ),
        T = s.useCallback(() => {
            (g(J.sH.CLOSE_DETAIL), E());
        }, [g, E]),
        O = s.useRef(null),
        L = s.useRef(!0);
    return (
        s.useLayoutEffect(() => {
            if (L.current) {
                L.current = !1;
                return;
            }
            let e = O.current;
            null != e && ((e.style.animation = "none"), e.offsetHeight, (e.style.animation = ""));
        }, [u]),
        (0, r.jsxs)("div", {
            className: F()(tr.i1, (0, J.EZ)(a.skuId) ? tr.bF : a.type === S.R.AVATAR_DECORATION ? tr.Jq : tr.eF),
            onKeyDown: _,
            children: [
                (0, r.jsx)(tl, { src: p }),
                (0, r.jsx)("div", {
                    className: tr.GV,
                    children: (0, r.jsx)(ni.m, {
                        text: q.intl.string(q.t["Hr/q/6"]),
                        children: (0, r.jsx)(nr.$, {
                            variant: "overlay-secondary",
                            size: "sm",
                            icon: n0.CollectionIcon,
                            text: f.name,
                            onClick: A,
                        }),
                    }),
                }),
                (0, r.jsx)("div", {
                    className: tr.KR,
                    ref: O,
                    children: (0, r.jsx)(I.RightPreview, {
                        user: n,
                        pendingProfile: t,
                        productRecord: i,
                        selectedProduct: a,
                        previewingProduct: l,
                        selectedBundleSlide: u,
                        isClosing: o,
                        isOrbCheckoutModalOpen: m,
                    }),
                }),
                x && v > 1 && (0, r.jsx)(tt, { goPrev: j, goNext: C }),
                (0, r.jsxs)("div", {
                    className: tr.VG,
                    children: [
                        (0, r.jsx)(n2.R, {
                            product: i,
                            selectedVariantIndex: c,
                            variant: "overlay-secondary",
                            size: "sm",
                            onTrackClick: g,
                        }),
                        (0, r.jsx)(n6.H, {
                            skuId: a.skuId,
                            product: a,
                            productName: (0, b.VG)(a),
                            tab: h,
                            onTrackClick: g,
                        }),
                        (0, r.jsx)(n1.K, {
                            "aria-label": q.intl.string(q.t.cpT0Cq),
                            onClick: T,
                            icon: n8.XLargeIcon,
                            variant: "overlay-secondary",
                            size: "sm",
                        }),
                    ],
                }),
            ],
        })
    );
}
var tc = t(80801);
let tu = (0, o.FT)(o._3.SIZE_152),
    td = function (e) {
        let {
                transitionState: n,
                onClose: t,
                product: i,
                category: l,
                returnRef: o,
                analyticsSource: S,
                analyticsLocations: w,
                tab: F,
                giftRecipient: G,
                giftingOrigin: U,
                leftPanelFooter: H,
                footer: V,
                isSwapping: z = !1,
            } = e,
            W = (0, d.bG)([A.default], () => A.default.getCurrentUser()),
            X = (0, d.cf)([x.A], () => x.A.getPendingChanges()),
            q = (0, M.f)(i),
            { previewingVariantIndex: Y } = q,
            $ = (0, C.Q)(i),
            K = D(i, Y),
            Z = (0, L.rb)(i, $);
        a()(null != Z, "Selected product should not be null");
        let { analyticsLocations: J } = (0, h.Ay)([...w, f.A.COLLECTIBLES_SHOP_DETAILS_MODAL]);
        (0, P.Yr)(Z.skuId);
        let Q = (0, B.U1)(l),
            [ee] = s.useState(Math.random),
            [en, et] = s.useState({ skuId: i.skuId, index: 0 }),
            ei = en.skuId === i.skuId ? en.index : 0,
            er = s.useCallback(
                (e) =>
                    et((n) => {
                        let t = n.skuId === i.skuId ? n.index : 0;
                        return { skuId: i.skuId, index: "function" == typeof e ? e(t) : e };
                    }),
                [i.skuId],
            );
        s.useEffect(() => {
            null != W && (0, v.A)(W.id, W.getAvatarURL(void 0, 80));
        }, [W]);
        let es = s.useMemo(() => (0, k.V6)(i.type, i.skuId), [i.type, i.skuId]);
        s.useEffect(() => {
            (y.default.track(eE.HAw.OPEN_MODAL, {
                type: eE.JJy.COLLECTIBLES_SHOP_DETAILS_MODAL,
                source: S,
                location_stack: J,
                sku_id: Z.skuId,
                product_type: es,
            }),
                (0, j.RD)(Z.skuId));
        }, [S, J, Z.skuId, es]);
        let { cardId: el, sessionId: ea, tilePosition: ec } = (0, R.uM)() ?? {},
            eu = s.useMemo(() => (0, L.v8)(i), [i]),
            ed = (0, T.R)({ skuId: Z.skuId, productSkuIds: eu, analyticsLocations: J });
        (0, E.A)({
            type: c.ImpressionTypes.MODAL,
            name: c.ImpressionNames.SHOP_PRODUCT_DETAIL,
            properties: {
                sku_id: Z.skuId,
                card_id: el,
                shop_session_id: ea,
                position_in_section: ec,
                product_sku_ids: eu,
                location_stack: J,
            },
        });
        let eo = (0, N.o6)(),
            em = n === m.ip.EXITING,
            ep = (0, _.c)("product_details_modal");
        if (null == W || (i.skuId === u.j.PREMIUM_TIER_2_1_DAY && !ep)) return null;
        let ef = {
                pendingChanges: X,
                pendingAvatarSrc:
                    void 0 !== X.pendingAvatar
                        ? (0, g.sv)((0, I.V7)({ userId: W.id, image: X.pendingAvatar, size: tu }), null, W, {
                              size: tu,
                          })
                        : void 0,
            },
            eh = (0, b.VG)(i),
            eg = {
                user: W,
                pendingProfile: ef,
                productRecord: i,
                productName: eh,
                selectedProduct: Z,
                previewingProduct: K ?? null,
                category: l,
                selectedVariantIndex: $,
                previewingVariantIndexProps: q,
                selectedBundleSlide: ei,
                setSelectedBundleSlide: er,
                tab: F,
                giftRecipient: G?.id !== W.id ? G : void 0,
                giftingOrigin: G?.id !== W.id ? U : void 0,
                analyticsLocations: J,
                returnRef: o,
                onClose: t,
                onTrackClick: ed,
            };
        return (0, r.jsx)(h.f5, {
            value: J,
            children: (0, r.jsx)(p.d, {
                returnRef: o,
                transitionState: n,
                onClose: t,
                size: "xl",
                paddingSize: "sm",
                "aria-label": eh,
                children: (0, r.jsxs)("div", {
                    className: tc.C,
                    "data-testid": "collectibles-shop-product-details-modal",
                    "data-has-footer": null != V,
                    children: [
                        (0, r.jsx)("div", {
                            className: tc.j,
                            "data-swapping": z,
                            "aria-busy": z,
                            children: (0, r.jsxs)(O.A.Provider, {
                                value: ee,
                                children: [
                                    (0, r.jsx)(nQ, { ...eg, leftPanelFooter: H }),
                                    (0, r.jsx)(ta, {
                                        ...eg,
                                        isClosing: em,
                                        isOrbCheckoutModalOpen: eo,
                                        pdpBackground: Q,
                                    }),
                                ],
                            }),
                        }),
                        V,
                    ],
                }),
            }),
        });
    };
