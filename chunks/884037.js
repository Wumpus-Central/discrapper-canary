s.d(t, { uG: () => G, Ay: () => K, $A: () => b, d5: () => U });
var n = s(477900),
    l = s(582128),
    i = s(503698),
    r = s.n(i),
    o = s(435558),
    a = s.n(o);
s(321073);
class h {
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
var c = s(803805),
    d = s(646514),
    u = s(939249),
    m = s(834730),
    p = s(825484),
    g = s(43990),
    f = s(27232),
    v = s(95362),
    w = s(297778),
    I = s(442433),
    R = s(497685),
    _ = s(25277),
    x = s(537652),
    E = s(267102),
    y = s(679164),
    C = s(439401),
    A = s(957565),
    S = s(998218),
    j = s(327143),
    k = s(652215),
    F = s(792996),
    N = s(801601);
let P = [d.A.unsafe_rawColors.PREMIUM_TIER_1_PURPLE.css, d.A.unsafe_rawColors.PREMIUM_TIER_1_BLUE.css, "#929AFA"],
    V = Array.from({ length: 16 }).map((e, t) => ({ id: `${t}`, height: Math.floor(100 * Math.random()) + 120 }));
function M(e) {
    return e.id ?? e.src;
}
function O(e, t) {
    let s = V[t];
    return null == s ? 0 : s.height;
}
function T(e, t, s, l) {
    if (!(e > 0))
        return null == V[t]
            ? null
            : (0, n.jsx)("div", { className: N.qf, style: { animationDelay: `${75 * t}ms`, ...s } }, l);
}
function W(e, t) {
    return e > 0 ? "" : (V[t]?.id ?? "");
}
function D(e) {
    return e === c.TL.VIDEO;
}
function b(e, t) {
    let s = e.split("/").pop(),
        n = s?.split(".")[0];
    return null == n ||
        "" === n ||
        n.length < 4 ||
        (n.length >= 8 && /^[0-9a-f]+$/i.test(n)) ||
        (n.length > 12 && !/[-_ ]/.test(n) && /\d/.test(n)) ||
        /^(giphy|tenor|\d+[wh]?|xs|sm|md|lg|xl)$/i.test(n)
        ? F.intl.formatToPlainString(F.t["5iIGZI"], { index: t + 1 })
        : n;
}
function L(e) {
    let t = S.A.toURLSafe(e, document.baseURI),
        s = null != t && (y.BX(t) || y.i(t)) && t.pathname.toLowerCase().endsWith(".gif");
    return null != t &&
        (((y.BX(t) || y.i(t)) &&
            (t.pathname.toLowerCase().endsWith(".webp") || t.pathname.toLowerCase().endsWith(".avif"))) ||
            s)
        ? (s && t.searchParams.set("format", "webp"), t.searchParams.set("animated", "true"), t.toString())
        : e;
}
class G extends l.PureComponent {
    ref = null;
    _video = null;
    _image = null;
    _mounted = !0;
    constructor(e) {
        super(e);
        let { format: t, color: s, imagePool: n } = this.props;
        ((this.state = { color: null == s ? a().sample(P) : s, loaded: !1 }),
            D(t) ||
                ((this._image = n.getElement()),
                (this._image.onload = () => this.setState({ loaded: !0 })),
                (this._image.src = L(e.src))));
    }
    componentDidMount() {
        let {
            props: {
                format: e,
                src: t,
                coords: { width: s, height: n },
                videoPool: l,
            },
            ref: i,
        } = this;
        if (e !== c.TL.VIDEO || null == i) return;
        let r = l.getElement();
        ((r.oncanplay = this.handleCanPlay),
            (r.src = t),
            (r.width = s),
            (r.height = n),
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
            { imagePool: s, videoPool: n } = this.props;
        (null != e && ((this._image = null), s.poolElement(e)), null != t && ((this._video = null), n.poolElement(t)));
    }
    handleCanPlay = () => {
        this._mounted && this.setState({ loaded: !0 });
    };
    handleClick = (e) => {
        let { onClick: t, item: s, index: n } = this.props;
        null != t && t(s, n, { shiftKey: e.shiftKey });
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
            { loaded: l } = this.state;
        return l ? (0, n.jsx)("img", { src: L(e), width: t, height: s, className: N.nX, alt: "" }) : null;
    }
    render() {
        let {
                item: e,
                renderExtras: t,
                format: s,
                coords: l,
                focused: i,
                selected: r,
                tabIndex: o = -1,
                id: a,
                role: h,
                "aria-selected": c,
                "aria-pressed": d,
                "aria-label": m,
            } = this.props,
            { color: p, loaded: g } = this.state;
        return (0, n.jsxs)(u.D, {
            id: a,
            role: h,
            tabIndex: o,
            "aria-selected": c,
            "aria-pressed": d,
            "aria-label": m,
            innerRef: (e) => {
                this.ref = e;
            },
            className: N.Ke,
            "data-focused": i,
            "data-selected": r,
            onClick: this.handleClick,
            onContextMenu: this.handleContextMenu,
            style: { backgroundColor: g ? void 0 : p, ...l },
            children: [D(s) ? null : this.renderGIF(), null != t ? t(e) : null],
        });
    }
}
class H extends l.PureComponent {
    _masonryRef = l.createRef();
    _footerContent = null;
    prevResultQuery = null;
    state = { focusedId: null, footerHeight: 180 };
    componentDidMount() {
        let { resultType: e, data: t } = this.props;
        (e === k.dD.FAVORITES && ((0, R.Qh)(k.dD.FAVORITES), (0, R.H9)(t, k.dD.FAVORITES, { limit: null })),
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
    handleFocus = (e) => {
        let { current: t } = this._masonryRef;
        if (null == t) return;
        let s = t.getCoordsMap()[e];
        null != s &&
            (t.scrollIntoViewRect({ start: s.top - 10, end: s.top + s.height + 10 }), this.setState({ focusedId: e }));
    };
    selectItem(e, t, s) {
        let { onSelectGIF: n, resultType: l, data: i, resultQuery: r } = this.props;
        (null != n && n(e, s),
            (0, R.g4)({
                type: l,
                index: t,
                offset: this.props.searchOffset,
                limit: this.props.searchLimit,
                results: i.length,
                totalResults: this.props.searchTotalResults,
                query: r,
                gifId: e.id,
            }));
    }
    handleSelect = (e, t) => {
        let s,
            { data: n } = this.props,
            l = n.findIndex((t) => M(t) === e);
        (-1 !== l && (s = n[l]), null != s && this.selectItem(s, l, t));
    };
    handleClickItem = (e, t, s) => {
        this.selectItem(e, t, s);
    };
    handleContextMenu = (e, t) => {
        A.p5 &&
            (0, I.L3)(e, async () => {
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
                    s.e(22282),
                ]).then(s.bind(s, 400017));
                return (s) => (0, n.jsx)(e, { ...s, link: t.url });
            });
    };
    handleScroll = () => {
        let { resultQuery: e } = this.props,
            { current: t } = this._masonryRef;
        if (null == t) return;
        let { scrollTop: s, scrollHeight: n } = t.getScrollerState();
        n - s <= 1180 && (e !== this.prevResultQuery && (0, R._E)(e), (this.prevResultQuery = e));
    };
    renderItem = (e, t, s, l) => {
        if (e > 0) return null;
        let { focusedId: i } = this.state,
            { selectedGIF: r } = this.props,
            o = this.props.data[t];
        if (null == o) return null;
        let a = null != r && M(r) === M(o);
        return (0, n.jsx)(
            G,
            {
                item: o,
                index: t,
                format: o.format,
                src: o.src,
                coords: s,
                onClick: this.handleClickItem,
                onContextMenu: this.handleContextMenu,
                renderExtras: () => (0, n.jsx)(C.A, { className: N.uJ, ...o }),
                focused: M(o) === i,
                imagePool: this.props.imagePool,
                videoPool: this.props.videoPool,
                selected: a,
                "aria-label": b(o.src, t),
            },
            l,
        );
    };
    getItemHeight = (e, t, s) => {
        if (e > 0) return 0;
        let n = this.props.data[t];
        return null == n ? 0 : s * (n.height / n.width);
    };
    getItemKey = (e, t) => {
        if (e > 0) return null;
        let s = this.props.data[t];
        return null != s ? (s.id ?? s.src) : null;
    };
    getSectionHeight = (e) => (1 === e ? this.state.footerHeight : 0);
    renderSection = (e, t, s) => {
        let { onSelectSuggestion: l, suggestions: i } = this.props;
        return 1 === e
            ? (0, n.jsx)(
                  "div",
                  {
                      className: N.jZ,
                      style: t,
                      children: (0, n.jsxs)("div", {
                          ref: this.setFooterContent,
                          className: N.Xe,
                          children: [
                              (0, n.jsx)(m.E, {
                                  variant: "body-md/medium",
                                  color: "text-feedback-warning",
                                  className: N.Z4,
                                  children: F.intl.string(F.t["3JGJo2"]),
                              }),
                              (0, n.jsx)(p.e, {
                                  size: "sm",
                                  children: i.map((e) =>
                                      (0, n.jsx)(
                                          g.$,
                                          {
                                              variant: "secondary",
                                              onClick: () => {
                                                  l(e);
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
        return (0, n.jsx)("div", {
            className: N.LA,
            children:
                null != e
                    ? (0, n.jsxs)("div", {
                          className: N.BA,
                          children: [
                              t ? (0, n.jsx)(f.StarIcon, { size: "xs", color: "currentColor", className: N.$2 }) : null,
                              (0, n.jsx)("div", { className: N.i6, children: e }),
                          ],
                      })
                    : (0, n.jsx)("div", { className: N.Hc }),
        });
    }
    renderEmptyFavorites() {
        return (0, n.jsx)(v.Ip, {
            className: N.Xv,
            fade: !0,
            children: (0, n.jsxs)("div", {
                className: N.Ep,
                children: [
                    this.renderEmptyFavorite(F.intl.string(F.t["3gyw4Z"]), !0),
                    this.renderEmptyFavorite(F.intl.string(F.t.yThUi4)),
                    this.renderEmptyFavorite(F.intl.string(F.t.MeP0SF)),
                    Array.from({ length: 15 }).map((e, t) =>
                        (0, n.jsx)(l.Fragment, { children: this.renderEmptyFavorite() }, t),
                    ),
                    this.renderEmptyFavorite(F.intl.string(F.t["5u99Xb"])),
                    Array.from({ length: 16 }).map((e, t) =>
                        (0, n.jsx)(l.Fragment, { children: this.renderEmptyFavorite() }, t),
                    ),
                    this.renderEmptyFavorite(F.intl.string(F.t.o6CLL4)),
                ],
            }),
        });
    }
    renderContent = (e, t, s) => {
        let {
                className: l,
                data: i,
                resultQuery: o,
                query: a,
                resultType: h,
                suggestions: c,
                padding: d,
                itemGutter: u = 12,
            } = this.props,
            m = c.length > 0;
        return 0 === i.length && (o !== a || h === k.dD.TRENDING_GIFS)
            ? (0, n.jsx)(
                  w.f,
                  {
                      fade: !0,
                      className: r()(N.Xv, l),
                      sections: [V.length],
                      columns: e,
                      itemGutter: u,
                      padding: d,
                      getItemKey: W,
                      getItemHeight: O,
                      renderItem: T,
                      chunkSize: 128,
                  },
                  o,
              )
            : (0, n.jsx)(
                  w.f,
                  {
                      ref: this._masonryRef,
                      fade: !0,
                      itemGutter: u,
                      padding: d,
                      className: r()(N.Xv, l),
                      columns: e,
                      sections: m ? [i.length, 0] : [i.length],
                      getItemKey: this.getItemKey,
                      getItemHeight: this.getItemHeight,
                      renderItem: this.renderItem,
                      getSectionHeight: this.getSectionHeight,
                      renderSection: this.renderSection,
                      onScroll: this.handleScroll,
                      chunkSize: 128,
                  },
                  `${o}-${h ?? ""}`,
              );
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
        let { data: e, resultQuery: t, query: s, resultType: l } = this.props;
        if (0 === e.length && l !== k.dD.TRENDING_GIFS) {
            if (l === k.dD.FAVORITES)
                return 0 === s.length
                    ? this.renderEmptyFavorites()
                    : (0, n.jsx)(x.A, { message: F.intl.string(F.t.ZH4o6l), className: N.wV });
            else if (t === s) return (0, n.jsx)(x.A, { message: F.intl.string(F.t["5dX4UM"]), className: N.wV });
        }
        return (0, n.jsx)(
            _.A,
            {
                getItemGrid: this.getItemGrid,
                getCoordsMap: this.getCoordsMap,
                onFocus: this.handleFocus,
                onSelect: this.handleSelect,
                children: (0, n.jsx)(j.A, { desiredItemWidth: 200, maxColumns: 8, children: this.renderContent }),
            },
            t,
        );
    }
}
function U() {
    let { renderWindow: e } = l.useContext(E.Ay),
        t = e.document,
        [s] = l.useState(
            () =>
                new h(
                    () => t.createElement("img"),
                    (e) => {
                        ((e.onload = null), (e.src = ""));
                    },
                ),
        ),
        [n] = l.useState(
            () =>
                new h(
                    () => {
                        let e = t.createElement("video");
                        return (
                            (e.className = N.nX),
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
    return { imagePool: s, videoPool: n };
}
let K = function (e) {
    let t = U();
    return (0, n.jsx)(H, { ...e, ...t });
};
