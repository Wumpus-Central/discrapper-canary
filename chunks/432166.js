var i = n(477900),
    r = n(582128),
    a = n(503698),
    s = n.n(a),
    l = n(451988),
    o = n(235986),
    d = n(697970);
function c(e) {
    let { percentage: t, isSingleLine: n } = e;
    return (0, i.jsx)("div", {
        className: s()({ [d.M0]: n, [d.Sg]: !n }),
        children: (0, i.jsx)("div", { className: d.qT, style: { width: `${100 * Math.max(Math.min(t, 1), 0)}%` } }),
    });
}
function u(e) {
    return String(e).padStart(2, "0");
}
function _(e) {
    let { time: t, padLargestUnit: n } = e,
        i = Math.floor(t) % 60,
        r = Math.floor(t / 60) % 60,
        a = Math.floor(t / 3600);
    return 0 === a ? (n ? `${u(r)}:${u(i)}` : `${r}:${u(i)}`) : n ? `${u(a)}:${u(r)}:${u(i)}` : `${a}:${u(r)}:${u(i)}`;
}
class E extends r.PureComponent {
    static defaultProps = { themed: !1 };
    timer = new l.IX();
    state = { now: Date.now() };
    componentDidMount() {
        this.timer.start(500, () => {
            this.setState({ now: Date.now() });
        });
    }
    componentWillUnmount() {
        this.timer.stop();
    }
    render() {
        let { start: e, end: t, className: n, themed: r, singleLine: a = !1 } = this.props,
            { now: l } = this.state,
            u = (t - e) / 1e3,
            E = Math.max(Math.min((l - e) / 1e3, u), 0);
        return a
            ? (0, i.jsxs)("div", {
                  className: s()(n, { [d.Sp]: r }, d.Od),
                  children: [
                      (0, i.jsx)("div", { className: d.Iq, children: _({ time: E, padLargestUnit: !0 }) }),
                      (0, i.jsx)("div", {
                          className: d.h7,
                          children: (0, i.jsx)(c, { percentage: E / u, isSingleLine: !0 }),
                      }),
                      (0, i.jsx)("div", { className: d.EL, children: _({ time: u, padLargestUnit: !0 }) }),
                  ],
              })
            : (0, i.jsxs)("div", {
                  className: s()(n, { [d.Sp]: r }),
                  children: [
                      (0, i.jsx)(c, { percentage: E / u, isSingleLine: !1 }),
                      (0, i.jsxs)(o.A, {
                          children: [
                              (0, i.jsx)(o.A.Child, {
                                  grow: 1,
                                  className: d.n_,
                                  children: _({ time: E, padLargestUnit: !1 }),
                              }),
                              (0, i.jsx)(o.A.Child, {
                                  grow: 0,
                                  className: d.EL,
                                  children: _({ time: u, padLargestUnit: !1 }),
                              }),
                          ],
                      }),
                  ],
              });
    }
}
n.d(t, {}, { A: E });
