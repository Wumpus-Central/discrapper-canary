var l = r(477900),
    a = r(582128),
    n = r(503698),
    o = r.n(n),
    s = r(52724),
    i = r(317097),
    d = r(646514),
    u = r(939249),
    c = r(834730),
    h = r(650583),
    p = r(516580);
let b = { side: p.Cf, top: p.Mn, "top-pill": p.vO };
function f(e) {
    let { className: t, onClick: r, children: a, "aria-expanded": n, "aria-controls": s, ref: i } = e;
    return null == r
        ? (0, l.jsx)("div", {
              className: o()(p.wx, t),
              children: (0, l.jsx)(c.E, {
                  tag: "div",
                  variant: "heading-xs/medium",
                  color: "text-muted",
                  className: p.TK,
                  ref: i,
                  children: a,
              }),
          })
        : (0, l.jsx)(u.D, {
              innerRef: i,
              className: o()(p.wx, t),
              onClick: r,
              "aria-expanded": n,
              "aria-controls": s,
              focusProps: { offset: { top: -6 } },
              children: (0, l.jsx)(c.E, {
                  tag: "div",
                  variant: "heading-xs/medium",
                  color: "text-muted",
                  className: p.TK,
                  children: a,
              }),
          });
}
function v(e) {
    let { style: t } = e;
    return (0, l.jsx)("div", { className: p.me, style: t });
}
let m = function (e) {
    let { children: t, id: r, ref: a, "aria-labelledby": n, ...o } = e,
        s = n ?? (null != o["aria-label"] ? void 0 : g(r));
    return (0, l.jsx)("div", {
        ...o,
        ref: a,
        role: "tabpanel",
        id: y(r),
        "aria-labelledby": s,
        tabIndex: -1,
        children: t,
    });
};
function y(e) {
    return `${e.replace(/\s+/g, "-").toLowerCase()}-tab`;
}
function g(e) {
    return `${e.replace(/\s+/g, "-").toLowerCase()}-tab-label`;
}
function x(e, t) {
    if (null == e) return;
    let r = {};
    return (
        "Selected" === t
            ? ((r.backgroundColor = e), (r.color = d.A.unsafe_rawColors.WHITE.css))
            : ("Hover" === t && (r.backgroundColor = (0, i.xp)(e, 0.1)), (r.color = e)),
        r
    );
}
class C extends a.Component {
    static defaultProps = { disabled: !1, look: "grey", disableItemStyles: !1 };
    state = { hover: !1, active: !1 };
    handleClick = (e) => {
        let { disabled: t, onClick: r, id: l, onItemSelect: a } = this.props;
        t || (null != r ? r(e) : null != a && a(l));
    };
    handleMouseDown = () => {
        let { color: e } = this.props;
        null != e && this.setState({ active: !0 });
    };
    handleMouseUp = () => {
        this.setState({ active: !1 });
    };
    handleMouseOver = (e) => {
        let { color: t, onMouseEnter: r } = this.props;
        (null != t && this.setState({ hover: !0 }), r?.(e));
    };
    handleMouseOut = (e) => {
        let { color: t, onMouseLeave: r } = this.props;
        (null != t && this.setState({ hover: !1, active: !1 }), r?.(e));
    };
    getStyle() {
        let { color: e, id: t, selectedItem: r, itemType: l } = this.props,
            { hover: a, active: n } = this.state;
        if (null != e) {
            if ("side" === l) return (null != t && r === t) || n ? x(e, "Selected") : a ? x(e, "Hover") : x(e);
            if ("top" === l)
                if (r === t) return { borderColor: e, color: e };
                else if (a) return { borderColor: (0, i.xp)(e, 0.1), color: (0, i.xp)(e, 0.6) };
                else return { borderColor: "transparent", color: (0, i.xp)(e, 0.4) };
            if ("top-pill" === l)
                if (r === t) return { backgroundColor: (0, i.xp)(e, 0.2), color: e };
                else return { backgroundColor: e, color: d.A.unsafe_rawColors.WHITE.css };
        }
    }
    render() {
        let {
                children: e,
                className: t,
                id: r,
                selectedItem: a,
                color: n,
                variant: s,
                disabled: i,
                onContextMenu: d,
                clickableRef: h,
                innerRef: b,
                look: f,
                disableItemStyles: v,
                role: m = "tab",
                onFocus: x,
                onBlur: C,
            } = this.props,
            w = this.props["aria-label"],
            E = a === r,
            M = "button" === m;
        return (0, l.jsx)(u.D, {
            className: o()(t, {
                [p.AS]: !v,
                [p.wk]: "brand" === f,
                [p.wH]: null == n && E,
                [p.Sp]: "grey" === f,
                [p.r9]: null == n && i,
                [p.RD]: "destructive" === s,
            }),
            style: this.getStyle(),
            role: m,
            id: M || null == r ? void 0 : g(`${r}`),
            "aria-selected": M ? void 0 : E,
            "aria-controls": M ? void 0 : E ? y(`${r}`) : void 0,
            "aria-disabled": i,
            tabIndex: M ? (!0 === i ? -1 : 0) : E ? 0 : -1,
            onMouseEnter: this.handleMouseOver,
            onClick: this.handleClick,
            onMouseLeave: this.handleMouseOut,
            onMouseUp: null != n ? this.handleMouseUp : void 0,
            onMouseDown: this.handleMouseDown,
            onContextMenu: d,
            onFocus: x,
            onBlur: C,
            "aria-label": w,
            innerRef: b,
            ref: h,
            children: (0, l.jsx)(c.E, {
                variant: "top" === this.props.itemType ? "body-sm/semibold" : "body-md/medium",
                color: "none",
                className: p.rv,
                children: e,
            }),
        });
    }
}
class w extends a.Component {
    static Header = f;
    static Item = C;
    static Separator = v;
    static Panel = m;
    tabBarRef = a.createRef();
    focusManager = (0, s.C)({
        getFocusableElements: () => {
            let e = this.tabBarRef.current;
            return null != e ? Array.from(e.querySelectorAll('[role="tab"]')) : [];
        },
        getActiveElement: () => this.tabBarRef.current?.ownerDocument.activeElement,
    });
    renderChildren = (e) => {
        let { selectedItem: t, onItemSelect: r, type: l = "side", look: n = "grey" } = this.props,
            o = !1;
        return a.Children.toArray(e).map((e, s) => {
            if (!a.isValidElement(e)) return null;
            let i = t;
            return (
                null != t ||
                    o ||
                    e.type !== C ||
                    null == e.props.id ||
                    !0 === e.props.disabled ||
                    ((i = e.props.id), (o = !0)),
                a.cloneElement(e, { key: e.key ?? s, selectedItem: i, onItemSelect: r, itemType: l, look: n })
            );
        });
    };
    getNodeForKeydownEvent = async (e) => {
        let { orientation: t = "horizontal" } = this.props,
            r = "vertical" === t ? h.dh.ARROW_UP : h.dh.ARROW_LEFT,
            l = "vertical" === t ? h.dh.ARROW_DOWN : h.dh.ARROW_RIGHT;
        switch (e.key) {
            case r:
                return this.focusManager.getPreviousFocusableElement();
            case l:
                return this.focusManager.getNextFocusableElement();
            case h.dh.HOME:
                return this.focusManager.getFirstFocusableElement();
            case h.dh.END:
                return this.focusManager.getLastFocusableElement();
        }
        return null;
    };
    handleKeyDown = async (e) => {
        let t = await this.getNodeForKeydownEvent(e);
        null != t && (e.preventDefault(), t.focus());
    };
    render() {
        let {
            className: e,
            children: t,
            type: r = "side",
            style: a,
            "aria-label": n,
            orientation: s = "horizontal",
        } = this.props;
        return (0, l.jsx)("div", {
            ref: this.tabBarRef,
            className: o()(e, b[r]),
            style: a,
            role: "tablist",
            "aria-orientation": s,
            onKeyDown: this.handleKeyDown,
            "aria-label": n,
            children: null != t ? this.renderChildren(t) : null,
        });
    }
}
r.d(t, {}, { V: w });
