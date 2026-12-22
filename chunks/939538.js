n.r(t);
var i = n(477900),
    r = n(582128),
    a = n(536637),
    s = n.n(a),
    l = n(740818),
    o = n.n(l),
    d = n(855986),
    u = n(449275),
    c = n(773669),
    _ = n(163950);
function E(e) {
    let {
            value: t = s()().local(),
            minDate: n,
            maxDate: a,
            onSelect: l,
            calendarClassName: E,
            autoFocus: f,
            onClickOutside: A,
        } = e,
        h = r.useCallback(
            (e, t) => {
                l?.(s()(e), t);
            },
            [l],
        ),
        I = r.useMemo(() => t.toDate(), [t]),
        p = r.useMemo(() => a?.toDate(), [a]),
        m = r.useMemo(() => n?.toDate(), [n]),
        g = (0, d.bG)([c.default], () => c.default.locale),
        T = (0, u.QO)(),
        S = r.useRef(null),
        N = r.useCallback((e) => {
            let t = e.currentTarget;
            t.classList.contains("react-datepicker__day") &&
                setTimeout(() => {
                    if (S.current?.contains(t)) return;
                    let e = S.current?.querySelector('.react-datepicker__day[tabindex="0"]');
                    null != e && e.focus();
                }, 100);
        }, []);
    return (0, i.jsx)("div", {
        ref: S,
        className: _.Xn,
        children: (0, i.jsx)(o(), {
            calendarClassName: E,
            selected: I,
            onChange: h,
            autoFocus: f,
            fixedHeight: !0,
            inline: !0,
            locale: g,
            calendarStartDay: T.options?.weekStartsOn ?? 0,
            maxDate: p,
            minDate: m,
            onKeyDown: N,
            onClickOutside: A,
        }),
    });
}
n.d(t, {}, { CalendarPicker: E, default: E });
