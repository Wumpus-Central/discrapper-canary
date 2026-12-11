var n = r(291513),
    i = r(652664),
    a = r(478793),
    o = r(867085),
    s = r(514912),
    l = r(677654),
    u = r(363948),
    c = r(594946),
    d = r(582128);
r.d(
    t,
    {},
    {
        P: function (e, t, r) {
            let { labelProps: f, fieldProps: h } = (0, s.M)(e),
                p = "vertical" === e.orientation;
            n.S.set(t, {
                id: f.id ?? h.id,
                "aria-describedby": e["aria-describedby"],
                "aria-details": e["aria-details"],
            });
            let { direction: m } = (0, l.Y)(),
                { addGlobalListener: g, removeGlobalListener: y } = (0, o.A)(),
                v = (0, d.useRef)(null),
                b = "rtl" === m,
                _ = (0, d.useRef)(null),
                { moveProps: w } = (0, u.f)({
                    onMoveStart() {
                        _.current = null;
                    },
                    onMove(e) {
                        let { deltaX: n, deltaY: i } = e;
                        if (!r.current) return;
                        let { height: a, width: o } = r.current.getBoundingClientRect(),
                            s = p ? a : o;
                        null == _.current && null != v.current && (_.current = t.getThumbPercent(v.current) * s);
                        let l = p ? i : n;
                        if (((p || b) && (l = -l), (_.current += l), null != v.current && r.current)) {
                            let e = (0, c.qE)(_.current / s, 0, 1);
                            t.setThumbPercent(v.current, e);
                        }
                    },
                    onMoveEnd() {
                        null != v.current && (t.setThumbDragging(v.current, !1), (v.current = null));
                    },
                }),
                E = (0, d.useRef)(void 0),
                x = (n, i, a, o) => {
                    if (r.current && !e.isDisabled && t.values.every((e, r) => !t.isThumbDragging(r))) {
                        let e,
                            { height: s, width: l, top: u, left: c } = r.current.getBoundingClientRect(),
                            d = ((p ? o : a) - (p ? u : c)) / (p ? s : l);
                        ("rtl" === m || p) && (d = 1 - d);
                        let f = t.getPercentValue(d),
                            h = t.values.findIndex((e) => f - e < 0);
                        (e =
                            0 === h
                                ? h
                                : -1 === h
                                  ? t.values.length - 1
                                  : Math.abs(t.values[h - 1] - f) < Math.abs(t.values[h] - f)
                                    ? h - 1
                                    : h) >= 0 && t.isThumbEditable(e)
                            ? (n.preventDefault(),
                              (v.current = e),
                              t.setFocusedThumb(e),
                              (E.current = i),
                              t.setThumbDragging(v.current, !0),
                              t.setThumbValue(e, f),
                              g(window, "mouseup", T, !1),
                              g(window, "touchend", T, !1),
                              g(window, "pointerup", T, !1))
                            : (v.current = null);
                    }
                },
                T = (e) => {
                    (e.pointerId ?? e.changedTouches?.[0].identifier) === E.current &&
                        (null != v.current && (t.setThumbDragging(v.current, !1), (v.current = null)),
                        y(window, "mouseup", T, !1),
                        y(window, "touchend", T, !1),
                        y(window, "pointerup", T, !1));
                };
            return (
                "htmlFor" in f &&
                    f.htmlFor &&
                    (delete f.htmlFor,
                    (f.onClick = () => {
                        (document.getElementById((0, n.h)(t, 0))?.focus(), (0, a.Cl)("keyboard"));
                    })),
                {
                    labelProps: f,
                    groupProps: { role: "group", ...h },
                    trackProps: (0, i.v)(
                        {
                            onMouseDown(e) {
                                0 !== e.button ||
                                    e.altKey ||
                                    e.ctrlKey ||
                                    e.metaKey ||
                                    x(e, void 0, e.clientX, e.clientY);
                            },
                            onPointerDown(e) {
                                ("mouse" === e.pointerType && (0 !== e.button || e.altKey || e.ctrlKey || e.metaKey)) ||
                                    x(e, e.pointerId, e.clientX, e.clientY);
                            },
                            onTouchStart(e) {
                                x(
                                    e,
                                    e.changedTouches[0].identifier,
                                    e.changedTouches[0].clientX,
                                    e.changedTouches[0].clientY,
                                );
                            },
                            style: { position: "relative", touchAction: "none" },
                        },
                        w,
                    ),
                    outputProps: { htmlFor: t.values.map((e, r) => (0, n.h)(t, r)).join(" "), "aria-live": "off" },
                }
            );
        },
    },
);
