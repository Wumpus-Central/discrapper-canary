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
    (t.createCasualConfiguration = E),
    (t.createConfiguration = x),
    (t.parse = function (e, r, n) {
        return t.casual.parse(e, r, n);
    }),
    (t.parseDate = function (e, r, n) {
        return t.casual.parseDate(e, r, n);
    }));
let i = n(r(911789)),
    a = n(r(276668)),
    o = n(r(534279)),
    s = n(r(293037)),
    l = n(r(54685)),
    u = n(r(562915)),
    c = n(r(292511)),
    d = r(550550),
    f = n(r(542599)),
    p = n(r(64526)),
    h = n(r(333840)),
    m = n(r(732469)),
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
    w = n(r(632467)),
    _ = n(r(886217));
function E() {
    let e = x(!1);
    return (
        e.parsers.unshift(new f.default()),
        e.parsers.unshift(new p.default()),
        e.parsers.unshift(new o.default()),
        e.parsers.unshift(new m.default()),
        e.parsers.unshift(new w.default()),
        e
    );
}
function x(e) {
    return (0, d.includeCommonConfiguration)(
        {
            parsers: [
                new _.default(),
                new b.default(!0),
                new i.default(),
                new a.default(),
                new h.default(),
                new s.default(e),
                new l.default(),
            ],
            refiners: [new c.default(), new u.default()],
        },
        e,
    );
}
((t.casual = new g.Chrono(E())), (t.strict = new g.Chrono(x(!0))));
