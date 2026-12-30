var s = i(477900),
    o = i(582128),
    n = i(621466),
    r = i(855986),
    l = i(531685),
    a = i(787541),
    p = i(600160),
    c = i(179913);
class u extends o.Component {
    static defaultProps = { position: "top", offsetX: 0, offsetY: 0, autoInvert: !0 };
    componentDidMount() {
        let { visible: t, inlineSpecs: e } = this.props;
        null == e && this.show(t);
    }
    componentWillUnmount() {
        let { inlineSpecs: t } = this.props;
        null == t && this.show(!1);
    }
    componentDidUpdate(t) {
        let { position: e, offsetX: i, offsetY: s, tutorialId: o, visible: n, windowSize: r } = t;
        o !== this.props.tutorialId
            ? a.jD(o)
            : (n !== this.props.visible ||
                  e !== this.props.position ||
                  i !== this.props.offsetX ||
                  s !== this.props.offsetY ||
                  r !== this.props.windowSize) &&
              this.show(this.props.visible);
    }
    show(t) {
        let {
            childRef: e,
            tutorialId: i,
            position: s,
            offsetX: o,
            offsetY: r,
            visible: l,
            inlineSpecs: p,
            autoInvert: c,
        } = this.props;
        if (t && null == p) {
            let t = e?.current;
            if (!(0, n.vq)(t)) return;
            let { top: l, left: p, right: u, bottom: d } = t.getBoundingClientRect();
            a.WU(i, {
                position: s,
                targetWidth: u - p,
                targetHeight: d - l,
                autoInvert: c,
                origin: { x: p, y: l },
                offset: { x: o, y: r },
            });
        } else l && a.jD(i);
    }
    render() {
        let {
                inlineSpecs: t,
                tutorialId: e,
                children: i,
                visible: n,
                windowFocused: r,
                position: l,
                autoInvert: a,
            } = this.props,
            u = c.A.getData()[e];
        return null != t && null != u
            ? (0, s.jsxs)(s.Fragment, {
                  children: [
                      i,
                      n &&
                          (0, s.jsx)(p.Y, {
                              autoInvert: a,
                              position: l,
                              tutorialId: e,
                              tutorialDefinition: u,
                              focused: r,
                              ...t,
                          }),
                  ],
              })
            : o.Children.only(i);
    }
}
i.d(
    e,
    {},
    {
        A: function (t) {
            let { tutorialId: e, disabled: i } = t,
                o = (0, r.bG)([c.A], () => !i && c.A.shouldShow(e), [i, e]),
                n = (0, r.bG)([l.A], () => l.A.isFocused()),
                a = (0, r.bG)([l.A], () => l.A.windowSize(), []);
            return (0, s.jsx)(u, { ...t, visible: o, windowFocused: n, windowSize: a });
        },
    },
);
