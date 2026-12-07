var n = r(435558),
    i = r.n(n),
    l = r(115560),
    o = r(620632),
    a = r(803805),
    s = r(73153),
    u = r(149468),
    c = r(771177);
r(336807);
var f = r(679164),
    d = r(773669),
    g = r(594061),
    I = r(821102),
    _ = r(129230),
    E = r(11187),
    h = r(998218),
    m = r(157559),
    p = r(652215),
    S = r(355097),
    y = r(792996);
let R = /-/g;
function G(e, t) {
    let r = null != e ? { [e]: 1 } : {};
    u.Ay.trackWithMetadata(p.HAw.SEARCH_STARTED, {
        search_type: p.I4_.GIF,
        load_id: I.A.getAnalyticsID(),
        num_modifiers: Object.keys(r).length,
        modifiers: r,
        ...(null == t ? {} : { location: t }),
        gif_provider: "klipy",
    });
}
function F(e, t) {
    let { startTime: r, location: n, ...i } = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {},
        l = { offset: 0, limit: null, totalResults: e.length },
        o = (0, E.QL)(I.A.getAnalyticsID(), t, { ...l, ...i, results: e.length }),
        a = null == r ? {} : { load_duration_ms: Date.now() - r };
    u.Ay.trackWithMetadata(p.HAw.SEARCH_RESULT_VIEWED, {
        ...o,
        ...a,
        ...(null == n ? {} : { location: n }),
        gif_provider: "klipy",
    });
}
function A(e, t, r, n) {
    let i = Date.now();
    (G(t, n),
        o.Bo.get({
            url: p.Rsh.GIFS_SEARCH,
            query: { q: e, media_format: I.A.getSelectedFormat(), locale: d.default.locale, limit: r },
            oldFormErrors: !0,
            rejectWithError: !0,
        }).then(
            (l) => {
                let o = l.body;
                (F(o, t, { startTime: i, limit: r, location: n }),
                    s.h.dispatch({ type: "GIF_PICKER_QUERY_SUCCESS", query: e, items: o }));
            },
            () => s.h.dispatch({ type: "GIF_PICKER_QUERY_FAILURE", query: e }),
        ));
}
let C = i().debounce(A, 250);
function T() {
    s.h.dispatch({ type: "GIF_PICKER_QUERY", query: "" });
}
function w() {
    let e = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : I.A.getAnalyticsID();
    u.Ay.trackWithMetadata(p.HAw.SEARCH_OPENED, { search_type: p.I4_.GIF, load_id: e });
}
function v(e) {
    let t = h.A.toURLSafe(e);
    return null == t ? e : f.i(t) ? f.w6(t).toString() : e;
}
function D(e) {
    let t = h.A.toURLSafe(e.src);
    return null != t && (f.BX(t) || f.i(t));
}
let N = /\.(webp|avif|gif)(\?|$)/i;
function U(e, t, r) {
    var n;
    let l = i().max(Object.values(e.gifs).map((e) => e.order)) ?? 0,
        o =
            (/\.(mp4|webm)(\?|$)/i.test(t.src) && null != t.gifSrc && "" !== t.gifSrc && t.gifSrc !== t.src) ||
            (D(t) && null != t.gifSrc)
                ? t.gifSrc
                : t.src,
        s = (n =
            D(t) && N.test(o)
                ? (function (e) {
                      let t = h.A.toURLSafe(e);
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
        u = N.test(s) ? a.TL.IMAGE : t.format,
        f = v(t.url);
    if (
        ((e.gifs[f] = { ...t, src: s, format: u, order: l + 1, categoryIds: e.gifs[f]?.categoryIds ?? [] }),
        null != r && (0, c.Uh)(e, f, r, !0),
        a.uz.toBinary(e).length > 762880)
    )
        return (m.A.show({ title: y.intl.string(y.t["+XYXtZ"]), body: y.intl.string(y.t.YSDH9n) }), !1);
    let d = i().size(e.gifs);
    return (d > 2 && (e.hideTooltip = !0), _.default.track(p.HAw.GIF_FAVORITED, { total_num_favorited: d }), !0);
}
r.d(
    t,
    {},
    {
        $P: function (e, t) {
            let r = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
                n = arguments.length > 3 ? arguments[3] : void 0,
                i = arguments.length > 4 ? arguments[4] : void 0;
            "" === e ? T() : (s.h.dispatch({ type: "GIF_PICKER_QUERY", query: e }), r ? A(e, t, n, i) : C(e, t, n, i));
        },
        H9: F,
        Qh: G,
        Se: T,
        Tr: function (e) {
            g.bW.updateAsync(
                "favoriteGifs",
                (t) => {
                    (e in t.gifs ? delete t.gifs[e] : delete t.gifs[v(e)],
                        _.default.track(p.HAw.GIF_UNFAVORITED, { total_num_favorited: i().size(t.gifs) }));
                },
                S.Sb.INFREQUENT_USER_ACTION,
            );
        },
        V$: function () {
            let { trackOpened: e = !0 } = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
                t = (0, l.A)().replace(R, "");
            (e && w(t), s.h.dispatch({ type: "GIF_PICKER_INITIALIZE", analyticsID: t }));
        },
        Z4: function (e) {
            let t = Date.now();
            (G(p.dD.TRENDING_GIFS),
                o.Bo.get({
                    url: p.Rsh.GIFS_TRENDING_GIFS,
                    query: { media_format: I.A.getSelectedFormat(), locale: d.default.locale, limit: e },
                    oldFormErrors: !0,
                    rejectWithError: !0,
                }).then(
                    (r) => {
                        let { body: n } = r;
                        (F(n, p.dD.TRENDING_GIFS, { startTime: t, limit: e }),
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
                    url: p.Rsh.GIFS_SUGGEST,
                    query: { q: e, limit: 5, locale: d.default.locale },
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
                    gifId: c,
                    location: f,
                } = e,
                d = (0, E.QL)(I.A.getAnalyticsID(), t, { offset: n, limit: i, results: l, totalResults: a });
            (u.Ay.trackWithMetadata(p.HAw.SEARCH_RESULT_SELECTED, {
                ...d,
                ...(null == f ? {} : { location: f }),
                index_num: r,
                source_object: "GIF Picker",
                query: s,
            }),
                null != c &&
                    o.Bo.post({
                        url: p.Rsh.GIFS_SELECT,
                        body: { id: c, q: s },
                        oldFormErrors: !0,
                        rejectWithError: !0,
                    }));
        },
        k8: function () {
            o.Bo.get({
                url: p.Rsh.GIFS_TRENDING,
                query: { locale: d.default.locale, media_format: I.A.getSelectedFormat() },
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
            g.bW.updateAsync("favoriteGifs", (r) => U(r, e, t), S.Sb.INFREQUENT_USER_ACTION);
        },
        xo: v,
        y7: U,
    },
);
