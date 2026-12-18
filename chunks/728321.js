var n = i(477900),
    s = i(582128),
    o = i(621466),
    r = i(855986),
    l = i(531685),
    a = i(787541),
    c = i(600160),
    u = i(179913);
class p extends s.Component {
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
        let { position: e, offsetX: i, offsetY: n, tutorialId: s, visible: o, windowSize: r } = t;
        s !== this.props.tutorialId
            ? a.jD(s)
            : (o !== this.props.visible ||
                  e !== this.props.position ||
                  i !== this.props.offsetX ||
                  n !== this.props.offsetY ||
                  r !== this.props.windowSize) &&
              this.show(this.props.visible);
    }
    show(t) {
        let {
            childRef: e,
            tutorialId: i,
            position: n,
            offsetX: s,
            offsetY: r,
            visible: l,
            inlineSpecs: c,
            autoInvert: u,
        } = this.props;
        if (t && null == c) {
            let t = e?.current;
            if (!(0, o.vq)(t)) return;
            let { top: l, left: c, right: p, bottom: d } = t.getBoundingClientRect();
            a.WU(i, {
                position: n,
                targetWidth: p - c,
                targetHeight: d - l,
                autoInvert: u,
                origin: { x: c, y: l },
                offset: { x: s, y: r },
            });
        } else l && a.jD(i);
    }
    render() {
        let {
                inlineSpecs: t,
                tutorialId: e,
                children: i,
                visible: o,
                windowFocused: r,
                position: l,
                autoInvert: a,
            } = this.props,
            p = u.A.getData()[e];
        return null != t && null != p
            ? (0, n.jsxs)(n.Fragment, {
                  children: [
                      i,
                      o &&
                          (0, n.jsx)(c.Y, {
                              autoInvert: a,
                              position: l,
                              tutorialId: e,
                              tutorialDefinition: p,
                              focused: r,
                              ...t,
                          }),
                  ],
              })
            : s.Children.only(i);
    }
}
i.d(
    e,
    {},
    {
        A: function (t) {
            let { tutorialId: e, disabled: i } = t,
                s = (0, r.bG)([u.A], () => !i && u.A.shouldShow(e), [i, e]),
                o = (0, r.bG)([l.A], () => l.A.isFocused()),
                a = (0, r.bG)([l.A], () => l.A.windowSize(), []);
            return (0, n.jsx)(p, { ...t, visible: s, windowFocused: o, windowSize: a });
        },
    },
);
