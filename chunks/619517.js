var s = i(477900),
    a = i(582128),
    r = i(435558),
    n = i(731738),
    o = i(831259),
    l = i(251843),
    d = i(945810),
    h = i(693875),
    c = i(776231),
    u = i(913379),
    g = i(964404),
    p = i(544180),
    m = i(129230),
    y = i(486020),
    v = i(515718),
    _ = i(835517),
    A = i(373570),
    L = i(652215),
    b = i(838541);
let R = /\.png($|\?|#)/i;
class f extends a.Component {
    static visibilityObserver = new o.j({ threshold: 0.6 });
    static _lazyLoadTargets = new WeakMap();
    static _lazyLoadIO =
        "u" > typeof IntersectionObserver
            ? new IntersectionObserver(
                  (e) => {
                      for (let t of e)
                          if (t.isIntersecting) {
                              let e = f._lazyLoadTargets.get(t.target);
                              null != e &&
                                  (f._lazyLoadIO?.unobserve(t.target),
                                  f._lazyLoadTargets.delete(t.target),
                                  e._triggerLazyLoad());
                          }
                  },
                  { threshold: 0, rootMargin: "300px" },
              )
            : null;
    static defaultProps = {
        shouldLink: !1,
        autoPlay: !1,
        animated: !1,
        minWidth: 0,
        minHeight: 0,
        shouldRenderAccessory: !0,
        srcIsAnimated: !1,
    };
    static isAnimated(e) {
        let { src: t, original: i, animated: s, srcIsAnimated: a } = e;
        return s || (0, A.yt)(null != i && "" !== i ? i : t, a);
    }
    static isSrcPNG(e) {
        let { src: t } = e;
        return R.test(t);
    }
    static isSrcAVIF(e) {
        let { src: t } = e;
        return A.p4.test(t);
    }
    static getFormatQuality(e) {
        let { src: t, original: i, animated: s, srcIsAnimated: a, freeze: r = !1 } = e,
            n = null,
            o = null;
        return (
            y.QB && (r || !f.isAnimated({ src: t, original: i, animated: s, srcIsAnimated: a }))
                ? ((n = "webp"), (f.isSrcPNG({ src: t }) || f.isSrcAVIF({ src: t })) && (o = "lossless"))
                : r && (n = "png"),
            { format: n, quality: o }
        );
    }
    static preloadImage(e) {
        let {
            src: t,
            dimensions: { maxWidth: i, maxHeight: s, imageWidth: a, imageHeight: r },
            options: { srcIsAnimated: n, original: o, animated: l, sourceMetadata: d, freeze: h },
            callback: u,
        } = e;
        if (1 === a && 1 === r) return;
        let { format: g, quality: p } = f.getFormatQuality({
                src: t,
                original: o,
                animated: l,
                srcIsAnimated: n,
                freeze: h,
            }),
            m = (0, c.AE)({
                src: t,
                width: a,
                height: r,
                maxWidth: i,
                maxHeight: s,
                srcIsAnimated: n,
                animated: !h,
                format: g,
                quality: p,
            }),
            y = performance.now();
        return (0, c.yt)(m, (e, i) => {
            (f.trackLoadingCompleted({
                error: e,
                imageData: i,
                trigger: "PRELOAD",
                startLoadingTime: y,
                readyState: L.Rv1.READY,
                format: g,
                quality: p,
                imageProps: { src: t, width: a, height: r, sourceMetadata: d, original: o },
            }),
                u?.(e, i));
        });
    }
    static async trackLoadingCompleted(e) {
        let {
            error: t,
            imageData: i,
            trigger: s,
            startLoadingTime: a,
            readyState: r,
            format: o,
            quality: l,
            displayWidth: d = null,
            displayHeight: h = null,
            imageProps: { src: c, height: y, width: v, original: A, sourceMetadata: b },
        } = e;
        if ((t && u.A.increment({ name: n.K.IMAGE_LOAD_ERROR }), !I.getConfig({ location: "lazy_image" }).enabled))
            return;
        let R = await fetch(i.url).catch(() => void 0),
            f = R?.headers?.get("content-length"),
            S = null != f ? Number(f) : null,
            O = Math.round(performance.now() - a);
        m.default.track(L.HAw.IMAGE_LOADING_COMPLETED, {
            duration_ms: O,
            requested_height: i.height,
            requested_width: i.width,
            height: y,
            width: v,
            original_url: A,
            url: c,
            requested_url: i.url,
            format: o,
            quality: l,
            state: t ? L.Rv1.ERROR : r,
            data_saving_mode: g.Ay.dataSavingMode,
            low_quality_image_mode: g.Ay.dataSavingMode,
            trigger: s,
            size: S,
            message_id: b?.message?.id,
            message_sent_timestamp: b?.message?.timestamp.getTime(),
            device_pixel_ratio: (0, _.A)(),
            display_width: d,
            display_height: h,
            connection_type: p.A.getType(),
            effective_connection_speed: p.A.getEffectiveConnectionSpeed(),
            service_provider: p.A.getServiceProvider(),
        });
    }
    state = { readyState: L.Rv1.LOADING, hasMouseOver: !1, hasFocus: !1 };
    startLoadingTime = performance.now();
    _cancellers = new Set();
    _unmounted = !1;
    _imageRef = a.createRef();
    constructor(e) {
        (super(e),
            (0, c.LE)(this.getSrc(this.getRatio(), f.isAnimated(this.props))) && (this.state.readyState = L.Rv1.READY));
    }
    componentDidMount() {
        let { readyState: e } = this.state;
        if (e === L.Rv1.LOADING)
            if (S.getConfig({ location: "LazyImage_componentDidMount" }).enabled) {
                let e = this._imageRef.current;
                null != e && null != f._lazyLoadIO
                    ? (f._lazyLoadTargets.set(e, this), f._lazyLoadIO.observe(e))
                    : this.loadImage(this.getSrc(this.getRatio(), f.isAnimated(this.props)), this.handleImageLoad);
            } else this.loadImage(this.getSrc(this.getRatio(), f.isAnimated(this.props)), this.handleImageLoad);
        f.isAnimated(this.props) && this.observeVisibility();
    }
    componentDidUpdate(e) {
        let t = f.isAnimated(this.props);
        f.isAnimated(e) !== t && (t ? this.observeVisibility() : this.unobserveVisibility());
    }
    componentWillUnmount() {
        this._unmounted = !0;
        let e = this._imageRef.current;
        (null != e && (f._lazyLoadIO?.unobserve(e), f._lazyLoadTargets.delete(e)),
            f.isAnimated(this.props) && this.unobserveVisibility(),
            this._cancellers.forEach((e) => e()),
            this._cancellers.clear());
    }
    observeVisibility = () => {
        f.visibilityObserver.observe(this, this._imageRef);
    };
    unobserveVisibility = () => {
        f.visibilityObserver.unobserve(this);
    };
    getSrc(e) {
        let t = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
            i = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
            { src: s, width: a, height: r, maxWidth: n, maxHeight: o, mediaLayoutType: l } = this.props,
            d = l === b.d.MOSAIC && !i,
            { format: h, quality: u } = f.getFormatQuality({ ...this.props, freeze: t });
        return (0, c.AE)({
            src: s,
            width: a,
            height: r,
            ratio: e,
            maxWidth: d ? n : void 0,
            maxHeight: d ? o : void 0,
            format: h,
            quality: u,
            animated: !t,
            srcIsAnimated: this.props.srcIsAnimated,
        });
    }
    getRatio() {
        let {
            width: e,
            height: t,
            maxWidth: i = 400,
            maxHeight: s = 300,
            mediaLayoutType: a,
            useFullWidth: r,
        } = this.props;
        return a === b.d.MOSAIC && r
            ? (0, v.V)({ width: e, height: t, maxWidth: i, maxHeight: s })
            : (0, v.U8)({ width: e, height: t, maxWidth: i, maxHeight: s });
    }
    getType() {
        let { mediaLayoutType: e, responsive: t } = this.props;
        return e ?? (t ? b.d.RESPONSIVE : b.d.STATIC);
    }
    getDisplayDimensions(e) {
        let { width: t, height: i, minWidth: s, minHeight: a, maxWidth: n, maxHeight: o } = this.props;
        return {
            width: (0, r.clamp)(Math.round(t * e), s ?? 0, n ?? 1 / 0),
            height: (0, r.clamp)(Math.round(i * e), a ?? 0, o ?? 1 / 0),
        };
    }
    _triggerLazyLoad() {
        this._unmounted ||
            this.state.readyState !== L.Rv1.LOADING ||
            this.loadImage(this.getSrc(this.getRatio(), f.isAnimated(this.props)), this.handleImageLoad);
    }
    loadImage(e, t) {
        let { width: i, height: s } = this.props;
        if (((this.startLoadingTime = performance.now()), 1 === i && 1 === s)) return;
        let a = (0, c.yt)(e, (e, i) => {
            (null != a && this._cancellers.delete(a), t?.(e, i));
        });
        null != a && this._cancellers.add(a);
    }
    handleImageLoad = (e, t) => {
        this._unmounted ||
            this.setState({ readyState: e ? L.Rv1.ERROR : L.Rv1.READY }, () => {
                let { format: i, quality: s } = f.getFormatQuality(this.props),
                    a = this.getDisplayDimensions(this.getRatio());
                f.trackLoadingCompleted({
                    error: e,
                    imageData: t,
                    trigger: this.props.trigger ?? "LOAD",
                    startLoadingTime: this.startLoadingTime,
                    readyState: this.state.readyState,
                    format: i,
                    quality: s,
                    displayWidth: a.width,
                    displayHeight: a.height,
                    imageProps: this.props,
                });
            });
    };
    onMouseEnter = (e) => {
        f.isAnimated(this.props) && this.setState({ hasMouseOver: !0 });
        let { onMouseEnter: t } = this.props;
        t?.(e);
    };
    onMouseLeave = (e) => {
        f.isAnimated(this.props) && this.setState({ hasMouseOver: !1 });
        let { onMouseLeave: t } = this.props;
        t?.(e);
    };
    onFocus = (e) => {
        f.isAnimated(this.props) && this.setState({ hasFocus: !0 });
    };
    onBlur = (e) => {
        let { currentTarget: t, relatedTarget: i } = e;
        t.contains(i) || this.setState({ hasFocus: !1 });
    };
    onClick = (e) => {
        let { onZoom: t, onClick: i } = this.props,
            s = { zoomThumbnailPlaceholder: this.getSrc(this.getRatio(), !1, !0), trigger: "CLICK" };
        null != i ? i(e, s) : null != t && (e.preventDefault(), t(e, s));
    };
    renderAccessory = () => {
        let { hasMouseOver: e, hasFocus: t } = this.state,
            i = null != this.props.renderAccessory ? this.props.renderAccessory() : null;
        return this.props.shouldRenderAccessory ? (e || t ? i : (0, s.jsx)(h.A, {})) : null;
    };
    render() {
        let {
                alt: e,
                zoomThumbnailPlaceholder: t,
                onZoom: i,
                shouldLink: a,
                onContextMenu: r,
                autoPlay: n,
                original: o,
                className: d,
                imageClassName: h,
                children: c,
                animated: u,
                shouldAnimate: g,
                freeze: p,
                minWidth: m,
                minHeight: y,
                onClick: v,
                renderAccessory: _,
                tabIndex: A,
                limitResponsiveWidth: b,
                useFullWidth: R,
                placeholder: I,
                placeholderVersion: O,
                dataSafeSrc: M,
                srcIsAnimated: w,
            } = this.props,
            { readyState: D, hasMouseOver: C, hasFocus: E } = this.state,
            z = null != i,
            T = this.getRatio(),
            { width: k, height: F } = this.getDisplayDimensions(T),
            P = S.getConfig({ location: "LazyImage_render" }).enabled,
            V = {
                alt: e,
                readyState: D,
                onContextMenu: r ?? void 0,
                zoomable: z,
                className: d,
                imageClassName: h,
                minWidth: m,
                minHeight: y,
                mediaLayoutType: this.getType(),
                limitResponsiveWidth: b,
                useFullWidth: R,
                tabIndex: A,
                width: k,
                height: F,
                src: "",
                placeholder: I,
                placeholderVersion: O,
                dataSafeSrc: M,
                srcIsAnimated: w,
                children:
                    null != c
                        ? (e) => {
                              let { src: t, size: i, alt: s, mediaLayoutType: a } = e;
                              return c({ src: t, size: i, alt: s, mediaLayoutType: a });
                          }
                        : void 0,
                onMouseEnter: this.onMouseEnter,
                onMouseLeave: this.onMouseLeave,
                onFocus: this.onFocus,
                onBlur: this.onBlur,
            };
        if (1 === V.width && 1 === V.height) return null;
        switch (
            ((z || null != v) && (V.onClick = this.onClick), a && (V.original = null != o && "" !== o ? o : V.src), D)
        ) {
            case L.Rv1.LOADING:
                null != t && (V.src = t);
                break;
            case L.Rv1.READY:
                if (f.isAnimated(this.props)) {
                    V.onMouseLeave = this.onMouseLeave;
                    let e = (n || C || E) && (null == g || g) && f.visibilityObserver.isVisible(this);
                    (e
                        ? ((V.src = this.getSrc(T, p)), (V.renderAccessory = _))
                        : ((V.src = this.getSrc(T, p || !u || !n)), (V.renderAccessory = this.renderAccessory)),
                        null != c &&
                            (V.children = (t) => {
                                let { src: i, size: s, alt: a, mediaLayoutType: r } = t;
                                return c({ src: i, size: s, animating: e, alt: a, mediaLayoutType: r });
                            }));
                } else V.src = this.getSrc(T);
        }
        return (0, s.jsx)(l._, { disableLoadingSpinner: P, ref: this._imageRef, ...V });
    }
}
let I = (0, d.mj)({
        name: "2026-03-image-load-metrics",
        kind: "user",
        defaultConfig: { enabled: !1 },
        variations: { 0: { enabled: !1 }, 1: { enabled: !1 }, 2: { enabled: !0 } },
    }),
    S = (0, d.mj)({
        name: "2026-02-lazy-load-all-images",
        kind: "user",
        defaultConfig: { enabled: !1 },
        variations: { 1: { enabled: !0 } },
    });
i.d(t, {}, { A: f });
