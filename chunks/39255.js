s(321073);
var l,
    a = s(477900),
    n = s(582128),
    r = s(503698),
    o = s.n(r),
    i = s(28863),
    h = s(789645),
    p = s(97808),
    u = s(778712),
    c = s(559106),
    d = s(821609),
    g = s(95362),
    f = s(650583),
    R = s(146587),
    v = s(526485);
let E = Object.freeze({ SMALL: v.EX, MEDIUM: v.Y, LARGE: v.as });
var b = (((l = {}).MEMBER = "MEMBER"), (l.ROLE = "ROLE"), (l.CHANNEL = "CHANNEL"), (l.USER = "USER"), l);
class P extends n.Component {
    static Sizes = E;
    static defaultProps = {
        size: E.SMALL,
        query: "",
        sections: [],
        selectedSection: 0,
        selectedRow: -1,
        selectedColumn: -1,
        gridResults: !1,
        disabled: !1,
        autoFocus: !1,
        preventEscapePropagation: !0,
        useKeyboardNavigation: !0,
    };
    defaultInputProps = { role: "combobox", "aria-haspopup": "listbox", "aria-autocomplete": "list" };
    ref = n.createRef();
    containerRef = n.createRef();
    previousHeight = 0;
    componentDidMount() {
        let e = this.containerRef.current;
        null != e && (this.previousHeight = e.offsetHeight);
    }
    componentDidUpdate(e) {
        let { focusAfterReady: t, isReady: s } = this.props;
        (t && !e.isReady && s && this.focus(),
            (e.tags !== this.props.tags || e.query !== this.props.query) && this.handleHeightChange());
    }
    handleHeightChange() {
        let e = this.containerRef.current;
        if (null == e) return;
        let t = e.offsetHeight,
            s = t - this.previousHeight;
        0 !== s && ((this.previousHeight = t), this.props.onHeightChange?.(s));
    }
    handleKeyDownGrid(e) {
        let {
            selectedRow: t,
            selectedColumn: s,
            sections: l,
            query: a,
            tags: n,
            onSelectionChange: r,
            onSelect: o,
            onRemoveTag: i,
            preventEscapePropagation: h,
        } = this.props;
        if (0 !== l.length) {
            switch (e.key) {
                case f.dh.BACKSPACE:
                    (null == a || 0 === a.length) &&
                        null != n &&
                        n.length > 0 &&
                        (e.preventDefault(), e.stopPropagation(), i?.(n.length - 1));
                    break;
                case f.dh.ARROW_DOWN:
                    (e.preventDefault(),
                        e.stopPropagation(),
                        -1 === t
                            ? ((t = 0), (s = 0))
                            : ((t += 1) >= l.length && (t = l.length - 1), s >= l[t] && (s = l[t] - 1)));
                    break;
                case f.dh.ARROW_UP:
                    (e.preventDefault(),
                        e.stopPropagation(),
                        (t -= 1) < 0 ? ((t = 0), (s = 0)) : s >= l[t] && (s = l[t] - 1));
                    break;
                case f.dh.ARROW_LEFT:
                    (e.preventDefault(),
                        e.stopPropagation(),
                        -1 === t && (t = 0),
                        (s -= 1) < 0 && ((t -= 1) >= 0 ? (s = l[t] - 1) : t < 0 && ((t = 0), (s = 0))));
                    break;
                case f.dh.ARROW_RIGHT:
                    (e.preventDefault(),
                        e.stopPropagation(),
                        -1 === t && (t = 0),
                        (s += 1) >= l[t] && ((s = 0), (t += 1) >= l.length && ((t = l.length - 1), (s = l[t] - 1))));
                    break;
                case f.dh.ENTER:
                    if (
                        (e.preventDefault(),
                        e.stopPropagation(),
                        -1 === t && (t = 0),
                        -1 === s && (s = 0),
                        t >= l.length || s >= l[t])
                    )
                        return;
                    null != o && o(t, s, e);
                    return;
                case f.dh.ESCAPE:
                    (e.preventDefault(), h && e.stopPropagation(), null != o && o(null, null, e));
                    return;
                default:
                    return;
            }
            null != r && r(t, s);
        }
    }
    handleKeyDownList(e) {
        let {
                sections: t,
                selectedSection: s,
                selectedRow: l,
                onSelect: a,
                onSelectionChange: n,
                query: r,
                tags: o,
                preventEscapePropagation: i,
            } = this.props,
            { current: h } = this.ref;
        if (null != h)
            switch (e.key) {
                case f.dh.BACKSPACE:
                    (null == r || 0 === r.length) &&
                        null != o &&
                        o.length > 0 &&
                        (e.preventDefault(), e.stopPropagation(), this.props.onRemoveTag?.(o.length - 1));
                    break;
                case f.dh.ARROW_DOWN:
                    (e.preventDefault(),
                        e.stopPropagation(),
                        t.length > s && ++l >= t[s] && (++s >= t.length && (s = 0), (l = 0)),
                        n?.(s, l));
                    break;
                case f.dh.ARROW_UP:
                    (e.preventDefault(),
                        e.stopPropagation(),
                        --l < 0 && (--s < 0 && (s = t.length - 1), (l = t[s] - 1)),
                        n?.(s, l));
                    break;
                case f.dh.ENTER:
                    (e.preventDefault(), e.stopPropagation(), t.length > s && t[s] > l && a?.(s, l, e));
                    break;
                case f.dh.ESCAPE:
                    (e.preventDefault(), i && e.stopPropagation(), a?.(null, null, e), h.blur());
            }
    }
    handleKeyDown = (e) => {
        let { onActivate: t, onKeyDown: s, onQueryChange: l, useKeyboardNavigation: a } = this.props;
        null != s && s(e);
        let { current: n } = this.ref;
        if (null == n || null != t) {
            e.key !== f.dh.TAB && t?.(e);
            return;
        }
        if (e.key === f.dh.ESCAPE && null != n.value && "" !== n.value && n.value.length > 0) {
            ((n.value = ""), null != l && l(""));
            return;
        }
        a && (this.props.gridResults ? this.handleKeyDownGrid(e) : this.handleKeyDownList(e));
    };
    handleChange = (e) => {
        let { onQueryChange: t } = this.props;
        null != t && t(e.currentTarget.value);
    };
    handleFocus = (e) => {
        let { onFocus: t } = this.props;
        null != t && t(e);
    };
    handleRemoveTag = (e) => {
        let { onRemoveTag: t } = this.props;
        t?.(e);
    };
    focus = () => {
        let { current: e } = this.ref;
        null != e && e.focus();
    };
    render() {
        let {
                autoFocus: e,
                query: t,
                placeholder: s = R.intl.string(R.t.LzcpeZ),
                themeOverride: l,
                disabled: n,
                size: r,
                maxHeight: f,
                tags: E,
                onActivate: b,
                className: P,
                inputProps: C,
                focusAfterReady: D,
            } = this.props,
            m = !1,
            N = [];
        return (
            null != E &&
                E.length > 0 &&
                ("string" == typeof E[0]
                    ? E.forEach((e, t) =>
                          N.push(
                              (0, a.jsxs)(
                                  i.Anchor,
                                  {
                                      focusProps: { offset: 4 },
                                      className: v.Tc,
                                      onClick: this.handleRemoveTag.bind(this, t),
                                      children: [
                                          e,
                                          (0, a.jsx)(h.XSmallIcon, {
                                              size: "md",
                                              color: "currentColor",
                                              className: v.VN,
                                              "aria-label": R.intl.string(R.t.N86XcP),
                                          }),
                                      ],
                                  },
                                  t,
                              ),
                          ),
                      )
                    : ((m = !0),
                      E.forEach((e, t) =>
                          N.push(
                              (0, a.jsxs)(
                                  i.Anchor,
                                  {
                                      className: o()(v.Tc, v.J2),
                                      onClick: this.handleRemoveTag.bind(this, t),
                                      children: [
                                          ("MEMBER" === e.type || "USER" === e.type) &&
                                              null != e.avatar &&
                                              (0, a.jsx)(p.eu, {
                                                  src: e.avatar,
                                                  "aria-hidden": !0,
                                                  size: u._3.SIZE_16,
                                              }),
                                          "ROLE" === e.type &&
                                              null != e.color &&
                                              (0, a.jsx)("span", {
                                                  className: v.Mk,
                                                  style: { backgroundColor: e.color },
                                              }),
                                          (0, a.jsx)("span", { className: v.v6, children: e.label }),
                                          (0, a.jsx)(h.XSmallIcon, {
                                              size: "md",
                                              color: "currentColor",
                                              className: v.VN,
                                              "aria-label": R.intl.string(R.t.N86XcP),
                                          }),
                                      ],
                                  },
                                  t,
                              ),
                          ),
                      ))),
            (0, a.jsx)(c.vN, {
                focusTarget: this.ref,
                ringTarget: this.containerRef,
                children: (0, a.jsx)(d.N, {
                    theme: l,
                    children: (l) =>
                        (0, a.jsx)("div", {
                            ref: this.containerRef,
                            className: o()(P, v.kL, r, l, { [v.r9]: n }),
                            children: (0, a.jsxs)(g.Ip, {
                                className: v.vW,
                                style: { maxHeight: f },
                                children: [
                                    N,
                                    (0, a.jsx)("input", {
                                        className: o()(v.hF, { [v.He]: m }),
                                        type: "text",
                                        ref: this.ref,
                                        spellCheck: "false",
                                        placeholder: s,
                                        value: t,
                                        onChange: this.handleChange,
                                        onKeyDown: this.handleKeyDown,
                                        onFocus: this.handleFocus,
                                        disabled: n,
                                        "aria-disabled": n,
                                        autoFocus: !D && e,
                                        onMouseDown: b,
                                        ...this.defaultInputProps,
                                        ...C,
                                    }),
                                ],
                            }),
                        }),
                }),
            })
        );
    }
}
s.d(t, {}, { A: P, _: b });
