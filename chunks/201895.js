n.d(t, { c: () => S });
var i = n(582128),
    r = n(896170),
    a = n(890497);
n(321073);
var s = n(536637),
    l = n.n(s),
    o = n(5377);
let d = /^[0]+/,
    c = /:00/,
    u = /(AM|\u03a0\u039c|\u0938\u0941\u092c\u0939)/i,
    _ = /(PM|\u039c\u039c|\u0936\u093e\u092e)/i,
    E = /\s+/;
function A(e) {
    return e.replace(d, "").replace(c, "").replace(u, "").replace(E, "");
}
function f(e) {
    return e.replace(d, "").replace(_, "").replace(E, "");
}
let h = l()("2021-04-12T00:00:00");
function I(e, t) {
    return e.clone().hours(t.hour()).minutes(t.minutes()).seconds(0);
}
function p(e, t) {
    return e.value.unix() - t.value.unix();
}
class m {
    intervalInMinutes;
    labelFormat;
    options = [];
    _index = {};
    constructor({ intervalInMinutes: e = 15, labelFormat: t = "LT" } = {}) {
        if (e <= 0) throw Error(`intervalInMinutes should be positive number, got ${e}`);
        ((this.intervalInMinutes = e), (this.labelFormat = t), this._generateTimeOptions());
    }
    lookupByValue(e) {
        if (null == e) return;
        let t = I(h, e);
        return this._index[t.unix()];
    }
    uses12HourClock() {
        return (0, o.ww)();
    }
    formatLabel(e) {
        return (0, o.i$)(e.locale(l().locale()), this.labelFormat);
    }
    _generateTimeOptions() {
        ((this.options = []), (this._index = {}));
        let e = l()(h),
            t = l()(e).add(1, "day"),
            n = l()(e);
        for (; n < t;) {
            let e = this._createNewOption(n.clone());
            (this.options.push(e), (this._index[e.value.unix()] = e.value), n.add(this.intervalInMinutes, "minutes"));
        }
    }
    _createNewOption(e) {
        let t = I(h, e),
            n = this.formatLabel(t);
        return { id: t.toISOString(), label: n, value: t };
    }
    _addNewOption(e) {
        let t = I(h, e),
            n = this.formatLabel(t);
        return (
            (this._index[t.unix()] = t),
            this.options.push({ id: t.toISOString(), label: n, value: t }),
            this.options.sort(p),
            e
        );
    }
    _guessOptions(e) {
        let t = [];
        if (/[:\\.]/.test(e)) {
            let n = (function (e, t) {
                let n = t.toUpperCase().trim();
                if (0 !== n.length)
                    for (let t of ["LT", "H:mm", "H.mm"]) {
                        let i = l()(`${e?.format("YYYY-MM-DD")} ${n}`, `YYYY-MM-DD ${t}`);
                        if (A(i.format(t)) === A(n)) return i;
                    }
            })(h, e);
            if (null != n) {
                t.push(n.clone());
                let i = n.add({ hours: 12 });
                i.isBefore(h.clone().add({ hours: 24 })) && f(i.format("LT")) === f(e) && t.push(i);
            }
        }
        return t;
    }
    getOptions(e) {
        let t = this._guessOptions(e);
        if (!(t.length > 0)) return this.options;
        {
            let e = [...this.options];
            return (
                t.forEach((t) => {
                    null == this.lookupByValue(t) && e.push(this._createNewOption(t));
                }),
                e.sort(p),
                e
            );
        }
    }
    selectValue(e) {
        let t = this.lookupByValue(e);
        return null == t ? this._addNewOption(e) : t;
    }
}
var g = n(479068);
function T(e) {
    return e;
}
function S(e) {
    let {
            value: t,
            onChange: n,
            hideValue: s,
            disabled: l = !1,
            autoFocus: o,
            intervalInMinutes: d,
            includeSeconds: c = !1,
            ...u
        } = e,
        _ = c ? "LTS" : "LT",
        E = i.useMemo(() => new m({ intervalInMinutes: d, labelFormat: _ }), [d, _]),
        A = E.uses12HourClock(),
        {
            query: f,
            queryReset: h,
            handleChange: p,
            handleQueryChange: S,
            handleKeyDown: N,
            commitQuery: C,
        } = (function (e) {
            let { value: t, onChange: n, includeSeconds: r, hour12: a } = e,
                [s, l] = i.useState(""),
                o = i.useRef(""),
                [d, c] = i.useReducer((e) => e + 1, 0);
            function u(e) {
                null == t || ((o.current = ""), l(""), n(r ? e : e.clone().second(0)));
            }
            function _() {
                let e = o.current;
                if (((o.current = ""), l(""), "" === e || null == t)) return;
                let { preferred: n } = (0, g.yI)(t, e, r, a);
                null != n && u(n);
            }
            return {
                query: s,
                queryReset: d,
                handleChange: u,
                handleQueryChange: function (e) {
                    ((o.current = e.target.value), l(e.target.value));
                },
                handleKeyDown: function (e) {
                    if (!e.nativeEvent.isComposing && 229 !== e.keyCode && "Enter" === e.key && "" !== o.current) {
                        if (null != t) {
                            let { preferred: e } = (0, g.yI)(t, o.current, r, a);
                            if (null != e) return;
                        }
                        (e.preventDefault(), e.stopPropagation(), _(), c());
                    }
                },
                commitQuery: _,
            };
        })({ value: t, onChange: n, includeSeconds: c, hour12: A }),
        {
            options: O,
            selectedValue: R,
            hasParsedQuery: L,
        } = (function (e) {
            let { value: t, query: n, selectOptions: a, includeSeconds: s, hour12: l } = e;
            return i.useMemo(() => {
                let e = a.getOptions("");
                if (null == t) return { options: e, selectedValue: a.lookupByValue(t), hasParsedQuery: !1 };
                let i = e.flatMap((e) => {
                        let n = I(t, e.value);
                        return n.format("HH:mm") !== e.value.format("HH:mm") ? [] : [{ ...e, value: n }];
                    }),
                    o = { id: t.toISOString(), label: a.formatLabel(t.clone()), value: t },
                    d = [...i.filter((e) => !e.value.isSame(t, "minute")), o];
                if ((d.sort((e, t) => e.value.valueOf() - t.value.valueOf()), "" === n))
                    return { options: d, selectedValue: t, hasParsedQuery: !1 };
                let c = (0, r.Ht)(d, n, { keys: ["label"] }),
                    { times: u, preferred: _ } = (0, g.yI)(t, n, s, l);
                if (null == _) return { options: c, selectedValue: t, hasParsedQuery: !1 };
                let E = u.map((e) => ({ id: e.toISOString(), label: a.formatLabel(e.clone()), value: e })),
                    A = s ? "second" : "minute",
                    f = c.filter((e) => !u.some((t) => e.value.isSame(t, A)));
                return { options: [...E, ...f], selectedValue: _, hasParsedQuery: !0 };
            }, [a, n, t, s, l]);
        })({ value: t, query: f, selectOptions: E, includeSeconds: c, hour12: A });
    return (0, i.createElement)(a.Z, {
        ...u,
        key: h,
        autoFocus: o || h > 0,
        selectionMode: "single",
        options: O,
        customMatchSorter: T,
        value: s && "" === f ? void 0 : R,
        onSelectionChange: p,
        disabled: l,
        onQueryChange: S,
        onKeyDown: (e) => {
            0 === O.length && N(e);
        },
        onBlur: C,
        selectOnBlur: L,
    });
}
n(650583);
