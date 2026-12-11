var s = i(477900),
    n = i(582128),
    l = i(503698),
    r = i.n(l),
    E = i(834730),
    a = i(146587),
    m = i(310421);
let u = { BLOCK: m.om, INLINE: m.mG };
class d extends n.PureComponent {
    static Types = u;
    render() {
        let { children: e, className: t, textClassName: i, type: n = u.BLOCK, style: l } = this.props;
        return (0, s.jsxs)("div", {
            className: r()(t, n),
            style: l,
            children: [
                (0, s.jsxs)(E.E, {
                    variant: "body-sm/semibold",
                    tag: "div",
                    color: "text-feedback-positive",
                    className: m.AD,
                    children: [a.intl.string(a.t["8tvIiN"]), ":"],
                }),
                (0, s.jsx)(E.E, {
                    className: r()(m.uN, i),
                    variant: "body-sm/normal",
                    color: "text-subtle",
                    children: e,
                }),
            ],
        });
    }
}
i.d(t, {}, { A: d });
