var l = s(582128),
    n = s(650583);
class i extends l.Component {
    state = { focusedColumn: null, focusedRow: null };
    componentDidMount() {
        document.addEventListener("keydown", this.handleKeyDown, !0);
    }
    componentWillUnmount() {
        document.removeEventListener("keydown", this.handleKeyDown, !0);
    }
    handleKeyDown = (e) => {
        let { onSelect: t } = this.props;
        switch (e.key) {
            case n.dh.ARROW_DOWN:
            case n.dh.ARROW_UP:
            case n.dh.ARROW_LEFT:
            case n.dh.ARROW_RIGHT:
                this.focusNext(
                    (function (e) {
                        switch (e) {
                            case n.dh.ARROW_DOWN:
                                return "ARROW_DOWN";
                            case n.dh.ARROW_UP:
                                return "ARROW_UP";
                            case n.dh.ARROW_LEFT:
                                return "ARROW_LEFT";
                            case n.dh.ARROW_RIGHT:
                                return "ARROW_RIGHT";
                            default:
                                return null;
                        }
                    })(e.key),
                );
                break;
            case n.dh.ENTER:
                let s = this.calculateFocusedItem();
                null != s && null != t && (e.preventDefault(), e.stopPropagation(), t(s, { shiftKey: e.shiftKey }));
        }
    };
    focusNext(e) {
        let { getItemGrid: t, onFocus: s } = this.props,
            { focusedColumn: l, focusedRow: n } = this.state;
        if (null == e) return;
        let i = t();
        if (null == i || 0 === i.length) return;
        let r = this.getNext(i, l, n, e);
        this.setState({ focusedColumn: r.column, focusedRow: r.row }, () => {
            let e = this.calculateFocusedItem();
            null != e && null != s && s(e);
        });
    }
    wrapPosition = (e, t, s, l) => {
        let n = e.length,
            i = Math.max(s * n + t + l, 0) % n,
            r = this.calculateClosest(e[t][s], e[i]) ?? s,
            o = 0;
        return (l < 0 && i > t && (o = -1), l > 0 && i < t && (o = 1), { column: i, row: r + o });
    };
    getNext(e, t, s, l) {
        let n, i, r, o;
        if (null == t || null == s) ((i = 0), (r = 0), (n = { column: 0, row: 0 }));
        else
            switch (((i = t), (r = s), l)) {
                case "ARROW_UP":
                    n = { column: i, row: Math.max(r - 1, 0) };
                    break;
                case "ARROW_DOWN":
                    n = { column: i, row: Math.min(r + 1, e[i].length - 1) };
                    break;
                case "ARROW_LEFT":
                    n = this.wrapPosition(e, i, r, -1);
                    break;
                case "ARROW_RIGHT":
                    n = this.wrapPosition(e, i, r, 1);
            }
        return (
            null != n && (o = e[n.column]?.[n.row]),
            (null == o || null == n) && ((n = { column: i, row: r }), (o = e[n.column]?.[n.row])),
            { column: n.column, row: n.row, id: o }
        );
    }
    calculateClosest(e, t) {
        let s,
            l = this.props.getCoordsMap()[e];
        if (null == l) return;
        let n = Number.MAX_SAFE_INTEGER;
        for (let e = 0; e < t.length; e++) {
            let i = this.props.getCoordsMap()[t[e]];
            if (null == i) continue;
            let r = Math.abs(i.top - l.top);
            if (r < n) ((n = r), (s = e));
            else break;
        }
        return s;
    }
    calculateFocusedItem() {
        let { getItemGrid: e } = this.props,
            { focusedRow: t, focusedColumn: s } = this.state,
            l = e();
        return null == l || null == s || null == t || null == l[s] || null == l[s][t] ? null : l[s][t];
    }
    render() {
        return this.props.children;
    }
}
s.d(t, {}, { A: i });
