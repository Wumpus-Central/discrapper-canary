r.d(t, { A: () => Z });
var s = r(477900),
    n = r(582128),
    l = r(503698),
    a = r.n(l),
    i = r(855986),
    o = r(192308),
    u = r(534514),
    d = r(683438),
    h = r(939249),
    c = r(477155),
    p = r(497685),
    g = r(235986),
    m = r(151271),
    f = r(821102),
    y = r(712687),
    C = r(996566),
    I = r(291147),
    R = r(336807),
    S = r(202863),
    v = r(94127),
    x = r(537652),
    A = r(884037),
    T = r(652215),
    E = r(792996),
    j = r(801601);
function D(e) {
    let { onSelectCategory: t, ...r } = e,
        l = (0, C.Tk)(r.data),
        a = n.useMemo(
            () =>
                null != l
                    ? {
                          tiles: l.tiles.map((e) => {
                              let { categoryId: t, name: r, src: s, format: n } = e;
                              return { type: T.dD.FAVORITES, categoryId: t, name: r, src: s, format: n };
                          }),
                          uncategorized: l.uncategorized,
                      }
                    : null,
            [l],
        );
    return (0, s.jsx)(A.Ay, { ...r, categoryTiles: a, onSelectCategoryTile: t });
}
function F(e) {
    let { categoryId: t, ...r } = e,
        l = (0, C.rM)(),
        a = n.useMemo(() => r.data.filter((e) => l[e.url]?.categoryIds.includes(t) === !0), [r.data, l, t]);
    return 0 === a.length
        ? (0, s.jsx)(x.A, { message: E.intl.string(E.t.QivJT2), className: j.wV })
        : (0, s.jsx)(A.Ay, { ...r, data: (0, I.T)(a, r.query) });
}
function G(e) {
    let { favorites: t, categoryId: r, onSelectCategory: l, ...a } = e;
    if ((0, S.j)("GIFPicker")) {
        if (null != r) return (0, n.createElement)(F, { ...a, key: r, data: t, categoryId: r });
        if ("" === a.query.trim()) return (0, s.jsx)(D, { ...a, data: t, onSelectCategory: l });
    }
    return (0, s.jsx)(A.Ay, { ...a, data: (0, I.T)(t, a.query) });
}
var k = r(435558),
    N = r.n(k),
    P = r(803805),
    w = r(27232),
    _ = r(238399),
    b = r(25277),
    Q = r(583613),
    M = r(327143),
    q = r(876599),
    O = (r(615300), r(646514)),
    L = r(664668);
(O.A.unsafe_rawColors.PREMIUM_TIER_1_PURPLE.css, O.A.unsafe_rawColors.PREMIUM_TIER_1_BLUE.css);
function H(e) {
    let { columns: t } = e;
    return (0, s.jsx)("div", {
        className: L.fi,
        style: { width: `${100 / t}%` },
        children: [, , , ,].fill(null).map((e, t) => (0, s.jsx)("div", { className: L.c8 }, t)),
    });
}
(n.PureComponent, n.Component);
class B extends n.PureComponent {
    render() {
        let { columns: e, renderColumn: t } = this.props;
        return (0, s.jsx)("div", {
            className: L.kL,
            children: Array(e)
                .fill(null)
                .map((r, s) => t(e, s)),
        });
    }
}
var V = r(682863);
function z(e, t) {
    return (0, s.jsx)(H, { columns: e }, t);
}
class K extends n.PureComponent {
    _masonryRef = n.createRef();
    state = {
        favoritesTile: (function (e) {
            let t = N().sample(N().values(e));
            return {
                type: T.dD.FAVORITES,
                name: E.intl.string(E.t.y3LQCG),
                icon: w.StarIcon,
                src: null != t ? t.src : I.m,
                format: t?.format ?? P.TL.IMAGE,
            };
        })(this.props.favorites),
        selectedIndex: { column: 0, row: 0 },
        focusedId: null,
    };
    componentDidMount() {
        0 === this.props.trendingCategories.length && (0, p.k8)();
    }
    handleFocus = (e) => {
        let { current: t } = this._masonryRef;
        if (null == t) return;
        let r = t.getCoordsMap()[e];
        null != r &&
            (t.scrollIntoViewRect({ start: r.top - 10, end: r.top + r.height + 10 }), this.setState({ focusedId: e }));
    };
    handleSelect = (e) => {
        let { onSelectItem: t } = this.props,
            r = this.getData().find((t) => t.name === e);
        null != r && null != t && t(r.type, r.name);
    };
    getItemKey = (e, t) => {
        if (e > 0) return null;
        let r = this.getData()[t];
        return null != r ? r.name : null;
    };
    memoizedData = (0, Q.L_)(function (e, t) {
        let r = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        return r ? [...t] : [e, ...t];
    });
    getData() {
        return this.memoizedData(this.state.favoritesTile, this.props.trendingCategories, this.props.hideFavoritesTile);
    }
    renderItem = (e, t, r, n) => {
        if (e > 0) return null;
        let l = this.getData()[t];
        if (null == l) return;
        let { onSelectItem: a, imagePool: i, videoPool: o } = this.props,
            { focusedId: u } = this.state;
        return (0, s.jsx)(
            A.uG,
            {
                format: l.format,
                color: q.ze,
                src: l.src,
                item: l,
                index: t,
                coords: r,
                onClick: () => a(l.type, l.name),
                renderExtras: q.MG,
                focused: l.name === u,
                imagePool: i,
                videoPool: o,
                "aria-label": l.name,
            },
            n,
        );
    };
    renderContent = (e, t, r) => {
        let { className: n, trendingCategories: l } = this.props;
        return 0 === l.length
            ? (0, s.jsx)(B, { columns: e, width: t, renderColumn: z })
            : (0, s.jsx)(_.f, {
                  ref: this._masonryRef,
                  fade: !0,
                  className: a()(V.kL, n),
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
        return (0, s.jsx)(b.A, {
            getItemGrid: this.getItemGrid,
            getCoordsMap: this.getCoordsMap,
            onFocus: this.handleFocus,
            onSelect: this.handleSelect,
            children: (0, s.jsx)(M.A, { desiredItemWidth: 200, maxColumns: 6, children: this.renderContent }),
        });
    }
}
function U(e) {
    let t = (0, i.bG)([f.A], () => f.A.getTrendingCategories()),
        r = (0, C.rM)(),
        n = (0, A.d5)();
    return (0, s.jsx)(K, { ...e, ...n, trendingCategories: t, favorites: r });
}
var $ = r(732139),
    Y = r(650583),
    W = r(986531);
function X(e) {
    return e.stopPropagation();
}
class J extends n.PureComponent {
    state = { resultType: null, favoriteCategoryId: null };
    componentDidMount() {
        (p.V$(),
            document.addEventListener("keydown", this.backToFrontPage),
            "" !== this.props.query && this.search(this.props.query, T.dD.SEARCH));
    }
    componentDidUpdate(e) {
        ("" === e.query &&
            "" !== this.props.query &&
            null == this.state.resultType &&
            this.search(this.props.query, T.dD.SEARCH),
            "" !== e.query &&
                "" === this.props.query &&
                this.state.resultType === T.dD.SEARCH &&
                this.setState({ resultType: null }));
    }
    componentWillUnmount() {
        (p.Se(), document.removeEventListener("keydown", this.backToFrontPage));
    }
    search(e, t, r) {
        (p.$P(e, t, r),
            "" === e
                ? this.setState({ resultType: null })
                : this.state.resultType !== T.dD.SEARCH && this.setState({ resultType: T.dD.SEARCH }));
    }
    backToFrontPage = (e) => {
        let { resultType: t } = this.state;
        e.key !== Y.dh.ESCAPE ||
            ((0, S.q)("GIFPicker") && (e.defaultPrevented || (0, o.ue)() || y.A.isOpen())) ||
            (null != t && (e.stopPropagation(), e.preventDefault(), this.handleBack()));
    };
    getOpenFavoriteCategory() {
        let { favoriteCategoryId: e } = this.state;
        return null == e || 0 === this.props.favorites.length
            ? null
            : (this.props.favoriteCategories.find((t) => {
                  let { id: r } = t;
                  return r === e;
              }) ?? null);
    }
    handleBack = () => {
        if (null == this.getOpenFavoriteCategory()) return void this.handleClearQuery();
        let { current: e } = this.props.searchBarRef;
        ((0, m.Ri)(""), this.setState({ favoriteCategoryId: null }), null != e && e.focus());
    };
    handleSelectFavoriteCategory = (e) => {
        ((0, m.Ri)(""),
            this.setState({ favoriteCategoryId: e }, () => {
                let { current: e } = this.props.searchBarRef;
                null != e && e.focus();
            }));
    };
    handleChangeQuery = (e) => {
        ((0, m.Ri)(e), this.search(e, T.dD.SEARCH));
    };
    handleSelectSuggestion = (e) => {
        ((0, m.Ri)(""), p.Se(), this.search(e, T.dD.SEARCH_SUGGESTION, !0));
    };
    handleClearQuery = () => {
        let { current: e } = this.props.searchBarRef;
        ((0, m.Ri)(""), p.Se(), this.setState({ resultType: null, favoriteCategoryId: null }), null != e && e.focus());
    };
    handleSelectGIF = (e, t) => {
        let { onSelectGIF: r } = this.props;
        null != r && r(e, t);
    };
    handleSelectItem = (e, t) => {
        switch (e) {
            case T.dD.TRENDING_CATEGORY:
                p.$P(t, T.dD.TRENDING_CATEGORY, !0);
                break;
            case T.dD.TRENDING_GIFS:
                p.Z4();
        }
        this.setState({ resultType: e }, () => {
            if (e === T.dD.TRENDING_CATEGORY) {
                let { current: e } = this.props.searchBarRef;
                null != e && e.focus();
            }
        });
    };
    renderHeaderContent() {
        let { query: e, favorites: t, headingColor: r } = this.props,
            { resultType: n } = this.state;
        switch (n) {
            case T.dD.FAVORITES:
                return (0, s.jsxs)("div", {
                    className: W.XK,
                    children: [
                        (0, s.jsx)(u.D, {
                            variant: "heading-sm/semibold",
                            color: r,
                            className: W.wL,
                            lineClamp: 1,
                            children: this.getOpenFavoriteCategory()?.name ?? E.intl.string(E.t.y3LQCG),
                        }),
                        t.length > 0 &&
                            (0, s.jsx)(d.I, {
                                query: e,
                                onChange: m.Ri,
                                onClear: () => (0, m.Ri)(""),
                                placeholder: E.intl.string(E.t["+Kakw+"]),
                                "aria-label": E.intl.string(E.t["+Kakw+"]),
                                ref: this.props.searchBarRef,
                                autoFocus: !0,
                            }),
                    ],
                });
            case T.dD.TRENDING_GIFS:
                return (0, s.jsx)(u.D, {
                    variant: "heading-sm/semibold",
                    color: r,
                    className: W.wL,
                    children: E.intl.string(E.t.H6zNFz),
                });
            default: {
                let t = (0, R.w)();
                return (0, s.jsx)(d.I, {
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
                (t = (0, s.jsx)(h.D, {
                    onClick: this.handleBack,
                    className: W.Gv,
                    "aria-label": E.intl.string(E.t["13/7kX"]),
                    children: (0, s.jsx)(c.ArrowSmallLeftIcon, { size: "md", color: "currentColor" }),
                })),
            (0, s.jsxs)(g.A, { align: g.A.Align.CENTER, children: [t, this.renderHeaderContent()] })
        );
    }
    renderContent() {
        let {
                contentClassName: e,
                resultItems: t,
                resultQuery: r,
                query: n,
                favorites: l,
                searchOffset: a,
                searchLimit: i,
                searchTotalResults: o,
                suggestions: u,
                hideFavorites: d,
            } = this.props,
            { resultType: h } = this.state;
        if (null == h)
            return (0, s.jsx)(U, { className: e, hideFavoritesTile: d, onSelectItem: this.handleSelectItem });
        let c = {
            className: e,
            onSelectGIF: this.handleSelectGIF,
            resultType: h,
            resultQuery: r,
            query: n,
            searchOffset: a,
            searchLimit: i,
            searchTotalResults: o,
            suggestions: u,
            onSelectSuggestion: this.handleSelectSuggestion,
            selectedGIF: this.props.selectedGIF,
        };
        return h === T.dD.FAVORITES && l.length > 0
            ? (0, s.jsx)(G, {
                  ...c,
                  favorites: l,
                  categoryId: this.getOpenFavoriteCategory()?.id ?? null,
                  onSelectCategory: this.handleSelectFavoriteCategory,
              })
            : (0, s.jsx)(A.Ay, { ...c, data: h === T.dD.FAVORITES ? (0, I.T)(l, n) : t });
    }
    render() {
        let { className: e, forwardedRef: t } = this.props;
        return (0, s.jsxs)("div", {
            id: $.ni,
            role: "tabpanel",
            "aria-labelledby": $.g9,
            className: a()(W.kL, e),
            onClick: X,
            ref: t,
            children: [
                (0, s.jsx)("div", { className: a()(W.wx, this.props.headerClassName), children: this.renderHeader() }),
                this.state.resultType === T.dD.FAVORITES && this.props.favorites.length > 0 && (0, s.jsx)(v.d, {}),
                (0, s.jsx)("div", { className: W.Qs, children: this.renderContent() }),
            ],
        });
    }
}
function Z(e) {
    let { ref: t, ...r } = e;
    n.useEffect(
        () => (
            r.persistSearch || ((0, m.Ri)(r.initialQuery ?? ""), p.$P(r.initialQuery ?? "", T.dD.SEARCH)),
            () => {
                r.persistSearch || (0, m.Ri)("");
            }
        ),
        [r.persistSearch, r.initialQuery],
    );
    let {
            query: l,
            resultQuery: a,
            resultItems: o,
            suggestions: u,
        } = (0, i.cf)([f.A], () => ({
            query: f.A.getQuery(),
            resultQuery: f.A.getResultQuery(),
            resultItems: f.A.getResultItems(),
            suggestions: f.A.getSuggestions(),
        })),
        d = (0, m.RQ)((e) => e.searchQuery),
        h = (0, C.IE)(),
        c = (0, C.Kb)(),
        g = n.useRef(null);
    return (0, s.jsx)(J, {
        ...r,
        forwardedRef: t,
        query: null != l && "" !== l ? l : d,
        resultQuery: a,
        resultItems: o,
        suggestions: u,
        favorites: h,
        favoriteCategories: c,
        searchOffset: 0,
        searchTotalResults: f.A.getResultItems().length,
        searchLimit: null,
        searchBarRef: g,
        selectedGIF: r.selectedGIF,
    });
}
