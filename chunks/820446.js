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
    (t.createCasualConfiguration = y),
    (t.createConfiguration = v));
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
    u = n(r(752960)),
    c = n(r(261053)),
    d = n(r(589807)),
    f = n(r(422163)),
    p = n(r(353484)),
    h = n(r(2167)),
    m = n(r(365118)),
    g = n(r(842205));
function y(e = !0) {
    let t = v(!1, e);
    return (t.parsers.push(new h.default()), t.parsers.push(new m.default()), t);
}
function v(e = !0, t = !0) {
    return (0, i.includeCommonConfiguration)(
        {
            parsers: [new l.default(t), new u.default(), new c.default(), new p.default(), new g.default()],
            refiners: [new d.default(), new f.default()],
        },
        e,
    );
}
((t.casual = new a.Chrono(y())), (t.strict = new a.Chrono(v(!0))));
