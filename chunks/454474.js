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
    (t.createCasualConfiguration = g),
    (t.createConfiguration = y));
let i = r(550550),
    a = r(329454);
Object.defineProperty(t, "Chrono", {
    enumerable: !0,
    get: function () {
        return a.Chrono;
    },
});
let o = r(115835);
(Object.defineProperty(t, "ParsingResult", {
    enumerable: !0,
    get: function () {
        return o.ParsingResult;
    },
}),
    Object.defineProperty(t, "ParsingComponents", {
        enumerable: !0,
        get: function () {
            return o.ParsingComponents;
        },
    }),
    Object.defineProperty(t, "ReferenceWithTimezone", {
        enumerable: !0,
        get: function () {
            return o.ReferenceWithTimezone;
        },
    }));
let s = r(115004);
(Object.defineProperty(t, "Meridiem", {
    enumerable: !0,
    get: function () {
        return s.Meridiem;
    },
}),
    Object.defineProperty(t, "Weekday", {
        enumerable: !0,
        get: function () {
            return s.Weekday;
        },
    }));
let l = n(r(629929)),
    u = n(r(121200)),
    c = n(r(45005)),
    d = n(r(581711)),
    f = n(r(773939)),
    p = n(r(3484)),
    h = n(r(628647)),
    m = n(r(570286));
function g(e = !0) {
    let t = y(!1, e);
    return (t.parsers.push(new h.default()), t.parsers.push(new m.default()), t);
}
function y(e = !0, t = !0) {
    return (0, i.includeCommonConfiguration)(
        {
            parsers: [new l.default(t), new u.default(), new c.default(), new p.default()],
            refiners: [new d.default(), new f.default()],
        },
        e,
    );
}
((t.casual = new a.Chrono(g())), (t.strict = new a.Chrono(y(!0))));
