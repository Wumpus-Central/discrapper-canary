n(321073);
var r = n(477900),
    o = n(582128),
    a = n(503698),
    i = n.n(a),
    l = n(732787),
    s = n.n(l),
    _ = n(615300),
    c = n(52133),
    d = n(844222),
    p = n(146916);
let u = { friction: 10, tension: 300 };
class m extends o.Component {
    _timeout;
    constructor(e) {
        (super(e), (this.state = { translateY: new _.A.Value(), reduceMotion: !1 }));
    }
    shouldComponentUpdate(e, t) {
        return !(0, c.A)(this.props, e, ["animate"]) || !(0, c.A)(this.state, t);
    }
    componentDidMount() {
        let { hide: e } = this.props;
        e ? this.state.translateY.setValue(1) : this.state.translateY.setValue(0);
    }
    componentDidUpdate(e) {
        let { hide: t } = e,
            { hide: n } = this.props;
        n && !t ? this.animateOut() : !n && t && this.animateIn();
    }
    componentWillUnmount() {
        null != this._timeout && clearTimeout(this._timeout);
    }
    animateIn() {
        let { translateY: e } = this.state;
        (null != this._timeout && clearTimeout(this._timeout), this.props.animate)
            ? (this._timeout = setTimeout(() => {
                  _.A.spring(e, { toValue: 0, ...u }).start();
              }, 100))
            : e.setValue(0);
    }
    animateOut() {
        let { translateY: e } = this.state;
        (null != this._timeout && clearTimeout(this._timeout), this.props.animate)
            ? _.A.spring(e, { toValue: 1, ...u }).start()
            : e.setValue(1);
    }
    render() {
        let { className: e, text: t, hide: n, onClick: o } = this.props;
        return (0, r.jsx)(_.A.div, {
            className: i()(p.M0, e, { [p.R]: n }),
            onClick: o,
            style: this.getAnimatedStyle(),
            "aria-hidden": n,
            children: (0, r.jsx)("span", { className: p.Qq, children: t }),
        });
    }
    getAnimatedStyle() {
        let { translateY: e } = this.state,
            { reverse: t, mentionColor: n, mentionTextColor: r } = this.props;
        return {
            backgroundColor: n,
            color: r,
            transform: [
                { translateY: e.interpolate({ inputRange: [0, 1], outputRange: ["0%", t ? "180%" : "-180%"] }) },
            ],
        };
    }
}
class g extends o.PureComponent {
    static contextType = d.C;
    static defaultProps = { className: p.kL, reverse: !1, hide: !1, animate: !0 };
    state = { unread: null, mention: null };
    componentDidMount() {
        this.calculateState();
    }
    componentDidUpdate() {
        this.calculateState();
    }
    componentWillUnmount() {
        this.calculateState.cancel();
    }
    calculateState = s()(() => {
        let {
                items: e,
                expandedFolders: t,
                isVisible: n,
                isUnread: r,
                isMentioned: o,
                reverse: a,
                onCalculate: i,
            } = this.props,
            l = null,
            s = null,
            _ = [];
        function c(e) {
            (null == l && o(e, a, _) && (l = e), null == s && r(e, a, _) && (s = e));
        }
        e.forEach((e) => {
            "string" == typeof e
                ? _.push(e)
                : "object" == typeof e && null != e.folderId
                  ? null != t && t.has(e.folderId)
                      ? (_.push(`folder:${e.folderId}`), e.guildIds.forEach((e) => _.push(e)))
                      : _.push(e.guildIds)
                  : _.push(e.guildIds[0]);
        });
        let d = a ? _.length - 1 : 0,
            p = _[d];
        for (; null != p;) {
            if ("string" == typeof p) {
                if (n(p, a, _)) break;
                c(p);
            } else {
                let e = !1;
                for (let t of p) {
                    if (n(t, a, _)) {
                        e = !0;
                        break;
                    }
                    c(t);
                }
                if (e) break;
            }
            ((d += a ? -1 : 1), (p = _[d]));
        }
        (null != i && i(l, s, a), this.setState({ mention: l, unread: s }));
    }, 200);
    handleClick = (e) => {
        (e.preventDefault(), e.stopPropagation());
        let { unread: t, mention: n } = this.state,
            { onJumpTo: r } = this.props,
            o = null != n ? n : t;
        null != o && r(o, [n, t]);
    };
    render() {
        let { unread: e, mention: t } = this.state,
            {
                textMention: n,
                textUnread: o,
                reverse: a,
                className: l,
                barClassName: s,
                hide: _,
                animate: c,
                mentionColor: d,
                mentionTextColor: u,
            } = this.props,
            { reducedMotion: g } = this.context;
        return (0, r.jsx)("div", {
            className: l ?? void 0,
            children: (0, r.jsx)(m, {
                hide: !0 === _ || (null == e && null == t),
                className: i()(s, null != t ? p.lE : p.gy, { [p.tm]: null != t && null != d }),
                text: null != t ? n : o,
                reverse: a,
                animate: c && !g.enabled,
                mentionColor: null != t ? d : void 0,
                mentionTextColor: null != t ? u : void 0,
                onClick: this.handleClick,
            }),
        });
    }
}
n.d(t, {}, { A: g });
