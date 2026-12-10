l.d(t, { A: () => em });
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
    v = l(451395),
    C = l(823016),
    N = l(10974),
    S = l(492280),
    T = l(866665),
    w = l(147925),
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
var B = l(382701);
let W = s.memo(function (e) {
    let { currentTags: t, onTagSelect: l, onNoneSelect: n, onClose: i } = e;
    return (0, a.jsx)(M.W, {
        "data-menu-migrated-auto": !0,
        navId: "widget-game-tags",
        "aria-label": k.intl.string(k.t.r6EJOu),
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
            return (0, a.jsx)(G.rX, { label: r.getLabel(), children: o }, s);
        }),
    });
});
function Y(e) {
    let { tags: t, onTagsChange: l, onOpen: n, onClose: i, variant: r = "default", ref: o } = e,
        d = "filled" === r,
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
            return (0, a.jsx)(W, { currentTags: m, onTagSelect: x, onNoneSelect: f, onClose: t });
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
                    "aria-label": k.intl.string(k.t.r6EJOu),
                    children: [
                        d && (0, a.jsx)(_.PlusSmallIcon, { size: "xxs", color: "currentColor" }),
                        (0, a.jsx)(g.E, {
                            variant: "footnote/medium",
                            color: "none",
                            children: d ? k.intl.string(k.t.DccrfU) : k.intl.string(k.t.fZSejy),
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
            (0, a.jsx)(g.E, {
                variant: "footnote/medium",
                color: u ? "text-overlay-light" : "text-subtle",
                children: o(),
            }),
            null != n &&
                (0, a.jsx)(T.m, {
                    text: k.intl.string(k.t.Otv9fP),
                    ariaHidden: !0,
                    children: (0, a.jsx)(c.D, {
                        onClick: n,
                        className: u ? B.to : B.DT,
                        "aria-label": k.intl.formatToPlainString(k.t.GCn1ne, { tag: o() }),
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
        g = u.length > 0,
        m = c && (0, J.mS)(n) && u.length < 20,
        { trackUserProfileAction: x, trackUserProfileEditAction: f } = (0, A.NJ)(),
        h = (0, s.useRef)(new Map()),
        I = (0, s.useRef)(null),
        p = (0, s.useRef)(null),
        [j, E] = (0, s.useState)(0),
        [v, C] = (0, s.useState)(!1),
        N = el(I, p, u, h, E),
        S = (0, s.useCallback)(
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
    let w = v ? u : u.slice(0, u.length - j);
    return (0, a.jsxs)("div", {
        className: o()(Q.I4, r),
        children: [
            g &&
                (0, a.jsxs)(a.Fragment, {
                    children: [
                        (0, a.jsx)("ul", {
                            className: Q.Tw,
                            "aria-label": k.intl.string(k.t.EfjTi4),
                            children: w.map((e) =>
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
            m && (0, a.jsx)(Y, { tags: t, onTagsChange: S, onOpen: T, ref: p }),
        ],
    });
}
function Z(e) {
    let { numberOfOverflowingTags: t } = e;
    return (0, a.jsx)(g.E, { variant: "footnote/medium", color: "none", children: `+${t}` });
}
function ee() {
    return (0, a.jsx)(w.A, { direction: w.A.Directions.LEFT, width: 12, height: 12, className: Q.OW });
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
        d = t ? k.intl.string(k.t.z9VPrQ) : k.intl.string(k.t.mriLXL),
        u = t ? k.intl.string(k.t.z9VPrQ) : k.intl.formatToPlainString(k.t.F6iMs4, { count: l });
    return s
        ? (0, a.jsx)("div", {
              className: o()(Q.X1, Q.r9),
              ref: r,
              children: (0, a.jsx)(Z, { numberOfOverflowingTags: l }),
          })
        : (0, a.jsx)(T.m, {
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
    return (0, a.jsx)(u.A, { id: i, children: k.intl.format(k.t.TM0XDY, { name: E.Ay.getName(l, n, t) }) });
}
function ec(e) {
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
                  (0, a.jsx)(ed, { user: l, guildId: n, channelId: i, id: s }),
                  (0, a.jsx)(ec, { text: t }),
              ],
          });
}
function eg(e) {
    let { text: t, user: l, guildId: n, channelId: i, widgetType: r, gameId: d } = e,
        c = (0, h.GV)(),
        { trackUserProfileEditAction: u } = (0, A.NJ)(),
        g = k.intl.string(k.t.xKSfBT),
        m = t ?? "",
        x = "" !== m.trim(),
        I = s.useCallback(
            (e) => {
                let t = e.trim();
                ((0, b.oc)(r, d, "" !== t ? t : void 0),
                    t !== m.trim() && u({ action: "COMMENTARY_EDITED", widgetEdited: r, gameId: d }));
            },
            [r, d, m, u],
        ),
        p = s.useCallback(() => {
            u({ action: "PRESS_ADD_COMMENTARY", widgetEdited: r });
        }, [r, u]),
        j = (0, a.jsx)("div", { children: (0, a.jsx)(ec, { text: x ? m : g, className: o()(es.qC, !x && es.qf) }) });
    return (0, a.jsxs)("div", {
        className: o()(ei.kL, es.Im),
        role: "group",
        "aria-labelledby": c,
        children: [
            (0, a.jsx)(ed, { user: l, guildId: n, channelId: i, id: c }),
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
            allowEditing: c,
            disableInteraction: u = !1,
            index: g,
            onRemoveGame: m,
            coverRef: x,
            className: f,
        } = e,
        h = s.useRef(null),
        { gameId: I, comment: p, tags: E } = i,
        { coverImageUrl: A, iconImageUrl: T, gameName: w, isLoading: y } = (0, j.A)(I),
        _ = { variant: "heading-xs/medium", color: "text-default" },
        R = c && !u,
        k = 1 === (0, b.cv)(r),
        P = R && (0, J.y9)(r),
        L = R && !k,
        { registerDragHandleRef: D } = (0, C.r)();
    if (y) return (0, a.jsx)(S.E, {});
    function O() {
        return (0, a.jsx)(N.A, {
            coverRef: x,
            className: (null == A && null == T) || u ? void 0 : ea.iL,
            imageSrc: A,
            iconSrc: T,
            gameName: w,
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
                            ? (0, a.jsx)(d.D, { ..._, children: w })
                            : (0, a.jsx)(eo, { gameId: I, userId: t.id, gameName: w, ..._ }),
                        P
                            ? (0, a.jsx)(eg, { text: p, user: t, guildId: l, channelId: n, widgetType: r, gameId: I })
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
