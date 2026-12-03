var n = s(582128),
    l = s(650583);
class i extends n.Component {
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
            case l.dh.ARROW_DOWN:
            case l.dh.ARROW_UP:
            case l.dh.ARROW_LEFT:
            case l.dh.ARROW_RIGHT:
                this.focusNext(
                    (function (e) {
                        switch (e) {
                            case l.dh.ARROW_DOWN:
                                return "ARROW_DOWN";
                            case l.dh.ARROW_UP:
                                return "ARROW_UP";
                            case l.dh.ARROW_LEFT:
                                return "ARROW_LEFT";
                            case l.dh.ARROW_RIGHT:
                                return "ARROW_RIGHT";
                            default:
                                return null;
                        }
                    })(e.key),
                );
                break;
            case l.dh.ENTER:
                let s = this.calculateFocusedItem();
                null != s && null != t && (e.preventDefault(), e.stopPropagation(), t(s, { shiftKey: e.shiftKey }));
        }
    };
    focusNext(e) {
        let { getItemGrid: t, onFocus: s } = this.props,
            { focusedColumn: n, focusedRow: l } = this.state;
        if (null == e) return;
        let i = t();
        if (null == i || 0 === i.length) return;
        let r = this.getNext(i, n, l, e);
        this.setState({ focusedColumn: r.column, focusedRow: r.row }, () => {
            let e = this.calculateFocusedItem();
            null != e && null != s && s(e);
        });
    }
    wrapPosition = (e, t, s, n) => {
        let l = e.length,
            i = Math.max(s * l + t + n, 0) % l,
            r = this.calculateClosest(e[t][s], e[i]) ?? s,
            o = 0;
        return (n < 0 && i > t && (o = -1), n > 0 && i < t && (o = 1), { column: i, row: r + o });
    };
    getNext(e, t, s, n) {
        let l, i, r, o;
        if (null == t || null == s) ((i = 0), (r = 0), (l = { column: 0, row: 0 }));
        else
            switch (((i = t), (r = s), n)) {
                case "ARROW_UP":
                    l = { column: i, row: Math.max(r - 1, 0) };
                    break;
                case "ARROW_DOWN":
                    l = { column: i, row: Math.min(r + 1, e[i].length - 1) };
                    break;
                case "ARROW_LEFT":
                    l = this.wrapPosition(e, i, r, -1);
                    break;
                case "ARROW_RIGHT":
                    l = this.wrapPosition(e, i, r, 1);
            }
        return (
            null != l && (o = e[l.column]?.[l.row]),
            (null == o || null == l) && ((l = { column: i, row: r }), (o = e[l.column]?.[l.row])),
            { column: l.column, row: l.row, id: o }
        );
    }
    calculateClosest(e, t) {
        let s,
            n = this.props.getCoordsMap()[e];
        if (null == n) return;
        let l = Number.MAX_SAFE_INTEGER;
        for (let e = 0; e < t.length; e++) {
            let i = this.props.getCoordsMap()[t[e]];
            if (null == i) continue;
            let r = Math.abs(i.top - n.top);
            if (r < l) ((l = r), (s = e));
            else break;
        }
        return s;
    }
    calculateFocusedItem() {
        let { getItemGrid: e } = this.props,
            { focusedRow: t, focusedColumn: s } = this.state,
            n = e();
        return null == n || null == s || null == t || null == n[s] || null == n[s][t] ? null : n[s][t];
    }
    render() {
        return this.props.children;
    }
}
s.d(t, {}, { A: i });
