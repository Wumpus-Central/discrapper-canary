var n =
    (this && this.__importDefault) ||
    function (e) {
        return e && e.__esModule ? e : { default: e };
    };
(Object.defineProperty(t, "__esModule", { value: !0 }),
    (t.strict =
        t.casual =
        t.Weekday =
        t.Meridiem =
        t.ReferenceWithTimezone =
        t.ParsingComponents =
        t.ParsingResult =
        t.Chrono =
            void 0),
    (t.parse = function (e, r, n) {
        return t.casual.parse(e, r, n);
    }),
    (t.parseDate = function (e, r, n) {
        return t.casual.parseDate(e, r, n);
    }),
    (t.createCasualConfiguration = w),
    (t.createConfiguration = E));
let i = n(r(536295)),
    a = n(r(56390)),
    o = n(r(37873)),
    s = n(r(421723)),
    l = n(r(961763)),
    u = n(r(798959)),
    c = n(r(618323)),
    d = r(550550),
    f = n(r(318833)),
    h = n(r(49336)),
    p = n(r(976246)),
    m = n(r(555451)),
    g = r(329454);
Object.defineProperty(t, "Chrono", {
    enumerable: !0,
    get: function () {
        return g.Chrono;
    },
});
let y = r(115835);
(Object.defineProperty(t, "ParsingResult", {
    enumerable: !0,
    get: function () {
        return y.ParsingResult;
    },
}),
    Object.defineProperty(t, "ParsingComponents", {
        enumerable: !0,
        get: function () {
            return y.ParsingComponents;
        },
    }),
    Object.defineProperty(t, "ReferenceWithTimezone", {
        enumerable: !0,
        get: function () {
            return y.ReferenceWithTimezone;
        },
    }));
let v = r(115004);
(Object.defineProperty(t, "Meridiem", {
    enumerable: !0,
    get: function () {
        return v.Meridiem;
    },
}),
    Object.defineProperty(t, "Weekday", {
        enumerable: !0,
        get: function () {
            return v.Weekday;
        },
    }));
let b = n(r(629929)),
    _ = n(r(885909));
function w() {
    let e = E(!1);
    return (
        e.parsers.unshift(new f.default()),
        e.parsers.unshift(new h.default()),
        e.parsers.unshift(new o.default()),
        e.parsers.unshift(new m.default()),
        e.parsers.unshift(new _.default()),
        e
    );
}
function E(e = !0) {
    return (0, d.includeCommonConfiguration)(
        {
            parsers: [
                new b.default(!0),
                new i.default(),
                new a.default(),
                new p.default(),
                new s.default(e),
                new l.default(),
            ],
            refiners: [new c.default(), new u.default()],
        },
        e,
    );
}
((t.casual = new g.Chrono(w())), (t.strict = new g.Chrono(E(!0))));
