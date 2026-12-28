(l.r(t), l.d(t, { Search: () => tu, default: () => td }));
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
    _ = l(954040),
    N = l(559106),
    F = l(884496),
    O = l(955572),
    M = l(915089),
    k = l(203982),
    P = l(224467),
    W = l(765667),
    w = l(65600),
    H = l(536637),
    D = l.n(H),
    Q = l(95362),
    z = l(939538),
    G = l(692986),
    $ = l(783977),
    q = l(834730),
    U = l(7689),
    B = l(778712),
    Y = l(809291),
    K = l(705912),
    Z = l(911605),
    V = l(672499),
    X = l(624018),
    J = l(351906),
    ee = l(5990),
    et = l(939249),
    el = l(721430),
    er = l(676068);
function en(e) {
    let { icon: t, label: l, sublabel: r, onClick: s, itemProps: a } = e;
    return (0, n.jsx)(et.D, {
        className: j()(er.DB, el.u),
        onClick: s,
        ...a,
        children: (0, n.jsxs)("div", {
            className: er.AS,
            children: [t, null == r ? l : (0, n.jsxs)("div", { children: [l, r] })],
        }),
    });
}
var es = l(866665),
    ea = l(241326),
    ei = l(97808),
    eo = l(276293),
    ec = l(950305),
    eu = l(935063),
    ed = l(114212),
    eh = l(967198),
    ef = l(287809),
    eg = l(562153),
    em = l(315059),
    ex = l(121806),
    ep = l(988665),
    eS = l(652215),
    ey = l(146587);
function eA(e, t) {
    return { type: e, data: t };
}
function eE(e) {
    switch (e) {
        case eS.x2k.HISTORY:
            return ey.intl.string(ey.t.tSZd5c);
        case eS.LWr.FILTER_FROM:
            return ey.intl.string(ey.t.catERA);
        case eS.LWr.FILTER_MENTIONS:
            return ey.intl.string(ey.t["l3K4B/"]);
        case eS.LWr.FILTER_IN:
            return ey.intl.string(ey.t.vHyCgl);
        case eS.LWr.FILTER_HAS:
            return ey.intl.string(ey.t.IC7gHM);
        case eS.LWr.FILTER_PINNED:
            return ey.intl.string(ey.t["3O97d7"]);
        case eS.LWr.FILTER_AUTHOR_TYPE:
            return ey.intl.string(ey.t.PRnhjj);
        default:
            return "";
    }
}
function eb(e) {
    let { modeType: t, result: l, group: r } = e,
        { text: n, channel: s, group: a } = l,
        i = n;
    if ((null != s && (i = (0, S.TZ)(i)), t === eS.o$q.FILTER_ALL)) {
        let e = P.Ay[a ?? r];
        e?.key != null && e?.key !== "" && (i = `${e.key} ${i}`);
    }
    return i;
}
var eI = l(768570);
function eR(e) {
    let { icon: t, label: l, sublabel: r, onSelect: s, navId: a, index: i, selected: o } = e;
    return (0, n.jsx)(en, {
        icon: t,
        label: l,
        sublabel: r,
        onClick: function () {
            s({ searchAutocompleteSelectAction: eI.oi.CLICK, selectedIndex: i });
        },
        itemProps: (function (e) {
            let { navId: t, index: l, selected: r } = e;
            return { id: `${t}-${l}`, role: "option", tabIndex: -1, "aria-selected": r };
        })({ navId: a, index: i, selected: o }),
    });
}
function eT(e) {
    let { label: t, className: l } = e;
    return (0, n.jsx)(q.E, { variant: "body-sm/medium", color: "text-strong", className: l, children: t });
}
function ej(e) {
    let { searchTokenType: t, answer: l } = e,
        r = P.Ay[t]?.key ?? "",
        s = l ?? (0, S.sh)(t);
    return (0, n.jsxs)("div", {
        className: er.Xq,
        children: [
            (0, n.jsx)(q.E, { variant: "body-sm/semibold", color: "text-subtle", children: r }),
            (0, n.jsx)(q.E, { variant: "body-sm/medium", color: "text-muted", children: s }),
        ],
    });
}
function eC(e) {
    let t = (0, S.E3)(e);
    return (0, n.jsxs)("div", {
        className: er.aT,
        children: [
            (0, n.jsx)(em.A, { channel: e, avatarSize: B._3.SIZE_16, iconClassName: er.er, iconSize: "xs" }),
            (0, n.jsx)(q.E, { variant: "body-sm/semibold", color: "text-strong", className: er.HA, children: t }),
        ],
    });
}
function eL(e) {
    let { searchContext: t } = e;
    return (0, n.jsx)(es.m, {
        asContainer: !0,
        text: ey.intl.string(ey.t.dwAvX1),
        position: "left",
        children: (0, n.jsx)(et.D, {
            onClick: () => E.A.clearSearchHistory(t),
            className: er.Wf,
            title: ey.intl.string(ey.t.dwAvX1),
            "aria-label": ey.intl.string(ey.t.dwAvX1),
            children: (0, n.jsx)(ea.TrashIcon, { size: "sm", color: "currentColor", className: er.f }),
        }),
    });
}
function ev(e) {
    let { title: t, headerId: l, showDivider: r, className: s, children: a } = e;
    return (0, n.jsxs)(n.Fragment, {
        children: [
            r && (0, n.jsx)("div", { className: er.yF }),
            (0, n.jsx)("ul", { role: "group", "aria-labelledby": l, className: j()(er.jw, s), children: a }, t),
        ],
    });
}
function e_(e) {
    let { headerId: t, titleText: l, trailingIcon: r } = e;
    return (0, n.jsxs)("div", {
        id: t,
        className: er.x_,
        children: [(0, n.jsx)(q.E, { variant: "body-xs/semibold", color: "text-subtle", children: l }), r],
    });
}
function eN(e) {
    let { navId: t, item: l, startingIndex: r, selectedIndex: a } = e,
        i = s.useId(),
        o = r,
        { rows: c, title: u, trailingIcon: d, isLoading: h = !1, isSuggested: f = !1 } = l.data;
    return (0, n.jsxs)(ev, {
        title: u,
        headerId: i,
        showDivider: r > 0,
        className: f ? er.H6 : void 0,
        children: [
            (0, n.jsx)(e_, { headerId: i, titleText: u, trailingIcon: d }),
            h &&
                Array.from({ length: 3 }, (e, t) =>
                    (0, n.jsxs)(
                        "div",
                        {
                            className: er.AS,
                            "aria-hidden": !0,
                            children: [
                                (0, n.jsx)("div", {
                                    className: er.Fx,
                                    children: (0, n.jsx)(ed.F, {
                                        opacity: 0.06,
                                        width: 20,
                                        height: 20,
                                        className: er.WX,
                                    }),
                                }),
                                (0, n.jsx)("div", {
                                    className: er.mQ,
                                    children: (0, n.jsx)(ed.F, {
                                        opacity: 0.06,
                                        width: 160,
                                        height: 16,
                                        className: er.WX,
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
                        eR,
                        { icon: r, label: s, sublabel: i, onSelect: c, navId: t, index: h, selected: d },
                        `${l.type}-${u}-${h}`,
                    )
                );
            }),
        ],
    });
}
function eF(e) {
    let { size: t, user: l, className: r } = e,
        s = (0, o.bG)([eh.A], () => eh.A.getGuildId()),
        a = (0, B.FT)(t);
    return (0, n.jsx)(ei.eu, { size: t, src: l.getAvatarURL(s, a), "aria-label": l.username, className: r });
}
function eO(e) {
    let { user: t } = e,
        { selectedGuildId: l, selectedChannelId: r } = (0, o.cf)([eh.A, m.Ay], () => {
            let e = eh.A.getGuildId(),
                t = m.Ay.getChannelId(e);
            return { selectedGuildId: e, selectedChannelId: t };
        }),
        s = eg.Ay.useName(l, r, t);
    return (0, n.jsx)(q.E, { variant: "body-sm/semibold", color: "text-default", children: s });
}
function eM(e) {
    let { value: t, avatarSize: l, iconSize: r } = e,
        s = "",
        a = (0, S._o)(t)
            .map((e, t, l) => (eS.l90.test(e.type) || (0, S.Zh)(e, l[t + 1]) ? e : new ep.ou(e.getFullMatch(), ep.dL)))
            .map((e, t) => {
                let a = e.getFullMatch();
                if (0 === a.trim().length) return null;
                s += a;
                let i = eS.l90.test(e.type),
                    o = eS.T2E.test(e.type),
                    c = `${e.type}-${a}-${t}`;
                if (o)
                    switch (e.type) {
                        case eS.LWr.ANSWER_USERNAME_FROM:
                        case eS.LWr.ANSWER_USERNAME_MENTIONS:
                            return (0, n.jsx)(eP, { token: e, avatarSize: l }, c);
                        case eS.LWr.ANSWER_IN:
                            return (0, n.jsx)(eW, { token: e, avatarSize: l, iconSize: r }, c);
                        default:
                            return (0, n.jsx)(ek, { text: a, className: er.Mj }, c);
                    }
                return (0, n.jsx)(ek, { text: a, className: i ? er._y : er.Lc }, c);
            });
    return { label: (0, n.jsx)("div", { className: er.fH, children: a }), ariaLabel: s };
}
function ek(e) {
    let { text: t, className: l } = e;
    return (0, n.jsx)(q.E, { variant: "body-sm/semibold", color: "text-strong", className: l, children: t });
}
function eP(e) {
    let { token: t, avatarSize: l } = e,
        r = t.getFullMatch(),
        s = t.getData("userId"),
        a = (0, o.bG)([ef.default], () => ef.default.getUser(s));
    return null == a
        ? (0, n.jsx)(ek, { text: r, className: er.Mj })
        : (0, n.jsxs)("div", {
              className: er.Mj,
              children: [
                  (0, n.jsx)(eF, { size: l, user: a }),
                  (0, n.jsx)(q.E, { variant: "body-sm/semibold", color: "text-strong", children: a.username }),
              ],
          });
}
function eW(e) {
    let { token: t, avatarSize: l, iconSize: r } = e,
        s = t.getFullMatch(),
        a = t.getData("channelIds") ?? [],
        i = (0, o.bG)([f.A], () => f.A.getChannel(a[0]));
    if (null == i) return (0, n.jsx)(ek, { text: s, className: er.Mj });
    let c = (0, S.E3)(i);
    return (0, n.jsxs)("div", {
        className: j()(er.Mj, er.JG),
        children: [
            (0, n.jsx)(em.A, { channel: i, avatarSize: l, iconClassName: er.Wh, iconSize: r }),
            (0, n.jsx)(q.E, { variant: "body-sm/semibold", color: "text-strong", children: c }),
        ],
    });
}
function ew(e) {
    let { text: t, className: l, size: r } = e,
        s = (0, ex.KD)(t);
    return null != s ? (0, n.jsx)(s, { size: r, color: "currentColor", className: l }) : null;
}
function eH(e) {
    let { text: t, className: l, size: r } = e,
        s = (0, ex.Ht)(t);
    return null != s ? (0, n.jsx)(s, { size: r, color: "currentColor", className: l }) : null;
}
l(163839);
var eD = (((r = {}).ROW = "row"), (r.GROUP = "group"), r);
l(667532);
var eQ = l(506774),
    ez = l(73153);
let eG = eI.nC,
    e$ = !1,
    eq = {};
class eU extends o.Ay.Store {
    static displayName = eI.yQ;
    initialize() {
        var e;
        let t = eQ.w.get(eG);
        (t?.history != null &&
            (Object.keys((e = t.history)).forEach((t) => {
                (Array.isArray(e[t]) && (e[t] = e[t].filter((e) => "string" == typeof e && "" !== e.trim())),
                    (Array.isArray(e[t]) && 0 !== e[t].length) || delete e[t]);
            }),
            (eq = e)),
            (e$ = !!eQ.w.get("tokenized")));
    }
    isTokenized() {
        return e$;
    }
    getHistory(e) {
        return eq[e];
    }
}
let eB = new eU(ez.h, {
    SEARCH_HISTORY_WEB_CLEAR_ITEMS: function (e) {
        let { id: t } = e;
        (delete eq[t], eQ.w.set(eI.nC, { history: eq }));
    },
    SEARCH_HISTORY_WEB_REMOVE_ITEM: function (e) {
        let { id: t, query: l } = e;
        null != eq[t] && ((eq[t] = eq[t].filter((e) => e !== l)), eQ.w.set(eI.nC, { history: eq }));
    },
    SEARCH_HISTORY_WEB_ADD_ITEM: function (e) {
        let { id: t, query: l } = e;
        if ("string" != typeof l || "" === (l = l.trim())) return;
        let r = (eq[t] = eq[t] ?? []),
            n = r.indexOf(l);
        (-1 !== n
            ? (r.splice(n, 1), r.unshift(l))
            : null != r[0] && "" !== r[0] && l.startsWith(r[0])
              ? (r[0] = l)
              : r.unshift(l),
            r.length > 5 && r.splice(5, r.length),
            eQ.w.set(eI.nC, { history: eq }));
    },
    LOGOUT: function () {
        (eQ.w.remove(eI.nC), (eq = {}));
    },
});
var eY = l(588975),
    eK = l(674142);
let eZ = [];
var eV = l(948914);
let eX = D()("2015-05-15").local();
function eJ(e) {
    let { items: t, navId: l, selectedIndex: r } = e,
        s = 0;
    return (0, n.jsx)(n.Fragment, {
        children: t.map((e) => {
            switch (e.type) {
                case eD.ROW:
                    let { icon: t, label: a, onSelect: i } = e.data,
                        o = s;
                    return (
                        (s += 1),
                        (0, n.jsx)(
                            eR,
                            { icon: t, label: a, onSelect: i, navId: l, index: o, selected: r === o },
                            `${e.type}-${o}`,
                        )
                    );
                case eD.GROUP:
                    let { rows: c, title: u } = e.data,
                        d = s;
                    return (
                        (s += c.length),
                        (0, n.jsx)(
                            eN,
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
function e0(e) {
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
                    searchQuerySource: eI.Q_.SEARCH_POPOUT,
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
                        a = (0, eK.o)(l);
                    return s.useMemo(() => {
                        let e = [
                            {
                                type: eS.LWr.FILTER_FROM,
                                isEligible: a.has(eS.LWr.FILTER_FROM),
                                icon: ec.UserIcon,
                                label: ey.intl.string(ey.t.ktr6z5),
                            },
                            {
                                type: eS.LWr.FILTER_IN,
                                isEligible: a.has(eS.LWr.FILTER_IN),
                                icon: eo.TextIcon,
                                label: ey.intl.string(ey.t.VMjDvS),
                            },
                            {
                                type: eS.LWr.FILTER_HAS,
                                isEligible: a.has(eS.LWr.FILTER_HAS),
                                icon: eY.AttachmentIcon,
                                label: ey.intl.string(ey.t.IhIpc7),
                            },
                            {
                                type: eS.LWr.FILTER_MENTIONS,
                                isEligible: a.has(eS.LWr.FILTER_MENTIONS),
                                icon: eu.AtIcon,
                                label: ey.intl.string(ey.t.fpKv9Y),
                            },
                        ];
                        return e
                            .filter((e) => e.isEligible)
                            .map((s) => {
                                let { icon: a, label: i, type: o } = s;
                                return eA(eD.ROW, {
                                    icon: (0, n.jsx)(a, { size: "sm", color: "currentColor", className: er.Fx }),
                                    label: (0, n.jsx)(eT, { label: i }),
                                    sublabel: (0, n.jsx)(ej, { searchTokenType: o }),
                                    onSelect: function (n) {
                                        let { selectedIndex: s, searchAutocompleteSelectAction: a } = n,
                                            i = P.Ay[o]?.key ?? "",
                                            c = (0, S.bS)(l);
                                        ((0, R.kc)({
                                            searchContext: l,
                                            searchQuery: w.A.getSearchResultsQuery(c),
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
                h = (0, K.fu)((0, S.mt)(l), "guild_suggestions"),
                f = s.useMemo(
                    () => (h && c.type === eS.o$q.EMPTY && "" === t.query.trim() ? (0, X.W)(l, "") : null),
                    [h, c.type, t.query, l],
                ),
                { suggestedSearches: g, isLoadingSuggestedSearches: x } = (0, V.H)(f, { source: "guild_suggestions" });
            (s.useLayoutEffect(() => {
                null != f && (0, Z.E)(f, A.A);
            }, [f]),
                s.useEffect(() => {
                    if (null == f || 0 === g.length) return;
                    let e = !0,
                        t = { smartSearchQuery: f, suggestedSearches: g, suggestionSource: "search_dropdown" };
                    function l() {
                        e && Y.A.trackSuggestedSearchesShownDeduped(t, A.A);
                    }
                    return (
                        null == A.A.getSessionId(f.searchContext) ? A.A.enqueueEvent(f.searchContext, l) : l(),
                        () => {
                            e = !1;
                        }
                    );
                }, [f, g]));
            let p = (0, o.yK)([J.A, m.Ay, eB], () => {
                if (J.A.hidePersonalInformation) return eZ;
                let e = (0, S.Jl)(l, m.Ay);
                if (null == e) return eZ;
                let t = eB.getHistory(e);
                if (null == t) return eZ;
                let r = new Set(),
                    n = [];
                return (
                    t.forEach((e) => {
                        let t = l.type === eS.I4_.CHANNEL ? (0, S.EH)(e) : e;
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
                    x = f === eS.LWr.FILTER_IN && null != g && g.id === m.Ay.getChannelId(),
                    p = (0, S.bS)(l);
                (0, R.kc)({
                    searchContext: l,
                    searchQuery: w.A.getSearchResultsQuery(p),
                    searchQueryString: b.A.getSearchInputText(l),
                    searchTokenType: f,
                    searchAutocompleteGroup: a,
                    searchAutocompleteMode: c,
                    searchAutocompleteResultIndex: r,
                    searchAutocompleteTotalResults: t,
                    isSearchFilterPrefix: i === eS.o$q.EMPTY,
                    isSearchFilterAnswer: i === eS.o$q.FILTER,
                    isSearchFilterComplete: i === eS.o$q.FILTER_ALL,
                    isInFilterForSelectedChannel: x,
                    searchAutocompleteSelectAction: n,
                });
            }
            let E = s.useCallback(
                    (e) => {
                        let { hasOtherSearchFiltersVisible: t } = e,
                            r = t ? ey.intl.string(ey.t.diOL4i) : ey.intl.string(ey.t["M1tf+7"]);
                        return eA(eD.ROW, {
                            icon: (0, n.jsx)($.FiltersHorizontalIcon, {
                                size: "custom",
                                color: "currentColor",
                                width: 20,
                                height: 20,
                                className: er.Fx,
                            }),
                            label: (0, n.jsx)(eT, { label: r }),
                            sublabel: t
                                ? (0, n.jsx)(q.E, {
                                      variant: "body-sm/medium",
                                      color: "text-muted",
                                      children: ey.intl.string(ey.t["1axf1T"]),
                                  })
                                : void 0,
                            onSelect: () => b.A.openSearchFiltersModal(l),
                        });
                    },
                    [l],
                ),
                I = (0,
                {
                    [eS.o$q.EMPTY]: () => {
                        let e = [];
                        if (null != r && (0, ee.HM)(l) && l.type === eS.I4_.DMS) {
                            let t = eC(r),
                                s = eA(eD.ROW, {
                                    icon: (0, n.jsx)(U.MagnifyingGlassIcon, {
                                        size: "sm",
                                        color: "currentColor",
                                        className: er.Fx,
                                    }),
                                    label: (0, n.jsx)(eT, {
                                        label: ey.intl.format(ey.t["VGEH/0"], { channelName: t }),
                                        className: er.YL,
                                    }),
                                    onSelect: (e) => {
                                        let { searchAutocompleteSelectAction: t } = e;
                                        return (function (e) {
                                            let { selectedChannel: t, searchAutocompleteSelectAction: r } = e;
                                            (0, R.rE)({ searchContext: l, searchAutocompleteSelectAction: r });
                                            let n = eS.LWr.FILTER_IN,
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
                            (e.push(eA(eD.GROUP, { rows: s, title: ey.intl.string(ey.t.UdhTtk) })),
                            null != f && (g.length > 0 || x))
                        ) {
                            let t = g.map((e, t) => {
                                var l;
                                return eA(eD.ROW, {
                                    ...((l = e.suggestedSearchText),
                                    {
                                        icon: (0, n.jsx)(U.MagnifyingGlassIcon, {
                                            size: "sm",
                                            color: "currentColor",
                                            className: er.Fx,
                                        }),
                                        label: (0, n.jsx)(el.b, { variant: "body-sm/medium", children: l }),
                                    }),
                                    ariaLabel: ey.intl.formatToPlainString(ey.t.WoiGrV, {
                                        suggestion: e.suggestedSearchText,
                                    }),
                                    resultText: e.suggestedSearchText,
                                    selectionId: `suggestion:${e.suggestionId}`,
                                    onSelect: () => {
                                        (Y.A.trackSuggestedSearchStarted(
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
                                            (0, Z.A)(f, A.A, 3));
                                    },
                                });
                            });
                            e.push(
                                eA(eD.GROUP, {
                                    rows: t,
                                    title: ey.intl.string(ey.t.HbJ7eD),
                                    isLoading: x && 0 === g.length,
                                    isSuggested: !0,
                                }),
                            );
                        }
                        if (p.length > 0) {
                            let t = p.map((e, t) => {
                                    let { label: r, ariaLabel: s } = eM({
                                        value: e,
                                        avatarSize: B._3.SIZE_16,
                                        iconSize: "xs",
                                    });
                                    return eA(eD.ROW, {
                                        icon: (0, n.jsx)(U.MagnifyingGlassIcon, {
                                            size: "sm",
                                            color: "currentColor",
                                            className: er.Fx,
                                        }),
                                        label: r,
                                        ariaLabel: ey.intl.formatToPlainString(ey.t.WoiGrV, { suggestion: s }),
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
                                r = eA(eD.GROUP, {
                                    rows: t,
                                    trailingIcon: (0, n.jsx)(eL, { searchContext: l }),
                                    title: eE(eS.x2k.HISTORY),
                                });
                            e.push(r);
                        }
                        return e;
                    },
                    [eS.o$q.FILTER_ALL]: () => {
                        let e = [];
                        if ("" !== t.query.trim()) {
                            let { label: l } = eM({ value: t.query, avatarSize: B._3.SIZE_16, iconSize: "xs" }),
                                r = eA(eD.ROW, {
                                    icon: (0, n.jsx)(U.MagnifyingGlassIcon, {
                                        size: "sm",
                                        color: "currentColor",
                                        className: er.Fx,
                                    }),
                                    label: (0, n.jsx)(eT, {
                                        label: ey.intl.format(ey.t.rCnaoo, { value: l }),
                                        className: er.YL,
                                    }),
                                    ariaLabel: ey.intl.formatToPlainString(ey.t.rCnaoo, { value: t.query }),
                                    onSelect: () =>
                                        (function (e) {
                                            let { searchEverywhere: t } = e;
                                            k._.dispatch(eS.jej.PERFORM_SEARCH, {
                                                searchEverywhere: t,
                                                searchQuerySource: eI.Q_.SEARCH_POPOUT,
                                            });
                                        })({ searchEverywhere: !1 }),
                                });
                            e.push(r);
                        }
                        let { autocompleteCount: l, autocompleteGroups: r } = u({
                            getAutocompleteRowItem: (e) => {
                                let { result: t, modeType: r, group: s } = e,
                                    i = eb({ modeType: r, result: t, group: s }),
                                    o = (function (e) {
                                        let { result: t, group: l } = e;
                                        switch (l) {
                                            case eS.x2k.HISTORY:
                                                return (0, n.jsx)(U.MagnifyingGlassIcon, {
                                                    size: "sm",
                                                    color: "currentColor",
                                                    className: er.Fx,
                                                });
                                            case eS.LWr.FILTER_IN:
                                                return (0, n.jsx)(eo.TextIcon, {
                                                    size: "sm",
                                                    color: "currentColor",
                                                    className: er.Fx,
                                                });
                                            case eS.LWr.FILTER_FROM:
                                                return (0, n.jsx)(ec.UserIcon, {
                                                    size: "sm",
                                                    color: "currentColor",
                                                    className: er.Fx,
                                                });
                                            case eS.LWr.FILTER_MENTIONS:
                                                return (0, n.jsx)(eu.AtIcon, {
                                                    size: "sm",
                                                    color: "currentColor",
                                                    className: er.Fx,
                                                });
                                            case eS.LWr.FILTER_HAS:
                                                return (0, n.jsx)(ew, { text: t.text, size: "sm", className: er.Fx });
                                            default:
                                                return null;
                                        }
                                    })({ result: t, group: s }),
                                    { label: c, ariaLabel: u } = (function (e) {
                                        let { channel: t, user: l, text: r } = e;
                                        return null != t
                                            ? {
                                                  label: (0, n.jsxs)("div", {
                                                      className: er.YL,
                                                      children: [
                                                          (0, n.jsx)(q.E, {
                                                              variant: "body-sm/medium",
                                                              color: "text-strong",
                                                              children: P.Ay[eS.LWr.FILTER_IN].key ?? "",
                                                          }),
                                                          eC(t),
                                                      ],
                                                  }),
                                                  ariaLabel: (0, S.E3)(t),
                                              }
                                            : null != l
                                              ? {
                                                    label: (0, n.jsxs)("div", {
                                                        className: er.YL,
                                                        children: [
                                                            (0, n.jsx)(eF, { size: B._3.SIZE_16, user: l }),
                                                            (0, n.jsx)(eO, { user: l }),
                                                        ],
                                                    }),
                                                    ariaLabel: l.username,
                                                }
                                              : { label: (0, n.jsx)(eT, { label: r }), ariaLabel: r };
                                    })(t),
                                    d =
                                        s === eS.LWr.FILTER_FROM || s === eS.LWr.FILTER_MENTIONS
                                            ? (0, n.jsx)(ej, { searchTokenType: s, answer: t.user?.username })
                                            : void 0;
                                return eA(eD.ROW, {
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
                                    r = eE(t);
                                return eA(eD.GROUP, { rows: l, title: r });
                            },
                        });
                        if (0 === l) {
                            let t = E({ hasOtherSearchFiltersVisible: !0 }),
                                l = [...d, t];
                            e.push(eA(eD.GROUP, { rows: l, title: ey.intl.string(ey.t.UdhTtk) }));
                        } else {
                            let t = E({ hasOtherSearchFiltersVisible: !1 });
                            e.push(t);
                        }
                        return (l > 0 && e.push(...r), e);
                    },
                    [eS.o$q.FILTER]: () => {
                        let { autocompleteCount: e, autocompleteGroups: t } = u({
                            getAutocompleteRowItem: (t) => {
                                let { result: l, modeType: r, group: s } = t,
                                    i = eb({ modeType: r, result: l, group: s }),
                                    o = (function (e) {
                                        let { result: t, group: l } = e,
                                            { channel: r, user: s } = t;
                                        return null != r
                                            ? (0, n.jsx)(em.A, {
                                                  channel: r,
                                                  avatarSize: B._3.SIZE_20,
                                                  iconClassName: er.Fx,
                                                  iconSize: "refresh_sm",
                                              })
                                            : null != s
                                              ? (0, n.jsx)(eF, { size: B._3.SIZE_20, user: s, className: er.Fx })
                                              : l === eS.LWr.FILTER_HAS
                                                ? (0, n.jsx)(ew, { size: "sm", text: t.text, className: er.Fx })
                                                : l === eS.LWr.FILTER_AUTHOR_TYPE
                                                  ? (0, n.jsx)(eH, { size: "sm", text: t.text, className: er.Fx })
                                                  : null;
                                    })({ result: l, group: s }),
                                    { label: c, ariaLabel: u } = (function (e) {
                                        let { channel: t, user: l, text: r } = e;
                                        if (null != t) {
                                            let e = (0, S.E3)(t);
                                            return {
                                                label: (0, n.jsx)(q.E, {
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
                                                      className: er.YL,
                                                      children: [
                                                          (0, n.jsx)(eO, { user: l }),
                                                          (0, n.jsx)(q.E, {
                                                              variant: "body-sm/medium",
                                                              color: "text-subtle",
                                                              children: l.username,
                                                          }),
                                                      ],
                                                  }),
                                                  ariaLabel: l.username,
                                              }
                                            : { label: (0, n.jsx)(eT, { label: r }), ariaLabel: r };
                                    })(l);
                                return eA(eD.ROW, {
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
                                    r = eE(t);
                                return eA(eD.GROUP, { rows: l, title: r });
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
                                case eD.ROW:
                                    e.push(t);
                                    break;
                                case eD.GROUP:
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
        if (s !== l) s === eS.o$q.FILTER ? h(0) : h(-1);
        else if (s === eS.o$q.FILTER && r.query !== n && x.length > 0) h(0);
        else if (s === eS.o$q.FILTER && 0 === e.length && x.length > 0) h(0);
        else if (t >= 0 && (t === u || e.length !== x.length)) {
            let l = e[t],
                r = l?.data.selectionId ?? l?.data.resultText;
            if (null != r) {
                let e = x.findIndex((e) => (e.data.selectionId ?? e.data.resultText) === r);
                -1 !== e ? h(e) : s === eS.o$q.EMPTY ? h(-1) : t >= x.length && h(Math.max(0, x.length - 1));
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
                ((I.current = e), v.O.announce(ey.intl.formatToPlainString(ey.t.ZGVL3g, { count: e }), "polite"));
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
        (0, n.jsx)(Q.d_, {
            onMouseDown: function (e) {
                (e.stopPropagation(), e.preventDefault());
            },
            role: "listbox",
            id: l,
            tabIndex: -1,
            "aria-activedescendant": `${l}-${u}`,
            className: g.length > 0 ? eV.kL : void 0,
            children: (0, n.jsx)(eJ, { items: g, navId: l, selectedIndex: u }),
        })
    );
}
function e1(e) {
    let { navId: t, resultsState: l, searchContext: r, ref: a } = e;
    return (
        s.useImperativeHandle(a, () => ({
            selectedIndex: -1,
            focusNextOption: () => {},
            focusPreviousOption: () => {},
            selectOption: () => {},
        })),
        (0, n.jsx)(Q.d_, {
            onMouseDown: function (e) {
                (e.stopPropagation(), e.preventDefault());
            },
            role: "listbox",
            id: t,
            tabIndex: -1,
            "aria-activedescendant": `${t}--1`,
            className: j()(eV.kL, eV.Wl),
            children: (0, n.jsx)(z.CalendarPicker, {
                onSelect: function (e) {
                    let t = (0, S.bS)(r);
                    ((0, R.kc)({
                        searchContext: r,
                        searchQuery: w.A.getSearchResultsQuery(t),
                        searchQueryString: b.A.getSearchInputText(r),
                        searchTokenType: l.mode.filter,
                        searchAutocompleteGroup: eS.x2k.DATES,
                        searchAutocompleteMode: l.mode,
                        isSearchFilterPrefix: !1,
                        isSearchFilterAnswer: !0,
                        isSearchFilterComplete: !1,
                        searchAutocompleteSelectAction: eI.oi.CLICK,
                    }),
                        b.A.setSearchQuery({
                            query: e.format(eS.ump) + " ",
                            performSearch: !0,
                            replace: !1,
                            resultsState: l,
                            searchQuerySource: eI.Q_.SEARCH_POPOUT,
                        }));
                },
                maxDate: D()().local(),
                minDate: eX,
                calendarClassName: eV.BJ,
            }),
        })
    );
}
let e5 = function (e) {
    let { searchContext: t, navId: l, onSelectedIndexChanged: r, ref: s } = e,
        [a, i] = (0, o.yK)([G.A, m.Ay, f.A], () => {
            let e = G.A.getState(t),
                l = m.Ay.getChannelId();
            return [e, f.A.getChannel(l)];
        });
    return (0, S.av)(a.mode.filter)
        ? (0, n.jsx)(e1, { navId: l, resultsState: a, searchContext: t })
        : (0, n.jsx)(e0, {
              ref: s,
              searchContext: t,
              navId: l,
              onSelectedIndexChanged: r,
              resultsState: a,
              selectedChannel: i,
          });
};
var e6 = l(798549);
let e7 = "searchToken";
function e2(e) {
    let { attributes: t, children: l, leaf: r } = e,
        s = r[e7];
    return s === P.v1.FILTER
        ? (0, n.jsx)("span", { ...t, className: e6.nM, children: l })
        : s === P.v1.ANSWER
          ? (0, n.jsx)("span", { ...t, className: e6.pB, children: l })
          : (0, n.jsx)("span", { ...t, children: l });
}
l(76497);
var e9 = l(935675),
    e3 = l(372492);
let e8 = (0, M.Ld)();
function e4(e, t) {
    return { path: [0, 0], offset: Math.min(Math.max(t, 0), C.bP.string(e).length) };
}
function te(e) {
    return w.A.getQueryText(e) ?? "";
}
function tt(e, t) {
    let { selection: l } = e;
    if (null == l || !C.Q6.isCollapsed(l)) return !1;
    let r = C.Q6.start(l).offset;
    for (let l of (0, S._o)(C.bP.string(e))) {
        let n = P.Ay[l.type];
        if (null != n && !0 !== n.mutable && (t ? r >= l.start && r < l.end : r > l.start && r <= l.end))
            return (C.gB.delete(e, { at: { anchor: e4(e, l.start), focus: e4(e, l.end) } }), !0);
    }
    return !1;
}
let tl = { whiteSpace: "pre", wordWrap: "normal" };
function tr(e) {
    let [t, l] = e,
        r = [];
    if (!C.EY.isText(t) || 0 === t.text.length) return r;
    for (let e of (0, S._o)(t.text)) {
        let t = P.Ay[e.type];
        null != t &&
            r.push({ anchor: { path: l, offset: e.start }, focus: { path: l, offset: e.end }, [e7]: t.componentType });
    }
    return r;
}
function tn(e) {
    return (0, n.jsx)(e2, { ...e });
}
function ts(e) {
    let { children: t, attributes: l } = e;
    return (0, n.jsx)("span", { ...l, style: { ...l.style, opacity: 1 }, children: t });
}
let ta = s.memo(function (e) {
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
            className: e3.E,
            style: tl,
            placeholder: r,
            decorate: tr,
            renderLeaf: tn,
            renderPlaceholder: ts,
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
function ti(e) {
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
        h = te(d),
        [g] = s.useState(() => {
            let e = (function (e) {
                let { insertText: t, deleteBackward: l, deleteForward: r } = e;
                return (
                    (e.insertBreak = () => {}),
                    (e.deleteBackward = (t) => {
                        tt(e, !1) || l(t);
                    }),
                    (e.deleteForward = (t) => {
                        tt(e, !0) || r(t);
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
        H = s.useRef(null),
        D = s.useRef(null),
        Q = s.useRef(null),
        z = s.useRef(!0);
    s.useEffect(
        () => () => {
            z.current = !1;
        },
        [],
    );
    let G = s.useRef(!1),
        $ = s.useCallback(() => C.bP.string(g), [g]),
        q = s.useCallback(() => {
            Promise.resolve().then(() => {
                (null == g.selection && C.gB.select(g, C.KE.end(g, [])), L.rL.focus(g));
            });
        }, [g]),
        U = s.useCallback(() => {
            Promise.resolve().then(() => L.rL.blur(g));
        }, [g]),
        B = s.useCallback(() => {
            b.A.cleanUpSearchState(l);
        }, [l]),
        Y = s.useCallback(
            (e) => {
                if (!z.current) return;
                let t = e?.relatedTarget,
                    r = document.getElementById(e8);
                (null != t && null != r && r.contains(t)) ||
                    (A.A.setFocused(l, !1),
                    I(!1),
                    L.rL.toDOMNode(g, g).removeAttribute("aria-activedescendant"),
                    0 === $().length && 0 === te(d).length && B());
            },
            [B, d, g, $, l],
        ),
        K = s.useCallback(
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
        Z = s.useCallback(
            (e) => {
                if (r) return !1;
                let { queryString: t, searchEverywhere: l, searchQuerySource: n } = e ?? {};
                (null == t || "" === t) && (t = $());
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
                        searchQuerySource: n ?? eI.Q_.SEARCH_TEXT_INPUT,
                    }),
                    v.O.announce(ey.intl.string(ey.t.pKCxWP)),
                    Y(),
                    !0)
                );
            },
            [$, Y, r, c],
        ),
        V = s.useCallback(() => {
            if (!z.current) return;
            !G.current && L.rL.isFocused(g) && I(!0);
            let e = $();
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
        }, [g, $, l]),
        X = s.useCallback(() => {
            !0 !== Q.current?.selectOption({ searchAutocompleteSelectAction: eI.oi.KEY_PRESS }) &&
                Z({ searchQuerySource: eI.Q_.SEARCH_TEXT_INPUT });
        }, [Z]),
        J = s.useCallback(
            (e) => {
                switch (e.key) {
                    case "Enter":
                        (e.preventDefault(), X());
                        return;
                    case "Escape":
                        (e.preventDefault(), e.stopPropagation(), 0 === $().length ? U() : (K(""), I(!0)));
                        return;
                    case "ArrowUp":
                        (e.preventDefault(), e.stopPropagation(), Q.current?.focusPreviousOption());
                        return;
                    case "ArrowDown":
                        (e.preventDefault(), e.stopPropagation(), Q.current?.focusNextOption());
                        return;
                    case "Tab":
                        if (i) return;
                        (e.stopPropagation(), (0, O.uS)());
                        return;
                }
            },
            [U, $, X, i, K],
        ),
        ee = s.useCallback(
            (e) => {
                let { query: t, anchor: l, focus: r, performSearch: n, replace: s, searchQuerySource: a } = e,
                    i = $();
                (" " !== t.charAt(t.length - 1) && (t += " "),
                    null != l && 0 !== l && " " !== i.charAt(l - 1) && " " !== t.charAt(0) && (t = " " + t),
                    (t = t.replace(/\n/g, "")),
                    (G.current = !0));
                try {
                    (!0 !== n && L.rL.focus(g),
                        !0 === s
                            ? K(t)
                            : null != l
                              ? (C.gB.select(g, { anchor: e4(g, l), focus: e4(g, r ?? l) }),
                                C.gB.insertText(g, t.slice(0, 512)))
                              : C.gB.insertText(g, t),
                        !0 !== n && I(!0),
                        !0 === n && Z({ queryString: $(), searchQuerySource: a }));
                } finally {
                    Promise.resolve().then(() => {
                        G.current = !1;
                    });
                }
            },
            [g, $, K, Z],
        ),
        et = s.useCallback(
            (e) => {
                let { prefillCurrentChannel: t } = e;
                if (!0 !== t) return void q();
                let r = f.A.getChannel(m.Ay.getChannelId()),
                    n = null != r ? (0, S.Rt)(r) : null;
                null == r || (r.isPrivate() && l.type !== eS.I4_.DMS) || r.isObfuscated() || null == n
                    ? q()
                    : ((0, R.Tf)({ searchContext: l }),
                      Promise.resolve().then(() => {
                          (L.rL.focus(g),
                              ee({
                                  query: P.Ay[eS.LWr.FILTER_IN].key + `${n} `,
                                  replace: !0,
                                  searchQuerySource: eI.Q_.SEARCH_TEXT_INPUT,
                              }));
                      }));
            },
            [g, q, ee, l],
        );
    s.useEffect(() => {
        (0, S.Pe)();
    }, [l]);
    let el = (0, o.bG)([w.A], () => w.A.getQueryText(d) ?? "");
    (s.useEffect(() => {
        C.bP.string(g) !== el && K(el);
    }, [el, g, K]),
        s.useEffect(() => {
            let { selection: e } = g;
            if (null == e) return;
            let t = C.bP.string(g).length;
            (C.Q6.start(e).offset > t || C.Q6.end(e).offset > t) && C.gB.deselect(g);
        }, [d, g]));
    let er = (0, o.bG)([w.A], () => w.A.getIsSearchTokensInitialized());
    (s.useEffect(() => {
        er && g.onChange();
    }, [g, er]),
        s.useEffect(() => {
            (k._.subscribe(eS.jej.PERFORM_SEARCH, Z),
                k._.subscribe(eS.jej.SET_SEARCH_QUERY, ee),
                k._.subscribe(eS.jej.FOCUS_SEARCH, et));
            let e = (0, W.a)();
            return (
                null != e && et(e),
                () => {
                    (k._.unsubscribe(eS.jej.PERFORM_SEARCH, Z),
                        k._.unsubscribe(eS.jej.SET_SEARCH_QUERY, ee),
                        k._.unsubscribe(eS.jej.FOCUS_SEARCH, et));
                }
            );
        }, [et, ee, Z]));
    let en = s.useCallback(
            (e) => {
                if ((e.preventDefault(), e.stopPropagation(), 0 === $().length)) return void q();
                let t = L.rL.isFocused(g);
                (K(""),
                    L.rL.toDOMNode(g, g).removeAttribute("aria-activedescendant"),
                    (0, R.iK)({ searchContext: l }),
                    B(),
                    t ? q() : U());
            },
            [U, B, g, q, $, K, l],
        ),
        es = s.useCallback(
            (e) => {
                let t = L.rL.toDOMNode(g, g);
                null != e && e >= 0
                    ? t.setAttribute("aria-activedescendant", `${e8}-${e}`)
                    : t.removeAttribute("aria-activedescendant");
            },
            [g],
        ),
        ea = s.useCallback(
            (e) => {
                let t = e.relatedTarget;
                if (null != t) {
                    let e = document.getElementById(e8);
                    if ((null != e && e.contains(t)) || (null != D.current && D.current.contains(t))) return;
                }
                Y();
            },
            [Y],
        ),
        ei = s.useCallback(
            () =>
                (0, n.jsx)("div", {
                    onBlur: ea,
                    children: (0, n.jsx)(e5, { ref: Q, searchContext: l, navId: e8, onSelectedIndexChanged: es }),
                }),
            [ea, es, l],
        ),
        eo = s.useCallback(() => {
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
                v.O.announce(ey.intl.string(ey.t["5h0QOP"])));
        }, [g, l]),
        ec = u ?? ey.intl.string(ey.t["5h0QOP"]);
    return (0, n.jsx)(_.Y, {
        targetElementRef: H,
        renderPopout: ei,
        position: "bottom",
        animation: _.Y.Animation.NONE,
        shouldShow: y,
        onRequestClose: () => Y(),
        autoInvert: !1,
        children: (e, r) => {
            let { isShown: s } = r;
            return (0, n.jsx)("div", {
                className: t,
                ref: H,
                children: (0, n.jsx)("div", {
                    className: j()(e9.$P, { [e9.ho]: T || y, [e9.in]: y }),
                    children: (0, n.jsx)(N.vN, {
                        ringTarget: D,
                        children: (0, n.jsxs)(
                            "div",
                            {
                                className: j()(e9.ON, e3.O),
                                ref: D,
                                children: [
                                    (0, n.jsx)(ta, {
                                        editor: g,
                                        initialValue: p,
                                        placeholder: ec,
                                        navId: e8,
                                        isShown: s,
                                        onChange: V,
                                        onKeyDown: J,
                                        onFocus: eo,
                                        onBlur: Y,
                                    }),
                                    (0, n.jsx)(F.B, {
                                        onClear: en,
                                        hasContent: T || a,
                                        className: e9.Kk,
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
var to = l(921242);
let tc = i()(b.A.fetchMessages, 500);
function tu(e) {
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
            return h.Ay.getSection(e, t?.isDM()) === eS.YvQ.SEARCH;
        });
    s.useEffect(() => {
        A.A.setSidebarOpen(t, T);
    }, [t, T]);
    let j = (0, c.Ry)(to.b);
    s.useEffect(() => {
        A.A.setFiltersModalOpen(t, j);
    }, [t, j]);
    let C = s.useCallback(
            (e) => {
                let { queryString: l, query: r, searchEverywhere: n, searchQuerySource: s } = e;
                (A.A.refreshQueryId(t),
                    (0, R.fd)({ searchContext: t, query: r, queryString: l, searchQuerySource: s }),
                    E.A.updateSearchMode(t, eS.BBH.NEWEST),
                    tc({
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
                    : t.type === eS.I4_.DMS
                      ? ey.intl.string(ey.t.m7OrlR)
                      : null != L
                        ? ey.intl.formatToPlainString(ey.t.LDZtFO, { name: L })
                        : ey.intl.string(ey.t["5h0QOP"]),
            [t.type, L, r],
        );
    return (0, n.jsx)(ti, {
        className: l,
        searchContext: t,
        isSearching: b,
        hasResults: I,
        keyboardModeEnabled: i,
        onSearch: C,
        placeholder: v,
    });
}
function td(e) {
    let { className: t, guildId: l, channelId: r } = e,
        s = (0, I.J)({ guildId: l, channelId: r });
    return null == s ? null : (0, n.jsx)(tu, { className: t, searchContext: s });
}
