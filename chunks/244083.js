var n,
    s,
    o = i(477900),
    r = i(582128),
    l = i(503698),
    a = i.n(l),
    c = i(305866),
    u = i(707554),
    p = i(825484),
    d = i(43990),
    f = i(821609),
    h = i(265872),
    g = i(235986),
    A = i(129230),
    I = i(652215),
    C = i(146587),
    m = i(51377),
    T = (((n = {}).CENTER = "center"), (n.LEFT = "left"), n),
    S = (((s = {}).TOP = "top"), (s.MIDDLE = "middle"), s);
class y extends r.PureComponent {
    state = { confirmed: !1 };
    componentDidMount() {
        let { uniqueId: t } = this.props;
        A.default.track(I.HAw.SHOW_TUTORIAL, { tutorial: t });
    }
    componentWillUnmount() {
        A.default.track(I.HAw.CLOSE_TUTORIAL, { tutorial: this.props.uniqueId, acknowledged: this.state.confirmed });
    }
    handleDismiss = () => {
        let { onClickComplete: t } = this.props;
        this.setState({ confirmed: !0 }, () => t?.());
    };
    render() {
        let {
                renderMedia: t,
                textAlign: e,
                isLongText: i,
                title: n,
                body: s,
                className: r,
                onClickSkipAll: l,
            } = this.props,
            f = "left" === e || i,
            h = "center" === e || !f;
        return (0, o.jsxs)(c.l, {
            className: a()(m.Sy, r),
            children: [
                null != t &&
                    (0, o.jsx)(g.A, {
                        className: m.il,
                        justify: f ? g.A.Justify.START : g.A.Justify.CENTER,
                        children: t(),
                    }),
                (0, o.jsx)(u.H, { className: a()({ [m.Av]: h, [m.gH]: f }), children: n }),
                (0, o.jsx)("string" == typeof s ? "p" : "div", {
                    className: a()({ [m.IF]: h, [m.If]: f }),
                    children: s,
                }),
                (0, o.jsxs)(p.e, {
                    fullWidth: !0,
                    direction: "vertical",
                    children: [
                        (0, o.jsx)(d.$, {
                            fullWidth: !0,
                            variant: "primary",
                            onClick: this.handleDismiss,
                            text: C.intl.string(C.t["+IrDzN"]),
                        }),
                        (0, o.jsx)(d.$, {
                            fullWidth: !0,
                            variant: "secondary",
                            onClick: l,
                            text: C.intl.string(C.t["33wtxt"]),
                        }),
                    ],
                }),
            ],
        });
    }
}
class E extends r.PureComponent {
    static TextAlignments = T;
    static defaultProps = { textAlign: "left" };
    onClickComplete = (t) => {
        (t(), this.props.onComplete());
    };
    onClickSkipAll = (t) => {
        let { onSkipAll: e, uniqueId: i } = this.props;
        (t(), e(), A.default.track(I.HAw.DISMISS_ALL_TUTORIALS, { tutorial: i }));
    };
    renderPopoutContent = (t) => {
        let { closePopout: e, position: i } = t,
            { forceTheme: n, isLongText: s, arrowAlignment: r, renderMedia: l } = this.props,
            c = null != l;
        return (0, o.jsx)(f.N, {
            theme: n,
            children: (t) =>
                (0, o.jsx)(y, {
                    ...this.props,
                    className: a()(
                        {
                            [m.sQ]: "bottom" === i,
                            [m.eV]: !s && !c,
                            [m.tJ]: !s && c,
                            [m.II]: s && !c,
                            [m.HU]: s && c,
                            [m.pG]: "right" === i,
                            [m.Mn]: "top" === i,
                            [m.kb]: "left" === i,
                            [m.ks]: "top" === r,
                            [m.Eo]: "middle" === r,
                            "force-theme": null != n,
                        },
                        t,
                    ),
                    onClickComplete: () => this.onClickComplete(e),
                    onClickSkipAll: () => this.onClickSkipAll(e),
                }),
        });
    };
    render() {
        let {
                renderMedia: t,
                textAlign: e,
                onComplete: i,
                onSkipAll: n,
                isLongText: s,
                title: r,
                body: l,
                children: a,
                spacing: c,
                forceTheme: u,
                innerRef: p,
                ...d
            } = this.props,
            f = "top" === d.position || "bottom" === d.position ? "center" : "top";
        return (0, o.jsx)(h.Y, {
            targetElementRef: p,
            ...d,
            align: f,
            spacing: c ?? 0,
            renderPopout: this.renderPopoutContent,
            nudgeAlignIntoViewport: !0,
            children: a,
        });
    }
}
i.d(e, {}, { Ay: E, oN: S });
