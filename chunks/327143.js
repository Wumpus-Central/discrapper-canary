var n = s(582128);
function l(e, t, s) {
    return Math.min(Math.max(Math.floor(e / t), 1), s);
}
let i = (0, s(456412).A)(
    class extends n.Component {
        static defaultProps = { desiredItemWidth: 200 };
        static getDerivedStateFromProps(e, t) {
            let { width: s, desiredItemWidth: n, maxColumns: i } = e,
                r = l(s, n, i);
            return r !== t.columns ? { columns: r } : null;
        }
        state = { columns: l(this.props.width, this.props.desiredItemWidth, this.props.maxColumns) };
        render() {
            let { width: e, height: t, children: s } = this.props,
                { columns: n } = this.state;
            return s(n, e, t);
        }
    },
);
s.d(t, {}, { A: i });
