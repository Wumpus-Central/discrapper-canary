r.d(a, { tw: () => w });
var n = r(980807),
    l = r(814147),
    t = r(24322),
    o = r(435359),
    i = r(652664),
    s = r(677654),
    u = r(838624),
    h = r(116832),
    g = r(77692),
    c = r(150396),
    p = r(399522),
    d = r(500243),
    m = r(582128),
    b = r(892730);
let y = (0, m.createContext)(null),
    v = (0, m.createContext)(null),
    w = (0, m.forwardRef)(function (e, a) {
        [e, a] = (0, n.JT)(e, a, y);
        let { locale: r } = (0, s.Y)(),
            w = (function (e) {
                let { channel: a, colorSpace: r, value: n, defaultValue: l, onChange: t, locale: o, ...i } = e;
                if (null == n && null == l) throw Error("useColorSliderState requires a value or defaultValue");
                (n && (n = (0, c.$2)(n)), l && (l = (0, c.$2)(l)));
                let [s, u] = (0, d.P)(n, l, t),
                    h = (0, m.useMemo)(() => (r && s ? s.toFormat(r) : s), [s, r]),
                    [g] = (0, m.useState)(s),
                    b = l ?? g,
                    y = (0, m.useMemo)(() => (r && b ? b.toFormat(r) : b), [b, r]),
                    v = (0, m.useMemo)(() => new Intl.NumberFormat(), []),
                    w = (0, p.S)({
                        ...h.getChannelRange(a),
                        ...i,
                        numberFormatter: v,
                        value: h.getChannelValue(a),
                        defaultValue: y.getChannelValue(a),
                        onChange(e) {
                            u(h.withChannelValue(a, e));
                        },
                        onChangeEnd(r) {
                            e.onChangeEnd && e.onChangeEnd(h.withChannelValue(a, r));
                        },
                    }),
                    { step: k, pageSize: $ } = h.getChannelRange(a);
                return {
                    ...w,
                    value: h,
                    setValue(e) {
                        u((0, c.$2)(e));
                    },
                    getDisplayColor() {
                        switch (a) {
                            case "hue":
                                return (0, c.H0)(`hsl(${h.getChannelValue("hue")}, 100%, 50%)`);
                            case "lightness":
                            case "brightness":
                            case "saturation":
                            case "red":
                            case "green":
                            case "blue":
                                return h.withChannelValue("alpha", 1);
                            case "alpha":
                                return h;
                            default:
                                throw Error("Unknown color channel: " + a);
                        }
                    },
                    getThumbValueLabel: () => h.formatChannelValue(a, o),
                    getFormattedValue: () => h.formatChannelValue(a, o),
                    step: k,
                    pageSize: $,
                    isDragging: w.isThumbDragging(0),
                };
            })({ ...e, locale: r }),
            k = m.useRef(null),
            $ = m.useRef(null),
            [C, f] = (0, n._E)(!e["aria-label"] && !e["aria-labelledby"]),
            {
                trackProps: S,
                thumbProps: N,
                inputProps: V,
                labelProps: z,
                outputProps: P,
            } = (function (e, a) {
                let { trackRef: r, inputRef: n, orientation: l, channel: t, "aria-label": o, name: c, form: p } = e,
                    { locale: d, direction: m } = (0, s.Y)();
                e.label || o || e["aria-labelledby"] || (o = a.value.getChannelName(t, d));
                let {
                        groupProps: b,
                        trackProps: y,
                        labelProps: v,
                        outputProps: w,
                    } = (0, u.P)({ ...e, "aria-label": o }, a, r),
                    { inputProps: k, thumbProps: $ } = (0, h.x)(
                        {
                            index: 0,
                            orientation: l,
                            isDisabled: e.isDisabled,
                            name: c,
                            form: p,
                            trackRef: r,
                            inputRef: n,
                        },
                        a,
                    ),
                    C = a.getDisplayColor(),
                    f = { forcedColorAdjust: "none" };
                "hue" === t
                    ? (k["aria-valuetext"] += `, ${C.getHueName(d)}`)
                    : "alpha" !== t && (k["aria-valuetext"] += `, ${C.getColorName(d)}`);
                let { visuallyHiddenProps: S } = (0, g.B)({
                    style: { opacity: "0.0001", width: "100%", height: "100%", pointerEvents: "none" },
                });
                return {
                    trackProps: {
                        ...(0, i.v)(b, y),
                        style: {
                            ...y.style,
                            ...f,
                            background: (() => {
                                let e;
                                switch (((e = "vertical" === l ? "top" : "ltr" === m ? "right" : "left"), t)) {
                                    case "hue": {
                                        let a = [0, 60, 120, 180, 240, 300, 360]
                                            .map((e) => C.withChannelValue("hue", e).toString("css"))
                                            .join(", ");
                                        return `linear-gradient(to ${e}, ${a})`;
                                    }
                                    case "lightness": {
                                        let r = a.getThumbMinValue(0),
                                            n = a.getThumbMaxValue(0),
                                            l = C.withChannelValue(t, r).toString("css"),
                                            o = C.withChannelValue(t, (n - r) / 2).toString("css"),
                                            i = C.withChannelValue(t, n).toString("css");
                                        return `linear-gradient(to ${e}, ${l}, ${o}, ${i})`;
                                    }
                                    case "saturation":
                                    case "brightness":
                                    case "red":
                                    case "green":
                                    case "blue":
                                    case "alpha": {
                                        let r = C.withChannelValue(t, a.getThumbMinValue(0)).toString("css"),
                                            n = C.withChannelValue(t, a.getThumbMaxValue(0)).toString("css");
                                        return `linear-gradient(to ${e}, ${r}, ${n})`;
                                    }
                                    default:
                                        throw Error("Unknown color channel: " + t);
                                }
                            })(),
                        },
                    },
                    inputProps: { ...k, style: { ...k.style, ...S.style } },
                    thumbProps: { ...$, style: { ...$.style, ...f } },
                    labelProps: v,
                    outputProps: w,
                };
            })({ ...e, label: f, trackRef: k, inputRef: $ }, w),
            D = (0, n.Sl)({
                ...e,
                values: { orientation: w.orientation, isDisabled: w.isDisabled, state: w },
                defaultClassName: "react-aria-ColorSlider",
            }),
            L = (0, b.$)(e, { global: !0 });
        return (
            delete L.id,
            m.createElement(
                n.Kq,
                {
                    values: [
                        [v, w],
                        [o.iW, w],
                        [o.up, { ...S, ref: k }],
                        [o.eU, P],
                        [t.I, { ...z, ref: C, children: w.value.getChannelName(e.channel, r) }],
                        [l.C, { state: w, thumbProps: N, inputXRef: $, xInputProps: V, isDisabled: e.isDisabled }],
                    ],
                },
                m.createElement(n.tT.div, {
                    ...L,
                    ...D,
                    ref: a,
                    slot: e.slot || void 0,
                    "data-orientation": w.orientation,
                    "data-disabled": w.isDisabled || void 0,
                }),
            )
        );
    });
