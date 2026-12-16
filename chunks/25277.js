var s = l(582128),
    n = l(650583);
class i extends s.Component {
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
                let l = this.calculateFocusedItem();
                null != l && null != t && (e.preventDefault(), e.stopPropagation(), t(l, { shiftKey: e.shiftKey }));
        }
    };
    focusFirst() {
        let { getItemGrid: e, onFocus: t } = this.props;
        if (null != this.state.focusedColumn) return !0;
        let l = e();
        return (
            null != l?.[0]?.[0] &&
            (this.setState({ focusedColumn: 0, focusedRow: 0 }, () => {
                let e = this.calculateFocusedItem();
                null != e && t?.(e, { isInitial: !0 });
            }),
            !0)
        );
    }
    focusNext(e) {
        let { getItemGrid: t, onFocus: l } = this.props,
            { focusedColumn: s, focusedRow: n } = this.state;
        if (null == e) return;
        let i = t();
        if (null == i || 0 === i.length) return;
        let r = this.getNext(i, s, n, e);
        this.setState({ focusedColumn: r.column, focusedRow: r.row }, () => {
            let e = this.calculateFocusedItem();
            null != e && null != l && l(e);
        });
    }
    wrapPosition = (e, t, l, s) => {
        let n = e.length,
            i = Math.max(l * n + t + s, 0) % n,
            r = this.calculateClosest(e[t][l], e[i]) ?? l,
            o = 0;
        return (s < 0 && i > t && (o = -1), s > 0 && i < t && (o = 1), { column: i, row: r + o });
    };
    getNext(e, t, l, s) {
        let n, i, r, o;
        if (null == t || null == l) ((i = 0), (r = 0), (n = { column: 0, row: 0 }));
        else
            switch (((i = t), (r = l), s)) {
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
        let l,
            s = this.props.getCoordsMap()[e];
        if (null == s) return;
        let n = Number.MAX_SAFE_INTEGER;
        for (let e = 0; e < t.length; e++) {
            let i = this.props.getCoordsMap()[t[e]];
            if (null == i) continue;
            let r = Math.abs(i.top - s.top);
            if (r < n) ((n = r), (l = e));
            else break;
        }
        return l;
    }
    calculateFocusedItem() {
        let { getItemGrid: e } = this.props,
            { focusedRow: t, focusedColumn: l } = this.state,
            s = e();
        return null == s || null == l || null == t || null == s[l] || null == s[l][t] ? null : s[l][t];
    }
    render() {
        return this.props.children;
    }
}
l.d(t, {}, { A: i });
