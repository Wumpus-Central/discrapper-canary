var i = n(582128),
    r = n(115560),
    a = n(149468),
    s = n(698279),
    l = n(652215);
let o = { section: l.JJy.EXPRESSION_PICKER },
    d = { section: l.JJy.EMOJI_PICKER_POPOUT },
    c = null;
function u(e) {
    let { location: t, locationObject: n } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
    return (c = {
        id: (0, r.A)(),
        openedAt: Date.now(),
        openedTab: e,
        tab: e,
        tabsVisited: new Set([e]),
        didSearch: !1,
        searchOriginTab: null,
        numSelections: 0,
        lastSelectionAt: null,
        closeReason: null,
        location: t,
        locationObject: n,
    }).id;
}
function _() {
    null != c && ((c.didSearch = !0), (c.searchOriginTab ??= c.tab));
}
function E() {
    if (null == c) return;
    let e = c;
    c = null;
    let t = Date.now();
    a.Ay.trackWithMetadata(l.HAw.EXPRESSION_PICKER_CLOSED, {
        location: e.location,
        close_reason:
            null != e.closeReason
                ? e.closeReason
                : null != e.lastSelectionAt && t - e.lastSelectionAt <= 1e3
                  ? "select"
                  : "other",
        duration_ms: t - e.openedAt,
        num_selections: e.numSelections,
        tabs_visited: e.tabsVisited.size,
        did_search: e.didSearch,
        opened_tab: e.openedTab,
        tab: e.tab,
        ...(null != e.locationObject && { location_object: e.locationObject }),
    });
}
n.d(
    t,
    {},
    {
        Ib: function (e) {
            let { tab: t, hasSearchQuery: n, location: r } = e,
                a = i.useRef(t),
                l = i.useRef(r);
            (i.useEffect(() => (u(a.current ?? s.kx.EMOJI, { location: l.current }), E), []),
                i.useEffect(() => {
                    null != t && null != c && ((c.tab = t), c.tabsVisited.add(t));
                }, [t]));
            let o = i.useRef(!1);
            i.useEffect(() => {
                if (!o.current) {
                    o.current = !0;
                    return;
                }
                n ? _() : null != c && (c.searchOriginTab = null);
            }, [n]);
        },
        Kh: function () {
            null != c && ((c.numSelections += 1), (c.lastSelectionAt = Date.now()));
        },
        OC: d,
        S6: _,
        U4: u,
        il: E,
        nC: function () {
            return null == c
                ? {}
                : {
                      search_session_id: c.id,
                      ...(null != c.searchOriginTab && { search_origin_tab: c.searchOriginTab }),
                  };
        },
        nZ: o,
        v9: function () {
            return null == c ? {} : { search_session_id: c.id };
        },
        zl: function (e) {
            null != c && null == c.closeReason && (c.closeReason = e);
        },
    },
);
