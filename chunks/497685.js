var n = r(435558),
    i = r.n(n),
    l = r(115560),
    o = r(620632),
    a = r(803805),
    s = r(73153),
    u = r(149468),
    c = r(607180),
    f = r(771177);
r(336807);
var d = r(679164),
    g = r(773669),
    I = r(594061),
    _ = r(821102),
    h = r(129230),
    E = r(11187),
    m = r(998218),
    p = r(157559),
    S = r(652215),
    y = r(355097),
    R = r(146587);
let G = /-/g;
function F(e, t) {
    let r = null != e ? { [e]: 1 } : {};
    u.Ay.trackWithMetadata(S.HAw.SEARCH_STARTED, {
        ...(0, c.v9)(),
        search_type: S.I4_.GIF,
        load_id: _.A.getAnalyticsID(),
        num_modifiers: Object.keys(r).length,
        modifiers: r,
        ...(null == t ? {} : { location: t }),
        gif_provider: "klipy",
    });
}
function A(e, t) {
    let { startTime: r, location: n, ...i } = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {},
        l = { offset: 0, limit: null, totalResults: e.length },
        o = (0, E.QL)(_.A.getAnalyticsID(), t, { ...l, ...i, results: e.length }),
        a = null == r ? {} : { load_duration_ms: Date.now() - r };
    u.Ay.trackWithMetadata(S.HAw.SEARCH_RESULT_VIEWED, {
        ...(0, c.v9)(),
        ...o,
        ...a,
        ...(null == n ? {} : { location: n }),
        gif_provider: "klipy",
    });
}
function C(e, t, r, n) {
    let i = Date.now();
    (F(t, n),
        o.Bo.get({
            url: S.Rsh.GIFS_SEARCH,
            query: { q: e, media_format: _.A.getSelectedFormat(), locale: g.default.locale, limit: r },
            oldFormErrors: !0,
            rejectWithError: !0,
        }).then(
            (l) => {
                let o = l.body;
                (A(o, t, { startTime: i, limit: r, location: n }),
                    s.h.dispatch({ type: "GIF_PICKER_QUERY_SUCCESS", query: e, items: o }));
            },
            () => s.h.dispatch({ type: "GIF_PICKER_QUERY_FAILURE", query: e }),
        ));
}
let T = i().debounce(C, 250);
function v() {
    s.h.dispatch({ type: "GIF_PICKER_QUERY", query: "" });
}
function w() {
    let e = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : _.A.getAnalyticsID();
    u.Ay.trackWithMetadata(S.HAw.SEARCH_OPENED, { ...(0, c.v9)(), search_type: S.I4_.GIF, load_id: e });
}
function D(e) {
    let t = m.A.toURLSafe(e);
    return null == t ? e : d.i(t) ? d.w6(t).toString() : e;
}
function N(e) {
    let t = m.A.toURLSafe(e.src);
    return null != t && (d.BX(t) || d.i(t));
}
let U = /\.(webp|avif|gif)(\?|$)/i;
function b(e, t, r) {
    var n;
    let l = i().max(Object.values(e.gifs).map((e) => e.order)) ?? 0,
        o =
            (/\.(mp4|webm)(\?|$)/i.test(t.src) && null != t.gifSrc && "" !== t.gifSrc && t.gifSrc !== t.src) ||
            (N(t) && null != t.gifSrc)
                ? t.gifSrc
                : t.src,
        s = (n =
            N(t) && U.test(o)
                ? (function (e) {
                      let t = m.A.toURLSafe(e);
                      if (null == t) return e;
                      let r = t.pathname.toLowerCase(),
                          n = r.endsWith(".webp"),
                          i = r.endsWith(".avif"),
                          l = r.endsWith(".gif");
                      return n || i || l
                          ? ((i || l) && t.searchParams.set("format", "webp"),
                            t.searchParams.set("animated", "true"),
                            t.toString())
                          : e;
                  })(o)
                : o).startsWith("//")
            ? `https:${n}`
            : n,
        u = U.test(s) ? a.TL.IMAGE : t.format,
        c = D(t.url);
    if (
        ((e.gifs[c] = { ...t, src: s, format: u, order: l + 1, categoryIds: e.gifs[c]?.categoryIds ?? [] }),
        null != r && (0, f.Uh)(e, c, r, !0),
        a.uz.toBinary(e).length > 762880)
    )
        return (p.A.show({ title: R.intl.string(R.t["+XYXtZ"]), body: R.intl.string(R.t.YSDH9n) }), !1);
    let d = i().size(e.gifs);
    return (d > 2 && (e.hideTooltip = !0), h.default.track(S.HAw.GIF_FAVORITED, { total_num_favorited: d }), !0);
}
r.d(
    t,
    {},
    {
        $P: function (e, t) {
            let r = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
                n = arguments.length > 3 ? arguments[3] : void 0,
                i = arguments.length > 4 ? arguments[4] : void 0;
            "" === e ? v() : (s.h.dispatch({ type: "GIF_PICKER_QUERY", query: e }), r ? C(e, t, n, i) : T(e, t, n, i));
        },
        H9: A,
        Qh: F,
        Se: v,
        Tr: function (e) {
            I.bW.updateAsync(
                "favoriteGifs",
                (t) => {
                    (e in t.gifs ? delete t.gifs[e] : delete t.gifs[D(e)],
                        h.default.track(S.HAw.GIF_UNFAVORITED, { total_num_favorited: i().size(t.gifs) }));
                },
                y.Sb.INFREQUENT_USER_ACTION,
            );
        },
        V$: function () {
            let { trackOpened: e = !0 } = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
                t = (0, l.A)().replace(G, "");
            (e && w(t), s.h.dispatch({ type: "GIF_PICKER_INITIALIZE", analyticsID: t }));
        },
        Z4: function (e) {
            let t = Date.now();
            (F(S.dD.TRENDING_GIFS),
                o.Bo.get({
                    url: S.Rsh.GIFS_TRENDING_GIFS,
                    query: { media_format: _.A.getSelectedFormat(), locale: g.default.locale, limit: e },
                    oldFormErrors: !0,
                    rejectWithError: !0,
                }).then(
                    (r) => {
                        let { body: n } = r;
                        (A(n, S.dD.TRENDING_GIFS, { startTime: t, limit: e }),
                            s.h.dispatch({ type: "GIF_PICKER_QUERY_SUCCESS", items: n }));
                    },
                    () => {
                        s.h.dispatch({ type: "GIF_PICKER_QUERY_FAILURE" });
                    },
                ));
        },
        _E: function (e) {
            "" !== e &&
                null != e &&
                o.Bo.get({
                    url: S.Rsh.GIFS_SUGGEST,
                    query: { q: e, limit: 5, locale: g.default.locale },
                    oldFormErrors: !0,
                    rejectWithError: !0,
                }).then((t) => {
                    let r = t.body;
                    s.h.dispatch({ type: "GIF_PICKER_SUGGESTIONS_SUCCESS", query: e, items: r });
                });
        },
        g4: function (e) {
            let {
                type: t,
                index: r,
                offset: n,
                limit: i,
                results: l,
                totalResults: a,
                query: s,
                gifId: f,
                location: d,
            } = e;
            (0, c.Kh)();
            let g = (0, E.QL)(_.A.getAnalyticsID(), t, { offset: n, limit: i, results: l, totalResults: a });
            (u.Ay.trackWithMetadata(S.HAw.SEARCH_RESULT_SELECTED, {
                ...(0, c.v9)(),
                ...g,
                ...(null == d ? {} : { location: d }),
                index_num: r,
                source_object: "GIF Picker",
                query: s,
            }),
                null != f &&
                    o.Bo.post({
                        url: S.Rsh.GIFS_SELECT,
                        body: { id: f, q: s },
                        oldFormErrors: !0,
                        rejectWithError: !0,
                    }));
        },
        k8: function () {
            o.Bo.get({
                url: S.Rsh.GIFS_TRENDING,
                query: { locale: g.default.locale, media_format: _.A.getSelectedFormat() },
                oldFormErrors: !0,
                rejectWithError: !0,
            }).then((e) => {
                let { body: t } = e,
                    { categories: r, gifs: n } = t;
                s.h.dispatch({
                    type: "GIF_PICKER_TRENDING_FETCH_SUCCESS",
                    trendingCategories: r,
                    trendingGIFPreview: n[0],
                });
            });
        },
        pY: w,
        wg: function (e, t) {
            I.bW.updateAsync("favoriteGifs", (r) => b(r, e, t), y.Sb.INFREQUENT_USER_ACTION);
        },
        xo: D,
        y7: b,
    },
);
