n.d(t, { X8: () => p, S8: () => N, Ay: () => C });
var i = n(477900),
    r = n(582128),
    a = n(503698),
    s = n.n(a),
    l = n(435558),
    o = n(761929),
    d = n(775602),
    c = n(333007),
    u = n(615300),
    _ = n(621466),
    E = n(652215);
class A extends r.PureComponent {
    _ref = r.createRef();
    _height = 0;
    _width = 0;
    _dragStart = { x: 0, y: 0 };
    _lastPointer = { x: 0, y: 0 };
    _offsetX = 0;
    _offsetY = 0;
    _removeListeners = () => {};
    static defaultProps = {
        maxX: 0,
        maxY: 0,
        minY: 0,
        minX: 0,
        initialX: 0,
        initialY: 0,
        disabled: !1,
        dragAnywhere: !1,
    };
    constructor(e) {
        super(e);
        let t = new u.A.Value(e.initialX),
            n = new u.A.Value(e.initialY);
        this.state = { dragging: !1, position: new u.A.ValueXY({ x: t, y: n }) };
    }
    componentDidMount() {
        let { initialX: e, initialY: t } = this.props;
        this.setPosition(e, t);
    }
    componentWillUnmount() {
        this._removeListeners();
    }
    animateToPosition(e, t) {
        let n = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {},
            i = arguments.length > 3 ? arguments[3] : void 0,
            r = !(arguments.length > 4) || void 0 === arguments[4] || arguments[4];
        r && this.grabDimensions();
        let a = this.translate(e, t);
        u.A.spring(this.state.position, { toValue: { x: a.x, y: a.y }, ...n }).start(i);
    }
    setPosition(e, t) {
        let n = !(arguments.length > 2) || void 0 === arguments[2] || arguments[2];
        n && this.grabDimensions();
        let i = this.translate(e, t);
        this.state.position.setValue({ x: i.x, y: i.y });
    }
    getNode() {
        let e = this._ref.current;
        return e?.componentRef ?? e?.refs?.node ?? null;
    }
    grabDimensions() {
        let e = this.getNode();
        (0, _.vq)(e) && ((this._height = e.clientHeight), (this._width = e.clientWidth));
    }
    getTranslation() {
        let { position: e } = this.state;
        return { x: e.x._value, y: e.y._value };
    }
    translate(e, t) {
        let { maxX: n, maxY: i, minX: r, minY: a } = this.props;
        return (
            e < r ? (e = r) : e > n - this._width && (e = n - this._width),
            t < a ? (t = a) : t > i - this._height && (t = i - this._height),
            { x: e, y: t }
        );
    }
    render() {
        let { dragging: e, position: t } = this.state,
            { className: n, children: r } = this.props,
            a = [0, 1],
            s = ["0px", "1px"],
            l = u.A.accelerate({
                pointerEvents: e ? "none" : "auto",
                cursor: e ? "grabbing" : null != this.props.selector ? "auto" : "grab",
                transform: [
                    { translateX: t.x.interpolate({ inputRange: a, outputRange: s }) },
                    { translateY: t.y.interpolate({ inputRange: a, outputRange: s }) },
                ],
                ...this.props.style,
            });
        return (0, i.jsx)(u.A.div, {
            ref: this._ref,
            className: n,
            onMouseDown: this.handleMouseDown,
            style: l,
            onDragStart: this.handleHTMLDragStart,
            children: r,
        });
    }
    handleHTMLDragStart = (e) => {
        e.preventDefault();
    };
    handleMouseDown = (e) => {
        this.props.usePointerEvents || this.beginDrag(e.nativeEvent, e.target);
    };
    beginDrag = (() => {
        var e = this;
        return function (t) {
            let n = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : t.target,
                { dragAnywhere: i, disabled: r, selector: a } = e.props;
            if (r) return;
            let { position: s } = e.state;
            if ((0, _.vq)(n, Element) && t.button === E.hE4.PRIMARY && (i || (null != a && null != n.closest(a)))) {
                (e.grabDimensions(),
                    (e._dragStart = { x: t.clientX, y: t.clientY }),
                    (e._lastPointer = e._dragStart),
                    (e._offsetX = t.clientX - s.x._value),
                    (e._offsetY = t.clientY - s.y._value));
                let n = t.view;
                if (null == n) return;
                e._removeListeners();
                let i = !0 === e.props.usePointerEvents,
                    r = i ? "pointermove" : "mousemove",
                    a = i ? "pointerup" : "mouseup";
                (n.addEventListener(r, e.handleMouseMove, i),
                    n.addEventListener(a, e.handleMouseUp, i),
                    i && n.addEventListener("pointercancel", e.handleMouseUp, !0),
                    (e._removeListeners = () => {
                        (n.removeEventListener(r, e.handleMouseMove, i),
                            n.removeEventListener(a, e.handleMouseUp, i),
                            i && n.removeEventListener("pointercancel", e.handleMouseUp, !0));
                    }));
            }
        };
    })();
    handleMouseMove = (e) => {
        e.preventDefault();
        let { onDragStart: t, onDrag: n, disabled: i } = this.props;
        if (i) return;
        this._lastPointer = { x: e.clientX, y: e.clientY };
        let { dragging: r, dragging: a } = this.state,
            s = r;
        (!r &&
            ((e, t) => {
                let { x: n, y: i } = e,
                    { x: r, y: a } = t;
                return Math.pow(n - r, 2) + Math.pow(i - a, 2);
            })(this._dragStart, { x: e.clientX, y: e.clientY }) > 9 &&
            (s = !0),
            s &&
                (this.animateToPosition(
                    e.clientX - this._offsetX,
                    e.clientY - this._offsetY,
                    { tension: 80, friction: 8 },
                    null,
                    !1,
                ),
                (0, c.flushSync)(() => {
                    (this.setState({ dragging: s }), a || t?.(e.clientX, e.clientY), n?.(e.clientX, e.clientY));
                })));
    };
    handleMouseUp = (e) => {
        (this._removeListeners(),
            this.state.dragging &&
                (0, c.flushSync)(() => {
                    this.setState({ dragging: !1 });
                    let { onDragEnd: t } = this.props,
                        n = "pointercancel" === e.type ? this._lastPointer : { x: e.clientX, y: e.clientY };
                    t?.(n.x, n.y);
                }));
    };
}
var f = n(699426),
    h = n(806931),
    I = n(155819);
let p = { top: 80, bottom: 132, left: 80, right: 80 },
    m = { [E.CUs.TOP_RIGHT]: I.En, [E.CUs.TOP_LEFT]: I.rG, [E.CUs.BOTTOM_LEFT]: I.j$, [E.CUs.BOTTOM_RIGHT]: I.Ue },
    g = {
        [E.CUs.TOP_RIGHT]: o.R.HORIZONTAL_LEFT,
        [E.CUs.TOP_LEFT]: o.R.HORIZONTAL_RIGHT,
        [E.CUs.BOTTOM_LEFT]: o.R.HORIZONTAL_RIGHT,
        [E.CUs.BOTTOM_RIGHT]: o.R.HORIZONTAL_LEFT,
    };
function T(e, t) {
    let n = 40 * Math.round(e / 40);
    return (0, l.clamp)(n, t.minWidth, t.maxWidth);
}
function S(e) {
    let {
            resizableNode: t,
            onResizeStart: n,
            onResize: a,
            onResizeEnd: l,
            resizeConfig: d,
            position: c,
            hasToolbarAbove: u,
        } = e,
        _ = (0, o.A)({
            minDimension: d.minWidth,
            maxDimension: d.maxWidth + 20 * (!1 !== d.allowOvershoot),
            resizableDomNodeRef: t,
            onElementResize: a,
            onElementResizeEnd: l,
            orientation: g[c],
            usePointerEvents: !0,
        }),
        A = r.useCallback(
            (e) => {
                0 === e.button &&
                    (e.preventDefault(),
                    e.stopPropagation(),
                    e.currentTarget.setPointerCapture?.(e.pointerId),
                    n(),
                    _(e));
            },
            [_, n],
        );
    return (0, i.jsx)("div", {
        onPointerDown: A,
        className: s()(I.Di, m[c], { [I.nq]: u && (c === E.CUs.BOTTOM_LEFT || c === E.CUs.BOTTOM_RIGHT) }),
    });
}
class N extends r.PureComponent {
    static defaultProps = { hidden: !1, roundCorners: !0 };
    state = { isResizing: !1 };
    _draggable;
    _innerDivRef = r.createRef();
    _resizeObserver;
    _width = null;
    _isDragging = !1;
    _isSnapping = !1;
    _snapGeneration = 0;
    _boundWidth = 0;
    _boundHeight = 0;
    _velocityX = 0;
    _velocityY = 0;
    _lastMoveTime;
    _lastMoveX = 0;
    _lastMoveY = 0;
    componentDidMount() {
        this.setPosition(this.props.position);
    }
    componentDidUpdate(e) {
        if (
            (!0 !== this.props.isMediaPip ||
                e.position === this.props.position ||
                this._isSnapping ||
                this.animateToPosition(this.props.position),
            null != this.props.width && null != this.props.resizeConfig && e.width !== this.props.width)
        ) {
            let t = this._width ?? e.width ?? this.props.width;
            ((this._width = this.props.width),
                null != this._innerDivRef.current &&
                    (Math.abs(t - this._width) > 40 && (this._innerDivRef.current.style.transition = "none"),
                    (this._innerDivRef.current.style.width = `${this.props.width}px`)));
        }
        (e.edgeOffsetTop !== this.props.edgeOffsetTop ||
            e.edgeOffsetLeft !== this.props.edgeOffsetLeft ||
            e.edgeOffsetBottom !== this.props.edgeOffsetBottom ||
            e.edgeOffsetRight !== this.props.edgeOffsetRight ||
            e.maxX !== this.props.maxX ||
            e.maxY !== this.props.maxY ||
            e.dockedRect !== this.props.dockedRect ||
            e.roundCorners !== this.props.roundCorners) &&
            (this.ensureIsInPosition(), this.ensureWidth());
    }
    componentWillUnmount() {
        (this._snapGeneration++, this._resizeObserver?.disconnect());
    }
    getPosition(e) {
        let t = this._innerDivRef.current;
        if (null != t) {
            let e = t.getBoundingClientRect();
            ((this._boundWidth = e.width), (this._boundHeight = e.height));
        }
        let {
                edgeOffsetTop: n,
                edgeOffsetLeft: i,
                edgeOffsetBottom: r,
                edgeOffsetRight: a,
                maxX: s,
                maxY: l,
                dockedRect: o,
                getDockedRectPositionY: d,
            } = this.props,
            c = Math.round(n),
            u = Math.round(l - r - this._boundHeight),
            _ = Math.round(i),
            A = Math.round(s - a - this._boundWidth);
        if (null != o) return { y: d?.(o.y) ?? o.y ?? 0, x: o?.x ?? 0 };
        switch (e) {
            case E.CUs.TOP_LEFT:
                return { y: c, x: _ };
            case E.CUs.BOTTOM_LEFT:
                return { y: u, x: _ };
            case E.CUs.TOP_RIGHT:
                return { y: c, x: A };
            default:
                return { y: u, x: A };
        }
    }
    setPosition(e) {
        let { x: t, y: n } = this.getPosition(e);
        this._draggable?.setPosition(t, n);
    }
    animateToPosition(e, t) {
        let { x: n, y: i } = this.getPosition(e);
        if (!0 === this.props.isMediaPip && d.Ay.useReducedMotion) {
            (this._draggable?.setPosition(n, i), t?.());
            return;
        }
        this._draggable?.animateToPosition(n, i, !0 === this.props.isMediaPip ? { tension: 170, friction: 26 } : {}, t);
    }
    getSettledRect(e) {
        let t = this._innerDivRef.current?.getBoundingClientRect();
        if (null == t || null == this._draggable) return null;
        let n = this._draggable.getTranslation(),
            i = this.getPosition(e),
            r = t.left + i.x - n.x,
            a = t.top + i.y - n.y;
        return { left: r, top: a, right: r + t.width, bottom: a + t.height };
    }
    ensureIsInPosition = () => {
        this.setPosition(this.props.position);
    };
    ensureWidth = () => {
        let { onResize: e, edgeOffsetLeft: t, edgeOffsetRight: n, maxX: i, resizeConfig: r } = this.props;
        if (null == r) return;
        let a = T(i - (t + n), r);
        this.getWidth() > a && ((this._width = a), e?.(a));
    };
    calculateDecayingPosition(e, t, n, i) {
        return { x: e + 200 * n, y: t + 200 * i };
    }
    getXOffset() {
        let { position: e, edgeOffsetLeft: t, edgeOffsetRight: n } = this.props;
        switch (e) {
            case E.CUs.TOP_LEFT:
            case E.CUs.BOTTOM_LEFT:
                return -t;
            default:
                return n;
        }
    }
    getYOffset() {
        let { position: e, edgeOffsetTop: t, edgeOffsetBottom: n } = this.props;
        switch (e) {
            case E.CUs.TOP_LEFT:
            case E.CUs.TOP_RIGHT:
                return -t;
            default:
                return n;
        }
    }
    getWidth() {
        let { width: e } = this.props,
            t = this._width ?? e ?? h.fG[h.R8.VIDEO],
            { resizeConfig: n, aspectRatio: i, fixedHeight: r } = this.props;
        return null != n && (null != i || null != r) ? (0, l.clamp)(t, n.minWidth, n.maxWidth) : t;
    }
    get inPopout() {
        return this.props.appContext === E.BRT.POPOUT;
    }
    handleSetInnerDivRef = (e) => {
        this._innerDivRef.current = e;
        let t = e?.ownerDocument.defaultView;
        null != e &&
            null != t &&
            ((this._resizeObserver = new t.ResizeObserver(this.handleInnerResize)), this._resizeObserver?.observe(e));
    };
    handleInnerResize = () => {
        (!0 === this.props.isMediaPip && (this._isDragging || this._isSnapping)) || this.ensureIsInPosition();
        let { id: e, onHeightChange: t } = this.props;
        null != t &&
            null != this._innerDivRef.current &&
            t(e, this._innerDivRef.current.getBoundingClientRect().height);
    };
    handleSetDraggableRef = (e) => {
        this._draggable = e;
    };
    handleResizeStart = () => this.setState({ isResizing: !0 });
    handleResize = (e) => {
        ((this._width = e), this.state.isResizing || this.setState({ isResizing: !0 }));
    };
    handleResizeEnd = (e) => {
        let { onResize: t, resizeConfig: n } = this.props;
        if (null == n) return;
        let i = T(e, n);
        ((this._width = i),
            t?.(i),
            this.setState({ isResizing: !1 }),
            this.ensureWidth(),
            this.props.onResizeEnd?.(this.getWidth()));
    };
    startHandleDrag(e) {
        this.state.isResizing ||
            (this._isSnapping &&
                (this._snapGeneration++, (this._isSnapping = !1), this.props.onDragSettle?.(this.props.id, null)),
            this._draggable?.beginDrag(e));
    }
    handleDragStart = (e, t) => {
        ((this._isDragging = !0),
            (this._isSnapping = !1),
            this._snapGeneration++,
            (this._velocityX = 0),
            (this._velocityY = 0),
            (this._lastMoveX = e),
            (this._lastMoveY = t),
            (this._lastMoveTime = new Date()),
            this.props.onDragStart?.(e, t));
    };
    handleDrag = (e, t) => {
        let n = new Date(),
            i = Number(n) - Number(this._lastMoveTime);
        0 !== i &&
            ((this._velocityX = (e - this._lastMoveX) / i),
            (this._velocityY = (t - this._lastMoveY) / i),
            (this._lastMoveX = e),
            (this._lastMoveY = t),
            (this._lastMoveTime = n));
    };
    handleDragEnd = (e, t) => {
        let n,
            { maxX: i, maxY: r } = this.props,
            a = this.calculateDecayingPosition(e, t, this._velocityX, this._velocityY),
            s = !0,
            l = !0;
        (a.x > i / 2 && (l = !1),
            a.y > r / 2 && (s = !1),
            (n =
                s && l
                    ? E.CUs.TOP_LEFT
                    : s && !l
                      ? E.CUs.TOP_RIGHT
                      : !s && l
                        ? E.CUs.BOTTOM_LEFT
                        : E.CUs.BOTTOM_RIGHT));
        let o = this.getSettledRect(n);
        ((this._isDragging = !1), (this._isSnapping = !0));
        let d = ++this._snapGeneration;
        if ((this.props.onDragEnd?.(e, t), n !== this.props.position)) {
            let { id: e, onMove: t } = this.props;
            t?.(e, n);
        }
        (this.props.onDragRelease?.(this.props.id, { x: e, y: t }, o),
            this.animateToPosition(n, () => {
                d === this._snapGeneration &&
                    ((this._isSnapping = !1),
                    this.setPosition(n),
                    this.props.onDragSettle?.(
                        this.props.id,
                        this._innerDivRef.current?.getBoundingClientRect() ?? null,
                    ));
            }));
    };
    render() {
        let {
                maxX: e,
                maxY: t,
                dragInsetTop: n,
                dockedRect: r,
                hidden: a,
                roundCorners: l,
                className: o,
                position: c,
                resizeConfig: u,
            } = this.props,
            _ = this.getWidth(),
            E = {};
        return (
            null != r
                ? (E = { transform: `translate3d(${r.x}, ${r.y}, 0)`, width: r.width, height: r.height })
                : null != u &&
                  (E = {
                      width: _,
                      transition:
                          this.state.isResizing || (!0 === this.props.isMediaPip && d.Ay.useReducedMotion)
                              ? "none"
                              : "width 0.2s ease-in-out",
                  }),
            (null != this.props.aspectRatio || null != this.props.fixedHeight) &&
                (E = {
                    ...E,
                    position: "relative",
                    aspectRatio: this.props.aspectRatio,
                    height: this.props.fixedHeight,
                    maxWidth: u?.maxWidth,
                }),
            !0 === this.props.isMediaPip &&
                (E = {
                    ...E,
                    height: void 0,
                    aspectRatio: void 0,
                    "--custom-media-aspect-ratio": this.props.aspectRatio ?? "auto",
                    "--custom-media-height": null != this.props.fixedHeight ? `${this.props.fixedHeight}px` : "auto",
                }),
            (0, i.jsxs)(A, {
                dragAnywhere: null == this.props.dragHandleSelector,
                selector: this.props.dragHandleSelector,
                usePointerEvents: null != this.props.dragHandleSelector,
                ref: this.handleSetDraggableRef,
                className: s()(I.GE, o, { [I.R]: a, [I.w4]: this.state.isResizing, [I.Vq]: l }),
                maxX: e,
                maxY: t,
                minY: n ?? 0,
                disabled: null != r,
                onDragStart: this.handleDragStart,
                onDrag: this.handleDrag,
                onDragEnd: this.handleDragEnd,
                children: [
                    (0, i.jsx)("div", { ref: this.handleSetInnerDivRef, style: E, children: this.props.children }),
                    null != u
                        ? (0, i.jsx)(S, {
                              onResizeStart: this.handleResizeStart,
                              onResize: this.handleResize,
                              onResizeEnd: this.handleResizeEnd,
                              resizableNode: this._innerDivRef,
                              resizeConfig: u,
                              position: c,
                              hasToolbarAbove: (n ?? 0) > 0,
                          })
                        : null,
                ],
            })
        );
    }
}
let C = r.memo(function (e) {
    let {
            selectedPIPWindow: t,
            pipWindows: n,
            pipWidth: a,
            maxX: l,
            maxY: o,
            onWindowMove: d,
            onWindowResize: c,
            onWindowHeightChange: u,
            dockedRect: _,
            pictureInPictureComponents: A,
            appContext: h,
            roundCorners: m,
            resizeConfig: g,
            className: T,
            getDockedRectPositionY: S,
        } = e,
        [C, O] = r.useState(!1),
        R = r.useMemo(
            () =>
                null == t
                    ? null
                    : n.map((e) => {
                          if (e.id !== t.id && e.component !== E.o1q.ACTIVITY && e.component !== E.o1q.FRAME)
                              return null;
                          let n = "string" == typeof e.component ? A[e.component] : e.component;
                          return (0, i.jsx)(n, { width: a, ...e.props }, e.id);
                      }),
            [n, t, a, A],
        ),
        y = r.useCallback(() => {
            O(!0);
        }, []),
        L = r.useCallback(() => {
            O(!1);
        }, []),
        b = r.useCallback(
            (e, t) => {
                u?.(t);
            },
            [u],
        ),
        D = r.useMemo(() => n.some((e) => e.component === E.o1q.ACTIVITY), [n]),
        v = r.useMemo(() => n.some((e) => e.component === E.o1q.FRAME), [n]);
    return null == t
        ? (0, i.jsx)(f.Ay, { children: (0, i.jsx)("div", { className: I._I }) })
        : (0, i.jsx)(f.Ay, {
              children: (0, i.jsx)("div", {
                  className: s()(I._I, { [I.cB]: C }, T),
                  children: (0, i.jsx)(N, {
                      appContext: h,
                      position: t.position,
                      id: t.id,
                      hidden: t.hidden,
                      onMove: d,
                      onResize: c,
                      onHeightChange: b,
                      onDragStart: y,
                      onDragEnd: L,
                      maxX: l,
                      maxY: o,
                      width: a,
                      dockedRect: _,
                      getDockedRectPositionY: S,
                      edgeOffsetTop: p.top,
                      edgeOffsetBottom: p.bottom,
                      edgeOffsetLeft: p.left,
                      edgeOffsetRight: p.right,
                      roundCorners: m,
                      resizeConfig: D || v ? void 0 : g,
                      children: R,
                  }),
              }),
          });
});
