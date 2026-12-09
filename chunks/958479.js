l.d(t, { A: () => em });
var n,
    i,
    a = l(477900),
    s = l(582128),
    r = l(503698),
    d = l.n(r);
l(926675);
var c = l(534514),
    o = l(939249),
    u = l(140735),
    g = l(834730),
    m = l(216964),
    x = l(646514),
    f = l(34011),
    I = l(915089),
    h = l(409626),
    p = l(692969),
    j = l(201438),
    E = l(562153),
    A = l(183555),
    b = l(735321),
    C = l(451395),
    v = l(823016),
    N = l(10974),
    w = l(492280),
    T = l(866665),
    S = l(147925),
    y = l(265872),
    _ = l(307301),
    R = l(761915),
    k = l(792996),
    P =
        (((n = {}).RIBBON = "ribbon"),
        (n.THUMBS_UP = "thumbsUp"),
        (n.THUMBS_DOWN = "thumbsDown"),
        (n.FRIENDS = "friends"),
        n);
let L = {
    [R.X.BETTER_THAN_YOU]: { getText: () => k.intl.string(k.t.jbIRBE), iconRole: "ribbon" },
    [R.X.CASUAL]: { getText: () => k.intl.string(k.t.xcFFv6), iconRole: "ribbon" },
    [R.X.INTERMEDIATE]: { getText: () => k.intl.string(k.t["A/mIs/"]), iconRole: "ribbon" },
    [R.X.EXPERT]: { getText: () => k.intl.string(k.t.RIOFc2), iconRole: "ribbon" },
    [R.X.OBSESSED]: { getText: () => k.intl.string(k.t.isPJDu), iconRole: "thumbsUp" },
    [R.X.LOVE_IT]: { getText: () => k.intl.string(k.t["1rN7BF"]), iconRole: "thumbsUp" },
    [R.X.KIND_OF_LOVE_IT]: { getText: () => k.intl.string(k.t.bCBpVg), iconRole: "thumbsUp" },
    [R.X.KIND_OF_HATE_IT]: { getText: () => k.intl.string(k.t["/WcmcP"]), iconRole: "thumbsDown" },
    [R.X.RAGE_QUITTING]: { getText: () => k.intl.string(k.t["NXZ/MZ"]), iconRole: "thumbsDown" },
    [R.X.OPEN_TO_PLAY]: { getText: () => k.intl.string(k.t.q30PoH), iconRole: "friends" },
    [R.X.LOOKING_FOR_GROUP]: { getText: () => k.intl.string(k.t.DWWAAQ), iconRole: "friends" },
    [R.X.LOOKING_FOR_TIPS]: { getText: () => k.intl.string(k.t.KQDVvH), iconRole: "friends" },
    [R.X.OPEN_TO_TEACH]: { getText: () => k.intl.string(k.t["5HhQo+"]), iconRole: "friends" },
    [R.X.LOOKING_TO_DISCUSS]: { getText: () => k.intl.string(k.t.GipOCq), iconRole: "friends" },
};
var D = (((i = {}).RADIO = "radio"), (i.CHECKBOX = "checkbox"), i);
let O = {
    skill_level: {
        getLabel: () => k.intl.string(k.t.MKqADM),
        type: "radio",
        tags: [R.X.CASUAL, R.X.INTERMEDIATE, R.X.EXPERT, R.X.BETTER_THAN_YOU],
    },
    rating: {
        getLabel: () => k.intl.string(k.t["7/umul"]),
        type: "checkbox",
        tags: [R.X.OBSESSED, R.X.LOVE_IT, R.X.KIND_OF_LOVE_IT, R.X.KIND_OF_HATE_IT, R.X.RAGE_QUITTING],
    },
    looking_for: {
        getLabel: () => k.intl.string(k.t["5Dez17"]),
        type: "checkbox",
        tags: [
            R.X.LOOKING_FOR_GROUP,
            R.X.OPEN_TO_PLAY,
            R.X.LOOKING_FOR_TIPS,
            R.X.OPEN_TO_TEACH,
            R.X.LOOKING_TO_DISCUSS,
        ],
    },
};
l(321073);
var G = l(477782),
    M = l(165862),
    F = l(877784),
    U = l(53788),
    X = l(148795),
    H = l(214947);
let V = (function (e) {
    let t = {};
    for (let l of Object.keys(L)) {
        let n = L[l];
        null != n && (t[l] = { getText: n.getText, icon: e[n.iconRole] });
    }
    return t;
})({
    [P.RIBBON]: F.RibbonIcon,
    [P.THUMBS_UP]: U.ThumbsUpIcon,
    [P.THUMBS_DOWN]: X.ThumbsDownIcon,
    [P.FRIENDS]: H.FriendsIcon,
});
function K(e) {
    let t = V[e];
    return null != t ? t : null;
}
var W = l(382701);
let B = s.memo(function (e) {
    let { currentTags: t, onTagSelect: l, onNoneSelect: n, onClose: i } = e;
    return (0, a.jsx)(M.W, {
        "data-menu-migrated-auto": !0,
        navId: "widget-game-tags",
        "aria-label": k.intl.string(k.t.r6EJOu),
        onClose: i,
        onSelect: () => {},
        className: W.X2,
        children: Object.entries(O).map((e) => {
            let i,
                [s, r] = e,
                d =
                    ((i = []),
                    r.type === D.RADIO &&
                        i.push(
                            (0, a.jsx)(
                                G.iD,
                                {
                                    id: `${s}-none`,
                                    group: s,
                                    label: k.intl.string(k.t.PoWNfe),
                                    checked: !r.tags.some((e) => t.includes(e)),
                                    action: () => n(r.tags),
                                },
                                "none",
                            ),
                        ),
                    r.tags.forEach((e) => {
                        let n = V[e];
                        null != n &&
                            (r.type === D.RADIO
                                ? i.push(
                                      (0, a.jsx)(
                                          G.iD,
                                          {
                                              id: e,
                                              group: s,
                                              label: n.getText(),
                                              checked: t.includes(e),
                                              action: () => l(e, !0),
                                          },
                                          e,
                                      ),
                                  )
                                : i.push(
                                      (0, a.jsx)(
                                          G.sL,
                                          { id: e, label: n.getText(), checked: t.includes(e), action: () => l(e, !1) },
                                          e,
                                      ),
                                  ));
                    }),
                    i);
            return (0, a.jsx)(G.rX, { label: r.getLabel(), children: d }, s);
        }),
    });
});
function Y(e) {
    let { tags: t, onTagsChange: l, onOpen: n, onClose: i, variant: r = "default", ref: d } = e,
        c = "filled" === r,
        u = (0, s.useRef)(null),
        m = (0, s.useMemo)(() => (null != t ? t : []), [t]),
        x = (0, s.useCallback)(
            function (e) {
                let t,
                    n = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
                    i = !n && m.includes(e) ? "removed" : "added";
                l(
                    ((t = Object.values(O).find((t) => {
                        let { tags: l } = t;
                        return l.includes(e);
                    })),
                    t?.type === "radio"
                        ? [...m.filter((e) => !t.tags.includes(e)), e]
                        : m.includes(e)
                          ? m.filter((t) => t !== e)
                          : [...m, e]),
                    i,
                );
            },
            [m, l],
        ),
        f = (0, s.useCallback)(
            (e) => {
                l(
                    m.filter((t) => !e.includes(t)),
                    "removed",
                );
            },
            [m, l],
        );
    return (0, a.jsx)(y.Y, {
        targetElementRef: u,
        position: "right",
        align: "top",
        onRequestOpen: n,
        onRequestClose: i,
        renderPopout: (e) => {
            let { closePopout: t } = e;
            return (0, a.jsx)(B, { currentTags: m, onTagSelect: x, onNoneSelect: f, onClose: t });
        },
        children: (e) =>
            (0, a.jsx)("div", {
                ref: (e) => (
                    null != e && ((u.current = e), (d.current = e)),
                    () => {
                        ((u.current = null), (d.current = null));
                    }
                ),
                children: (0, a.jsxs)(o.D, {
                    ...e,
                    className: c ? W._m : W.c9,
                    "aria-label": k.intl.string(k.t.r6EJOu),
                    children: [
                        c && (0, a.jsx)(_.PlusSmallIcon, { size: "xxs", color: "currentColor" }),
                        (0, a.jsx)(g.E, {
                            variant: "footnote/medium",
                            color: "none",
                            children: c ? k.intl.string(k.t.DccrfU) : k.intl.string(k.t.fZSejy),
                        }),
                    ],
                }),
            }),
    });
}
var z = l(789645);
function q(e) {
    let { tag: t, variant: l = "default", onRemove: n, className: i, ref: s } = e,
        r = K(t);
    if (null == r) return null;
    let { getText: d, icon: c } = r,
        u = "filled" === l;
    return (0, a.jsxs)("li", {
        className: i ?? (u ? W.zE : W.Tc),
        ref: s,
        children: [
            (0, a.jsx)(c, { size: "xxs", color: u ? "currentColor" : void 0 }),
            (0, a.jsx)(g.E, {
                variant: "footnote/medium",
                color: u ? "text-overlay-light" : "text-subtle",
                children: d(),
            }),
            null != n &&
                (0, a.jsx)(T.m, {
                    text: k.intl.string(k.t.Otv9fP),
                    ariaHidden: !0,
                    children: (0, a.jsx)(o.D, {
                        onClick: n,
                        className: u ? W.to : W.DT,
                        "aria-label": k.intl.formatToPlainString(k.t.GCn1ne, { tag: d() }),
                        children: (0, a.jsx)(z.XSmallIcon, { size: "xxs", color: "currentColor" }),
                    }),
                }),
        ],
    });
}
var Q = l(229231),
    J = l(149253);
function $(e) {
    let { tags: t, allowEditing: l, widgetType: n, gameId: i, className: r, disableInteraction: c = !1 } = e,
        o = l && !c,
        u = t?.filter((e) => null != K(e)) ?? [],
        g = u.length > 0,
        m = o && (0, Q.mS)(n) && u.length < 20,
        { trackUserProfileAction: x, trackUserProfileEditAction: f } = (0, A.NJ)(),
        I = (0, s.useRef)(new Map()),
        h = (0, s.useRef)(null),
        p = (0, s.useRef)(null),
        [j, E] = (0, s.useState)(0),
        [C, v] = (0, s.useState)(!1),
        N = el(h, p, u, I, E),
        w = (0, s.useCallback)(
            (e, t) => {
                ((0, b.s1)(n, i, e),
                    f({ action: "added" === t ? "TAG_ADDED" : "TAG_REMOVED", widgetEdited: n, gameId: i }));
            },
            [n, i, f],
        ),
        T = (0, s.useCallback)(() => {
            f({ action: "PRESS_ADD_TAG", widgetEdited: n });
        }, [f, n]);
    if (
        ((0, s.useEffect)(
            () => (
                N(),
                window.addEventListener("resize", N),
                () => {
                    window.removeEventListener("resize", N);
                }
            ),
            [N, u?.join("")],
        ),
        !g && !m)
    )
        return null;
    let S = C ? u : u.slice(0, u.length - j);
    return (0, a.jsxs)("div", {
        className: d()(J.I4, r),
        children: [
            g &&
                (0, a.jsxs)(a.Fragment, {
                    children: [
                        (0, a.jsx)("ul", {
                            className: J.Tw,
                            "aria-label": k.intl.string(k.t.EfjTi4),
                            children: S.map((e) =>
                                (0, a.jsx)(
                                    q,
                                    {
                                        tag: e,
                                        onRemove: o
                                            ? () => {
                                                  ((0, b.tg)(n, i, e),
                                                      f({ action: "TAG_REMOVED", widgetEdited: n, gameId: i }));
                                              }
                                            : void 0,
                                        ref: (t) => {
                                            null != t && I.current.set(e, t);
                                        },
                                    },
                                    e,
                                ),
                            ),
                        }),
                        j > 0 &&
                            (0, a.jsx)(et, {
                                buttonRef: h,
                                isExpanded: C,
                                numberOfOverflowingTags: j,
                                onExpandTags: () => {
                                    (v(!0), x({ action: "EXPAND_GAME_TAGS" }));
                                },
                                onCollapseTags: () => {
                                    (v(!1), x({ action: "COLLAPSE_GAME_TAGS" }));
                                },
                                disableInteraction: c,
                            }),
                    ],
                }),
            m && (0, a.jsx)(Y, { tags: t, onTagsChange: w, onOpen: T, ref: p }),
        ],
    });
}
function Z(e) {
    let { numberOfOverflowingTags: t } = e;
    return (0, a.jsx)(g.E, { variant: "footnote/medium", color: "none", children: `+${t}` });
}
function ee() {
    return (0, a.jsx)(S.A, { direction: S.A.Directions.LEFT, width: 12, height: 12, className: J.OW });
}
function et(e) {
    let {
            isExpanded: t,
            numberOfOverflowingTags: l,
            onExpandTags: n,
            onCollapseTags: i,
            disableInteraction: s,
            buttonRef: r,
        } = e,
        c = t ? k.intl.string(k.t.z9VPrQ) : k.intl.string(k.t.mriLXL),
        u = t ? k.intl.string(k.t.z9VPrQ) : k.intl.formatToPlainString(k.t.F6iMs4, { count: l });
    return s
        ? (0, a.jsx)("div", {
              className: d()(J.X1, J.r9),
              ref: r,
              children: (0, a.jsx)(Z, { numberOfOverflowingTags: l }),
          })
        : (0, a.jsx)(T.m, {
              text: c,
              ariaHidden: t,
              children: (0, a.jsx)(o.D, {
                  innerRef: r,
                  onClick: t ? i : n,
                  "aria-label": u,
                  className: t ? J.cS : J.X1,
                  children: t ? (0, a.jsx)(ee, {}) : (0, a.jsx)(Z, { numberOfOverflowingTags: l }),
              }),
          });
}
let el = (e, t, l, n, i) =>
    (0, s.useCallback)(() => {
        if (null == l) return void i(0);
        let a = e.current?.getBoundingClientRect().width ?? 0,
            s = t.current?.getBoundingClientRect().width ?? 0,
            r = s > 0 ? 8 : 4,
            d = 0,
            c = 0,
            o = n.current;
        for (let e = 0; e < l.length; e++) {
            let t = o.get(l[e]);
            if (null != t) {
                if ((c += t.offsetWidth + 4) > 296) break;
                d++;
            }
        }
        c = 0;
        for (let e = d; e < l.length; e++) {
            let t = o.get(l[e]);
            if (null != t) {
                if ((c += t.offsetWidth + 4) > 296 - a - s - r) break;
                d++;
            }
        }
        i(l.length - d);
    }, [e, t, l?.join(""), n, i]);
var en = l(858808),
    ei = l(404760),
    ea = l(365611),
    es = l(207730);
function er(e) {
    let { index: t, widgetType: l, game: n, children: i, getWidth: s } = e,
        { manageFocusOnReorder: r } = (0, v.r)();
    return (0, a.jsx)(C.mG, {
        index: t,
        itemId: n.gameId,
        listType: l,
        itemType: "GAME_DETAILS_CARD",
        itemPreviewProps: { game: n, widgetType: l, getWidth: s },
        "aria-label": k.intl.formatToPlainString(k.t["0dR3gw"], { positionNumber: t + 1 }),
        onReorder: (e, t) => (0, b.Un)(l, e, t),
        onEnd: () => r(n.gameId),
        className: es.vF,
        dropBeforeClassName: es.A,
        dropAfterClassName: es.Ze,
        draggingClassName: es.Id,
        children: i,
    });
}
function ed(e) {
    let { gameId: t, userId: l, gameName: n, ...i } = e,
        s = (0, p.A)({
            location: "UserProfileWidgetGameDetailsCard",
            gameId: t,
            source: h.GameProfileSources.UserProfile,
            sourceUserId: l,
            trackEntryPointImpression: !0,
        });
    return null == s
        ? (0, a.jsx)(c.D, { ...i, children: n })
        : (0, a.jsx)(c.D, { ...i, children: (0, a.jsx)(o.D, { onClick: s, className: es.sd, children: n }) });
}
function ec(e) {
    let { user: t, guildId: l, channelId: n, id: i } = e;
    return (0, a.jsx)(u.A, { id: i, children: k.intl.format(k.t.TM0XDY, { name: E.Ay.getName(l, n, t) }) });
}
function eo(e) {
    let { text: t, className: l } = e;
    return (0, a.jsx)(g.E, { variant: "body-sm/normal", color: "text-muted", className: l, children: t });
}
function eu(e) {
    let { text: t, user: l, guildId: n, channelId: i } = e,
        s = (0, I.GV)();
    return null == t || "" === t.trim()
        ? null
        : (0, a.jsxs)("div", {
              role: "group",
              "aria-labelledby": s,
              children: [
                  (0, a.jsx)(m.QuoteIcon, { size: "xxs", color: x.A.colors.ICON_MUTED, className: es.Ls }),
                  (0, a.jsx)(ec, { user: l, guildId: n, channelId: i, id: s }),
                  (0, a.jsx)(eo, { text: t }),
              ],
          });
}
function eg(e) {
    let { text: t, user: l, guildId: n, channelId: i, widgetType: r, gameId: c } = e,
        o = (0, I.GV)(),
        { trackUserProfileEditAction: u } = (0, A.NJ)(),
        g = k.intl.string(k.t.xKSfBT),
        m = t ?? "",
        x = "" !== m.trim(),
        h = s.useCallback(
            (e) => {
                let t = e.trim();
                ((0, b.oc)(r, c, "" !== t ? t : void 0),
                    t !== m.trim() && u({ action: "COMMENTARY_EDITED", widgetEdited: r, gameId: c }));
            },
            [r, c, m, u],
        ),
        p = s.useCallback(() => {
            u({ action: "PRESS_ADD_COMMENTARY", widgetEdited: r });
        }, [r, u]),
        j = (0, a.jsx)("div", { children: (0, a.jsx)(eo, { text: x ? m : g, className: d()(es.qC, !x && es.qf) }) });
    return (0, a.jsxs)("div", {
        className: d()(ei.kL, es.Im),
        role: "group",
        "aria-labelledby": o,
        children: [
            (0, a.jsx)(ec, { user: l, guildId: n, channelId: i, id: o }),
            (0, a.jsx)(f.w, {
                value: m,
                onCommit: h,
                onFocus: p,
                autoComplete: "off",
                defaultDirty: !0,
                hideLabel: !0,
                multiline: !0,
                paddingBlock: "md",
                scrollIntoViewOnFocus: !0,
                preview: j,
                placeholder: g,
                label: k.intl.string(k.t.JxKXeT),
                maxLength: 200,
            }),
        ],
    });
}
function em(e) {
    let {
            user: t,
            guildId: l,
            channelId: n,
            game: i,
            widgetType: r,
            allowEditing: o,
            disableInteraction: u = !1,
            index: g,
            onRemoveGame: m,
            coverRef: x,
            className: f,
        } = e,
        I = s.useRef(null),
        { gameId: h, comment: p, tags: E } = i,
        { coverImageUrl: A, iconImageUrl: T, gameName: S, isLoading: y } = (0, j.A)(h),
        _ = { variant: "heading-xs/medium", color: "text-default" },
        R = o && !u,
        k = 1 === (0, b.cv)(r),
        P = R && (0, Q.y9)(r),
        L = R && !k,
        { registerDragHandleRef: D } = (0, v.r)();
    if (y) return (0, a.jsx)(w.E, {});
    function O() {
        return (0, a.jsx)(N.A, {
            coverRef: x,
            className: (null == A && null == T) || u ? void 0 : ea.iL,
            imageSrc: A,
            iconSrc: T,
            gameName: S,
            gameId: h,
            userId: t.id,
            disableInteraction: u,
            hideTooltip: !0,
        });
    }
    function G() {
        return (0, a.jsxs)("div", {
            ref: I,
            className: d()(es.Nr, f),
            children: [
                L
                    ? (0, a.jsxs)("div", {
                          className: es.An,
                          children: [O(), (0, a.jsx)(C.jV, { buttonRef: D(i.gameId), className: es.BU })],
                      })
                    : O(),
                (0, a.jsxs)("div", {
                    className: es.zH,
                    children: [
                        u
                            ? (0, a.jsx)(c.D, { ..._, children: S })
                            : (0, a.jsx)(ed, { gameId: h, userId: t.id, gameName: S, ..._ }),
                        P
                            ? (0, a.jsx)(eg, { text: p, user: t, guildId: l, channelId: n, widgetType: r, gameId: h })
                            : (0, a.jsx)(eu, { text: p, user: t, guildId: l, channelId: n }),
                        (0, a.jsx)($, {
                            tags: E,
                            allowEditing: o,
                            widgetType: r,
                            gameId: h,
                            disableInteraction: u,
                            className: es._A,
                        }),
                    ],
                }),
                R && (0, a.jsx)(en.A, { game: i, widgetType: r, className: es.vS, onRemove: () => m?.(i.gameId) }),
            ],
        });
    }
    return L
        ? (0, a.jsx)(er, {
              index: g ?? 0,
              widgetType: r,
              game: i,
              getWidth: () => I.current?.offsetWidth,
              children: G(),
          })
        : G();
}
