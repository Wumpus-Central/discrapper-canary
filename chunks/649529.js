s.d(t, { A: () => U });
var r = s(477900),
    n = s(582128),
    l = s(503698),
    a = s.n(l),
    i = s(855986),
    o = s(534514),
    u = s(683438),
    h = s(939249),
    d = s(477155),
    c = s(497685),
    p = s(235986),
    m = s(151271),
    g = s(821102),
    f = s(996566),
    y = s(336807),
    C = s(435558),
    R = s.n(C),
    I = s(803805),
    S = s(646514),
    E = s(27232),
    x = s(555704),
    A = s(297778),
    D = s(25277),
    T = s(583613),
    N = s(327143),
    G = (s(615300), s(664668));
(S.A.unsafe_rawColors.PREMIUM_TIER_1_PURPLE.css, S.A.unsafe_rawColors.PREMIUM_TIER_1_BLUE.css);
function j(e) {
    let { columns: t } = e;
    return (0, r.jsx)("div", {
        className: G.fi,
        style: { width: `${100 / t}%` },
        children: [, , , ,].fill(null).map((e, t) => (0, r.jsx)("div", { className: G.c8 }, t)),
    });
}
(n.PureComponent, n.Component);
class v extends n.PureComponent {
    render() {
        let { columns: e, renderColumn: t } = this.props;
        return (0, r.jsx)("div", {
            className: G.kL,
            children: Array(e)
                .fill(null)
                .map((s, r) => t(e, r)),
        });
    }
}
var F = s(884037),
    _ = s(652215),
    w = s(792996),
    k = s(682863);
function P(e, t) {
    return (0, r.jsx)(j, { columns: e }, t);
}
class Q extends n.PureComponent {
    _masonryRef = n.createRef();
    state = {
        favoritesTile: (function (e) {
            let t = R().sample(R().values(e));
            return {
                type: _.dD.FAVORITES,
                name: w.intl.string(w.t.y3LQCG),
                icon: E.StarIcon,
                src: null != t ? t.src : "https://media.giphy.com/media/1TOSaJsWtnhe0/giphy.gif",
                format: t?.format ?? I.TL.IMAGE,
            };
        })(this.props.favorites),
        selectedIndex: { column: 0, row: 0 },
        focusedId: null,
    };
    componentDidMount() {
        0 === this.props.trendingCategories.length && (0, c.k8)();
    }
    handleFocus = (e) => {
        let { current: t } = this._masonryRef;
        if (null == t) return;
        let s = t.getCoordsMap()[e];
        null != s &&
            (t.scrollIntoViewRect({ start: s.top - 10, end: s.top + s.height + 10 }), this.setState({ focusedId: e }));
    };
    handleSelect = (e) => {
        let { onSelectItem: t } = this.props,
            s = this.getData().find((t) => t.name === e);
        null != s && null != t && t(s.type, s.name);
    };
    getItemKey = (e, t) => {
        if (e > 0) return null;
        let s = this.getData()[t];
        return null != s ? s.name : null;
    };
    memoizedData = (0, T.L_)(function (e, t) {
        let s = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        return s ? [...t] : [e, ...t];
    });
    getData() {
        return this.memoizedData(this.state.favoritesTile, this.props.trendingCategories, this.props.hideFavoritesTile);
    }
    renderCategoryExtras(e) {
        let { name: t, type: s } = e;
        return (0, r.jsxs)(n.Fragment, {
            children: [
                (0, r.jsx)("div", { className: s === _.dD.FAVORITES ? k.H7 : k.FP }),
                (0, r.jsxs)("div", {
                    className: k.O1,
                    children: [
                        s === _.dD.TRENDING_GIFS
                            ? (0, r.jsx)(x.AnalyticsIcon, { className: k.Yl, color: "currentColor" })
                            : null,
                        (0, r.jsx)("span", { className: k.yb, children: t }),
                    ],
                }),
            ],
        });
    }
    renderItem = (e, t, s, n) => {
        if (e > 0) return null;
        let l = this.getData()[t];
        if (null == l) return;
        let { onSelectItem: a, imagePool: i, videoPool: o } = this.props,
            { focusedId: u } = this.state;
        return (0, r.jsx)(
            F.uG,
            {
                format: l.format,
                color: S.A.unsafe_rawColors.PRIMARY_800.css,
                src: l.src,
                item: l,
                index: t,
                coords: s,
                onClick: () => a(l.type, l.name),
                renderExtras: this.renderCategoryExtras,
                focused: l.name === u,
                imagePool: i,
                videoPool: o,
                "aria-label": l.name,
            },
            n,
        );
    };
    renderContent = (e, t, s) => {
        let { className: n, trendingCategories: l } = this.props;
        return 0 === l.length
            ? (0, r.jsx)(v, { columns: e, width: t, renderColumn: P })
            : (0, r.jsx)(A.f, {
                  ref: this._masonryRef,
                  fade: !0,
                  className: a()(k.kL, n),
                  itemGutter: 12,
                  getItemKey: this.getItemKey,
                  columns: e,
                  getItemHeight: () => 110,
                  renderItem: this.renderItem,
                  sections: [this.getData().length],
                  chunkSize: 50,
              });
    };
    getItemGrid = () => {
        let { current: e } = this._masonryRef;
        return null != e ? e.getItemGrid() : [];
    };
    getCoordsMap = () => {
        let { current: e } = this._masonryRef;
        return null != e ? e.getCoordsMap() : {};
    };
    render() {
        return (0, r.jsx)(D.A, {
            getItemGrid: this.getItemGrid,
            getCoordsMap: this.getCoordsMap,
            onFocus: this.handleFocus,
            onSelect: this.handleSelect,
            children: (0, r.jsx)(N.A, { desiredItemWidth: 200, maxColumns: 6, children: this.renderContent }),
        });
    }
}
function L(e) {
    let t = (0, i.bG)([g.A], () => g.A.getTrendingCategories()),
        s = (0, f.rM)(),
        n = (0, F.d5)();
    return (0, r.jsx)(Q, { ...e, ...n, trendingCategories: t, favorites: s });
}
var b = s(732139),
    H = s(650583),
    M = s(986531);
function q(e) {
    return e.stopPropagation();
}
class O extends n.PureComponent {
    state = { resultType: null };
    componentDidMount() {
        (c.V$(),
            document.addEventListener("keydown", this.backToFrontPage),
            "" !== this.props.query && this.search(this.props.query, _.dD.SEARCH));
    }
    componentDidUpdate(e) {
        ("" === e.query &&
            "" !== this.props.query &&
            null == this.state.resultType &&
            this.search(this.props.query, _.dD.SEARCH),
            "" !== e.query &&
                "" === this.props.query &&
                this.state.resultType === _.dD.SEARCH &&
                this.setState({ resultType: null }));
    }
    componentWillUnmount() {
        (c.Se(), document.removeEventListener("keydown", this.backToFrontPage));
    }
    search(e, t, s) {
        (c.$P(e, t, s),
            "" === e
                ? this.setState({ resultType: null })
                : this.state.resultType !== _.dD.SEARCH && this.setState({ resultType: _.dD.SEARCH }));
    }
    backToFrontPage = (e) => {
        let { resultType: t } = this.state;
        e.key !== H.dh.ESCAPE || (null != t && (e.stopPropagation(), e.preventDefault(), this.handleClearQuery()));
    };
    handleChangeQuery = (e) => {
        ((0, m.Ri)(e), this.search(e, _.dD.SEARCH));
    };
    handleSelectSuggestion = (e) => {
        ((0, m.Ri)(""), c.Se(), this.search(e, _.dD.SEARCH_SUGGESTION, !0));
    };
    handleClearQuery = () => {
        let { current: e } = this.props.searchBarRef;
        ((0, m.Ri)(""), c.Se(), this.setState({ resultType: null }), null != e && e.focus());
    };
    handleSelectGIF = (e, t) => {
        let { onSelectGIF: s } = this.props;
        null != s && s(e, t);
    };
    handleSelectItem = (e, t) => {
        switch (e) {
            case _.dD.TRENDING_CATEGORY:
                c.$P(t, _.dD.TRENDING_CATEGORY, !0);
                break;
            case _.dD.TRENDING_GIFS:
                c.Z4();
        }
        this.setState({ resultType: e }, () => {
            if (e === _.dD.TRENDING_CATEGORY) {
                let { current: e } = this.props.searchBarRef;
                null != e && e.focus();
            }
        });
    };
    renderHeaderContent() {
        let { query: e, favorites: t, headingColor: s } = this.props,
            { resultType: n } = this.state;
        switch (n) {
            case _.dD.FAVORITES:
                return (0, r.jsxs)("div", {
                    className: M.XK,
                    children: [
                        (0, r.jsx)(o.D, {
                            variant: "heading-sm/semibold",
                            color: s,
                            className: M.wL,
                            children: w.intl.string(w.t.y3LQCG),
                        }),
                        t.length > 0 &&
                            (0, r.jsx)(u.I, {
                                query: e,
                                onChange: m.Ri,
                                onClear: () => (0, m.Ri)(""),
                                placeholder: w.intl.string(w.t["+Kakw+"]),
                                "aria-label": w.intl.string(w.t["+Kakw+"]),
                                ref: this.props.searchBarRef,
                                autoFocus: !0,
                            }),
                    ],
                });
            case _.dD.TRENDING_GIFS:
                return (0, r.jsx)(o.D, {
                    variant: "heading-sm/semibold",
                    color: s,
                    className: M.wL,
                    children: w.intl.string(w.t.H6zNFz),
                });
            default: {
                let t = (0, y.w)();
                return (0, r.jsx)(u.I, {
                    query: e,
                    onChange: this.handleChangeQuery,
                    onClear: this.handleClearQuery,
                    placeholder: t,
                    "aria-label": t,
                    ref: this.props.searchBarRef,
                    autoFocus: !0,
                });
            }
        }
    }
    renderHeader() {
        let { resultType: e } = this.state,
            t = null;
        return (
            null != e &&
                (t = (0, r.jsx)(h.D, {
                    onClick: this.handleClearQuery,
                    className: M.Gv,
                    "aria-label": w.intl.string(w.t["13/7kX"]),
                    children: (0, r.jsx)(d.ArrowSmallLeftIcon, { size: "md", color: "currentColor" }),
                })),
            (0, r.jsxs)(p.A, { align: p.A.Align.CENTER, children: [t, this.renderHeaderContent()] })
        );
    }
    renderContent() {
        let {
                contentClassName: e,
                resultItems: t,
                resultQuery: s,
                query: n,
                favorites: l,
                searchOffset: a,
                searchLimit: i,
                searchTotalResults: o,
                suggestions: u,
                hideFavorites: h,
            } = this.props,
            { resultType: d } = this.state;
        return null == d
            ? (0, r.jsx)(L, { className: e, hideFavoritesTile: h, onSelectItem: this.handleSelectItem })
            : (0, r.jsx)(F.Ay, {
                  className: e,
                  data:
                      d === _.dD.FAVORITES
                          ? (function (e, t) {
                                if ("" === t) return e;
                                let s = t.toLowerCase().replace(/[-_ ]/g, "");
                                return e.filter((e) => {
                                    let { url: t } = e;
                                    return t.toLowerCase().replace(/[-_]/g, "").includes(s);
                                });
                            })(l, n)
                          : t,
                  onSelectGIF: this.handleSelectGIF,
                  resultType: d,
                  resultQuery: s,
                  query: n,
                  searchOffset: a,
                  searchLimit: i,
                  searchTotalResults: o,
                  suggestions: u,
                  onSelectSuggestion: this.handleSelectSuggestion,
                  selectedGIF: this.props.selectedGIF,
              });
    }
    render() {
        let { className: e, forwardedRef: t } = this.props;
        return (0, r.jsxs)("div", {
            id: b.ni,
            role: "tabpanel",
            "aria-labelledby": b.g9,
            className: a()(M.kL, e),
            onClick: q,
            ref: t,
            children: [
                (0, r.jsx)("div", { className: a()(M.wx, this.props.headerClassName), children: this.renderHeader() }),
                (0, r.jsx)("div", { className: M.Qs, children: this.renderContent() }),
            ],
        });
    }
}
function U(e) {
    let { ref: t, ...s } = e;
    n.useEffect(
        () => (
            s.persistSearch || ((0, m.Ri)(s.initialQuery ?? ""), c.$P(s.initialQuery ?? "", _.dD.SEARCH)),
            () => {
                s.persistSearch || (0, m.Ri)("");
            }
        ),
        [s.persistSearch, s.initialQuery],
    );
    let {
            query: l,
            resultQuery: a,
            resultItems: o,
            suggestions: u,
        } = (0, i.cf)([g.A], () => ({
            query: g.A.getQuery(),
            resultQuery: g.A.getResultQuery(),
            resultItems: g.A.getResultItems(),
            suggestions: g.A.getSuggestions(),
        })),
        h = (0, m.RQ)((e) => e.searchQuery),
        d = (0, f.IE)(),
        p = n.useRef(null);
    return (0, r.jsx)(O, {
        ...s,
        forwardedRef: t,
        query: null != l && "" !== l ? l : h,
        resultQuery: a,
        resultItems: o,
        suggestions: u,
        favorites: d,
        searchOffset: 0,
        searchTotalResults: g.A.getResultItems().length,
        searchLimit: null,
        searchBarRef: p,
        selectedGIF: s.selectedGIF,
    });
}
