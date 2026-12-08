var s = l(582128);
function n(e, t, l) {
    return Math.min(Math.max(Math.floor(e / t), 1), l);
}
let i = (0, l(456412).A)(
    class extends s.Component {
        static defaultProps = { desiredItemWidth: 200 };
        static getDerivedStateFromProps(e, t) {
            let { width: l, desiredItemWidth: s, maxColumns: i } = e,
                r = n(l, s, i);
            return r !== t.columns ? { columns: r } : null;
        }
        state = { columns: n(this.props.width, this.props.desiredItemWidth, this.props.maxColumns) };
        render() {
            let { width: e, height: t, children: l } = this.props,
                { columns: s } = this.state;
            return l(s, e, t);
        }
    },
);
l.d(t, {}, { A: i });
