var l,
    s = n(477900),
    a = n(582128),
    i = n(503698),
    r = n.n(i),
    o = n(646514),
    c = n(346055),
    u = n(87221),
    d = n(834730),
    m = n(408278),
    h = n(39623),
    x = n(952270),
    p = n(939249),
    j = n(871309),
    g = n(171576),
    f = n(36149),
    v = n(390248),
    N = n(338717),
    I = n(403362),
    b = n(792996),
    E = n(881013),
    A = (((l = A || {}).TEXT = "text"), (l.ATTACHMENT = "attachment"), (l.EMBED = "embed"), l);
function C(e) {
    let { hidden: t, children: n } = e,
        l = a.useRef(null);
    return ((0, c.f)(l, t), (0, s.jsx)("span", { ref: l, "aria-hidden": t, className: E.AV, children: n }));
}
function T(e) {
    let { className: t } = e;
    return (0, s.jsx)("div", { className: r()(E.pR, t), children: b.intl.string(b.t["F+x38C"]) });
}
function y(e) {
    let { className: t, isSingleMosaicItem: n, obscureOnly: l } = e;
    return (0, s.jsx)("div", {
        className: r()(E.W5, t),
        children: l
            ? null
            : (0, s.jsxs)(s.Fragment, {
                  children: [
                      (0, s.jsx)(u.ImageWarningIcon, { size: "lg", color: o.A.colors.WHITE }),
                      n &&
                          (0, s.jsx)(d.E, {
                              variant: "body-sm/normal",
                              color: "text-overlay-light",
                              className: E.Vs,
                              children: b.intl.string(b.t.SpxcUR),
                          }),
                  ],
              }),
    });
}
function _(e) {
    let { reason: t = N.Oc.SPOILER, className: n, isSingleMosaicItem: l = !1 } = e;
    switch (t) {
        case N.Oc.SPOILER:
            return (0, s.jsx)(T, { className: n });
        case N.Oc.EXPLICIT_CONTENT:
        case N.Oc.GORE_CONTENT:
        case N.Oc.SELF_HARM_CONTENT:
            return (0, s.jsx)(y, { isSingleMosaicItem: l, className: n });
        case N.Oc.POTENTIAL_EXPLICIT_CONTENT:
            return (0, s.jsx)(y, { isSingleMosaicItem: l, className: n, obscureOnly: !0 });
        default:
            return (0, I.xb)(t);
    }
}
function S(e) {
    let { obscureReason: t, isVisible: n, handleToggleObscurity: l, obscurityControlClassName: a } = e;
    return t !== N.Oc.EXPLICIT_CONTENT && t !== N.Oc.GORE_CONTENT && t !== N.Oc.SELF_HARM_CONTENT
        ? null
        : (0, s.jsx)("div", {
              className: r()(E.fA, a),
              children: (0, s.jsx)(m.K, {
                  icon: n ? h.EyeIcon : x.EyeSlashIcon,
                  variant: "overlay-secondary",
                  size: "sm",
                  onClick: l,
                  "aria-label": b.intl.string(b.t.ex5G9m),
              }),
          });
}
let O = a.createContext(!1);
class R extends a.PureComponent {
    state = { visible: !1 };
    removeObscurity = (e) => {
        let { visible: t } = this.state;
        if (t) return;
        (e.preventDefault(), e.stopPropagation(), this.setState({ visible: !0 }));
        let { onReveal: n } = this.props;
        null != n && n();
    };
    handleToggleObscurity = (e) => {
        if (
            (e.stopPropagation(),
            e.nativeEvent.stopPropagation(),
            (0, v.Wi)({ obscure: this.state.visible }),
            this.props.shouldAgeVerify)
        )
            return void j.A.showAgeVerificationGetStartedModal({ entryPoint: g.q1.OBSCURED_MEDIA });
        let { onToggleObscurity: t } = this.props;
        (null != t && t(e), this.setState((e) => ({ visible: !e.visible })));
    };
    obscure = () => {
        let { visible: e } = this.state;
        e && this.setState({ visible: !1 });
    };
    renderObscuredAttachment() {
        let {
                children: e,
                inline: t,
                className: n,
                containerStyles: l,
                obscured: a = !0,
                reason: i = N.Oc.SPOILER,
                isSingleMosaicItem: o = !1,
                obscurityControlClassName: c,
                isVerifiedTeen: u,
            } = this.props,
            { visible: d } = this.state;
        return (0, s.jsx)(O.Consumer, {
            children: (m) => {
                let h = m || d || !a;
                return N._K.has(i) && !t
                    ? (0, s.jsxs)("div", {
                          "aria-label": h ? void 0 : this.ariaLabel,
                          "aria-expanded": h,
                          style: l,
                          className: r()(n, E.ur, E.q2, E.Dq, E.OZ, { [E.R]: !h, [E.h5]: o }),
                          role: h ? "presentation" : "button",
                          tabIndex: h ? -1 : 0,
                          children: [
                              h ? null : (0, s.jsx)(_, { reason: i, isSingleMosaicItem: o }),
                              (0, s.jsx)("div", { "aria-hidden": !h, inert: !h, className: E.Qu, children: e(!h) }),
                              u
                                  ? null
                                  : (0, s.jsx)(S, {
                                        obscureReason: i,
                                        isVisible: d,
                                        handleToggleObscurity: this.handleToggleObscurity,
                                        obscurityControlClassName: c,
                                    }),
                          ],
                      })
                    : (0, s.jsxs)(p.D, {
                          onClick: h ? void 0 : this.removeObscurity,
                          "aria-label": h ? void 0 : this.ariaLabel,
                          "aria-expanded": h,
                          style: l,
                          className: r()(n, E.ur, E.q2, E.Dq, { [E.R]: !h, [E.rP]: !h }),
                          role: h ? "presentation" : "button",
                          tabIndex: h ? -1 : 0,
                          children: [
                              h || t ? null : (0, s.jsx)(_, { reason: i, isSingleMosaicItem: o }),
                              (0, s.jsx)("div", { "aria-hidden": !h, inert: !h, className: E.Qu, children: e(!h) }),
                          ],
                      });
            },
        });
    }
    renderObscuredEmbed() {
        let {
                children: e,
                className: t,
                containerStyles: n,
                isSingleMosaicItem: l,
                obscurityControlClassName: a,
                reason: i = N.Oc.SPOILER,
                isVerifiedTeen: o,
            } = this.props,
            { visible: c } = this.state;
        return (0, s.jsx)(O.Consumer, {
            children: (u) => {
                let d = u || c;
                return N._K.has(i)
                    ? (0, s.jsxs)("div", {
                          "aria-label": c ? void 0 : this.ariaLabel,
                          "aria-expanded": d,
                          style: n,
                          className: r()(t, E.ur, E.q2, E.x, E.OZ, { [E.R]: !d }),
                          role: d ? "presentation" : "button",
                          tabIndex: d ? -1 : 0,
                          children: [
                              d ? null : (0, s.jsx)(_, { reason: i, isSingleMosaicItem: l }),
                              (0, s.jsx)("div", { "aria-hidden": !d, inert: !d, className: E.Qu, children: e(!d) }),
                              o
                                  ? null
                                  : (0, s.jsx)(S, {
                                        obscureReason: i,
                                        isVisible: c,
                                        handleToggleObscurity: this.handleToggleObscurity,
                                        obscurityControlClassName: a,
                                    }),
                          ],
                      })
                    : (0, s.jsxs)(p.D, {
                          "aria-label": this.ariaLabel,
                          "aria-expanded": d,
                          className: r()(t, E.ur, E.q2, E.x, { [E.R]: !d }),
                          onClick: d ? void 0 : this.removeObscurity,
                          style: n,
                          role: d ? "presentation" : "button",
                          tabIndex: d ? -1 : 0,
                          children: [
                              d ? null : (0, s.jsx)(_, { reason: i, className: E.E6 }),
                              (0, s.jsx)("div", { "aria-hidden": !d, inert: !d, children: e(!d) }),
                          ],
                      });
            },
        });
    }
    renderObscuredText() {
        let {
                children: e,
                renderTextElement: t,
                className: n,
                obscured: l = !0,
                hovered: i = !1,
                onMouseEnter: o,
                onMouseLeave: c,
            } = this.props,
            { visible: u } = this.state;
        return (0, s.jsx)(O.Consumer, {
            children: (d) => {
                let m = d || u || !l,
                    h = a.Children.toArray(e(m)),
                    x = a.Children.map(h, (e) => (a.isValidElement(e) && null != t ? t(e, m) : e));
                return (0, s.jsx)(p.D, {
                    tag: "span",
                    onClick: m ? void 0 : this.removeObscurity,
                    onMouseEnter: o,
                    onMouseLeave: c,
                    "aria-label": m ? void 0 : this.ariaLabel,
                    "aria-expanded": m,
                    tabIndex: m ? -1 : 0,
                    role: m ? "presentation" : "button",
                    className: r()("obscured", n, E.ur, E.F0, { [E.R]: !m, [E.yo]: i }),
                    children: (0, s.jsx)("span", {
                        className: E.kx,
                        children: (0, s.jsx)(C, { hidden: !m, children: x }),
                    }),
                });
            },
        });
    }
    render() {
        let { type: e = "text" } = this.props;
        switch (e) {
            case "text":
                return this.renderObscuredText();
            case "attachment":
                return this.renderObscuredAttachment();
            case "embed":
                return this.renderObscuredEmbed();
            default:
                return (0, I.xb)(e);
        }
    }
    get ariaLabel() {
        let { reason: e = N.Oc.SPOILER } = this.props;
        switch (e) {
            case N.Oc.SPOILER:
                return b.intl.string(b.t["F+x38C"]);
            case N.Oc.EXPLICIT_CONTENT:
            case N.Oc.GORE_CONTENT:
            case N.Oc.SELF_HARM_CONTENT:
                return b.intl.string(b.t.mlJ8Vf);
            case N.Oc.POTENTIAL_EXPLICIT_CONTENT:
                return b.intl.string(b.t.MRdR7z);
            default:
                return (0, I.xb)(e);
        }
    }
}
function G(e) {
    let t = (0, v._R)() && null != e.reason && N.tY.has(e.reason),
        n = (0, f.yM)();
    return (0, s.jsx)(R, { ...e, shouldAgeVerify: t, isVerifiedTeen: n });
}
((G.Types = A), (G.Reasons = N.Oc), n.d(t, {}, { Ay: G, Bs: O }));
