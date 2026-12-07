(s.d(t, { uG: () => Y, Ay: () => es, $A: () => B, d5: () => et }), s(321073));
var l = s(477900),
    n = s(582128),
    i = s(503698),
    r = s.n(i),
    o = s(435558),
    a = s.n(o);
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
var h = s(803805),
    u = s(646514),
    d = s(319060),
    m = s(965609),
    p = s(939249),
    g = s(834730),
    f = s(825484),
    v = s(43990),
    R = s(27232),
    I = s(95362),
    x = s(238399),
    w = s(442433),
    E = s(497685),
    _ = s(25277),
    y = s(537652),
    C = s(286509),
    S = s(267102),
    A = s(679164),
    j = s(439401),
    N = s(957565),
    k = s(583613),
    P = s(240248),
    F = s(998218),
    T = s(202863),
    M = s(327143),
    O = s(876599),
    V = s(652215),
    b = s(792996),
    D = s(801601);
let G = [u.A.unsafe_rawColors.PREMIUM_TIER_1_PURPLE.css, u.A.unsafe_rawColors.PREMIUM_TIER_1_BLUE.css, "#929AFA"],
    L = (0, P.xI)(d.A.EXPRESSION_PICKER_CONSTANTS_EXPRESSION_PICKER_LIST_SECTION_HEADING_HEIGHT),
    W = Array.from({ length: 16 }).map((e, t) => ({ id: `${t}`, height: Math.floor(100 * Math.random()) + 120 }));
function H(e) {
    return e.id ?? e.src;
}
function U(e) {
    return `tile-${e.categoryId}`;
}
function K(e, t) {
    if ("tiles" === e.kind) {
        let s = e.items[t];
        return null != s ? U(s) : null;
    }
    let s = e.items[t];
    return null != s ? H(s) : null;
}
function z(e, t) {
    if (null == t) return [{ kind: "gifs", name: null, items: e }];
    let s = [{ kind: "tiles", name: null, items: t.tiles }];
    return (
        t.uncategorized.length > 0 && s.push({ kind: "gifs", name: b.intl.string(b.t.GSfOoo), items: t.uncategorized }),
        s
    );
}
function X(e, t) {
    if (t.length <= 1) return e;
    let s = { ...e };
    return (
        t.forEach((t, l) => {
            let n = e[(0, m.or)(l)]?.top ?? 0;
            for (let l = 0; l < t.items.length; l++) {
                let i = K(t, l),
                    r = null != i ? e[i] : null;
                null != i && null != r && (s[i] = { ...r, top: n + r.top });
            }
        }),
        s
    );
}
function $(e, t) {
    let s = W[t];
    return null == s ? 0 : s.height;
}
function Z(e, t, s, n) {
    if (!(e > 0))
        return null == W[t]
            ? null
            : (0, l.jsx)("div", { className: D.qf, style: { animationDelay: `${75 * t}ms`, ...s } }, n);
}
function J(e, t) {
    return e > 0 ? "" : (W[t]?.id ?? "");
}
function Q(e) {
    return e === h.TL.VIDEO;
}
function B(e, t) {
    let s = e.split("/").pop(),
        l = s?.split(".")[0];
    return null == l ||
        "" === l ||
        l.length < 4 ||
        (l.length >= 8 && /^[0-9a-f]+$/i.test(l)) ||
        (l.length > 12 && !/[-_ ]/.test(l) && /\d/.test(l)) ||
        /^(giphy|tenor|\d+[wh]?|xs|sm|md|lg|xl)$/i.test(l)
        ? b.intl.formatToPlainString(b.t["5iIGZI"], { index: t + 1 })
        : l;
}
function q(e) {
    let t = F.A.toURLSafe(e, document.baseURI),
        s = null != t && (A.BX(t) || A.i(t)) && t.pathname.toLowerCase().endsWith(".gif");
    return null != t &&
        (((A.BX(t) || A.i(t)) &&
            (t.pathname.toLowerCase().endsWith(".webp") || t.pathname.toLowerCase().endsWith(".avif"))) ||
            s)
        ? (s && t.searchParams.set("format", "webp"), t.searchParams.set("animated", "true"), t.toString())
        : e;
}
class Y extends n.PureComponent {
    ref = null;
    _video = null;
    _image = null;
    _mounted = !0;
    constructor(e) {
        super(e);
        let { format: t, color: s, imagePool: l } = this.props;
        ((this.state = { color: null == s ? a().sample(G) : s, loaded: !1 }),
            Q(t) ||
                ((this._image = l.getElement()),
                (this._image.onload = () => this.setState({ loaded: !0 })),
                (this._image.src = q(e.src))));
    }
    componentDidMount() {
        let {
            props: {
                format: e,
                src: t,
                coords: { width: s, height: l },
                videoPool: n,
            },
            ref: i,
        } = this;
        if (e !== h.TL.VIDEO || null == i) return;
        let r = n.getElement();
        ((r.oncanplay = this.handleCanPlay),
            (r.src = t),
            (r.width = s),
            (r.height = l),
            i.appendChild(r),
            (this._video = r));
    }
    componentDidUpdate(e) {
        let { width: t, height: s } = this.props.coords;
        null != this._video &&
            (e.coords.width !== t || e.coords.height !== s) &&
            ((this._video.width = t), (this._video.height = s));
    }
    componentWillUnmount() {
        this._mounted = !1;
        let { _image: e, _video: t } = this,
            { imagePool: s, videoPool: l } = this.props;
        (null != e && ((this._image = null), s.poolElement(e)), null != t && ((this._video = null), l.poolElement(t)));
    }
    handleCanPlay = () => {
        this._mounted && this.setState({ loaded: !0 });
    };
    handleClick = (e) => {
        let { onClick: t, item: s, index: l } = this.props;
        null != t && t(s, l, { shiftKey: e.shiftKey });
    };
    handleContextMenu = (e) => {
        let { onContextMenu: t, item: s } = this.props;
        t?.(e, s);
    };
    renderGIF() {
        let {
                src: e,
                coords: { width: t, height: s },
            } = this.props,
            { loaded: n } = this.state;
        return n ? (0, l.jsx)("img", { src: q(e), width: t, height: s, className: D.nX, alt: "" }) : null;
    }
    render() {
        let {
                item: e,
                renderExtras: t,
                format: s,
                coords: n,
                focused: i,
                selected: r,
                tabIndex: o = -1,
                id: a,
                role: c,
                "aria-selected": h,
                "aria-pressed": u,
                "aria-label": d,
            } = this.props,
            { color: m, loaded: g } = this.state;
        return (0, l.jsxs)(p.D, {
            id: a,
            role: c,
            tabIndex: o,
            "aria-selected": h,
            "aria-pressed": u,
            "aria-label": d,
            innerRef: (e) => {
                this.ref = e;
            },
            className: D.Ke,
            "data-focused": i,
            "data-selected": r,
            onClick: this.handleClick,
            onContextMenu: this.handleContextMenu,
            style: { backgroundColor: g ? void 0 : m, ...n },
            children: [Q(s) ? null : this.renderGIF(), null != t ? t(e) : null],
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
            let s = t.items.findIndex((s, l) => K(t, l) === e);
            if (-1 !== s)
                return "tiles" === t.kind
                    ? { kind: "tiles", tile: t.items[s] }
                    : { kind: "gifs", item: t.items[s], index: s };
        }
        return null;
    }
    handleFocus = (e) => {
        let { current: t } = this._masonryRef;
        if (null == t) return;
        let s = this.getCoordsMap()[e];
        null != s &&
            (t.scrollIntoViewRect({ start: s.top - 10, end: s.top + s.height + 10 }), this.setState({ focusedId: e }));
    };
    selectItem(e, t, s) {
        let { onSelectGIF: l, resultType: n, data: i, resultQuery: r } = this.props;
        (null != l && l(e, s),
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
        let s = this.findResult(e);
        s?.kind === "tiles"
            ? this.props.onSelectCategoryTile?.(s.tile.categoryId)
            : null != s && this.selectItem(s.item, s.index, t);
    };
    handleClickTile = (e) => {
        this.props.onSelectCategoryTile?.(e.categoryId);
    };
    handleClickItem = (e, t, s) => {
        this.selectItem(e, t, s);
    };
    handleContextMenu = (e, t) => {
        null != this.props.onContextMenu
            ? this.props.onContextMenu(e, t)
            : (N.p5 || (0, T.q)("GIFPickerContextMenu")) &&
              (0, w.L3)(e, async () => {
                  let { default: e } = await Promise.all([
                      s.e(476662),
                      s.e(447505),
                      s.e(188259),
                      s.e(253044),
                      s.e(311913),
                      s.e(799075),
                      s.e(474172),
                      s.e(363269),
                      s.e(55348),
                      s.e(489218),
                      s.e(967288),
                      s.e(912875),
                      s.e(687142),
                      s.e(973819),
                      s.e(22282),
                  ]).then(s.bind(s, 400017));
                  return (s) => (0, l.jsx)(e, { ...s, gif: t });
              });
    };
    handleScroll = () => {
        let { resultQuery: e } = this.props,
            { current: t } = this._masonryRef;
        if (null == t) return;
        let { scrollTop: s, scrollHeight: l } = t.getScrollerState();
        l - s <= 1180 && (e !== this.prevResultQuery && (0, E._E)(e), (this.prevResultQuery = e));
    };
    renderItem = (e, t, s, n) => {
        let { focusedId: i } = this.state,
            { selectedGIF: r } = this.props,
            o = this.getResults()[e];
        if (o?.kind === "tiles") {
            let e = o.items[t];
            return null == e
                ? null
                : (0, l.jsx)(
                      Y,
                      {
                          item: e,
                          index: t,
                          format: e.format,
                          src: e.src,
                          coords: s,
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
        return (0, l.jsx)(
            Y,
            {
                item: a,
                index: t,
                format: a.format,
                src: a.src,
                coords: s,
                onClick: this.handleClickItem,
                onContextMenu: this.handleContextMenu,
                renderExtras: () => (0, l.jsx)(j.A, { className: D.uJ, ...a }),
                focused: H(a) === i,
                imagePool: this.props.imagePool,
                videoPool: this.props.videoPool,
                selected: c,
                "aria-label": B(a.src, t),
            },
            n,
        );
    };
    getItemHeight = (e, t, s) => {
        let l = this.getResults()[e];
        if (l?.kind === "tiles") return 110;
        let n = l?.items[t];
        return null == n ? 0 : s * (n.height / n.width);
    };
    getItemKey = (e, t) => {
        let s = this.getResults()[e];
        return null != s ? K(s, t) : null;
    };
    getSectionHeight = (e) =>
        e === this.getRelatedSearchesSection() ? this.state.footerHeight : this.getResults()[e]?.name != null ? L : 0;
    renderSection = (e, t, s) => {
        let { onSelectSuggestion: n, suggestions: i } = this.props,
            r = this.getResults()[e]?.name;
        return null != r
            ? (0, l.jsx)(
                  "div",
                  { style: { ...t, position: "absolute" }, children: (0, l.jsx)(C.A, { children: r }) },
                  s,
              )
            : e === this.getRelatedSearchesSection()
              ? (0, l.jsx)(
                    "div",
                    {
                        className: D.jZ,
                        style: t,
                        children: (0, l.jsxs)("div", {
                            ref: this.setFooterContent,
                            className: D.Xe,
                            children: [
                                (0, l.jsx)(g.E, {
                                    variant: "body-md/medium",
                                    color: "text-feedback-warning",
                                    className: D.Z4,
                                    children: b.intl.string(b.t["3JGJo2"]),
                                }),
                                (0, l.jsx)(f.e, {
                                    size: "sm",
                                    children: i.map((e) =>
                                        (0, l.jsx)(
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
                    s,
                )
              : null;
    };
    renderEmptyFavorite(e) {
        let t = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        return (0, l.jsx)("div", {
            className: D.LA,
            children:
                null != e
                    ? (0, l.jsxs)("div", {
                          className: D.BA,
                          children: [
                              t ? (0, l.jsx)(R.StarIcon, { size: "xs", color: "currentColor", className: D.$2 }) : null,
                              (0, l.jsx)("div", { className: D.i6, children: e }),
                          ],
                      })
                    : (0, l.jsx)("div", { className: D.Hc }),
        });
    }
    renderEmptyFavorites() {
        return (0, l.jsx)(I.Ip, {
            className: D.Xv,
            fade: !0,
            children: (0, l.jsxs)("div", {
                className: D.Ep,
                children: [
                    this.renderEmptyFavorite(b.intl.string(b.t["3gyw4Z"]), !0),
                    this.renderEmptyFavorite(b.intl.string(b.t.yThUi4)),
                    this.renderEmptyFavorite(b.intl.string(b.t.MeP0SF)),
                    Array.from({ length: 15 }).map((e, t) =>
                        (0, l.jsx)(n.Fragment, { children: this.renderEmptyFavorite() }, t),
                    ),
                    this.renderEmptyFavorite(b.intl.string(b.t["5u99Xb"])),
                    Array.from({ length: 16 }).map((e, t) =>
                        (0, l.jsx)(n.Fragment, { children: this.renderEmptyFavorite() }, t),
                    ),
                    this.renderEmptyFavorite(b.intl.string(b.t.o6CLL4)),
                ],
            }),
        });
    }
    renderContent = (e, t, s) => {
        let {
                className: n,
                data: i,
                resultQuery: o,
                query: a,
                resultType: c,
                suggestions: h,
                padding: u,
                itemGutter: d = 12,
            } = this.props,
            m = h.length > 0,
            p = this.getResults().map((e) => {
                let { items: t } = e;
                return t.length;
            });
        return 0 === i.length && (o !== a || c === V.dD.TRENDING_GIFS)
            ? (0, l.jsx)(
                  x.f,
                  {
                      fade: !0,
                      className: r()(D.Xv, n),
                      sections: [W.length],
                      columns: e,
                      itemGutter: d,
                      padding: u,
                      getItemKey: J,
                      getItemHeight: $,
                      renderItem: Z,
                      chunkSize: 128,
                  },
                  o,
              )
            : (0, l.jsx)(
                  x.f,
                  {
                      ref: this._masonryRef,
                      fade: !0,
                      itemGutter: d,
                      padding: u,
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
        let { data: e, resultQuery: t, query: s, resultType: n } = this.props;
        if (0 === e.length && n !== V.dD.TRENDING_GIFS) {
            if (n === V.dD.FAVORITES)
                return 0 === s.length
                    ? this.renderEmptyFavorites()
                    : (0, l.jsx)(y.A, { message: b.intl.string(b.t.ZH4o6l), className: D.wV });
            else if (t === s) return (0, l.jsx)(y.A, { message: b.intl.string(b.t["5dX4UM"]), className: D.wV });
        }
        return (0, l.jsx)(
            _.A,
            {
                getItemGrid: this.getItemGrid,
                getCoordsMap: this.getCoordsMap,
                onFocus: this.handleFocus,
                onSelect: this.handleSelect,
                children: (0, l.jsx)(M.A, { desiredItemWidth: 200, maxColumns: 8, children: this.renderContent }),
            },
            t,
        );
    }
}
function et() {
    let { renderWindow: e } = n.useContext(S.Ay),
        t = e.document,
        [s] = n.useState(
            () =>
                new c(
                    () => t.createElement("img"),
                    (e) => {
                        ((e.onload = null), (e.src = ""));
                    },
                ),
        ),
        [l] = n.useState(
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
    return { imagePool: s, videoPool: l };
}
let es = function (e) {
    let t = et();
    return (0, l.jsx)(ee, { ...e, ...t });
};
