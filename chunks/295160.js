var l,
    n = s(477900),
    i = s(582128),
    a = s(503698),
    c = s.n(a),
    r = s(778712),
    d = s(235986),
    o = s(141504),
    u = (((l = u || {}).SINGLE_AVATAR = "1"), (l.MULTIPLE_AVATAR = "2"), l);
let h = { [r._3.SIZE_32]: o.dT, [r._3.SIZE_40]: o.Jb };
class m extends i.Component {
    placeholderMaxWidth = `${Math.floor(40 * Math.random()) + 40}%`;
    static defaultProps = { type: "1" };
    static Types = u;
    render() {
        let { type: e, avatarSize: t, className: s, childrenClassName: l, doNotAnimate: i } = this.props;
        return "2" === e
            ? (0, n.jsxs)("div", {
                  className: c()(o.ce, o.jO, s),
                  children: [
                      (0, n.jsxs)(d.A, {
                          children: [
                              (0, n.jsx)("div", { className: c()(o.RH, h[t], o.hC) }),
                              (0, n.jsx)("div", { className: c()(o.RH, h[t], o.hC) }),
                              (0, n.jsx)("div", { className: c()(o.RH, h[t]) }),
                          ],
                      }),
                      (0, n.jsx)(d.A, { grow: 1, className: o.eC, style: { maxWidth: this.placeholderMaxWidth } }),
                  ],
              })
            : (0, n.jsxs)(d.A, {
                  className: c()(o.qf, !i && o.lN, s),
                  children: [
                      (0, n.jsx)("div", { className: c()(o.RH, h[t], l) }),
                      (0, n.jsx)(d.A, {
                          grow: 1,
                          className: c()(o.gM, l),
                          style: { maxWidth: this.placeholderMaxWidth },
                      }),
                  ],
              });
    }
}
s.d(t, {}, { A: m });
