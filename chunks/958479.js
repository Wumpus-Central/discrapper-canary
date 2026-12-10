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
    h = l(915089),
    I = l(409626),
    p = l(692969),
    j = l(201438),
    E = l(562153),
    A = l(183555),
    b = l(735321),
    C = l(451395),
    v = l(823016),
    N = l(10974),
    T = l(492280),
    w = l(866665),
    S = l(147925),
    y = l(265872),
    _ = l(307301),
    R = l(761915),
    P = l(792996),
    k =
        (((n = {}).RIBBON = "ribbon"),
        (n.THUMBS_UP = "thumbsUp"),
        (n.THUMBS_DOWN = "thumbsDown"),
        (n.FRIENDS = "friends"),
        n);
let L = {
    [R.X.BETTER_THAN_YOU]: { getText: () => P.intl.string(P.t.jbIRBE), iconRole: "ribbon" },
    [R.X.CASUAL]: { getText: () => P.intl.string(P.t.xcFFv6), iconRole: "ribbon" },
    [R.X.INTERMEDIATE]: { getText: () => P.intl.string(P.t["A/mIs/"]), iconRole: "ribbon" },
    [R.X.EXPERT]: { getText: () => P.intl.string(P.t.RIOFc2), iconRole: "ribbon" },
    [R.X.OBSESSED]: { getText: () => P.intl.string(P.t.isPJDu), iconRole: "thumbsUp" },
    [R.X.LOVE_IT]: { getText: () => P.intl.string(P.t["1rN7BF"]), iconRole: "thumbsUp" },
    [R.X.KIND_OF_LOVE_IT]: { getText: () => P.intl.string(P.t.bCBpVg), iconRole: "thumbsUp" },
    [R.X.KIND_OF_HATE_IT]: { getText: () => P.intl.string(P.t["/WcmcP"]), iconRole: "thumbsDown" },
    [R.X.RAGE_QUITTING]: { getText: () => P.intl.string(P.t["NXZ/MZ"]), iconRole: "thumbsDown" },
    [R.X.OPEN_TO_PLAY]: { getText: () => P.intl.string(P.t.q30PoH), iconRole: "friends" },
    [R.X.LOOKING_FOR_GROUP]: { getText: () => P.intl.string(P.t.DWWAAQ), iconRole: "friends" },
    [R.X.LOOKING_FOR_TIPS]: { getText: () => P.intl.string(P.t.KQDVvH), iconRole: "friends" },
    [R.X.OPEN_TO_TEACH]: { getText: () => P.intl.string(P.t["5HhQo+"]), iconRole: "friends" },
    [R.X.LOOKING_TO_DISCUSS]: { getText: () => P.intl.string(P.t.GipOCq), iconRole: "friends" },
};
var D = (((i = {}).RADIO = "radio"), (i.CHECKBOX = "checkbox"), i);
let O = {
    skill_level: {
        getLabel: () => P.intl.string(P.t.MKqADM),
        type: "radio",
        tags: [R.X.CASUAL, R.X.INTERMEDIATE, R.X.EXPERT, R.X.BETTER_THAN_YOU],
    },
    rating: {
        getLabel: () => P.intl.string(P.t["7/umul"]),
        type: "checkbox",
        tags: [R.X.OBSESSED, R.X.LOVE_IT, R.X.KIND_OF_LOVE_IT, R.X.KIND_OF_HATE_IT, R.X.RAGE_QUITTING],
    },
    looking_for: {
        getLabel: () => P.intl.string(P.t["5Dez17"]),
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
let K = (function (e) {
    let t = {};
    for (let l of Object.keys(L)) {
        let n = L[l];
        null != n && (t[l] = { getText: n.getText, icon: e[n.iconRole] });
    }
    return t;
})({
    [k.RIBBON]: F.RibbonIcon,
    [k.THUMBS_UP]: U.ThumbsUpIcon,
    [k.THUMBS_DOWN]: X.ThumbsDownIcon,
    [k.FRIENDS]: H.FriendsIcon,
});
function V(e) {
    let t = K[e];
    return null != t ? t : null;
}
var W = l(382701);
let B = s.memo(function (e) {
    let { currentTags: t, onTagSelect: l, onNoneSelect: n, onClose: i } = e;
    return (0, a.jsx)(M.W, {
        "data-menu-migrated-auto": !0,
        navId: "widget-game-tags",
        "aria-label": P.intl.string(P.t.r6EJOu),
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
                                    label: P.intl.string(P.t.PoWNfe),
                                    checked: !r.tags.some((e) => t.includes(e)),
                                    action: () => n(r.tags),
                                },
                                "none",
                            ),
                        ),
                    r.tags.forEach((e) => {
                        let n = K[e];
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
                    "aria-label": P.intl.string(P.t.r6EJOu),
                    children: [
                        c && (0, a.jsx)(_.PlusSmallIcon, { size: "xxs", color: "currentColor" }),
                        (0, a.jsx)(g.E, {
                            variant: "footnote/medium",
                            color: "none",
                            children: c ? P.intl.string(P.t.DccrfU) : P.intl.string(P.t.fZSejy),
                        }),
                    ],
                }),
            }),
    });
}
var z = l(789645);
function q(e) {
    let { tag: t, variant: l = "default", onRemove: n, className: i, ref: s } = e,
        r = V(t);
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
                (0, a.jsx)(w.m, {
                    text: P.intl.string(P.t.Otv9fP),
                    ariaHidden: !0,
                    children: (0, a.jsx)(o.D, {
                        onClick: n,
                        className: u ? W.to : W.DT,
                        "aria-label": P.intl.formatToPlainString(P.t.GCn1ne, { tag: d() }),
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
        u = t?.filter((e) => null != V(e)) ?? [],
        g = u.length > 0,
        m = o && (0, Q.mS)(n) && u.length < 20,
        { trackUserProfileAction: x, trackUserProfileEditAction: f } = (0, A.NJ)(),
        h = (0, s.useRef)(new Map()),
        I = (0, s.useRef)(null),
        p = (0, s.useRef)(null),
        [j, E] = (0, s.useState)(0),
        [C, v] = (0, s.useState)(!1),
        N = el(I, p, u, h, E),
        T = (0, s.useCallback)(
            (e, t) => {
                ((0, b.s1)(n, i, e),
                    f({ action: "added" === t ? "TAG_ADDED" : "TAG_REMOVED", widgetEdited: n, gameId: i }));
            },
            [n, i, f],
        ),
        w = (0, s.useCallback)(() => {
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
                            "aria-label": P.intl.string(P.t.EfjTi4),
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
                                            null != t && h.current.set(e, t);
                                        },
                                    },
                                    e,
                                ),
                            ),
                        }),
                        j > 0 &&
                            (0, a.jsx)(et, {
                                buttonRef: I,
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
            m && (0, a.jsx)(Y, { tags: t, onTagsChange: T, onOpen: w, ref: p }),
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
        c = t ? P.intl.string(P.t.z9VPrQ) : P.intl.string(P.t.mriLXL),
        u = t ? P.intl.string(P.t.z9VPrQ) : P.intl.formatToPlainString(P.t.F6iMs4, { count: l });
    return s
        ? (0, a.jsx)("div", {
              className: d()(J.X1, J.r9),
              ref: r,
              children: (0, a.jsx)(Z, { numberOfOverflowingTags: l }),
          })
        : (0, a.jsx)(w.m, {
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
        "aria-label": P.intl.formatToPlainString(P.t["0dR3gw"], { positionNumber: t + 1 }),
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
            source: I.GameProfileSources.UserProfile,
            sourceUserId: l,
            trackEntryPointImpression: !0,
        });
    return null == s
        ? (0, a.jsx)(c.D, { ...i, children: n })
        : (0, a.jsx)(c.D, { ...i, children: (0, a.jsx)(o.D, { onClick: s, className: es.sd, children: n }) });
}
function ec(e) {
    let { user: t, guildId: l, channelId: n, id: i } = e;
    return (0, a.jsx)(u.A, { id: i, children: P.intl.format(P.t.TM0XDY, { name: E.Ay.getName(l, n, t) }) });
}
function eo(e) {
    let { text: t, className: l } = e;
    return (0, a.jsx)(g.E, { variant: "body-sm/normal", color: "text-muted", className: l, children: t });
}
function eu(e) {
    let { text: t, user: l, guildId: n, channelId: i } = e,
        s = (0, h.GV)();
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
        o = (0, h.GV)(),
        { trackUserProfileEditAction: u } = (0, A.NJ)(),
        g = P.intl.string(P.t.xKSfBT),
        m = t ?? "",
        x = "" !== m.trim(),
        I = s.useCallback(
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
                onCommit: I,
                onFocus: p,
                autoComplete: "off",
                defaultDirty: !0,
                hideLabel: !0,
                multiline: !0,
                paddingBlock: "md",
                scrollIntoViewOnFocus: !0,
                preview: j,
                placeholder: g,
                label: P.intl.string(P.t.JxKXeT),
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
        h = s.useRef(null),
        { gameId: I, comment: p, tags: E } = i,
        { coverImageUrl: A, iconImageUrl: w, gameName: S, isLoading: y } = (0, j.A)(I),
        _ = { variant: "heading-xs/medium", color: "text-default" },
        R = o && !u,
        P = 1 === (0, b.cv)(r),
        k = R && (0, Q.y9)(r),
        L = R && !P,
        { registerDragHandleRef: D } = (0, v.r)();
    if (y) return (0, a.jsx)(T.E, {});
    function O() {
        return (0, a.jsx)(N.A, {
            coverRef: x,
            className: (null == A && null == w) || u ? void 0 : ea.iL,
            imageSrc: A,
            iconSrc: w,
            gameName: S,
            gameId: I,
            userId: t.id,
            disableInteraction: u,
            hideTooltip: !0,
        });
    }
    function G() {
        return (0, a.jsxs)("div", {
            ref: h,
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
                            : (0, a.jsx)(ed, { gameId: I, userId: t.id, gameName: S, ..._ }),
                        k
                            ? (0, a.jsx)(eg, { text: p, user: t, guildId: l, channelId: n, widgetType: r, gameId: I })
                            : (0, a.jsx)(eu, { text: p, user: t, guildId: l, channelId: n }),
                        (0, a.jsx)($, {
                            tags: E,
                            allowEditing: o,
                            widgetType: r,
                            gameId: I,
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
              getWidth: () => h.current?.offsetWidth,
              children: G(),
          })
        : G();
}
