var n = r(806163),
    i = r(721207),
    a = r(582128),
    o = r(830845);
r(655972);
var s = r(542113),
    l = r(725664),
    u = r(258635),
    c = (function (e) {
        function t() {
            for (var t, r = arguments.length, n = Array(r), i = 0; i < r; i++) n[i] = arguments[i];
            return (((t = e.call.apply(e, [this].concat(n)) || this).history = (0, o.zR)(t.props)), t);
        }
        return (
            (0, i.A)(t, e),
            (t.prototype.render = function () {
                return a.createElement(n.Ix, { history: this.history, children: this.props.children });
            }),
            t
        );
    })(a.Component);
a.Component;
var d = function (e, t) {
        return "function" == typeof e ? e(t) : e;
    },
    f = function (e, t) {
        return "string" == typeof e ? (0, o.yJ)(e, null, null, t) : e;
    },
    p = function (e) {
        return e;
    },
    h = a.forwardRef;
void 0 === h && (h = p);
var m = h(function (e, t) {
        var r = e.innerRef,
            n = e.navigate,
            i = e.onClick,
            o = (0, l.A)(e, ["innerRef", "navigate", "onClick"]),
            u = o.target,
            c = (0, s.A)({}, o, {
                onClick: function (e) {
                    try {
                        i && i(e);
                    } catch (t) {
                        throw (e.preventDefault(), t);
                    }
                    e.defaultPrevented ||
                        0 !== e.button ||
                        (u && "_self" !== u) ||
                        e.metaKey ||
                        e.altKey ||
                        e.ctrlKey ||
                        e.shiftKey ||
                        (e.preventDefault(), n());
                },
            });
        return (p !== h ? (c.ref = t || r) : (c.ref = r), a.createElement("a", c));
    }),
    g = h(function (e, t) {
        var r = e.component,
            i = void 0 === r ? m : r,
            c = e.replace,
            g = e.to,
            y = e.innerRef,
            v = (0, l.A)(e, ["component", "replace", "to", "innerRef"]);
        return a.createElement(n.XZ.Consumer, null, function (e) {
            e || (0, u.A)(!1);
            var r = e.history,
                n = f(d(g, e.location), e.location),
                l = n ? r.createHref(n) : "",
                m = (0, s.A)({}, v, {
                    href: l,
                    navigate: function () {
                        var t = d(g, e.location),
                            n = (0, o.AO)(e.location) === (0, o.AO)(f(t));
                        (c || n ? r.replace : r.push)(t);
                    },
                });
            return (p !== h ? (m.ref = t || y) : (m.innerRef = y), a.createElement(i, m));
        });
    }),
    y = function (e) {
        return e;
    },
    v = a.forwardRef;
(void 0 === v && (v = y),
    v(function (e, t) {
        var r = e["aria-current"],
            i = void 0 === r ? "page" : r,
            o = e.activeClassName,
            c = void 0 === o ? "active" : o,
            p = e.activeStyle,
            h = e.className,
            m = e.exact,
            b = e.isActive,
            w = e.location,
            _ = e.sensitive,
            E = e.strict,
            x = e.style,
            C = e.to,
            T = e.innerRef,
            S = (0, l.A)(e, [
                "aria-current",
                "activeClassName",
                "activeStyle",
                "className",
                "exact",
                "isActive",
                "location",
                "sensitive",
                "strict",
                "style",
                "to",
                "innerRef",
            ]);
        return a.createElement(n.XZ.Consumer, null, function (e) {
            e || (0, u.A)(!1);
            var r = w || e.location,
                o = f(d(C, r), r),
                l = o.pathname,
                P = l && l.replace(/([.+*?=^!:${}()[\]|/\\])/g, "\\$1"),
                M = P ? (0, n.B6)(r.pathname, { path: P, exact: m, sensitive: _, strict: E }) : null,
                k = !!(b ? b(M, r) : M),
                A = "function" == typeof h ? h(k) : h,
                R = "function" == typeof x ? x(k) : x;
            k &&
                ((A = (function () {
                    for (var e = arguments.length, t = Array(e), r = 0; r < e; r++) t[r] = arguments[r];
                    return t
                        .filter(function (e) {
                            return e;
                        })
                        .join(" ");
                })(A, c)),
                (R = (0, s.A)({}, R, p)));
            var O = (0, s.A)({ "aria-current": (k && i) || null, className: A, style: R, to: o }, S);
            return (y !== v ? (O.ref = t || T) : (O.innerRef = T), a.createElement(g, O));
        });
    }),
    r.d(t, {}, { Kd: c, N_: g }));
