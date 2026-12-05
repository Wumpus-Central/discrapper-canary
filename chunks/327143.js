var l = s(582128);
function n(e, t, s) {
    return Math.min(Math.max(Math.floor(e / t), 1), s);
}
let i = (0, s(456412).A)(
    class extends l.Component {
        static defaultProps = { desiredItemWidth: 200 };
        static getDerivedStateFromProps(e, t) {
            let { width: s, desiredItemWidth: l, maxColumns: i } = e,
                r = n(s, l, i);
            return r !== t.columns ? { columns: r } : null;
        }
        state = { columns: n(this.props.width, this.props.desiredItemWidth, this.props.maxColumns) };
        render() {
            let { width: e, height: t, children: s } = this.props,
                { columns: l } = this.state;
            return s(l, e, t);
        }
    },
);
s.d(t, {}, { A: i });
