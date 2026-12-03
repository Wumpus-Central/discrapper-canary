var i,
    l = n(477900),
    r = n(582128),
    a = n(503698),
    s = n.n(a),
    o = n(778712),
    u = n(235986),
    d = n(141504),
    c = (((i = c || {}).SINGLE_AVATAR = "1"), (i.MULTIPLE_AVATAR = "2"), i);
let m = { [o._3.SIZE_32]: d.dT, [o._3.SIZE_40]: d.Jb };
class f extends r.Component {
    placeholderMaxWidth = `${Math.floor(40 * Math.random()) + 40}%`;
    static defaultProps = { type: "1" };
    static Types = c;
    render() {
        let { type: e, avatarSize: t, className: n, childrenClassName: i, doNotAnimate: r } = this.props;
        return "2" === e
            ? (0, l.jsxs)("div", {
                  className: s()(d.ce, d.jO, n),
                  children: [
                      (0, l.jsxs)(u.A, {
                          children: [
                              (0, l.jsx)("div", { className: s()(d.RH, m[t], d.hC) }),
                              (0, l.jsx)("div", { className: s()(d.RH, m[t], d.hC) }),
                              (0, l.jsx)("div", { className: s()(d.RH, m[t]) }),
                          ],
                      }),
                      (0, l.jsx)(u.A, { grow: 1, className: d.eC, style: { maxWidth: this.placeholderMaxWidth } }),
                  ],
              })
            : (0, l.jsxs)(u.A, {
                  className: s()(d.qf, !r && d.lN, n),
                  children: [
                      (0, l.jsx)("div", { className: s()(d.RH, m[t], i) }),
                      (0, l.jsx)(u.A, {
                          grow: 1,
                          className: s()(d.gM, i),
                          style: { maxWidth: this.placeholderMaxWidth },
                      }),
                  ],
              });
    }
}
n.d(t, {}, { A: f });
