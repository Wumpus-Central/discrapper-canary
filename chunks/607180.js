var i = n(582128),
    r = n(115560),
    a = n(149468),
    s = n(698279),
    l = n(652215);
let o = { section: l.JJy.EXPRESSION_PICKER },
    d = { section: l.JJy.EMOJI_PICKER_POPOUT },
    u = null;
function c(e) {
    let { location: t, locationObject: n } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
    return (u = {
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
    null != u && ((u.didSearch = !0), (u.searchOriginTab ??= u.tab));
}
function E() {
    if (null == u) return;
    let e = u;
    u = null;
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
            (i.useEffect(() => (c(a.current ?? s.kx.EMOJI, { location: l.current }), E), []),
                i.useEffect(() => {
                    null != t && null != u && ((u.tab = t), u.tabsVisited.add(t));
                }, [t]));
            let o = i.useRef(!1);
            i.useEffect(() => {
                if (!o.current) {
                    o.current = !0;
                    return;
                }
                n ? _() : null != u && (u.searchOriginTab = null);
            }, [n]);
        },
        Kh: function () {
            null != u && ((u.numSelections += 1), (u.lastSelectionAt = Date.now()));
        },
        OC: d,
        S6: _,
        U4: c,
        il: E,
        nC: function () {
            return null == u
                ? {}
                : {
                      search_session_id: u.id,
                      ...(null != u.searchOriginTab && { search_origin_tab: u.searchOriginTab }),
                  };
        },
        nZ: o,
        v9: function () {
            return null == u ? {} : { search_session_id: u.id };
        },
        zl: function (e) {
            null != u && null == u.closeReason && (u.closeReason = e);
        },
    },
);
