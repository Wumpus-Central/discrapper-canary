(l.d(t, { uG: () => Y, Ay: () => el, $A: () => B, d5: () => et }), l(321073));
var s = l(477900),
    n = l(582128),
    i = l(503698),
    r = l.n(i),
    o = l(435558),
    a = l.n(o);
class c {
    _elements;
    _createElement;
    _cleanElement;
    constructor(e, t) {
        ((this._elements = []), (this._createElement = e), (this._cleanElement = t));
    }
    getElement() {
        return 0 === this._elements.length ? this._createElement() : this._elements.pop();
    }
    poolElement(e) {
        (this._cleanElement(e), this._elements.push(e));
    }
    clearPool() {
        this._elements.length = 0;
    }
}
var h = l(803805),
    d = l(646514),
    u = l(319060),
    m = l(965609),
    p = l(939249),
    g = l(834730),
    f = l(825484),
    v = l(43990),
    R = l(27232),
    I = l(95362),
    x = l(238399),
    w = l(442433),
    E = l(497685),
    _ = l(25277),
    y = l(537652),
    C = l(286509),
    S = l(267102),
    A = l(679164),
    j = l(439401),
    N = l(957565),
    k = l(583613),
    P = l(240248),
    F = l(998218),
    T = l(202863),
    M = l(327143),
    O = l(876599),
    V = l(652215),
    b = l(792996),
    D = l(801601);
let G = [d.A.unsafe_rawColors.PREMIUM_TIER_1_PURPLE.css, d.A.unsafe_rawColors.PREMIUM_TIER_1_BLUE.css, "#929AFA"],
    L = (0, P.xI)(u.A.EXPRESSION_PICKER_CONSTANTS_EXPRESSION_PICKER_LIST_SECTION_HEADING_HEIGHT),
    W = Array.from({ length: 16 }).map((e, t) => ({ id: `${t}`, height: Math.floor(100 * Math.random()) + 120 }));
function H(e) {
    return e.id ?? e.src;
}
function U(e) {
    return `tile-${e.categoryId}`;
}
function K(e, t) {
    if ("tiles" === e.kind) {
        let l = e.items[t];
        return null != l ? U(l) : null;
    }
    let l = e.items[t];
    return null != l ? H(l) : null;
}
function z(e, t) {
    if (null == t) return [{ kind: "gifs", name: null, items: e }];
    let l = [{ kind: "tiles", name: null, items: t.tiles }];
    return (
        t.uncategorized.length > 0 && l.push({ kind: "gifs", name: b.intl.string(b.t.GSfOoo), items: t.uncategorized }),
        l
    );
}
function X(e, t) {
    if (t.length <= 1) return e;
    let l = { ...e };
    return (
        t.forEach((t, s) => {
            let n = e[(0, m.or)(s)]?.top ?? 0;
            for (let s = 0; s < t.items.length; s++) {
                let i = K(t, s),
                    r = null != i ? e[i] : null;
                null != i && null != r && (l[i] = { ...r, top: n + r.top });
            }
        }),
        l
    );
}
function $(e, t) {
    let l = W[t];
    return null == l ? 0 : l.height;
}
function Z(e, t, l, n) {
    if (!(e > 0))
        return null == W[t]
            ? null
            : (0, s.jsx)("div", { className: D.qf, style: { animationDelay: `${75 * t}ms`, ...l } }, n);
}
function J(e, t) {
    return e > 0 ? "" : (W[t]?.id ?? "");
}
function Q(e) {
    return e === h.TL.VIDEO;
}
function B(e, t) {
    let l = e.split("/").pop(),
        s = l?.split(".")[0];
    return null == s ||
        "" === s ||
        s.length < 4 ||
        (s.length >= 8 && /^[0-9a-f]+$/i.test(s)) ||
        (s.length > 12 && !/[-_ ]/.test(s) && /\d/.test(s)) ||
        /^(giphy|tenor|\d+[wh]?|xs|sm|md|lg|xl)$/i.test(s)
        ? b.intl.formatToPlainString(b.t["5iIGZI"], { index: t + 1 })
        : s;
}
function q(e) {
    let t = F.A.toURLSafe(e, document.baseURI),
        l = null != t && (A.BX(t) || A.i(t)) && t.pathname.toLowerCase().endsWith(".gif");
    return null != t &&
        (((A.BX(t) || A.i(t)) &&
            (t.pathname.toLowerCase().endsWith(".webp") || t.pathname.toLowerCase().endsWith(".avif"))) ||
            l)
        ? (l && t.searchParams.set("format", "webp"), t.searchParams.set("animated", "true"), t.toString())
        : e;
}
class Y extends n.PureComponent {
    ref = null;
    _video = null;
    _image = null;
    _mounted = !0;
    constructor(e) {
        super(e);
        let { format: t, color: l, imagePool: s } = this.props;
        ((this.state = { color: null == l ? a().sample(G) : l, loaded: !1 }),
            Q(t) ||
                ((this._image = s.getElement()),
                (this._image.onload = () => this.setState({ loaded: !0 })),
                (this._image.src = q(e.src))));
    }
    componentDidMount() {
        let {
            props: {
                format: e,
                src: t,
                coords: { width: l, height: s },
                videoPool: n,
            },
            ref: i,
        } = this;
        if (e !== h.TL.VIDEO || null == i) return;
        let r = n.getElement();
        ((r.oncanplay = this.handleCanPlay),
            (r.src = t),
            (r.width = l),
            (r.height = s),
            i.appendChild(r),
            (this._video = r));
    }
    componentDidUpdate(e) {
        let { width: t, height: l } = this.props.coords;
        null != this._video &&
            (e.coords.width !== t || e.coords.height !== l) &&
            ((this._video.width = t), (this._video.height = l));
    }
    componentWillUnmount() {
        this._mounted = !1;
        let { _image: e, _video: t } = this,
            { imagePool: l, videoPool: s } = this.props;
        (null != e && ((this._image = null), l.poolElement(e)), null != t && ((this._video = null), s.poolElement(t)));
    }
    handleCanPlay = () => {
        this._mounted && this.setState({ loaded: !0 });
    };
    handleClick = (e) => {
        let { onClick: t, item: l, index: s } = this.props;
        null != t && t(l, s, { shiftKey: e.shiftKey });
    };
    handleContextMenu = (e) => {
        let { onContextMenu: t, item: l } = this.props;
        t?.(e, l);
    };
    renderGIF() {
        let {
                src: e,
                coords: { width: t, height: l },
            } = this.props,
            { loaded: n } = this.state;
        return n ? (0, s.jsx)("img", { src: q(e), width: t, height: l, className: D.nX, alt: "" }) : null;
    }
    render() {
        let {
                item: e,
                renderExtras: t,
                format: l,
                coords: n,
                focused: i,
                selected: r,
                tabIndex: o = -1,
                id: a,
                role: c,
                "aria-selected": h,
                "aria-pressed": d,
                "aria-label": u,
            } = this.props,
            { color: m, loaded: g } = this.state;
        return (0, s.jsxs)(p.D, {
            id: a,
            role: c,
            tabIndex: o,
            "aria-selected": h,
            "aria-pressed": d,
            "aria-label": u,
            innerRef: (e) => {
                this.ref = e;
            },
            className: D.Ke,
            "data-focused": i,
            "data-selected": r,
            onClick: this.handleClick,
            onContextMenu: this.handleContextMenu,
            style: { backgroundColor: g ? void 0 : m, ...n },
            children: [Q(l) ? null : this.renderGIF(), null != t ? t(e) : null],
        });
    }
}
class ee extends n.PureComponent {
    _masonryRef = n.createRef();
    _footerContent = null;
    prevResultQuery = null;
    state = { focusedId: null, footerHeight: 180 };
    componentDidMount() {
        let { resultType: e, data: t } = this.props;
        (e === V.dD.FAVORITES &&
            ((0, E.Qh)(V.dD.FAVORITES, this.props.analyticsLocation),
            (0, E.H9)(t, V.dD.FAVORITES, { limit: null, location: this.props.analyticsLocation })),
            this.measureFooter());
    }
    componentDidUpdate() {
        this.measureFooter();
    }
    setFooterContent = (e) => {
        ((this._footerContent = e), this.measureFooter());
    };
    measureFooter = () => {
        let e = this._footerContent;
        if (null == e) return;
        let t = e.offsetHeight;
        t > 0 && t !== this.state.footerHeight && this.setState({ footerHeight: t });
    };
    memoizedResults = (0, k.L_)(z);
    getResults() {
        return this.memoizedResults(this.props.data, this.props.categoryTiles);
    }
    getRelatedSearchesSection() {
        return this.getResults().length;
    }
    findResult(e) {
        for (let t of this.getResults()) {
            let l = t.items.findIndex((l, s) => K(t, s) === e);
            if (-1 !== l)
                return "tiles" === t.kind
                    ? { kind: "tiles", tile: t.items[l] }
                    : { kind: "gifs", item: t.items[l], index: l };
        }
        return null;
    }
    handleFocus = (e) => {
        let { current: t } = this._masonryRef;
        if (null == t) return;
        let l = this.getCoordsMap()[e];
        null != l &&
            (t.scrollIntoViewRect({ start: l.top - 10, end: l.top + l.height + 10 }), this.setState({ focusedId: e }));
    };
    selectItem(e, t, l) {
        let { onSelectGIF: s, resultType: n, data: i, resultQuery: r } = this.props;
        (null != s && s(e, l),
            (0, E.g4)({
                type: n,
                index: t,
                offset: this.props.searchOffset,
                limit: this.props.searchLimit,
                results: i.length,
                totalResults: this.props.searchTotalResults,
                query: r,
                gifId: e.id,
                location: this.props.analyticsLocation,
            }));
    }
    handleSelect = (e, t) => {
        let l = this.findResult(e);
        l?.kind === "tiles"
            ? this.props.onSelectCategoryTile?.(l.tile.categoryId)
            : null != l && this.selectItem(l.item, l.index, t);
    };
    handleClickTile = (e) => {
        this.props.onSelectCategoryTile?.(e.categoryId);
    };
    handleClickItem = (e, t, l) => {
        this.selectItem(e, t, l);
    };
    handleContextMenu = (e, t) => {
        null != this.props.onContextMenu
            ? this.props.onContextMenu(e, t)
            : (N.p5 || (0, T.q)("GIFPickerContextMenu")) &&
              (0, w.L3)(e, async () => {
                  let { default: e } = await Promise.all([
                      l.e(476662),
                      l.e(447505),
                      l.e(188259),
                      l.e(253044),
                      l.e(311913),
                      l.e(799075),
                      l.e(474172),
                      l.e(363269),
                      l.e(55348),
                      l.e(489218),
                      l.e(967288),
                      l.e(912875),
                      l.e(687142),
                      l.e(973819),
                      l.e(22282),
                  ]).then(l.bind(l, 400017));
                  return (l) => (0, s.jsx)(e, { ...l, gif: t });
              });
    };
    handleScroll = () => {
        let { resultQuery: e } = this.props,
            { current: t } = this._masonryRef;
        if (null == t) return;
        let { scrollTop: l, scrollHeight: s } = t.getScrollerState();
        s - l <= 1180 && (e !== this.prevResultQuery && (0, E._E)(e), (this.prevResultQuery = e));
    };
    renderItem = (e, t, l, n) => {
        let { focusedId: i } = this.state,
            { selectedGIF: r } = this.props,
            o = this.getResults()[e];
        if (o?.kind === "tiles") {
            let e = o.items[t];
            return null == e
                ? null
                : (0, s.jsx)(
                      Y,
                      {
                          item: e,
                          index: t,
                          format: e.format,
                          src: e.src,
                          coords: l,
                          color: O.ze,
                          onClick: this.handleClickTile,
                          renderExtras: O.K$,
                          focused: U(e) === i,
                          imagePool: this.props.imagePool,
                          videoPool: this.props.videoPool,
                          "aria-label": e.name,
                      },
                      JSON.stringify([n, e.src, e.format]),
                  );
        }
        let a = o?.items[t];
        if (null == a) return null;
        let c = null != r && H(r) === H(a);
        return (0, s.jsx)(
            Y,
            {
                item: a,
                index: t,
                format: a.format,
                src: a.src,
                coords: l,
                onClick: this.handleClickItem,
                onContextMenu: this.handleContextMenu,
                renderExtras: () => (0, s.jsx)(j.A, { className: D.uJ, ...a }),
                focused: H(a) === i,
                imagePool: this.props.imagePool,
                videoPool: this.props.videoPool,
                selected: c,
                "aria-label": B(a.src, t),
            },
            n,
        );
    };
    getItemHeight = (e, t, l) => {
        let s = this.getResults()[e];
        if (s?.kind === "tiles") return 110;
        let n = s?.items[t];
        return null == n ? 0 : l * (n.height / n.width);
    };
    getItemKey = (e, t) => {
        let l = this.getResults()[e];
        return null != l ? K(l, t) : null;
    };
    getSectionHeight = (e) =>
        e === this.getRelatedSearchesSection() ? this.state.footerHeight : this.getResults()[e]?.name != null ? L : 0;
    renderSection = (e, t, l) => {
        let { onSelectSuggestion: n, suggestions: i } = this.props,
            r = this.getResults()[e]?.name;
        return null != r
            ? (0, s.jsx)(
                  "div",
                  { style: { ...t, position: "absolute" }, children: (0, s.jsx)(C.A, { children: r }) },
                  l,
              )
            : e === this.getRelatedSearchesSection()
              ? (0, s.jsx)(
                    "div",
                    {
                        className: D.jZ,
                        style: t,
                        children: (0, s.jsxs)("div", {
                            ref: this.setFooterContent,
                            className: D.Xe,
                            children: [
                                (0, s.jsx)(g.E, {
                                    variant: "body-md/medium",
                                    color: "text-feedback-warning",
                                    className: D.Z4,
                                    children: b.intl.string(b.t["3JGJo2"]),
                                }),
                                (0, s.jsx)(f.e, {
                                    size: "sm",
                                    children: i.map((e) =>
                                        (0, s.jsx)(
                                            v.$,
                                            {
                                                variant: "secondary",
                                                onClick: () => {
                                                    n(e);
                                                },
                                                text: e,
                                            },
                                            e,
                                        ),
                                    ),
                                }),
                            ],
                        }),
                    },
                    l,
                )
              : null;
    };
    renderEmptyFavorite(e) {
        let t = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        return (0, s.jsx)("div", {
            className: D.LA,
            children:
                null != e
                    ? (0, s.jsxs)("div", {
                          className: D.BA,
                          children: [
                              t ? (0, s.jsx)(R.StarIcon, { size: "xs", color: "currentColor", className: D.$2 }) : null,
                              (0, s.jsx)("div", { className: D.i6, children: e }),
                          ],
                      })
                    : (0, s.jsx)("div", { className: D.Hc }),
        });
    }
    renderEmptyFavorites() {
        return (0, s.jsx)(I.Ip, {
            className: D.Xv,
            fade: !0,
            children: (0, s.jsxs)("div", {
                className: D.Ep,
                children: [
                    this.renderEmptyFavorite(b.intl.string(b.t["3gyw4Z"]), !0),
                    this.renderEmptyFavorite(b.intl.string(b.t.yThUi4)),
                    this.renderEmptyFavorite(b.intl.string(b.t.MeP0SF)),
                    Array.from({ length: 15 }).map((e, t) =>
                        (0, s.jsx)(n.Fragment, { children: this.renderEmptyFavorite() }, t),
                    ),
                    this.renderEmptyFavorite(b.intl.string(b.t["5u99Xb"])),
                    Array.from({ length: 16 }).map((e, t) =>
                        (0, s.jsx)(n.Fragment, { children: this.renderEmptyFavorite() }, t),
                    ),
                    this.renderEmptyFavorite(b.intl.string(b.t.o6CLL4)),
                ],
            }),
        });
    }
    renderContent = (e, t, l) => {
        let {
                className: n,
                data: i,
                resultQuery: o,
                query: a,
                resultType: c,
                suggestions: h,
                padding: d,
                itemGutter: u = 12,
            } = this.props,
            m = h.length > 0,
            p = this.getResults().map((e) => {
                let { items: t } = e;
                return t.length;
            });
        return 0 === i.length && (o !== a || c === V.dD.TRENDING_GIFS)
            ? (0, s.jsx)(
                  x.f,
                  {
                      fade: !0,
                      className: r()(D.Xv, n),
                      sections: [W.length],
                      columns: e,
                      itemGutter: u,
                      padding: d,
                      getItemKey: J,
                      getItemHeight: $,
                      renderItem: Z,
                      chunkSize: 128,
                  },
                  o,
              )
            : (0, s.jsx)(
                  x.f,
                  {
                      ref: this._masonryRef,
                      fade: !0,
                      itemGutter: u,
                      padding: d,
                      className: r()(D.Xv, n),
                      columns: e,
                      sections: m ? [...p, 0] : p,
                      sectionGutter: null != this.props.categoryTiles ? 16 : void 0,
                      getItemKey: this.getItemKey,
                      getItemHeight: this.getItemHeight,
                      renderItem: this.renderItem,
                      getSectionHeight: this.getSectionHeight,
                      renderSection: this.renderSection,
                      onScroll: this.handleScroll,
                      chunkSize: 128,
                  },
                  `${o}-${c ?? ""}`,
              );
    };
    getItemGrid = () => {
        let { current: e } = this._masonryRef;
        return null != e ? e.getItemGrid() : [];
    };
    memoizedAbsoluteCoordsMap = (0, k.L_)(X);
    getCoordsMap = () => {
        let { current: e } = this._masonryRef;
        return null != e ? this.memoizedAbsoluteCoordsMap(e.getCoordsMap(), this.getResults()) : {};
    };
    render() {
        let { data: e, resultQuery: t, query: l, resultType: n } = this.props;
        if (0 === e.length && n !== V.dD.TRENDING_GIFS) {
            if (n === V.dD.FAVORITES)
                return 0 === l.length
                    ? this.renderEmptyFavorites()
                    : (0, s.jsx)(y.A, { message: b.intl.string(b.t.ZH4o6l), className: D.wV });
            else if (t === l) return (0, s.jsx)(y.A, { message: b.intl.string(b.t["5dX4UM"]), className: D.wV });
        }
        return (0, s.jsx)(
            _.A,
            {
                getItemGrid: this.getItemGrid,
                getCoordsMap: this.getCoordsMap,
                onFocus: this.handleFocus,
                onSelect: this.handleSelect,
                children: (0, s.jsx)(M.A, { desiredItemWidth: 200, maxColumns: 8, children: this.renderContent }),
            },
            t,
        );
    }
}
function et() {
    let { renderWindow: e } = n.useContext(S.Ay),
        t = e.document,
        [l] = n.useState(
            () =>
                new c(
                    () => t.createElement("img"),
                    (e) => {
                        ((e.onload = null), (e.src = ""));
                    },
                ),
        ),
        [s] = n.useState(
            () =>
                new c(
                    () => {
                        let e = t.createElement("video");
                        return (
                            (e.className = D.nX),
                            (e.autoplay = !0),
                            (e.loop = !0),
                            (e.muted = !0),
                            (e.preload = "auto"),
                            (e.controls = !1),
                            (e.tabIndex = -1),
                            e
                        );
                    },
                    (e) => {
                        ((e.src = ""), (e.oncanplay = null));
                        let { parentNode: t } = e;
                        null != t && t.removeChild(e);
                    },
                ),
        );
    return { imagePool: l, videoPool: s };
}
let el = function (e) {
    let t = et();
    return (0, s.jsx)(ee, { ...e, ...t });
};
