l.d(t, { A: () => eg });
var n,
    i,
    a = l(477900),
    s = l(582128),
    r = l(503698),
    o = l.n(r);
l(926675);
var d = l(534514),
    c = l(939249),
    u = l(140735),
    m = l(834730),
    g = l(216964),
    x = l(646514),
    f = l(34011),
    h = l(915089),
    I = l(409626),
    p = l(692969),
    j = l(201438),
    E = l(562153),
    A = l(183555),
    b = l(735321),
    v = l(451395),
    C = l(823016),
    N = l(10974),
    w = l(492280),
    S = l(866665),
    T = l(147925),
    y = l(265872),
    _ = l(307301),
    k = l(761915),
    R = l(792996),
    P =
        (((n = {}).RIBBON = "ribbon"),
        (n.THUMBS_UP = "thumbsUp"),
        (n.THUMBS_DOWN = "thumbsDown"),
        (n.FRIENDS = "friends"),
        n);
let L = {
    [k.X.BETTER_THAN_YOU]: { getText: () => R.intl.string(R.t.jbIRBE), iconRole: "ribbon" },
    [k.X.CASUAL]: { getText: () => R.intl.string(R.t.xcFFv6), iconRole: "ribbon" },
    [k.X.INTERMEDIATE]: { getText: () => R.intl.string(R.t["A/mIs/"]), iconRole: "ribbon" },
    [k.X.EXPERT]: { getText: () => R.intl.string(R.t.RIOFc2), iconRole: "ribbon" },
    [k.X.OBSESSED]: { getText: () => R.intl.string(R.t.isPJDu), iconRole: "thumbsUp" },
    [k.X.LOVE_IT]: { getText: () => R.intl.string(R.t["1rN7BF"]), iconRole: "thumbsUp" },
    [k.X.KIND_OF_LOVE_IT]: { getText: () => R.intl.string(R.t.bCBpVg), iconRole: "thumbsUp" },
    [k.X.KIND_OF_HATE_IT]: { getText: () => R.intl.string(R.t["/WcmcP"]), iconRole: "thumbsDown" },
    [k.X.RAGE_QUITTING]: { getText: () => R.intl.string(R.t["NXZ/MZ"]), iconRole: "thumbsDown" },
    [k.X.OPEN_TO_PLAY]: { getText: () => R.intl.string(R.t.q30PoH), iconRole: "friends" },
    [k.X.LOOKING_FOR_GROUP]: { getText: () => R.intl.string(R.t.DWWAAQ), iconRole: "friends" },
    [k.X.LOOKING_FOR_TIPS]: { getText: () => R.intl.string(R.t.KQDVvH), iconRole: "friends" },
    [k.X.OPEN_TO_TEACH]: { getText: () => R.intl.string(R.t["5HhQo+"]), iconRole: "friends" },
    [k.X.LOOKING_TO_DISCUSS]: { getText: () => R.intl.string(R.t.GipOCq), iconRole: "friends" },
};
var D = (((i = {}).RADIO = "radio"), (i.CHECKBOX = "checkbox"), i);
let O = {
    skill_level: {
        getLabel: () => R.intl.string(R.t.MKqADM),
        type: "radio",
        tags: [k.X.CASUAL, k.X.INTERMEDIATE, k.X.EXPERT, k.X.BETTER_THAN_YOU],
    },
    rating: {
        getLabel: () => R.intl.string(R.t["7/umul"]),
        type: "checkbox",
        tags: [k.X.OBSESSED, k.X.LOVE_IT, k.X.KIND_OF_LOVE_IT, k.X.KIND_OF_HATE_IT, k.X.RAGE_QUITTING],
    },
    looking_for: {
        getLabel: () => R.intl.string(R.t["5Dez17"]),
        type: "checkbox",
        tags: [
            k.X.LOOKING_FOR_GROUP,
            k.X.OPEN_TO_PLAY,
            k.X.LOOKING_FOR_TIPS,
            k.X.OPEN_TO_TEACH,
            k.X.LOOKING_TO_DISCUSS,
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
var B = l(382701);
let W = s.memo(function (e) {
    let { currentTags: t, onTagSelect: l, onNoneSelect: n, onClose: i } = e;
    return (0, a.jsx)(M.W, {
        "data-menu-migrated-auto": !0,
        navId: "widget-game-tags",
        "aria-label": R.intl.string(R.t.r6EJOu),
        onClose: i,
        onSelect: () => {},
        className: B.X2,
        children: Object.entries(O).map((e) => {
            let i,
                [s, r] = e,
                o =
                    ((i = []),
                    r.type === D.RADIO &&
                        i.push(
                            (0, a.jsx)(
                                G.iD,
                                {
                                    id: `${s}-none`,
                                    group: s,
                                    label: R.intl.string(R.t.PoWNfe),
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
            return (0, a.jsx)(G.rX, { label: r.getLabel(), children: o }, s);
        }),
    });
});
function Y(e) {
    let { tags: t, onTagsChange: l, onOpen: n, onClose: i, variant: r = "default", ref: o } = e,
        d = "filled" === r,
        u = (0, s.useRef)(null),
        g = (0, s.useMemo)(() => (null != t ? t : []), [t]),
        x = (0, s.useCallback)(
            function (e) {
                let t,
                    n = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
                    i = !n && g.includes(e) ? "removed" : "added";
                l(
                    ((t = Object.values(O).find((t) => {
                        let { tags: l } = t;
                        return l.includes(e);
                    })),
                    t?.type === "radio"
                        ? [...g.filter((e) => !t.tags.includes(e)), e]
                        : g.includes(e)
                          ? g.filter((t) => t !== e)
                          : [...g, e]),
                    i,
                );
            },
            [g, l],
        ),
        f = (0, s.useCallback)(
            (e) => {
                l(
                    g.filter((t) => !e.includes(t)),
                    "removed",
                );
            },
            [g, l],
        );
    return (0, a.jsx)(y.Y, {
        targetElementRef: u,
        position: "right",
        align: "top",
        onRequestOpen: n,
        onRequestClose: i,
        renderPopout: (e) => {
            let { closePopout: t } = e;
            return (0, a.jsx)(W, { currentTags: g, onTagSelect: x, onNoneSelect: f, onClose: t });
        },
        children: (e) =>
            (0, a.jsx)("div", {
                ref: (e) => (
                    null != e && ((u.current = e), (o.current = e)),
                    () => {
                        ((u.current = null), (o.current = null));
                    }
                ),
                children: (0, a.jsxs)(c.D, {
                    ...e,
                    className: d ? B._m : B.c9,
                    "aria-label": R.intl.string(R.t.r6EJOu),
                    children: [
                        d && (0, a.jsx)(_.PlusSmallIcon, { size: "xxs", color: "currentColor" }),
                        (0, a.jsx)(m.E, {
                            variant: "footnote/medium",
                            color: "none",
                            children: d ? R.intl.string(R.t.DccrfU) : R.intl.string(R.t.fZSejy),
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
    let { getText: o, icon: d } = r,
        u = "filled" === l;
    return (0, a.jsxs)("li", {
        className: i ?? (u ? B.zE : B.Tc),
        ref: s,
        children: [
            (0, a.jsx)(d, { size: "xxs", color: u ? "currentColor" : void 0 }),
            (0, a.jsx)(m.E, {
                variant: "footnote/medium",
                color: u ? "text-overlay-light" : "text-subtle",
                children: o(),
            }),
            null != n &&
                (0, a.jsx)(S.m, {
                    text: R.intl.string(R.t.Otv9fP),
                    ariaHidden: !0,
                    children: (0, a.jsx)(c.D, {
                        onClick: n,
                        className: u ? B.to : B.DT,
                        "aria-label": R.intl.formatToPlainString(R.t.GCn1ne, { tag: o() }),
                        children: (0, a.jsx)(z.XSmallIcon, { size: "xxs", color: "currentColor" }),
                    }),
                }),
        ],
    });
}
var J = l(229231),
    Q = l(149253);
function $(e) {
    let { tags: t, allowEditing: l, widgetType: n, gameId: i, className: r, disableInteraction: d = !1 } = e,
        c = l && !d,
        u = t?.filter((e) => null != K(e)) ?? [],
        m = u.length > 0,
        g = c && (0, J.mS)(n) && u.length < 20,
        { trackUserProfileAction: x, trackUserProfileEditAction: f } = (0, A.NJ)(),
        h = (0, s.useRef)(new Map()),
        I = (0, s.useRef)(null),
        p = (0, s.useRef)(null),
        [j, E] = (0, s.useState)(0),
        [v, C] = (0, s.useState)(!1),
        N = el(I, p, u, h, E),
        w = (0, s.useCallback)(
            (e, t) => {
                ((0, b.s1)(n, i, e),
                    f({ action: "added" === t ? "TAG_ADDED" : "TAG_REMOVED", widgetEdited: n, gameId: i }));
            },
            [n, i, f],
        ),
        S = (0, s.useCallback)(() => {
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
        !m && !g)
    )
        return null;
    let T = v ? u : u.slice(0, u.length - j);
    return (0, a.jsxs)("div", {
        className: o()(Q.I4, r),
        children: [
            m &&
                (0, a.jsxs)(a.Fragment, {
                    children: [
                        (0, a.jsx)("ul", {
                            className: Q.Tw,
                            "aria-label": R.intl.string(R.t.EfjTi4),
                            children: T.map((e) =>
                                (0, a.jsx)(
                                    q,
                                    {
                                        tag: e,
                                        onRemove: c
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
                                isExpanded: v,
                                numberOfOverflowingTags: j,
                                onExpandTags: () => {
                                    (C(!0), x({ action: "EXPAND_GAME_TAGS" }));
                                },
                                onCollapseTags: () => {
                                    (C(!1), x({ action: "COLLAPSE_GAME_TAGS" }));
                                },
                                disableInteraction: d,
                            }),
                    ],
                }),
            g && (0, a.jsx)(Y, { tags: t, onTagsChange: w, onOpen: S, ref: p }),
        ],
    });
}
function Z(e) {
    let { numberOfOverflowingTags: t } = e;
    return (0, a.jsx)(m.E, { variant: "footnote/medium", color: "none", children: `+${t}` });
}
function ee() {
    return (0, a.jsx)(T.A, { direction: T.A.Directions.LEFT, width: 12, height: 12, className: Q.OW });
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
        d = t ? R.intl.string(R.t.z9VPrQ) : R.intl.string(R.t.mriLXL),
        u = t ? R.intl.string(R.t.z9VPrQ) : R.intl.formatToPlainString(R.t.F6iMs4, { count: l });
    return s
        ? (0, a.jsx)("div", {
              className: o()(Q.X1, Q.r9),
              ref: r,
              children: (0, a.jsx)(Z, { numberOfOverflowingTags: l }),
          })
        : (0, a.jsx)(S.m, {
              text: d,
              ariaHidden: t,
              children: (0, a.jsx)(c.D, {
                  innerRef: r,
                  onClick: t ? i : n,
                  "aria-label": u,
                  className: t ? Q.cS : Q.X1,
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
            o = 0,
            d = 0,
            c = n.current;
        for (let e = 0; e < l.length; e++) {
            let t = c.get(l[e]);
            if (null != t) {
                if ((d += t.offsetWidth + 4) > 296) break;
                o++;
            }
        }
        d = 0;
        for (let e = o; e < l.length; e++) {
            let t = c.get(l[e]);
            if (null != t) {
                if ((d += t.offsetWidth + 4) > 296 - a - s - r) break;
                o++;
            }
        }
        i(l.length - o);
    }, [e, t, l?.join(""), n, i]);
var en = l(858808),
    ei = l(404760),
    ea = l(365611),
    es = l(207730);
function er(e) {
    let { index: t, widgetType: l, game: n, children: i, getWidth: s } = e,
        { manageFocusOnReorder: r } = (0, C.r)();
    return (0, a.jsx)(v.mG, {
        index: t,
        itemId: n.gameId,
        listType: l,
        itemType: "GAME_DETAILS_CARD",
        itemPreviewProps: { game: n, widgetType: l, getWidth: s },
        "aria-label": R.intl.formatToPlainString(R.t["0dR3gw"], { positionNumber: t + 1 }),
        onReorder: (e, t) => (0, b.Un)(l, e, t),
        onEnd: () => r(n.gameId),
        className: es.vF,
        dropBeforeClassName: es.A,
        dropAfterClassName: es.Ze,
        draggingClassName: es.Id,
        children: i,
    });
}
function eo(e) {
    let { gameId: t, userId: l, gameName: n, ...i } = e,
        s = (0, p.A)({
            location: "UserProfileWidgetGameDetailsCard",
            gameId: t,
            source: I.GameProfileSources.UserProfile,
            sourceUserId: l,
            trackEntryPointImpression: !0,
        });
    return null == s
        ? (0, a.jsx)(d.D, { ...i, children: n })
        : (0, a.jsx)(d.D, { ...i, children: (0, a.jsx)(c.D, { onClick: s, className: es.sd, children: n }) });
}
function ed(e) {
    let { user: t, guildId: l, channelId: n, id: i } = e;
    return (0, a.jsx)(u.A, { id: i, children: R.intl.format(R.t.TM0XDY, { name: E.Ay.getName(l, n, t) }) });
}
function ec(e) {
    let { text: t, className: l } = e;
    return (0, a.jsx)(m.E, { variant: "body-sm/normal", color: "text-muted", className: l, children: t });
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
                  (0, a.jsx)(g.QuoteIcon, { size: "xxs", color: x.A.colors.ICON_MUTED, className: es.Ls }),
                  (0, a.jsx)(ed, { user: l, guildId: n, channelId: i, id: s }),
                  (0, a.jsx)(ec, { text: t }),
              ],
          });
}
function em(e) {
    let { text: t, user: l, guildId: n, channelId: i, widgetType: r, gameId: d } = e,
        c = (0, h.GV)(),
        { trackUserProfileEditAction: u } = (0, A.NJ)(),
        m = R.intl.string(R.t.xKSfBT),
        g = t ?? "",
        x = "" !== g.trim(),
        I = s.useCallback(
            (e) => {
                let t = e.trim();
                ((0, b.oc)(r, d, "" !== t ? t : void 0),
                    t !== g.trim() && u({ action: "COMMENTARY_EDITED", widgetEdited: r, gameId: d }));
            },
            [r, d, g, u],
        ),
        p = s.useCallback(() => {
            u({ action: "PRESS_ADD_COMMENTARY", widgetEdited: r });
        }, [r, u]),
        j = (0, a.jsx)("div", { children: (0, a.jsx)(ec, { text: x ? g : m, className: o()(es.qC, !x && es.qf) }) });
    return (0, a.jsxs)("div", {
        className: o()(ei.kL, es.Im),
        role: "group",
        "aria-labelledby": c,
        children: [
            (0, a.jsx)(ed, { user: l, guildId: n, channelId: i, id: c }),
            (0, a.jsx)(f.w, {
                value: g,
                onCommit: I,
                onFocus: p,
                autoComplete: "off",
                defaultDirty: !0,
                hideLabel: !0,
                multiline: !0,
                paddingBlock: "md",
                scrollIntoViewOnFocus: !0,
                preview: j,
                placeholder: m,
                label: R.intl.string(R.t.JxKXeT),
                maxLength: 200,
            }),
        ],
    });
}
function eg(e) {
    let {
            user: t,
            guildId: l,
            channelId: n,
            game: i,
            widgetType: r,
            allowEditing: c,
            disableInteraction: u = !1,
            index: m,
            onRemoveGame: g,
            coverRef: x,
            className: f,
        } = e,
        h = s.useRef(null),
        { gameId: I, comment: p, tags: E } = i,
        { coverImageUrl: A, iconImageUrl: S, gameName: T, isLoading: y } = (0, j.A)(I),
        _ = { variant: "heading-xs/medium", color: "text-default" },
        k = c && !u,
        R = 1 === (0, b.cv)(r),
        P = k && (0, J.y9)(r),
        L = k && !R,
        { registerDragHandleRef: D } = (0, C.r)();
    if (y) return (0, a.jsx)(w.E, {});
    function O() {
        return (0, a.jsx)(N.A, {
            coverRef: x,
            className: (null == A && null == S) || u ? void 0 : ea.iL,
            imageSrc: A,
            iconSrc: S,
            gameName: T,
            gameId: I,
            userId: t.id,
            disableInteraction: u,
            hideTooltip: !0,
        });
    }
    function G() {
        return (0, a.jsxs)("div", {
            ref: h,
            className: o()(es.Nr, f),
            children: [
                L
                    ? (0, a.jsxs)("div", {
                          className: es.An,
                          children: [O(), (0, a.jsx)(v.jV, { buttonRef: D(i.gameId), className: es.BU })],
                      })
                    : O(),
                (0, a.jsxs)("div", {
                    className: es.zH,
                    children: [
                        u
                            ? (0, a.jsx)(d.D, { ..._, children: T })
                            : (0, a.jsx)(eo, { gameId: I, userId: t.id, gameName: T, ..._ }),
                        P
                            ? (0, a.jsx)(em, { text: p, user: t, guildId: l, channelId: n, widgetType: r, gameId: I })
                            : (0, a.jsx)(eu, { text: p, user: t, guildId: l, channelId: n }),
                        (0, a.jsx)($, {
                            tags: E,
                            allowEditing: c,
                            widgetType: r,
                            gameId: I,
                            disableInteraction: u,
                            className: es._A,
                        }),
                    ],
                }),
                k && (0, a.jsx)(en.A, { game: i, widgetType: r, className: es.vS, onRemove: () => g?.(i.gameId) }),
            ],
        });
    }
    return L
        ? (0, a.jsx)(er, {
              index: m ?? 0,
              widgetType: r,
              game: i,
              getWidth: () => h.current?.offsetWidth,
              children: G(),
          })
        : G();
}
