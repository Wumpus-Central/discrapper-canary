n(321073);
var i = n(477900),
    s = n(582128),
    l = n(404598),
    r = n(834730),
    o = n(805251),
    a = n(812993),
    c = n(761508),
    d = n(139286),
    u = n(726249),
    h = n(379848),
    m = n(659758),
    p = n(203982),
    b = n(856383),
    S = n(820284),
    f = n(361739),
    x = n(652215);
n(46121);
var j = n(689659);
let v = s.createContext(null),
    C = Object.freeze({ shouldPreventNavigation: !1, onPreventNavigation: null, sidebarOpen: !0 });
function N(e) {
    let { section: t, sections: n, onSetSection: r, setPreventNavigation: o, scrollerRef: a } = e,
        c = s.useMemo(() => ({ setSection: r, availableSections: n }), [r, n]);
    (0, d.A)({ type: l.ImpressionTypes.PANE, name: t?.impressionName, properties: t?.impressionProperties });
    let u = t?.element ?? x.FXj,
        h = t?.elementProps ?? {};
    return (0, i.jsx)(S.A, {
        section: t.section,
        children: (0, i.jsx)(v.Provider, {
            value: c,
            children: (0, i.jsx)(u, { ...h, setPreventNavigation: o, refToScroller: a }),
        }),
    });
}
class g extends s.PureComponent {
    _unmounted = !1;
    _intensity = 1.4;
    _subscribedStores = [];
    scrollerRef = s.createRef();
    state = {
        ...C,
        sidebarOpen: this.props.section !== x.nc_.SUBSCRIPTIONS && this.props.section !== x.nc_.PROFILE_CUSTOMIZATION,
    };
    componentDidMount() {
        this.getPredicateSections().forEach((e) => {
            let { notice: t } = e;
            if (null == t) return;
            let { stores: n } = t;
            null != n &&
                n.forEach((e) => {
                    (e.addChangeListener(this.handleNoticeStoreUpdate), this._subscribedStores.push(e));
                });
        });
    }
    componentDidUpdate(e) {
        let { section: t } = e;
        t !== this.props.section && (this._intensity = 1.4);
    }
    componentWillUnmount() {
        ((this._unmounted = !0),
            this._subscribedStores.forEach((e) => e.removeChangeListener(this.handleNoticeStoreUpdate)),
            this.props.sections.forEach((e) => e.onSettingsClose?.()));
    }
    setPreventNavigation = (e, t) => {
        this.setState({ shouldPreventNavigation: e, onPreventNavigation: t });
    };
    getPredicateSections() {
        return this.props.sections.filter((e) => null == e.predicate || e.predicate());
    }
    validNavigation() {
        let { section: e } = this.props,
            { notice: t } = this.getPredicateSections().find((t) => e === t.section) ?? {};
        return null != t && t.stores.some((e) => e.showNotice() && !(null != e.canCloseEarly && e.canCloseEarly()))
            ? (p._.dispatch(x.jej.SHAKE_APP, { duration: 300, intensity: this._intensity }),
              (this._intensity = Math.min(this._intensity + 2, 15)),
              p._.dispatch(x.jej.EMPHASIZE_NOTICE),
              !1)
            : ((this._intensity = 1.4), !0);
    }
    handleSetSection = (e) => {
        let { onSetSection: t, sections: n } = this.props,
            { shouldPreventNavigation: i, onPreventNavigation: s } = this.state,
            l = () => {
                t?.(e);
                let { notice: i } = n.find((t) => e === t.section) ?? {},
                    s = null != i ? i.stores : null;
                (null != s &&
                    s.forEach((e) => {
                        this._subscribedStores.includes(e) ||
                            (e.addChangeListener(this.handleNoticeStoreUpdate), this._subscribedStores.push(e));
                    }),
                    this.setState({ ...C, sidebarOpen: !1 }));
            };
        (this.validNavigation() &&
            !i &&
            (l(), b.A.addBreadcrumb({ category: "settings", message: `Set section: ${e}` })),
            i && null != s && s(l));
    };
    handleClose = () => {
        if (this.validNavigation()) {
            let { onClose: e } = this.props;
            e?.();
        }
    };
    handleNoticeStoreUpdate = () => {
        this._unmounted || ((this._intensity = 1.4), this.forceUpdate());
    };
    renderSettingsSectionTabBarItem = (e, t, n) => {
        let {
                section: s,
                label: l = null,
                ariaLabel: d,
                onClick: u,
                variant: h,
                icon: p,
                leadingIcon: b,
                className: S,
                newIndicator: f,
                newIndicatorDismissibleContentTypes: v,
                badgeCount: C,
            } = e,
            N = null;
        null != e.decoration
            ? (N = (0, i.jsx)(r.E, { variant: "body-md/normal", color: "text-muted", children: e.decoration }))
            : null != n && v?.includes(n) && !t
              ? (N = f ?? (0, i.jsx)(o.E, { type: "new", variant: "primary" }))
              : null != p
                ? (N = p)
                : null != C && C > 0 && (N = (0, i.jsx)(a.hV, { count: C }));
        let g = null != b ? (0, i.jsx)("span", { className: j.qP, children: l }) : l,
            y =
                s === x.nc_.PREMIUM
                    ? (0, i.jsx)(m.A, { label: l, isSelected: t, decoration: N })
                    : null == N
                      ? g
                      : (0, i.jsxs)("div", { className: j.l8, children: [g, N] }),
            R =
                null != b
                    ? (0, i.jsxs)("div", {
                          className: j.y0,
                          children: [
                              (0, i.jsx)(b, {
                                  size: "refresh_sm",
                                  color: "currentColor",
                                  className: j.iE,
                                  "aria-hidden": !0,
                              }),
                              (0, i.jsx)("div", { className: j.I1, children: y }),
                          ],
                      })
                    : y,
            E = null != u && null == e.element;
        return (0, i.jsx)(
            c.V.Item,
            {
                variant: h,
                id: s,
                onClick: u,
                className: S,
                role: E ? "button" : "tab",
                "aria-label": d ?? ("string" == typeof l ? l : ""),
                children: R,
            },
            s,
        );
    };
    renderSidebar(e) {
        let { section: t, title: n } = this.props,
            s = e.flatMap((e) => e.newIndicatorDismissibleContentTypes).filter((e) => null != e),
            l = t ?? e[0].section;
        return (0, i.jsx)(h.Ay, {
            contentTypes: s,
            children: (t) => {
                let { visibleContent: s } = t;
                return (0, i.jsx)(c.V, {
                    selectedItem: l,
                    onItemSelect: this.handleSetSection,
                    orientation: "vertical",
                    "aria-label": n,
                    children: e.map((e, t) => {
                        if (null != e.tabPredicate && !e.tabPredicate()) return null;
                        switch (e.section) {
                            case f.Fq.HEADER:
                                return (0, i.jsx)(c.V.Header, { children: e.label }, t);
                            case f.Fq.DIVIDER:
                                return (0, i.jsx)(c.V.Separator, {}, t);
                            case f.Fq.CUSTOM:
                                let n = e.element ?? x.FXj;
                                return (0, i.jsx)(n, {}, t);
                            default:
                                return this.renderSettingsSectionTabBarItem(e, l === e.section, s);
                        }
                    }),
                });
            },
        });
    }
    renderNotice(e) {
        let { theme: t } = this.props;
        if (null == e || null == e.notice) return null;
        let { stores: n, element: s } = e.notice;
        return null == n || n.some((e) => e.showNotice()) ? (0, i.jsx)(s, { theme: t }) : null;
    }
    render() {
        let { sidebarTheme: e, section: t, title: n, onClose: s, hideSidebar: l } = this.props,
            r = this.getPredicateSections(),
            o = r.find((e) => e.section === t);
        if (null == o || null == t) return null;
        let a = ("string" == typeof o.label ? o.label : o.ariaLabel) ?? n;
        return (0, i.jsxs)(i.Fragment, {
            children: [
                (0, i.jsx)(u.HI, { location: n, subsection: a }),
                (0, i.jsx)(f.Ay, {
                    sidebarTheme: e,
                    scrollerRef: this.scrollerRef,
                    section: t,
                    sidebar: this.renderSidebar(r),
                    content: (0, i.jsx)(N, {
                        section: o,
                        sections: r,
                        onSetSection: this.handleSetSection,
                        setPreventNavigation: this.setPreventNavigation,
                        scrollerRef: this.scrollerRef,
                    }),
                    mobileSidebarOpen: this.state.sidebarOpen,
                    hideSidebar: l,
                    toggleSidebar: () => this.setState({ sidebarOpen: !0 }),
                    contentType: o.type,
                    notice: this.renderNotice(o),
                    closeAction: null != s ? this.handleClose : void 0,
                }),
            ],
        });
    }
}
n.d(t, {}, { A: g, J: v });
