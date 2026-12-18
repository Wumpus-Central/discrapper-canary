(l.r(t), l.d(t, { Search: () => tc, default: () => tu }));
var r,
    n = l(477900),
    s = l(582128),
    a = l(500764),
    i = l.n(a),
    o = l(855986),
    c = l(192308),
    u = l(775602),
    d = l(138298),
    h = l(799704),
    f = l(734057),
    g = l(71393),
    m = l(309010),
    x = l(256796),
    p = l(517381),
    S = l(822382),
    y = l(902008),
    A = l(844902),
    E = l(616252),
    b = l(753806),
    I = l(775427),
    R = l(369013);
l(321073);
var T = l(503698),
    j = l.n(T),
    C = l(719442),
    L = l(235599),
    v = l(765178),
    _ = l(265872),
    N = l(559106),
    F = l(884496),
    O = l(955572),
    M = l(915089),
    k = l(203982),
    P = l(224467),
    W = l(65600),
    w = l(536637),
    H = l.n(w),
    D = l(95362),
    Q = l(939538),
    z = l(692986),
    G = l(783977),
    $ = l(834730),
    q = l(7689),
    U = l(778712),
    B = l(809291),
    Y = l(705912),
    K = l(911605),
    Z = l(672499),
    V = l(624018),
    X = l(351906),
    J = l(5990),
    ee = l(939249),
    et = l(721430),
    el = l(676068);
function er(e) {
    let { icon: t, label: l, sublabel: r, onClick: s, itemProps: a } = e;
    return (0, n.jsx)(ee.D, {
        className: j()(el.DB, et.u),
        onClick: s,
        ...a,
        children: (0, n.jsxs)("div", {
            className: el.AS,
            children: [t, null == r ? l : (0, n.jsxs)("div", { children: [l, r] })],
        }),
    });
}
var en = l(866665),
    es = l(241326),
    ea = l(97808),
    ei = l(276293),
    eo = l(950305),
    ec = l(935063),
    eu = l(114212),
    ed = l(967198),
    eh = l(287809),
    ef = l(562153),
    eg = l(315059),
    em = l(121806),
    ex = l(988665),
    ep = l(652215),
    eS = l(146587);
function ey(e, t) {
    return { type: e, data: t };
}
function eA(e) {
    switch (e) {
        case ep.x2k.HISTORY:
            return eS.intl.string(eS.t.tSZd5c);
        case ep.LWr.FILTER_FROM:
            return eS.intl.string(eS.t.catERA);
        case ep.LWr.FILTER_MENTIONS:
            return eS.intl.string(eS.t["l3K4B/"]);
        case ep.LWr.FILTER_IN:
            return eS.intl.string(eS.t.vHyCgl);
        case ep.LWr.FILTER_HAS:
            return eS.intl.string(eS.t.IC7gHM);
        case ep.LWr.FILTER_PINNED:
            return eS.intl.string(eS.t["3O97d7"]);
        case ep.LWr.FILTER_AUTHOR_TYPE:
            return eS.intl.string(eS.t.PRnhjj);
        default:
            return "";
    }
}
function eE(e) {
    let { modeType: t, result: l, group: r } = e,
        { text: n, channel: s, group: a } = l,
        i = n;
    if ((null != s && (i = (0, S.TZ)(i)), t === ep.o$q.FILTER_ALL)) {
        let e = P.Ay[a ?? r];
        e?.key != null && e?.key !== "" && (i = `${e.key} ${i}`);
    }
    return i;
}
var eb = l(768570);
function eI(e) {
    let { icon: t, label: l, sublabel: r, onSelect: s, navId: a, index: i, selected: o } = e;
    return (0, n.jsx)(er, {
        icon: t,
        label: l,
        sublabel: r,
        onClick: function () {
            s({ searchAutocompleteSelectAction: eb.oi.CLICK, selectedIndex: i });
        },
        itemProps: (function (e) {
            let { navId: t, index: l, selected: r } = e;
            return { id: `${t}-${l}`, role: "option", tabIndex: -1, "aria-selected": r };
        })({ navId: a, index: i, selected: o }),
    });
}
function eR(e) {
    let { label: t, className: l } = e;
    return (0, n.jsx)($.E, { variant: "body-sm/medium", color: "text-strong", className: l, children: t });
}
function eT(e) {
    let { searchTokenType: t, answer: l } = e,
        r = P.Ay[t]?.key ?? "",
        s = l ?? (0, S.sh)(t);
    return (0, n.jsxs)("div", {
        className: el.Xq,
        children: [
            (0, n.jsx)($.E, { variant: "body-sm/semibold", color: "text-subtle", children: r }),
            (0, n.jsx)($.E, { variant: "body-sm/medium", color: "text-muted", children: s }),
        ],
    });
}
function ej(e) {
    let t = (0, S.E3)(e);
    return (0, n.jsxs)("div", {
        className: el.aT,
        children: [
            (0, n.jsx)(eg.A, { channel: e, avatarSize: U._3.SIZE_16, iconClassName: el.er, iconSize: "xs" }),
            (0, n.jsx)($.E, { variant: "body-sm/semibold", color: "text-strong", className: el.HA, children: t }),
        ],
    });
}
function eC(e) {
    let { searchContext: t } = e;
    return (0, n.jsx)(en.m, {
        asContainer: !0,
        text: eS.intl.string(eS.t.dwAvX1),
        position: "left",
        children: (0, n.jsx)(ee.D, {
            onClick: () => E.A.clearSearchHistory(t),
            className: el.Wf,
            title: eS.intl.string(eS.t.dwAvX1),
            "aria-label": eS.intl.string(eS.t.dwAvX1),
            children: (0, n.jsx)(es.TrashIcon, { size: "sm", color: "currentColor", className: el.f }),
        }),
    });
}
function eL(e) {
    let { title: t, headerId: l, showDivider: r, className: s, children: a } = e;
    return (0, n.jsxs)(n.Fragment, {
        children: [
            r && (0, n.jsx)("div", { className: el.yF }),
            (0, n.jsx)("ul", { role: "group", "aria-labelledby": l, className: j()(el.jw, s), children: a }, t),
        ],
    });
}
function ev(e) {
    let { headerId: t, titleText: l, trailingIcon: r } = e;
    return (0, n.jsxs)("div", {
        id: t,
        className: el.x_,
        children: [(0, n.jsx)($.E, { variant: "body-xs/semibold", color: "text-subtle", children: l }), r],
    });
}
function e_(e) {
    let { navId: t, item: l, startingIndex: r, selectedIndex: a } = e,
        i = s.useId(),
        o = r,
        { rows: c, title: u, trailingIcon: d, isLoading: h = !1, isSuggested: f = !1 } = l.data;
    return (0, n.jsxs)(eL, {
        title: u,
        headerId: i,
        showDivider: r > 0,
        className: f ? el.H6 : void 0,
        children: [
            (0, n.jsx)(ev, { headerId: i, titleText: u, trailingIcon: d }),
            h &&
                Array.from({ length: 3 }, (e, t) =>
                    (0, n.jsxs)(
                        "div",
                        {
                            className: el.AS,
                            "aria-hidden": !0,
                            children: [
                                (0, n.jsx)("div", {
                                    className: el.Fx,
                                    children: (0, n.jsx)(eu.F, {
                                        opacity: 0.06,
                                        width: 20,
                                        height: 20,
                                        className: el.WX,
                                    }),
                                }),
                                (0, n.jsx)("div", {
                                    className: el.mQ,
                                    children: (0, n.jsx)(eu.F, {
                                        opacity: 0.06,
                                        width: 160,
                                        height: 16,
                                        className: el.WX,
                                    }),
                                }),
                            ],
                        },
                        t,
                    ),
                ),
            c.map((e) => {
                let { icon: r, label: s, sublabel: i, onSelect: c } = e.data,
                    d = a === o,
                    h = o;
                return (
                    (o += 1),
                    (0, n.jsx)(
                        eI,
                        { icon: r, label: s, sublabel: i, onSelect: c, navId: t, index: h, selected: d },
                        `${l.type}-${u}-${h}`,
                    )
                );
            }),
        ],
    });
}
function eN(e) {
    let { size: t, user: l, className: r } = e,
        s = (0, o.bG)([ed.A], () => ed.A.getGuildId()),
        a = (0, U.FT)(t);
    return (0, n.jsx)(ea.eu, { size: t, src: l.getAvatarURL(s, a), "aria-label": l.username, className: r });
}
function eF(e) {
    let { user: t } = e,
        { selectedGuildId: l, selectedChannelId: r } = (0, o.cf)([ed.A, m.Ay], () => {
            let e = ed.A.getGuildId(),
                t = m.Ay.getChannelId(e);
            return { selectedGuildId: e, selectedChannelId: t };
        }),
        s = ef.Ay.useName(l, r, t);
    return (0, n.jsx)($.E, { variant: "body-sm/semibold", color: "text-default", children: s });
}
function eO(e) {
    let { value: t, avatarSize: l, iconSize: r } = e,
        s = "",
        a = (0, S._o)(t)
            .map((e, t, l) => (ep.l90.test(e.type) || (0, S.Zh)(e, l[t + 1]) ? e : new ex.ou(e.getFullMatch(), ex.dL)))
            .map((e, t) => {
                let a = e.getFullMatch();
                if (0 === a.trim().length) return null;
                s += a;
                let i = ep.l90.test(e.type),
                    o = ep.T2E.test(e.type),
                    c = `${e.type}-${a}-${t}`;
                if (o)
                    switch (e.type) {
                        case ep.LWr.ANSWER_USERNAME_FROM:
                        case ep.LWr.ANSWER_USERNAME_MENTIONS:
                            return (0, n.jsx)(ek, { token: e, avatarSize: l }, c);
                        case ep.LWr.ANSWER_IN:
                            return (0, n.jsx)(eP, { token: e, avatarSize: l, iconSize: r }, c);
                        default:
                            return (0, n.jsx)(eM, { text: a, className: el.Mj }, c);
                    }
                return (0, n.jsx)(eM, { text: a, className: i ? el._y : el.Lc }, c);
            });
    return { label: (0, n.jsx)("div", { className: el.fH, children: a }), ariaLabel: s };
}
function eM(e) {
    let { text: t, className: l } = e;
    return (0, n.jsx)($.E, { variant: "body-sm/semibold", color: "text-strong", className: l, children: t });
}
function ek(e) {
    let { token: t, avatarSize: l } = e,
        r = t.getFullMatch(),
        s = t.getData("userId"),
        a = (0, o.bG)([eh.default], () => eh.default.getUser(s));
    return null == a
        ? (0, n.jsx)(eM, { text: r, className: el.Mj })
        : (0, n.jsxs)("div", {
              className: el.Mj,
              children: [
                  (0, n.jsx)(eN, { size: l, user: a }),
                  (0, n.jsx)($.E, { variant: "body-sm/semibold", color: "text-strong", children: a.username }),
              ],
          });
}
function eP(e) {
    let { token: t, avatarSize: l, iconSize: r } = e,
        s = t.getFullMatch(),
        a = t.getData("channelIds") ?? [],
        i = (0, o.bG)([f.A], () => f.A.getChannel(a[0]));
    if (null == i) return (0, n.jsx)(eM, { text: s, className: el.Mj });
    let c = (0, S.E3)(i);
    return (0, n.jsxs)("div", {
        className: j()(el.Mj, el.JG),
        children: [
            (0, n.jsx)(eg.A, { channel: i, avatarSize: l, iconClassName: el.Wh, iconSize: r }),
            (0, n.jsx)($.E, { variant: "body-sm/semibold", color: "text-strong", children: c }),
        ],
    });
}
function eW(e) {
    let { text: t, className: l, size: r } = e,
        s = (0, em.KD)(t);
    return null != s ? (0, n.jsx)(s, { size: r, color: "currentColor", className: l }) : null;
}
function ew(e) {
    let { text: t, className: l, size: r } = e,
        s = (0, em.Ht)(t);
    return null != s ? (0, n.jsx)(s, { size: r, color: "currentColor", className: l }) : null;
}
l(163839);
var eH = (((r = {}).ROW = "row"), (r.GROUP = "group"), r);
l(667532);
var eD = l(506774),
    eQ = l(73153);
let ez = eb.nC,
    eG = !1,
    e$ = {};
class eq extends o.Ay.Store {
    static displayName = eb.yQ;
    initialize() {
        var e;
        let t = eD.w.get(ez);
        (t?.history != null &&
            (Object.keys((e = t.history)).forEach((t) => {
                (Array.isArray(e[t]) && (e[t] = e[t].filter((e) => "string" == typeof e && "" !== e.trim())),
                    (Array.isArray(e[t]) && 0 !== e[t].length) || delete e[t]);
            }),
            (e$ = e)),
            (eG = !!eD.w.get("tokenized")));
    }
    isTokenized() {
        return eG;
    }
    getHistory(e) {
        return e$[e];
    }
}
let eU = new eq(eQ.h, {
    SEARCH_HISTORY_WEB_CLEAR_ITEMS: function (e) {
        let { id: t } = e;
        (delete e$[t], eD.w.set(eb.nC, { history: e$ }));
    },
    SEARCH_HISTORY_WEB_REMOVE_ITEM: function (e) {
        let { id: t, query: l } = e;
        null != e$[t] && ((e$[t] = e$[t].filter((e) => e !== l)), eD.w.set(eb.nC, { history: e$ }));
    },
    SEARCH_HISTORY_WEB_ADD_ITEM: function (e) {
        let { id: t, query: l } = e;
        if ("string" != typeof l || "" === (l = l.trim())) return;
        let r = (e$[t] = e$[t] ?? []),
            n = r.indexOf(l);
        (-1 !== n
            ? (r.splice(n, 1), r.unshift(l))
            : null != r[0] && "" !== r[0] && l.startsWith(r[0])
              ? (r[0] = l)
              : r.unshift(l),
            r.length > 5 && r.splice(5, r.length),
            eD.w.set(eb.nC, { history: e$ }));
    },
    LOGOUT: function () {
        (eD.w.remove(eb.nC), (e$ = {}));
    },
});
var eB = l(588975),
    eY = l(674142);
let eK = [];
var eZ = l(948914);
let eV = H()("2015-05-15").local();
function eX(e) {
    let { items: t, navId: l, selectedIndex: r } = e,
        s = 0;
    return (0, n.jsx)(n.Fragment, {
        children: t.map((e) => {
            switch (e.type) {
                case eH.ROW:
                    let { icon: t, label: a, onSelect: i } = e.data,
                        o = s;
                    return (
                        (s += 1),
                        (0, n.jsx)(
                            eI,
                            { icon: t, label: a, onSelect: i, navId: l, index: o, selected: r === o },
                            `${e.type}-${o}`,
                        )
                    );
                case eH.GROUP:
                    let { rows: c, title: u } = e.data,
                        d = s;
                    return (
                        (s += c.length),
                        (0, n.jsx)(
                            e_,
                            { navId: l, item: e, startingIndex: d, selectedIndex: r },
                            `${e.type}--${u}-${d}`,
                        )
                    );
                default:
                    return null;
            }
        }),
    });
}
function eJ(e) {
    let { searchContext: t, navId: l, resultsState: r, onSelectedIndexChanged: a, selectedChannel: i, ref: c } = e,
        [u, d] = s.useState(-1),
        h = s.useCallback(
            (e) => {
                (d(e), a(e));
                let t = document.getElementById(`${l}-${e}`);
                null != t && t.scrollIntoView({ block: "nearest", inline: "nearest" });
            },
            [l, a],
        ),
        f = s.useCallback(
            (e) => {
                let { query: t, performSearch: l, replace: n } = e;
                (b.A.setSearchQuery({
                    query: t,
                    performSearch: l,
                    replace: n,
                    resultsState: r,
                    searchQuerySource: eb.Q_.SEARCH_POPOUT,
                }),
                    h(-1));
            },
            [r, h],
        ),
        { items: g, itemsData: x } = (function (e) {
            let { resultsState: t, searchContext: l, selectedChannel: r, setSearchQuery: a } = e,
                { autocompletes: i, mode: c } = t,
                u = (function (e) {
                    let { autocompletes: t, mode: l } = e;
                    return s.useCallback(
                        (e) => {
                            let { getAutocompleteRowItem: r, getAutocompleteGroupItem: n } = e,
                                s = 0,
                                a = [],
                                i = [];
                            for (let e of t) {
                                let t = [],
                                    { group: o, results: c } = e;
                                if (e.results.length > 0) {
                                    for (let e of c) {
                                        let n = r({ result: e, modeType: l.type, group: o });
                                        t.push(n);
                                    }
                                    s += c.length;
                                    let e = n({ group: o, rows: t });
                                    (a.push(e), i.push(...t));
                                }
                            }
                            return { autocompleteCount: s, autocompleteGroups: a, allAutocompleteRows: i };
                        },
                        [t, l.type],
                    );
                })({ autocompletes: i, mode: c }),
                d = (function (e) {
                    let { setSearchQuery: t, searchContext: l, mode: r } = e,
                        a = (0, eY.o)(l);
                    return s.useMemo(() => {
                        let e = [
                            {
                                type: ep.LWr.FILTER_FROM,
                                isEligible: a.has(ep.LWr.FILTER_FROM),
                                icon: eo.UserIcon,
                                label: eS.intl.string(eS.t.ktr6z5),
                            },
                            {
                                type: ep.LWr.FILTER_IN,
                                isEligible: a.has(ep.LWr.FILTER_IN),
                                icon: ei.TextIcon,
                                label: eS.intl.string(eS.t.VMjDvS),
                            },
                            {
                                type: ep.LWr.FILTER_HAS,
                                isEligible: a.has(ep.LWr.FILTER_HAS),
                                icon: eB.AttachmentIcon,
                                label: eS.intl.string(eS.t.IhIpc7),
                            },
                            {
                                type: ep.LWr.FILTER_MENTIONS,
                                isEligible: a.has(ep.LWr.FILTER_MENTIONS),
                                icon: ec.AtIcon,
                                label: eS.intl.string(eS.t.fpKv9Y),
                            },
                        ];
                        return e
                            .filter((e) => e.isEligible)
                            .map((s) => {
                                let { icon: a, label: i, type: o } = s;
                                return ey(eH.ROW, {
                                    icon: (0, n.jsx)(a, { size: "sm", color: "currentColor", className: el.Fx }),
                                    label: (0, n.jsx)(eR, { label: i }),
                                    sublabel: (0, n.jsx)(eT, { searchTokenType: o }),
                                    onSelect: function (n) {
                                        let { selectedIndex: s, searchAutocompleteSelectAction: a } = n,
                                            i = P.Ay[o]?.key ?? "",
                                            c = (0, S.bS)(l);
                                        ((0, R.kc)({
                                            searchContext: l,
                                            searchQuery: W.A.getSearchResultsQuery(c),
                                            searchQueryString: b.A.getSearchInputText(l),
                                            searchTokenType: o,
                                            searchAutocompleteGroup: o,
                                            searchAutocompleteMode: r,
                                            searchAutocompleteResultIndex: s - 1,
                                            searchAutocompleteTotalResults: e.length,
                                            isSearchFilterPrefix: !0,
                                            isSearchFilterAnswer: !1,
                                            isSearchFilterComplete: !1,
                                            isInFilterForSelectedChannel: !1,
                                            searchAutocompleteSelectAction: a,
                                        }),
                                            t({ query: `${i} `, performSearch: !1, replace: !1 }));
                                    },
                                });
                            });
                    }, [a, l, r, t]);
                })({ setSearchQuery: a, searchContext: l, mode: c }),
                h = (0, Y.fu)((0, S.mt)(l), "guild_suggestions"),
                f = s.useMemo(
                    () => (h && c.type === ep.o$q.EMPTY && "" === t.query.trim() ? (0, V.W)(l, "") : null),
                    [h, c.type, t.query, l],
                ),
                { suggestedSearches: g, isLoadingSuggestedSearches: x } = (0, Z.H)(f, { source: "guild_suggestions" });
            (s.useLayoutEffect(() => {
                null != f && (0, K.E)(f, A.A);
            }, [f]),
                s.useEffect(() => {
                    if (null == f || 0 === g.length) return;
                    let e = !0,
                        t = { smartSearchQuery: f, suggestedSearches: g, suggestionSource: "search_dropdown" };
                    function l() {
                        e && B.A.trackSuggestedSearchesShownDeduped(t, A.A);
                    }
                    return (
                        null == A.A.getSessionId(f.searchContext) ? A.A.enqueueEvent(f.searchContext, l) : l(),
                        () => {
                            e = !1;
                        }
                    );
                }, [f, g]));
            let p = (0, o.yK)([X.A, m.Ay, eU], () => {
                if (X.A.hidePersonalInformation) return eK;
                let e = (0, S.Jl)(l, m.Ay);
                if (null == e) return eK;
                let t = eU.getHistory(e);
                if (null == t) return eK;
                let r = new Set(),
                    n = [];
                return (
                    t.forEach((e) => {
                        let t = l.type === ep.I4_.CHANNEL ? (0, S.EH)(e) : e;
                        "" === t || r.has(t) || (r.add(t), n.push(t));
                    }),
                    n
                );
            });
            function y(e) {
                let {
                        autocompleteCount: t,
                        selectedIndex: r,
                        searchAutocompleteSelectAction: n,
                        selectedAutocomplete: s,
                        selectedAutocompleteGroup: a,
                    } = e,
                    i = c.type,
                    o = c.filter,
                    { token: u, group: d } = s,
                    h = null != d && (0, P.If)(d) ? d : null,
                    f = u ?? o ?? h,
                    g = s.channel,
                    x = f === ep.LWr.FILTER_IN && null != g && g.id === m.Ay.getChannelId(),
                    p = (0, S.bS)(l);
                (0, R.kc)({
                    searchContext: l,
                    searchQuery: W.A.getSearchResultsQuery(p),
                    searchQueryString: b.A.getSearchInputText(l),
                    searchTokenType: f,
                    searchAutocompleteGroup: a,
                    searchAutocompleteMode: c,
                    searchAutocompleteResultIndex: r,
                    searchAutocompleteTotalResults: t,
                    isSearchFilterPrefix: i === ep.o$q.EMPTY,
                    isSearchFilterAnswer: i === ep.o$q.FILTER,
                    isSearchFilterComplete: i === ep.o$q.FILTER_ALL,
                    isInFilterForSelectedChannel: x,
                    searchAutocompleteSelectAction: n,
                });
            }
            let E = s.useCallback(
                    (e) => {
                        let { hasOtherSearchFiltersVisible: t } = e,
                            r = t ? eS.intl.string(eS.t.diOL4i) : eS.intl.string(eS.t["M1tf+7"]);
                        return ey(eH.ROW, {
                            icon: (0, n.jsx)(G.FiltersHorizontalIcon, {
                                size: "custom",
                                color: "currentColor",
                                width: 20,
                                height: 20,
                                className: el.Fx,
                            }),
                            label: (0, n.jsx)(eR, { label: r }),
                            sublabel: t
                                ? (0, n.jsx)($.E, {
                                      variant: "body-sm/medium",
                                      color: "text-muted",
                                      children: eS.intl.string(eS.t["1axf1T"]),
                                  })
                                : void 0,
                            onSelect: () => b.A.openSearchFiltersModal(l),
                        });
                    },
                    [l],
                ),
                I = (0,
                {
                    [ep.o$q.EMPTY]: () => {
                        let e = [];
                        if (null != r && (0, J.HM)(l) && l.type === ep.I4_.DMS) {
                            let t = ej(r),
                                s = ey(eH.ROW, {
                                    icon: (0, n.jsx)(q.MagnifyingGlassIcon, {
                                        size: "sm",
                                        color: "currentColor",
                                        className: el.Fx,
                                    }),
                                    label: (0, n.jsx)(eR, {
                                        label: eS.intl.format(eS.t["VGEH/0"], { channelName: t }),
                                        className: el.YL,
                                    }),
                                    onSelect: (e) => {
                                        let { searchAutocompleteSelectAction: t } = e;
                                        return (function (e) {
                                            let { selectedChannel: t, searchAutocompleteSelectAction: r } = e;
                                            (0, R.rE)({ searchContext: l, searchAutocompleteSelectAction: r });
                                            let n = ep.LWr.FILTER_IN,
                                                s = P.Ay[n],
                                                i = (0, S.Rt)(t);
                                            a({
                                                query: `${s?.key ?? n.toString()} ${i}`,
                                                performSearch: !0,
                                                replace: !1,
                                            });
                                        })({ selectedChannel: r, searchAutocompleteSelectAction: t });
                                    },
                                });
                            e.push(s);
                        }
                        let t = E({ hasOtherSearchFiltersVisible: !0 }),
                            s = [...d, t];
                        if (
                            (e.push(ey(eH.GROUP, { rows: s, title: eS.intl.string(eS.t.UdhTtk) })),
                            null != f && (g.length > 0 || x))
                        ) {
                            let t = g.map((e, t) => {
                                var l;
                                return ey(eH.ROW, {
                                    ...((l = e.suggestedSearchText),
                                    {
                                        icon: (0, n.jsx)(q.MagnifyingGlassIcon, {
                                            size: "sm",
                                            color: "currentColor",
                                            className: el.Fx,
                                        }),
                                        label: (0, n.jsx)(et.b, { variant: "body-sm/medium", children: l }),
                                    }),
                                    ariaLabel: eS.intl.formatToPlainString(eS.t.WoiGrV, {
                                        suggestion: e.suggestedSearchText,
                                    }),
                                    resultText: e.suggestedSearchText,
                                    selectionId: `suggestion:${e.suggestionId}`,
                                    onSelect: () => {
                                        (B.A.trackSuggestedSearchStarted(
                                            {
                                                smartSearchQuery: f,
                                                suggestedSearch: e,
                                                suggestionSource: "search_dropdown",
                                                index: t,
                                                numSuggestedSearches: g.length,
                                            },
                                            A.A,
                                        ),
                                            a({ query: e.suggestedSearchText, performSearch: !0, replace: !0 }),
                                            (0, K.A)(f, A.A, 3));
                                    },
                                });
                            });
                            e.push(
                                ey(eH.GROUP, {
                                    rows: t,
                                    title: eS.intl.string(eS.t.HbJ7eD),
                                    isLoading: x && 0 === g.length,
                                    isSuggested: !0,
                                }),
                            );
                        }
                        if (p.length > 0) {
                            let t = p.map((e, t) => {
                                    let { label: r, ariaLabel: s } = eO({
                                        value: e,
                                        avatarSize: U._3.SIZE_16,
                                        iconSize: "xs",
                                    });
                                    return ey(eH.ROW, {
                                        icon: (0, n.jsx)(q.MagnifyingGlassIcon, {
                                            size: "sm",
                                            color: "currentColor",
                                            className: el.Fx,
                                        }),
                                        label: r,
                                        ariaLabel: eS.intl.formatToPlainString(eS.t.WoiGrV, { suggestion: s }),
                                        resultText: e,
                                        selectionId: `history:${e}`,
                                        onSelect: () => {
                                            ((0, R.oR)({
                                                searchContext: l,
                                                searchHistoryIndex: t,
                                                searchHistoryTotalResults: p.length,
                                            }),
                                                a({ query: e, performSearch: !0, replace: !1 }));
                                        },
                                    });
                                }),
                                r = ey(eH.GROUP, {
                                    rows: t,
                                    trailingIcon: (0, n.jsx)(eC, { searchContext: l }),
                                    title: eA(ep.x2k.HISTORY),
                                });
                            e.push(r);
                        }
                        return e;
                    },
                    [ep.o$q.FILTER_ALL]: () => {
                        let e = [];
                        if ("" !== t.query.trim()) {
                            let { label: l } = eO({ value: t.query, avatarSize: U._3.SIZE_16, iconSize: "xs" }),
                                r = ey(eH.ROW, {
                                    icon: (0, n.jsx)(q.MagnifyingGlassIcon, {
                                        size: "sm",
                                        color: "currentColor",
                                        className: el.Fx,
                                    }),
                                    label: (0, n.jsx)(eR, {
                                        label: eS.intl.format(eS.t.rCnaoo, { value: l }),
                                        className: el.YL,
                                    }),
                                    ariaLabel: eS.intl.formatToPlainString(eS.t.rCnaoo, { value: t.query }),
                                    onSelect: () =>
                                        (function (e) {
                                            let { searchEverywhere: t } = e;
                                            k._.dispatch(ep.jej.PERFORM_SEARCH, {
                                                searchEverywhere: t,
                                                searchQuerySource: eb.Q_.SEARCH_POPOUT,
                                            });
                                        })({ searchEverywhere: !1 }),
                                });
                            e.push(r);
                        }
                        let { autocompleteCount: l, autocompleteGroups: r } = u({
                            getAutocompleteRowItem: (e) => {
                                let { result: t, modeType: r, group: s } = e,
                                    i = eE({ modeType: r, result: t, group: s }),
                                    o = (function (e) {
                                        let { result: t, group: l } = e;
                                        switch (l) {
                                            case ep.x2k.HISTORY:
                                                return (0, n.jsx)(q.MagnifyingGlassIcon, {
                                                    size: "sm",
                                                    color: "currentColor",
                                                    className: el.Fx,
                                                });
                                            case ep.LWr.FILTER_IN:
                                                return (0, n.jsx)(ei.TextIcon, {
                                                    size: "sm",
                                                    color: "currentColor",
                                                    className: el.Fx,
                                                });
                                            case ep.LWr.FILTER_FROM:
                                                return (0, n.jsx)(eo.UserIcon, {
                                                    size: "sm",
                                                    color: "currentColor",
                                                    className: el.Fx,
                                                });
                                            case ep.LWr.FILTER_MENTIONS:
                                                return (0, n.jsx)(ec.AtIcon, {
                                                    size: "sm",
                                                    color: "currentColor",
                                                    className: el.Fx,
                                                });
                                            case ep.LWr.FILTER_HAS:
                                                return (0, n.jsx)(eW, { text: t.text, size: "sm", className: el.Fx });
                                            default:
                                                return null;
                                        }
                                    })({ result: t, group: s }),
                                    { label: c, ariaLabel: u } = (function (e) {
                                        let { channel: t, user: l, text: r } = e;
                                        return null != t
                                            ? {
                                                  label: (0, n.jsxs)("div", {
                                                      className: el.YL,
                                                      children: [
                                                          (0, n.jsx)($.E, {
                                                              variant: "body-sm/medium",
                                                              color: "text-strong",
                                                              children: P.Ay[ep.LWr.FILTER_IN].key ?? "",
                                                          }),
                                                          ej(t),
                                                      ],
                                                  }),
                                                  ariaLabel: (0, S.E3)(t),
                                              }
                                            : null != l
                                              ? {
                                                    label: (0, n.jsxs)("div", {
                                                        className: el.YL,
                                                        children: [
                                                            (0, n.jsx)(eN, { size: U._3.SIZE_16, user: l }),
                                                            (0, n.jsx)(eF, { user: l }),
                                                        ],
                                                    }),
                                                    ariaLabel: l.username,
                                                }
                                              : { label: (0, n.jsx)(eR, { label: r }), ariaLabel: r };
                                    })(t),
                                    d =
                                        s === ep.LWr.FILTER_FROM || s === ep.LWr.FILTER_MENTIONS
                                            ? (0, n.jsx)(eT, { searchTokenType: s, answer: t.user?.username })
                                            : void 0;
                                return ey(eH.ROW, {
                                    icon: o,
                                    label: c,
                                    sublabel: d,
                                    ariaLabel: u,
                                    resultText: i,
                                    onSelect: function (e) {
                                        let { selectedIndex: r, searchAutocompleteSelectAction: n } = e;
                                        (y({
                                            selectedIndex: r,
                                            searchAutocompleteSelectAction: n,
                                            selectedAutocomplete: t,
                                            selectedAutocompleteGroup: s,
                                            autocompleteCount: l,
                                        }),
                                            a({ query: i, performSearch: !1, replace: !1 }));
                                    },
                                });
                            },
                            getAutocompleteGroupItem: (e) => {
                                let { group: t, rows: l } = e,
                                    r = eA(t);
                                return ey(eH.GROUP, { rows: l, title: r });
                            },
                        });
                        if (0 === l) {
                            let t = E({ hasOtherSearchFiltersVisible: !0 }),
                                l = [...d, t];
                            e.push(ey(eH.GROUP, { rows: l, title: eS.intl.string(eS.t.UdhTtk) }));
                        } else {
                            let t = E({ hasOtherSearchFiltersVisible: !1 });
                            e.push(t);
                        }
                        return (l > 0 && e.push(...r), e);
                    },
                    [ep.o$q.FILTER]: () => {
                        let { autocompleteCount: e, autocompleteGroups: t } = u({
                            getAutocompleteRowItem: (t) => {
                                let { result: l, modeType: r, group: s } = t,
                                    i = eE({ modeType: r, result: l, group: s }),
                                    o = (function (e) {
                                        let { result: t, group: l } = e,
                                            { channel: r, user: s } = t;
                                        return null != r
                                            ? (0, n.jsx)(eg.A, {
                                                  channel: r,
                                                  avatarSize: U._3.SIZE_20,
                                                  iconClassName: el.Fx,
                                                  iconSize: "refresh_sm",
                                              })
                                            : null != s
                                              ? (0, n.jsx)(eN, { size: U._3.SIZE_20, user: s, className: el.Fx })
                                              : l === ep.LWr.FILTER_HAS
                                                ? (0, n.jsx)(eW, { size: "sm", text: t.text, className: el.Fx })
                                                : l === ep.LWr.FILTER_AUTHOR_TYPE
                                                  ? (0, n.jsx)(ew, { size: "sm", text: t.text, className: el.Fx })
                                                  : null;
                                    })({ result: l, group: s }),
                                    { label: c, ariaLabel: u } = (function (e) {
                                        let { channel: t, user: l, text: r } = e;
                                        if (null != t) {
                                            let e = (0, S.E3)(t);
                                            return {
                                                label: (0, n.jsx)($.E, {
                                                    variant: "body-sm/semibold",
                                                    color: "text-strong",
                                                    children: e,
                                                }),
                                                ariaLabel: (0, S.E3)(t),
                                            };
                                        }
                                        return null != l
                                            ? {
                                                  label: (0, n.jsxs)("div", {
                                                      className: el.YL,
                                                      children: [
                                                          (0, n.jsx)(eF, { user: l }),
                                                          (0, n.jsx)($.E, {
                                                              variant: "body-sm/medium",
                                                              color: "text-subtle",
                                                              children: l.username,
                                                          }),
                                                      ],
                                                  }),
                                                  ariaLabel: l.username,
                                              }
                                            : { label: (0, n.jsx)(eR, { label: r }), ariaLabel: r };
                                    })(l);
                                return ey(eH.ROW, {
                                    icon: o,
                                    label: c,
                                    ariaLabel: u,
                                    resultText: i,
                                    onSelect: function (t) {
                                        let { selectedIndex: r, searchAutocompleteSelectAction: n } = t;
                                        (y({
                                            selectedIndex: r,
                                            searchAutocompleteSelectAction: n,
                                            selectedAutocomplete: l,
                                            selectedAutocompleteGroup: s,
                                            autocompleteCount: e,
                                        }),
                                            a({ query: i, performSearch: !0, replace: !1 }));
                                    },
                                });
                            },
                            getAutocompleteGroupItem: (e) => {
                                let { group: t, rows: l } = e,
                                    r = eA(t);
                                return ey(eH.GROUP, { rows: l, title: r });
                            },
                        });
                        return [...t];
                    },
                }[c.type])(),
                T = s.useMemo(() => {
                    let e = [];
                    return (
                        I.forEach((t) => {
                            switch (t.type) {
                                case eH.ROW:
                                    e.push(t);
                                    break;
                                case eH.GROUP:
                                    t.data.rows.forEach((t) => e.push(t));
                            }
                        }),
                        e
                    );
                }, [I]);
            return { items: I, itemsData: T };
        })({ resultsState: r, searchContext: t, selectedChannel: i, setSearchQuery: f });
    function p(e) {
        let { newSelectedIndex: t, searchAutocompleteSelectAction: l } = e,
            r = t;
        return (
            null == r && (r = u),
            !(r < 0) &&
                !(r > x.length - 1) &&
                (x[r].data.onSelect({ searchAutocompleteSelectAction: l, selectedIndex: r }), !0)
        );
    }
    function y(e) {
        let t;
        ((t = u + e) > x.length - 1 ? (t = 0) : t < 0 && (t = x.length - 1), h(t));
    }
    let E = s.useRef({ itemsData: [], selectedIndex: -1, modeType: r.mode.type, query: r.query });
    s.useEffect(() => {
        let { itemsData: e, selectedIndex: t, modeType: l, query: n } = E.current,
            s = r.mode.type,
            a = r.query;
        if (s !== l) s === ep.o$q.FILTER ? h(0) : h(-1);
        else if (s === ep.o$q.FILTER && r.query !== n && x.length > 0) h(0);
        else if (s === ep.o$q.FILTER && 0 === e.length && x.length > 0) h(0);
        else if (t >= 0 && (t === u || e.length !== x.length)) {
            let l = e[t],
                r = l?.data.selectionId ?? l?.data.resultText;
            if (null != r) {
                let e = x.findIndex((e) => (e.data.selectionId ?? e.data.resultText) === r);
                -1 !== e ? h(e) : s === ep.o$q.EMPTY ? h(-1) : t >= x.length && h(Math.max(0, x.length - 1));
            } else t >= x.length && h(Math.max(0, x.length - 1));
        }
        E.current = { itemsData: x, selectedIndex: u, modeType: s, query: a };
    }, [x, u, r.mode.type, r.query, h]);
    let I = s.useRef(null),
        T = r.query;
    return (
        s.useEffect(() => {
            if ("" === T) {
                I.current = null;
                return;
            }
            let e = x.length;
            I.current !== e &&
                ((I.current = e), v.O.announce(eS.intl.formatToPlainString(eS.t.ZGVL3g, { count: e }), "polite"));
        }, [x.length, T]),
        s.useImperativeHandle(c, () => ({
            selectedIndex: u,
            focusNextOption: () => {
                y(1);
            },
            focusPreviousOption: () => {
                y(-1);
            },
            selectOption: p,
        })),
        (0, n.jsx)(D.d_, {
            onMouseDown: function (e) {
                (e.stopPropagation(), e.preventDefault());
            },
            role: "listbox",
            id: l,
            tabIndex: -1,
            "aria-activedescendant": `${l}-${u}`,
            className: g.length > 0 ? eZ.kL : void 0,
            children: (0, n.jsx)(eX, { items: g, navId: l, selectedIndex: u }),
        })
    );
}
function e0(e) {
    let { navId: t, resultsState: l, searchContext: r, ref: a } = e;
    return (
        s.useImperativeHandle(a, () => ({
            selectedIndex: -1,
            focusNextOption: () => {},
            focusPreviousOption: () => {},
            selectOption: () => {},
        })),
        (0, n.jsx)(D.d_, {
            onMouseDown: function (e) {
                (e.stopPropagation(), e.preventDefault());
            },
            role: "listbox",
            id: t,
            tabIndex: -1,
            "aria-activedescendant": `${t}--1`,
            className: j()(eZ.kL, eZ.Wl),
            children: (0, n.jsx)(Q.CalendarPicker, {
                onSelect: function (e) {
                    let t = (0, S.bS)(r);
                    ((0, R.kc)({
                        searchContext: r,
                        searchQuery: W.A.getSearchResultsQuery(t),
                        searchQueryString: b.A.getSearchInputText(r),
                        searchTokenType: l.mode.filter,
                        searchAutocompleteGroup: ep.x2k.DATES,
                        searchAutocompleteMode: l.mode,
                        isSearchFilterPrefix: !1,
                        isSearchFilterAnswer: !0,
                        isSearchFilterComplete: !1,
                        searchAutocompleteSelectAction: eb.oi.CLICK,
                    }),
                        b.A.setSearchQuery({
                            query: e.format(ep.ump) + " ",
                            performSearch: !0,
                            replace: !1,
                            resultsState: l,
                            searchQuerySource: eb.Q_.SEARCH_POPOUT,
                        }));
                },
                maxDate: H()().local(),
                minDate: eV,
                calendarClassName: eZ.BJ,
            }),
        })
    );
}
let e1 = function (e) {
    let { searchContext: t, navId: l, onSelectedIndexChanged: r, ref: s } = e,
        [a, i] = (0, o.yK)([z.A, m.Ay, f.A], () => {
            let e = z.A.getState(t),
                l = m.Ay.getChannelId();
            return [e, f.A.getChannel(l)];
        });
    return (0, S.av)(a.mode.filter)
        ? (0, n.jsx)(e0, { navId: l, resultsState: a, searchContext: t })
        : (0, n.jsx)(eJ, {
              ref: s,
              searchContext: t,
              navId: l,
              onSelectedIndexChanged: r,
              resultsState: a,
              selectedChannel: i,
          });
};
var e5 = l(798549);
let e2 = "searchToken";
function e7(e) {
    let { attributes: t, children: l, leaf: r } = e,
        s = r[e2];
    return s === P.v1.FILTER
        ? (0, n.jsx)("span", { ...t, className: e5.nM, children: l })
        : s === P.v1.ANSWER
          ? (0, n.jsx)("span", { ...t, className: e5.pB, children: l })
          : (0, n.jsx)("span", { ...t, children: l });
}
l(76497);
var e6 = l(935675),
    e9 = l(372492);
let e3 = (0, M.Ld)();
function e8(e, t) {
    return { path: [0, 0], offset: Math.min(Math.max(t, 0), C.bP.string(e).length) };
}
function e4(e) {
    return W.A.getQueryText(e) ?? "";
}
function te(e, t) {
    let { selection: l } = e;
    if (null == l || !C.Q6.isCollapsed(l)) return !1;
    let r = C.Q6.start(l).offset;
    for (let l of (0, S._o)(C.bP.string(e))) {
        let n = P.Ay[l.type];
        if (null != n && !0 !== n.mutable && (t ? r >= l.start && r < l.end : r > l.start && r <= l.end))
            return (C.gB.delete(e, { at: { anchor: e8(e, l.start), focus: e8(e, l.end) } }), !0);
    }
    return !1;
}
let tt = { whiteSpace: "pre", wordWrap: "normal" };
function tl(e) {
    let [t, l] = e,
        r = [];
    if (!C.EY.isText(t) || 0 === t.text.length) return r;
    for (let e of (0, S._o)(t.text)) {
        let t = P.Ay[e.type];
        null != t &&
            r.push({ anchor: { path: l, offset: e.start }, focus: { path: l, offset: e.end }, [e2]: t.componentType });
    }
    return r;
}
function tr(e) {
    return (0, n.jsx)(e7, { ...e });
}
function tn(e) {
    let { children: t, attributes: l } = e;
    return (0, n.jsx)("span", { ...l, style: { ...l.style, opacity: 1 }, children: t });
}
let ts = s.memo(function (e) {
    let {
        editor: t,
        initialValue: l,
        placeholder: r,
        navId: s,
        isShown: a,
        onChange: i,
        onKeyDown: o,
        onFocus: c,
        onBlur: u,
    } = e;
    return (0, n.jsx)(L.A, {
        editor: t,
        value: l,
        onChange: i,
        children: (0, n.jsx)(L.Fo, {
            className: e9.E,
            style: tt,
            placeholder: r,
            decorate: tl,
            renderLeaf: tr,
            renderPlaceholder: tn,
            onKeyDown: o,
            onFocus: c,
            onBlur: u,
            onPasteCapture: function (e) {
                (t.insertData(e.clipboardData), e.preventDefault(), e.stopPropagation());
            },
            role: "combobox",
            "aria-expanded": a,
            "aria-controls": a ? s : void 0,
            "aria-label": r,
            "aria-autocomplete": "list",
            autoCorrect: "off",
            spellCheck: !1,
        }),
    });
});
function ta(e) {
    let {
            className: t,
            searchContext: l,
            isSearching: r,
            hasResults: a,
            keyboardModeEnabled: i,
            onSearch: c,
            placeholder: u,
        } = e,
        d = (0, S.bS)(l),
        h = e4(d),
        [g] = s.useState(() => {
            let e = (function (e) {
                let { insertText: t, deleteBackward: l, deleteForward: r } = e;
                return (
                    (e.insertBreak = () => {}),
                    (e.deleteBackward = (t) => {
                        te(e, !1) || l(t);
                    }),
                    (e.deleteForward = (t) => {
                        te(e, !0) || r(t);
                    }),
                    (e.insertText = (l) => {
                        let { selection: r } = e,
                            n = null != r ? C.KE.string(e, r).length : 0,
                            s = 512 - (C.bP.string(e).length - n);
                        if (s <= 0) return;
                        let a = l.replace(/\n/g, "");
                        t(a.length > s ? a.slice(0, s) : a);
                    }),
                    (e.insertData = (t) => {
                        let l = t.getData("text/plain");
                        "" !== l && e.insertText(l);
                    }),
                    e
                );
            })((0, L.o$)((0, C.ie)()));
            return ((e.children = [{ type: "line", children: [{ text: h }] }]), (e.selection = null), e);
        }),
        [p] = s.useState(() => [...g.children]),
        [y, I] = s.useState(!1),
        [T, M] = s.useState(() => h.length > 0),
        w = s.useRef(null),
        H = s.useRef(null),
        D = s.useRef(null),
        Q = s.useRef(!0);
    s.useEffect(
        () => () => {
            Q.current = !1;
        },
        [],
    );
    let z = s.useRef(!1),
        G = s.useCallback(() => C.bP.string(g), [g]),
        $ = s.useCallback(() => {
            Promise.resolve().then(() => {
                (null == g.selection && C.gB.select(g, C.KE.end(g, [])), L.rL.focus(g));
            });
        }, [g]),
        q = s.useCallback(() => {
            Promise.resolve().then(() => L.rL.blur(g));
        }, [g]),
        U = s.useCallback(() => {
            b.A.cleanUpSearchState(l);
        }, [l]),
        B = s.useCallback(
            (e) => {
                if (!Q.current) return;
                let t = e?.relatedTarget,
                    r = document.getElementById(e3);
                (null != t && null != r && r.contains(t)) ||
                    (A.A.setFocused(l, !1),
                    I(!1),
                    L.rL.toDOMNode(g, g).removeAttribute("aria-activedescendant"),
                    0 === G().length && 0 === e4(d).length && U());
            },
            [U, d, g, G, l],
        ),
        Y = s.useCallback(
            (e) => {
                (C.KE.withoutNormalizing(g, () => {
                    (C.gB.select(g, { anchor: C.KE.start(g, []), focus: C.KE.end(g, []) }),
                        C.gB.delete(g),
                        C.gB.insertText(g, e.replace(/\n/g, "").slice(0, 512)));
                }),
                    C.gB.select(g, C.KE.end(g, [])));
            },
            [g],
        ),
        K = s.useCallback(
            (e) => {
                if (r) return !1;
                let { queryString: t, searchEverywhere: l, searchQuerySource: n } = e ?? {};
                (null == t || "" === t) && (t = G());
                let s = (0, S._o)(t),
                    a = (0, S.Zf)(s);
                for (let e = 0; e < s.length; e++)
                    (0, S.Zh)(s[e], s[e + 1]) || (t = t.substring(0, s[e].start) + t.substring(s[e].end));
                return (
                    0 !== s.length &&
                    0 !== Object.keys(a).length &&
                    (c({
                        queryString: t,
                        query: a,
                        searchEverywhere: l ?? !1,
                        searchQuerySource: n ?? eb.Q_.SEARCH_TEXT_INPUT,
                    }),
                    v.O.announce(eS.intl.string(eS.t.pKCxWP)),
                    B(),
                    !0)
                );
            },
            [G, B, r, c],
        ),
        Z = s.useCallback(() => {
            if (!Q.current) return;
            !z.current && L.rL.isFocused(g) && I(!0);
            let e = G();
            (M(e.length > 0), E.A.updateSearchQueryText(l, e));
            let t = (0, S._o)(e),
                { selection: r } = g,
                n = null != r ? C.Q6.end(r).offset : e.length,
                s = null != r ? C.Q6.start(r).offset : e.length,
                a = (0, S.zZ)(t, n, s);
            (x.A.updateAutocompleteQuery({ searchContext: l, tokens: t, cursorScope: a, queryString: e }),
                (function (e) {
                    let t;
                    try {
                        t = L.rL.toDOMNode(e, e);
                    } catch {
                        return;
                    }
                    requestAnimationFrame(() => {
                        let e = t.ownerDocument.getSelection();
                        if (null == e || "Caret" !== e.type || 0 === e.rangeCount) return;
                        let l = e.getRangeAt(0);
                        if (!t.contains(l.commonAncestorContainer)) return;
                        let r = l.getClientRects()[0],
                            n = t.getClientRects()[0];
                        if (null == r || null == n) return;
                        let s = r.left - n.left + t.scrollLeft;
                        s < t.scrollLeft
                            ? (t.scrollLeft = s - 10)
                            : s > t.scrollLeft + t.offsetWidth && (t.scrollLeft = s - t.offsetWidth + 3);
                    });
                })(g));
        }, [g, G, l]),
        V = s.useCallback(() => {
            !0 !== D.current?.selectOption({ searchAutocompleteSelectAction: eb.oi.KEY_PRESS }) &&
                K({ searchQuerySource: eb.Q_.SEARCH_TEXT_INPUT });
        }, [K]),
        X = s.useCallback(
            (e) => {
                switch (e.key) {
                    case "Enter":
                        (e.preventDefault(), V());
                        return;
                    case "Escape":
                        (e.preventDefault(), e.stopPropagation(), 0 === G().length ? q() : (Y(""), I(!0)));
                        return;
                    case "ArrowUp":
                        (e.preventDefault(), e.stopPropagation(), D.current?.focusPreviousOption());
                        return;
                    case "ArrowDown":
                        (e.preventDefault(), e.stopPropagation(), D.current?.focusNextOption());
                        return;
                    case "Tab":
                        if (i) return;
                        (e.stopPropagation(), (0, O.uS)());
                        return;
                }
            },
            [q, G, V, i, Y],
        ),
        J = s.useCallback(
            (e) => {
                let { query: t, anchor: l, focus: r, performSearch: n, replace: s, searchQuerySource: a } = e,
                    i = G();
                (" " !== t.charAt(t.length - 1) && (t += " "),
                    null != l && 0 !== l && " " !== i.charAt(l - 1) && " " !== t.charAt(0) && (t = " " + t),
                    (t = t.replace(/\n/g, "")),
                    (z.current = !0));
                try {
                    (!0 !== n && L.rL.focus(g),
                        !0 === s
                            ? Y(t)
                            : null != l
                              ? (C.gB.select(g, { anchor: e8(g, l), focus: e8(g, r ?? l) }),
                                C.gB.insertText(g, t.slice(0, 512)))
                              : C.gB.insertText(g, t),
                        !0 !== n && I(!0),
                        !0 === n && K({ queryString: G(), searchQuerySource: a }));
                } finally {
                    Promise.resolve().then(() => {
                        z.current = !1;
                    });
                }
            },
            [g, G, Y, K],
        ),
        ee = s.useCallback(
            (e) => {
                let { prefillCurrentChannel: t } = e;
                if (!0 !== t) return void $();
                let r = f.A.getChannel(m.Ay.getChannelId()),
                    n = null != r ? (0, S.Rt)(r) : null;
                null == r || (r.isPrivate() && l.type !== ep.I4_.DMS) || r.isObfuscated() || null == n
                    ? $()
                    : ((0, R.Tf)({ searchContext: l }),
                      Promise.resolve().then(() => {
                          (L.rL.focus(g),
                              J({
                                  query: P.Ay[ep.LWr.FILTER_IN].key + `${n} `,
                                  replace: !0,
                                  searchQuerySource: eb.Q_.SEARCH_TEXT_INPUT,
                              }));
                      }));
            },
            [g, $, J, l],
        );
    s.useEffect(() => {
        (0, S.Pe)();
    }, [l]);
    let et = (0, o.bG)([W.A], () => W.A.getQueryText(d) ?? "");
    (s.useEffect(() => {
        C.bP.string(g) !== et && Y(et);
    }, [et, g, Y]),
        s.useEffect(() => {
            let { selection: e } = g;
            if (null == e) return;
            let t = C.bP.string(g).length;
            (C.Q6.start(e).offset > t || C.Q6.end(e).offset > t) && C.gB.deselect(g);
        }, [d, g]));
    let el = (0, o.bG)([W.A], () => W.A.getIsSearchTokensInitialized());
    (s.useEffect(() => {
        el && g.onChange();
    }, [g, el]),
        s.useEffect(
            () => (
                k._.subscribe(ep.jej.PERFORM_SEARCH, K),
                k._.subscribe(ep.jej.SET_SEARCH_QUERY, J),
                k._.subscribe(ep.jej.FOCUS_SEARCH, ee),
                () => {
                    (k._.unsubscribe(ep.jej.PERFORM_SEARCH, K),
                        k._.unsubscribe(ep.jej.SET_SEARCH_QUERY, J),
                        k._.unsubscribe(ep.jej.FOCUS_SEARCH, ee));
                }
            ),
            [ee, J, K],
        ));
    let er = s.useCallback(
            (e) => {
                if ((e.preventDefault(), e.stopPropagation(), 0 === G().length)) return void $();
                let t = L.rL.isFocused(g);
                (Y(""),
                    L.rL.toDOMNode(g, g).removeAttribute("aria-activedescendant"),
                    (0, R.iK)({ searchContext: l }),
                    U(),
                    t ? $() : q());
            },
            [q, U, g, $, G, Y, l],
        ),
        en = s.useCallback(
            (e) => {
                let t = L.rL.toDOMNode(g, g);
                null != e && e >= 0
                    ? t.setAttribute("aria-activedescendant", `${e3}-${e}`)
                    : t.removeAttribute("aria-activedescendant");
            },
            [g],
        ),
        es = s.useCallback(
            (e) => {
                let t = e.relatedTarget;
                if (null != t) {
                    let e = document.getElementById(e3);
                    if ((null != e && e.contains(t)) || (null != H.current && H.current.contains(t))) return;
                }
                B();
            },
            [B],
        ),
        ea = s.useCallback(
            () =>
                (0, n.jsx)("div", {
                    onBlur: es,
                    children: (0, n.jsx)(e1, { ref: D, searchContext: l, navId: e3, onSelectedIndexChanged: en }),
                }),
            [es, en, l],
        ),
        ei = s.useCallback(() => {
            (L.rL.toDOMNode(g, g).removeAttribute("aria-activedescendant"),
                (function (e) {
                    if (null != e.selection) return;
                    let t = L.rL.findDocumentOrShadowRoot(e),
                        l = "getSelection" in t ? t.getSelection() : null,
                        r = null;
                    if (null != l && l.rangeCount > 0) {
                        let { anchorNode: t, focusNode: n } = l;
                        null != t &&
                            null != n &&
                            L.rL.hasDOMNode(e, t) &&
                            L.rL.hasDOMNode(e, n) &&
                            (r = L.rL.toSlateRange(e, l, { exactMatch: !1, suppressThrow: !0 }));
                    }
                    C.gB.select(e, r ?? C.KE.end(e, []));
                })(g),
                I(!0),
                A.A.setFocused(l, !0),
                v.O.announce(eS.intl.string(eS.t["5h0QOP"])));
        }, [g, l]),
        eo = u ?? eS.intl.string(eS.t["5h0QOP"]);
    return (0, n.jsx)(_.Y, {
        targetElementRef: w,
        renderPopout: ea,
        position: "bottom",
        animation: _.Y.Animation.NONE,
        shouldShow: y,
        onRequestClose: () => B(),
        autoInvert: !1,
        children: (e, r) => {
            let { isShown: s } = r;
            return (0, n.jsx)("div", {
                className: t,
                ref: w,
                children: (0, n.jsx)("div", {
                    className: j()(e6.$P, { [e6.ho]: T || y, [e6.in]: y }),
                    children: (0, n.jsx)(N.vN, {
                        ringTarget: H,
                        children: (0, n.jsxs)(
                            "div",
                            {
                                className: j()(e6.ON, e9.O),
                                ref: H,
                                children: [
                                    (0, n.jsx)(ts, {
                                        editor: g,
                                        initialValue: p,
                                        placeholder: eo,
                                        navId: e3,
                                        isShown: s,
                                        onChange: Z,
                                        onKeyDown: X,
                                        onFocus: ei,
                                        onBlur: B,
                                    }),
                                    (0, n.jsx)(F.B, {
                                        onClear: er,
                                        hasContent: T || a,
                                        className: e6.Kk,
                                        isLoading: !1,
                                    }),
                                ],
                            },
                            (0, S.bS)(l),
                        ),
                    }),
                }),
            });
        },
    });
}
var ti = l(921242);
let to = i()(b.A.fetchMessages, 500);
function tc(e) {
    let { searchContext: t, className: l, placeholder: r } = e,
        a = (0, S.bS)(t),
        i = (0, o.bG)([u.Ay], () => u.Ay.keyboardModeEnabled);
    (s.useEffect(() => {
        x.A.initializeAutocomplete(t);
    }, [t]),
        s.useEffect(
            () => (
                d.A.setSelectedSearchContext(a),
                () => {
                    d.A.setSelectedSearchContext(null);
                }
            ),
            [a],
        ));
    let { isSearching: b, hasResults: I } = (0, o.cf)([p.A], () => {
            let e = p.A.getTotalCount(a);
            return { hasResults: null != e && e > 0, isSearching: p.A.getIsFetching(a) };
        }),
        T = (0, o.bG)([h.Ay, m.Ay, f.A], () => {
            let e = m.Ay.getCurrentlySelectedChannelId(),
                t = f.A.getChannel(e);
            return h.Ay.getSection(e, t?.isDM()) === ep.YvQ.SEARCH;
        });
    s.useEffect(() => {
        A.A.setSidebarOpen(t, T);
    }, [t, T]);
    let j = (0, c.Ry)(ti.b);
    s.useEffect(() => {
        A.A.setFiltersModalOpen(t, j);
    }, [t, j]);
    let C = s.useCallback(
            (e) => {
                let { queryString: l, query: r, searchEverywhere: n, searchQuerySource: s } = e;
                (A.A.refreshQueryId(t),
                    (0, R.fd)({ searchContext: t, query: r, queryString: l, searchQuerySource: s }),
                    E.A.updateSearchMode(t, ep.BBH.NEWEST),
                    to({
                        searchContext: t,
                        searchQueryString: l,
                        searchEverywhere: n,
                        offset: 0,
                        includeSmartSearch: !0,
                    }));
            },
            [t],
        ),
        L = (0, o.bG)([g.A, f.A], () => {
            let e = (0, y._)(t) ? t.guildId : null;
            if (null != e) {
                let t = g.A.getGuild(e);
                return null == t ? null : t.name;
            }
            let l = (0, S._b)(t);
            if (null != l) {
                let e = f.A.getChannel(l);
                return null == e ? null : (0, S.E3)(e);
            }
            return null;
        }),
        v = s.useMemo(
            () =>
                null != r
                    ? r
                    : t.type === ep.I4_.DMS
                      ? eS.intl.string(eS.t.m7OrlR)
                      : null != L
                        ? eS.intl.formatToPlainString(eS.t.LDZtFO, { name: L })
                        : eS.intl.string(eS.t["5h0QOP"]),
            [t.type, L, r],
        );
    return (0, n.jsx)(ta, {
        className: l,
        searchContext: t,
        isSearching: b,
        hasResults: I,
        keyboardModeEnabled: i,
        onSearch: C,
        placeholder: v,
    });
}
function tu(e) {
    let { className: t, guildId: l, channelId: r } = e,
        s = (0, I.J)({ guildId: l, channelId: r });
    return null == s ? null : (0, n.jsx)(tc, { className: t, searchContext: s });
}
