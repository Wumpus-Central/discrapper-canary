var i,
    r = n(477900),
    a = n(582128),
    s = n(503698),
    l = n.n(s),
    o = n(646514),
    d = n(346055),
    c = n(87221),
    u = n(834730),
    _ = n(408278),
    E = n(39623),
    A = n(952270),
    f = n(939249),
    h = n(478835),
    I = n(171576),
    p = n(36149),
    m = n(390248),
    g = n(338717),
    T = n(403362),
    S = n(146587),
    N = n(881013),
    C = (((i = C || {}).TEXT = "text"), (i.ATTACHMENT = "attachment"), (i.EMBED = "embed"), i);
function O(e) {
    let { hidden: t, children: n } = e,
        i = a.useRef(null);
    return ((0, d.f)(i, t), (0, r.jsx)("span", { ref: i, "aria-hidden": t, className: N.AV, children: n }));
}
function R(e) {
    let { className: t } = e;
    return (0, r.jsx)("div", { className: l()(N.pR, t), children: S.intl.string(S.t["F+x38C"]) });
}
function y(e) {
    let { className: t, isSingleMosaicItem: n, obscureOnly: i } = e;
    return (0, r.jsx)("div", {
        className: l()(N.W5, t),
        children: i
            ? null
            : (0, r.jsxs)(r.Fragment, {
                  children: [
                      (0, r.jsx)(c.ImageWarningIcon, { size: "lg", color: o.A.colors.WHITE }),
                      n &&
                          (0, r.jsx)(u.E, {
                              variant: "body-sm/normal",
                              color: "text-overlay-light",
                              className: N.Vs,
                              children: S.intl.string(S.t.SpxcUR),
                          }),
                  ],
              }),
    });
}
function L(e) {
    let { reason: t = g.Oc.SPOILER, className: n, isSingleMosaicItem: i = !1 } = e;
    switch (t) {
        case g.Oc.SPOILER:
            return (0, r.jsx)(R, { className: n });
        case g.Oc.EXPLICIT_CONTENT:
        case g.Oc.GORE_CONTENT:
        case g.Oc.SELF_HARM_CONTENT:
            return (0, r.jsx)(y, { isSingleMosaicItem: i, className: n });
        case g.Oc.POTENTIAL_EXPLICIT_CONTENT:
            return (0, r.jsx)(y, { isSingleMosaicItem: i, className: n, obscureOnly: !0 });
        default:
            return (0, T.xb)(t);
    }
}
function b(e) {
    let { obscureReason: t, isVisible: n, handleToggleObscurity: i, obscurityControlClassName: a } = e;
    return t !== g.Oc.EXPLICIT_CONTENT && t !== g.Oc.GORE_CONTENT && t !== g.Oc.SELF_HARM_CONTENT
        ? null
        : (0, r.jsx)("div", {
              className: l()(N.fA, a),
              children: (0, r.jsx)(_.K, {
                  icon: n ? E.EyeIcon : A.EyeSlashIcon,
                  variant: "overlay-secondary",
                  size: "sm",
                  onClick: i,
                  "aria-label": S.intl.string(S.t.ex5G9m),
              }),
          });
}
let D = a.createContext(!1);
class v extends a.PureComponent {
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
            (0, m.Wi)({ obscure: this.state.visible }),
            this.props.shouldAgeVerify)
        )
            return void h.A.showAgeVerificationGetStartedModal({ entryPoint: I.q1.OBSCURED_MEDIA });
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
                containerStyles: i,
                obscured: a = !0,
                reason: s = g.Oc.SPOILER,
                isSingleMosaicItem: o = !1,
                obscurityControlClassName: d,
                isVerifiedTeen: c,
            } = this.props,
            { visible: u } = this.state;
        return (0, r.jsx)(D.Consumer, {
            children: (_) => {
                let E = _ || u || !a;
                return g._K.has(s) && !t
                    ? (0, r.jsxs)("div", {
                          "aria-label": E ? void 0 : this.ariaLabel,
                          "aria-expanded": E,
                          style: i,
                          className: l()(n, N.ur, N.q2, N.Dq, N.OZ, { [N.R]: !E, [N.h5]: o }),
                          role: E ? "presentation" : "button",
                          tabIndex: E ? -1 : 0,
                          children: [
                              E ? null : (0, r.jsx)(L, { reason: s, isSingleMosaicItem: o }),
                              (0, r.jsx)("div", { "aria-hidden": !E, inert: !E, className: N.Qu, children: e(!E) }),
                              c
                                  ? null
                                  : (0, r.jsx)(b, {
                                        obscureReason: s,
                                        isVisible: u,
                                        handleToggleObscurity: this.handleToggleObscurity,
                                        obscurityControlClassName: d,
                                    }),
                          ],
                      })
                    : (0, r.jsxs)(f.D, {
                          onClick: E ? void 0 : this.removeObscurity,
                          "aria-label": E ? void 0 : this.ariaLabel,
                          "aria-expanded": E,
                          style: i,
                          className: l()(n, N.ur, N.q2, N.Dq, { [N.R]: !E, [N.rP]: !E }),
                          role: E ? "presentation" : "button",
                          tabIndex: E ? -1 : 0,
                          children: [
                              E || t ? null : (0, r.jsx)(L, { reason: s, isSingleMosaicItem: o }),
                              (0, r.jsx)("div", { "aria-hidden": !E, inert: !E, className: N.Qu, children: e(!E) }),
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
                isSingleMosaicItem: i,
                obscurityControlClassName: a,
                reason: s = g.Oc.SPOILER,
                isVerifiedTeen: o,
            } = this.props,
            { visible: d } = this.state;
        return (0, r.jsx)(D.Consumer, {
            children: (c) => {
                let u = c || d;
                return g._K.has(s)
                    ? (0, r.jsxs)("div", {
                          "aria-label": d ? void 0 : this.ariaLabel,
                          "aria-expanded": u,
                          style: n,
                          className: l()(t, N.ur, N.q2, N.x, N.OZ, { [N.R]: !u }),
                          role: u ? "presentation" : "button",
                          tabIndex: u ? -1 : 0,
                          children: [
                              u ? null : (0, r.jsx)(L, { reason: s, isSingleMosaicItem: i }),
                              (0, r.jsx)("div", { "aria-hidden": !u, inert: !u, className: N.Qu, children: e(!u) }),
                              o
                                  ? null
                                  : (0, r.jsx)(b, {
                                        obscureReason: s,
                                        isVisible: d,
                                        handleToggleObscurity: this.handleToggleObscurity,
                                        obscurityControlClassName: a,
                                    }),
                          ],
                      })
                    : (0, r.jsxs)(f.D, {
                          "aria-label": this.ariaLabel,
                          "aria-expanded": u,
                          className: l()(t, N.ur, N.q2, N.x, { [N.R]: !u }),
                          onClick: u ? void 0 : this.removeObscurity,
                          style: n,
                          role: u ? "presentation" : "button",
                          tabIndex: u ? -1 : 0,
                          children: [
                              u ? null : (0, r.jsx)(L, { reason: s, className: N.E6 }),
                              (0, r.jsx)("div", { "aria-hidden": !u, inert: !u, children: e(!u) }),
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
                obscured: i = !0,
                hovered: s = !1,
                onMouseEnter: o,
                onMouseLeave: d,
            } = this.props,
            { visible: c } = this.state;
        return (0, r.jsx)(D.Consumer, {
            children: (u) => {
                let _ = u || c || !i,
                    E = a.Children.toArray(e(_)),
                    A = a.Children.map(E, (e) => (a.isValidElement(e) && null != t ? t(e, _) : e));
                return (0, r.jsx)(f.D, {
                    tag: "span",
                    onClick: _ ? void 0 : this.removeObscurity,
                    onMouseEnter: o,
                    onMouseLeave: d,
                    "aria-label": _ ? void 0 : this.ariaLabel,
                    "aria-expanded": _,
                    tabIndex: _ ? -1 : 0,
                    role: _ ? "presentation" : "button",
                    className: l()("obscured", n, N.ur, N.F0, { [N.R]: !_, [N.yo]: s }),
                    children: (0, r.jsx)("span", {
                        className: N.kx,
                        children: (0, r.jsx)(O, { hidden: !_, children: A }),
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
                return (0, T.xb)(e);
        }
    }
    get ariaLabel() {
        let { reason: e = g.Oc.SPOILER } = this.props;
        switch (e) {
            case g.Oc.SPOILER:
                return S.intl.string(S.t["F+x38C"]);
            case g.Oc.EXPLICIT_CONTENT:
            case g.Oc.GORE_CONTENT:
            case g.Oc.SELF_HARM_CONTENT:
                return S.intl.string(S.t.mlJ8Vf);
            case g.Oc.POTENTIAL_EXPLICIT_CONTENT:
                return S.intl.string(S.t.MRdR7z);
            default:
                return (0, T.xb)(e);
        }
    }
}
function P(e) {
    let t = (0, m._R)() && null != e.reason && g.tY.has(e.reason),
        n = (0, p.yM)();
    return (0, r.jsx)(v, { ...e, shouldAgeVerify: t, isVerifiedTeen: n });
}
((P.Types = C), (P.Reasons = g.Oc), n.d(t, {}, { Ay: P, Bs: D }));
