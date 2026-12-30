var s,
    o,
    n = i(477900),
    r = i(582128),
    l = i(503698),
    a = i.n(l),
    p = i(305866),
    c = i(707554),
    u = i(825484),
    d = i(43990),
    h = i(821609),
    f = i(954040),
    g = i(235986),
    I = i(129230),
    m = i(652215),
    A = i(146587),
    T = i(51377),
    y = (((s = {}).CENTER = "center"), (s.LEFT = "left"), s),
    x = (((o = {}).TOP = "top"), (o.MIDDLE = "middle"), o);
class S extends r.PureComponent {
    state = { confirmed: !1 };
    componentDidMount() {
        let { uniqueId: t } = this.props;
        I.default.track(m.HAw.SHOW_TUTORIAL, { tutorial: t });
    }
    componentWillUnmount() {
        I.default.track(m.HAw.CLOSE_TUTORIAL, { tutorial: this.props.uniqueId, acknowledged: this.state.confirmed });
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
                title: s,
                body: o,
                className: r,
                onClickSkipAll: l,
            } = this.props,
            h = "left" === e || i,
            f = "center" === e || !h;
        return (0, n.jsxs)(p.l, {
            className: a()(T.Sy, r),
            children: [
                null != t &&
                    (0, n.jsx)(g.A, {
                        className: T.il,
                        justify: h ? g.A.Justify.START : g.A.Justify.CENTER,
                        children: t(),
                    }),
                (0, n.jsx)(c.H, { className: a()({ [T.Av]: f, [T.gH]: h }), children: s }),
                (0, n.jsx)("string" == typeof o ? "p" : "div", {
                    className: a()({ [T.IF]: f, [T.If]: h }),
                    children: o,
                }),
                (0, n.jsxs)(u.e, {
                    fullWidth: !0,
                    direction: "vertical",
                    children: [
                        (0, n.jsx)(d.$, {
                            fullWidth: !0,
                            variant: "primary",
                            onClick: this.handleDismiss,
                            text: A.intl.string(A.t["+IrDzN"]),
                        }),
                        (0, n.jsx)(d.$, {
                            fullWidth: !0,
                            variant: "secondary",
                            onClick: l,
                            text: A.intl.string(A.t["33wtxt"]),
                        }),
                    ],
                }),
            ],
        });
    }
}
class O extends r.PureComponent {
    static TextAlignments = y;
    static defaultProps = { textAlign: "left" };
    onClickComplete = (t) => {
        (t(), this.props.onComplete());
    };
    onClickSkipAll = (t) => {
        let { onSkipAll: e, uniqueId: i } = this.props;
        (t(), e(), I.default.track(m.HAw.DISMISS_ALL_TUTORIALS, { tutorial: i }));
    };
    renderPopoutContent = (t) => {
        let { closePopout: e, position: i } = t,
            { forceTheme: s, isLongText: o, arrowAlignment: r, renderMedia: l } = this.props,
            p = null != l;
        return (0, n.jsx)(h.N, {
            theme: s,
            children: (t) =>
                (0, n.jsx)(S, {
                    ...this.props,
                    className: a()(
                        {
                            [T.sQ]: "bottom" === i,
                            [T.eV]: !o && !p,
                            [T.tJ]: !o && p,
                            [T.II]: o && !p,
                            [T.HU]: o && p,
                            [T.pG]: "right" === i,
                            [T.Mn]: "top" === i,
                            [T.kb]: "left" === i,
                            [T.ks]: "top" === r,
                            [T.Eo]: "middle" === r,
                            "force-theme": null != s,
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
                onSkipAll: s,
                isLongText: o,
                title: r,
                body: l,
                children: a,
                spacing: p,
                forceTheme: c,
                innerRef: u,
                ...d
            } = this.props,
            h = "top" === d.position || "bottom" === d.position ? "center" : "top";
        return (0, n.jsx)(f.Y, {
            targetElementRef: u,
            ...d,
            align: h,
            spacing: p ?? 0,
            renderPopout: this.renderPopoutContent,
            nudgeAlignIntoViewport: !0,
            children: a,
        });
    }
}
i.d(e, {}, { Ay: O, oN: x });
